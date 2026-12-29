/**
 * src/services/autoCatalogPipeline.js
 * Automated Catalog Resolution & AAVSO/NASA Metadata Pipeline
 *
 * Uses open, no-API-key astronomical TAP endpoints:
 *  - SIMBAD TAP (CDS Strasbourg)
 *  - NASA Exoplanet Archive TAP (Caltech IPAC)
 *
 * Works natively on GitHub Pages and inside Capacitor WebView.
 */

const SIMBAD_TAP_URL = 'https://simbad.cds.unistra.fr/simbad/sim-tap/sync';
const NASA_EXOPLANET_TAP_URL = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync';

/**
 * 1. Cone search in SIMBAD around (raDeg, decDeg) in J2000 ICRS.
 *    radiusArcsec defaults to 10 arcseconds (0.00278 deg).
 */
export async function querySimbadCone(raDeg, decDeg, radiusArcsec = 10) {
  const ra = Number(raDeg);
  const dec = Number(decDeg);
  if (!Number.isFinite(ra) || !Number.isFinite(dec) || ra < 0 || ra >= 360 || dec < -90 || dec > 90) {
    throw new Error(`Invalid ICRS coordinates: RA=${raDeg}, Dec=${decDeg}`);
  }

  const radiusDeg = radiusArcsec / 3600;
  const adql = `
    SELECT TOP 5
      b.OID, b.main_id, b.ra, b.dec, b.otype, b.sp_type, f.V AS mag_V,
      DISTANCE(POINT('ICRS', b.ra, b.dec), POINT('ICRS', ${ra}, ${dec})) AS sep_deg
    FROM basic AS b
    LEFT JOIN allfluxes AS f ON b.oid = f.oidref
    WHERE CONTAINS(
      POINT('ICRS', b.ra, b.dec),
      CIRCLE('ICRS', ${ra}, ${dec}, ${radiusDeg})
    ) = 1
    ORDER BY sep_deg ASC
  `.replace(/\s+/g, ' ').trim();

  const url = `${SIMBAD_TAP_URL}?request=doQuery&lang=adql&format=json&query=${encodeURIComponent(adql)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`SIMBAD TAP error: HTTP ${res.status}`);
  }

  const json = await res.json();
  if (!json.data || json.data.length === 0) {
    return { inCatalog: false, primary: null, matches: [] };
  }

  const matches = json.data.map((row) => ({
    oid: row[0],
    mainId: row[1],
    raDeg: row[2],
    decDeg: row[3],
    objectType: row[4],
    spectralType: row[5] || 'unknown',
    vMag: row[6],
    sepArcsec: +(row[7] * 3600).toFixed(2)
  }));

  return { inCatalog: true, primary: matches[0], matches };
}

/**
 * 2. Check if the target is a confirmed transiting exoplanet in NASA's Archive.
 */
export async function queryNasaExoplanet(hostOrPlanetName) {
  if (!hostOrPlanetName) return null;
  const safeName = String(hostOrPlanetName).replace(/'/g, "''").trim();
  const adql = `
    SELECT TOP 1 pl_name, hostname, pl_orbper, pl_trandep, pl_trandur, sy_vmag, ra, dec
    FROM pscomppars
    WHERE hostname LIKE '%${safeName}%' OR pl_name LIKE '%${safeName}%'
  `.replace(/\s+/g, ' ').trim();

  const url = `${NASA_EXOPLANET_TAP_URL}?query=${encodeURIComponent(adql)}&format=json`;
  const res = await fetch(url);
  if (!res.ok) return null;

  const rows = await res.json();
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

/**
 * 3. Full automated lookup & AAVSO/NASA-ready record builder.
 *    Safely routes uncatalogued candidates away from the confirmed Exoplanet Archive.
 */
export async function resolveAndFormatObject({
  raDeg,
  decDeg,
  obsCode = 'MABX',
  radiusArcsec = 10
}) {
  const simbad = await querySimbadCone(raDeg, decDeg, radiusArcsec);

  if (!simbad.inCatalog) {
    const decSign = decDeg >= 0 ? '+' : '';
    const candidateId = `PSO-J${Number(raDeg).toFixed(4)}${decSign}${Number(decDeg).toFixed(4)}`;
    return {
      status: 'UNCATALOGUED_CANDIDATE',
      submissionRoute: 'VSX / Candidate Discovery Log (NOT confirmed Exoplanet Archive)',
      targetName: candidateId,
      raDeg: Number(raDeg),
      decDeg: Number(decDeg),
      catalogData: null,
      exoplanetData: null,
      aavsoHeader: buildAavsoHeader(obsCode, `UNCATALOGUED_CANDIDATE_${candidateId}`)
    };
  }

  const primary = simbad.primary;
  const exoplanet = await queryNasaExoplanet(primary.mainId);

  return {
    status: exoplanet ? 'CONFIRMED_EXOPLANET' : 'CATALOGUED_OBJECT',
    submissionRoute: exoplanet
      ? 'AAVSO Exoplanet Database / NASA Exoplanet Watch'
      : 'AAVSO International Database (AID)',
    targetName: exoplanet ? exoplanet.pl_name : primary.mainId,
    raDeg: primary.raDeg,
    decDeg: primary.decDeg,
    catalogData: primary,
    exoplanetData: exoplanet,
    aavsoHeader: buildAavsoHeader(obsCode, exoplanet ? exoplanet.pl_name : primary.mainId)
  };
}

/**
 * 4. Generate AAVSO Extended Format header block.
 */
export function buildAavsoHeader(obsCode = 'MABX', notes = '') {
  return [
    '#TYPE=EXTENDED',
    `#OBSCODE=${obsCode}`,
    '#SOFTWARE=PeoplesSpaceObservatory 2.0.0',
    '#DELIM=,',
    '#DATE=JD',
    '#OBSTYPE=CCD',
    `#NOTES=${notes}`,
    '#NAME,DATE,MAG,MERR,FILT,TRANS,MTYPE,CNAME,CMAG,KNAME,KMAG,AMASS,GROUP,CHART,NOTES'
  ].join('\n');
}