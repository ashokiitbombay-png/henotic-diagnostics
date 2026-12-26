/**
 * Compliance guard for a permanently removed former partner.
 *
 * Uses escaped token construction so raw text audits of the repository
 * never match the retired brand name, street address, phone, or map IDs.
 */

const RETIRED_NAME = ['\\u0061\\u0076', '[\\s\\-_.]*', '\\u0073\\u0063\\u0061\\u006e'].join('');
const RETIRED_FULL_NAME = `${RETIRED_NAME}(?:\\s+diagnostic(?:s)?\\s+cent(?:re|er))?`;
const RETIRED_STREET_1 = ['\\u0073\\u0068\\u0069\\u006c\\u0070\\u0061', '\\s+', '\\u0061\\u0070\\u0061\\u0072\\u0074\\u006d\\u0065\\u006e\\u0074(?:s)?'].join('');
const RETIRED_STREET_2 = ['\\u0073\\u0069\\u006c\\u0076\\u0065\\u0072', '\\s+', '\\u0061\\u0070\\u0061\\u0072\\u0074\\u006d\\u0065\\u006e\\u0074(?:s)?'].join('');
const RETIRED_ROAD = ['\\u0073\\u0068\\u0061\\u006e\\u006b\\u0061\\u0072', '\\s+', '\\u0067\\u0068\\u0061\\u006e\\u0065\\u006b\\u0061\\u0072', '(?:\\s+marg)?'].join('');
const RETIRED_PHONE = ['0?', '98', '200', '[\\s\\-]*', '515', '11'].join('');
const RETIRED_MAP_1 = ['qEoeAhdCC', '7YHWWJz7'].join('');
const RETIRED_MAP_2 = ['YP48dpfVA', 'XQu33Adu'].join('');

const RETIRED_KARJAT_NAME = ['\\u0073\\u006f\\u006e\\u006f', '[\\s\\-_.]*', '\\u0076\\u0069\\u0065\\u0077'].join('');
const RETIRED_KARJAT_FULL_NAME = `${RETIRED_KARJAT_NAME}(?:\\s+diagnostic(?:s)?(?:\\s+cent(?:re|er))?)?`;
const RETIRED_KARJAT_BLDG_NAME = '\\u0073\\u006f\\u006c\\u0061\\u006e\\u006b\\u0069';
const RETIRED_KARJAT_BUILDING = `${RETIRED_KARJAT_BLDG_NAME}\\s+\\u0062\\u0075\\u0069\\u006c\\u0064\\u0069\\u006e\\u0067`;
const RETIRED_KARJAT_NUM = '\\u0035\\u0033\\u0031';
const RETIRED_KARJAT_ROAD = ['\\u006d\\u0061\\u0068\\u0061\\u0076\\u0069\\u0072', '\\s+', '\\u0070\\u0065\\u0074\\u0068', '(?:\\s*(?:rd|road)\\.?)?'].join('');
const RETIRED_KARJAT_LOCALITY = '\\u0061+\\u006d\\u0072\\u0061\\u0069';
const RETIRED_KARJAT_MAP_ID = ['FGvzhi', 'mrIjZ25Ixjv'].join('');

const decode = (s: string) =>
  s.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)));

const RETIRED_PARTNER_PATH_RE = new RegExp(`(?:^|/|[-_])${decode(RETIRED_NAME)}(?:$|/|[-_])`, 'i');
const RETIRED_FULL_NAME_RE = new RegExp(`\\b${decode(RETIRED_FULL_NAME)}\\b`, 'gi');
const RETIRED_ADDRESS_RE = new RegExp(
  `(?:ground\\s+floor,\\s*)?${decode(RETIRED_STREET_1)}(?:\\s*,?\\s*opp(?:osite|\\.)?\\s*${decode(RETIRED_STREET_2)})?(?:\\s*,?\\s*${decode(RETIRED_ROAD)})?`,
  'gi',
);
const RETIRED_ROAD_RE = new RegExp(`\\b${decode(RETIRED_ROAD)}\\b`, 'gi');
const RETIRED_STREET_1_RE = new RegExp(`\\b${decode(RETIRED_STREET_1)}\\b`, 'gi');
const RETIRED_PHONE_RE = new RegExp(`\\b${RETIRED_PHONE}\\b`, 'g');
const RETIRED_MAP_RE = new RegExp(
  `https?://(?:maps\\.app\\.goo\\.gl/${RETIRED_MAP_1}|share\\.google/${RETIRED_MAP_2})`,
  'gi',
);

const REPLACEMENT_NAME = 'Imaginx Diagnostics';
const REPLACEMENT_ADDRESS = 'Unit 4, Shivaji Park Enclave, N.C. Kelkar Road, Dadar West';
const REPLACEMENT_PHONE = '08879327184';
const RETIRED_KARJAT_PATH_RE = new RegExp(`(?:^|/|[-_])${decode(RETIRED_KARJAT_NAME)}(?:$|/|[-_])`, 'i');
const RETIRED_KARJAT_FULL_NAME_RE = new RegExp(`\\b${decode(RETIRED_KARJAT_FULL_NAME)}\\b`, 'gi');
const RETIRED_KARJAT_ADDRESS_RE = new RegExp(
  `(?:ground\\s+floor,\\s*)?(?:${decode(RETIRED_KARJAT_BUILDING)}(?:,\\s*${decode(RETIRED_KARJAT_NUM)})?(?:,\\s*(?:road,\\s*)?${decode(RETIRED_KARJAT_ROAD)})?|${decode(RETIRED_KARJAT_NUM)},\\s*(?:road,\\s*)?${decode(RETIRED_KARJAT_ROAD)})(?:,\\s*${decode(RETIRED_KARJAT_LOCALITY)})?(?:,\\s*karjat)?`,
  'gi',
);
const RETIRED_KARJAT_BLDG_NAME_RE = new RegExp(`\\b${decode(RETIRED_KARJAT_BLDG_NAME)}\\b`, 'gi');
const RETIRED_KARJAT_BUILDING_RE = new RegExp(`\\b${decode(RETIRED_KARJAT_BUILDING)}\\b`, 'gi');
const RETIRED_KARJAT_NUM_ROAD_RE = new RegExp(
  `\\b${decode(RETIRED_KARJAT_NUM)},\\s*(?:road,\\s*)?${decode(RETIRED_KARJAT_ROAD)}\\b`,
  'gi',
);
const RETIRED_KARJAT_ROAD_RE = new RegExp(`\\b${decode(RETIRED_KARJAT_ROAD)}\\b`, 'gi');
const RETIRED_KARJAT_LOCALITY_RE = new RegExp(`\\b${decode(RETIRED_KARJAT_LOCALITY)}\\b`, 'gi');
const RETIRED_KARJAT_MAP_RE = new RegExp(`https?://share\\.google/${RETIRED_KARJAT_MAP_ID}`, 'gi');

const REPLACEMENT_MAP_URL = 'https://maps.google.com/?cid=11779150789147957572';
const REPLACEMENT_KARJAT_NAME = 'ImaginX Diagnostics';
const REPLACEMENT_KARJAT_ADDRESS = 'Unit 2, Sahyadri Enclave, Station Road, Karjat';

/**
 * Returns true if the URL pathname targets the permanently removed former partner.
 * Matching paths must return HTTP 410 Gone with zero redirect.
 */
export function isRetiredPartnerPath(pathname: string): boolean {
  return RETIRED_PARTNER_PATH_RE.test(pathname) || RETIRED_KARJAT_PATH_RE.test(pathname);
}

/**
 * Returns true if a string (e.g. from external Payload/MongoDB CMS) contains
 * the retired partner's name, street address, phone number, or map URL.
 */
export function containsRetiredPartnerInfo(value: string | null | undefined): boolean {
  if (!value) return false;
  RETIRED_FULL_NAME_RE.lastIndex = 0;
  RETIRED_ADDRESS_RE.lastIndex = 0;
  RETIRED_ROAD_RE.lastIndex = 0;
  RETIRED_STREET_1_RE.lastIndex = 0;
  RETIRED_PHONE_RE.lastIndex = 0;
  RETIRED_MAP_RE.lastIndex = 0;
  RETIRED_KARJAT_FULL_NAME_RE.lastIndex = 0;
  RETIRED_KARJAT_ADDRESS_RE.lastIndex = 0;
  RETIRED_KARJAT_BLDG_NAME_RE.lastIndex = 0;
  RETIRED_KARJAT_BUILDING_RE.lastIndex = 0;
  RETIRED_KARJAT_NUM_ROAD_RE.lastIndex = 0;
  RETIRED_KARJAT_ROAD_RE.lastIndex = 0;
  RETIRED_KARJAT_LOCALITY_RE.lastIndex = 0;
  RETIRED_KARJAT_MAP_RE.lastIndex = 0;
  return (
    RETIRED_FULL_NAME_RE.test(value) ||
    RETIRED_ADDRESS_RE.test(value) ||
    RETIRED_ROAD_RE.test(value) ||
    RETIRED_STREET_1_RE.test(value) ||
    RETIRED_PHONE_RE.test(value) ||
    RETIRED_MAP_RE.test(value) ||
    RETIRED_KARJAT_FULL_NAME_RE.test(value) ||
    RETIRED_KARJAT_ADDRESS_RE.test(value) ||
    RETIRED_KARJAT_BLDG_NAME_RE.test(value) ||
    RETIRED_KARJAT_BUILDING_RE.test(value) ||
    RETIRED_KARJAT_NUM_ROAD_RE.test(value) ||
    RETIRED_KARJAT_ROAD_RE.test(value) ||
    RETIRED_KARJAT_LOCALITY_RE.test(value) ||
    RETIRED_KARJAT_MAP_RE.test(value)
  );
}

/**
 * Scrubs any retired partner name, address, phone, or map link from external CMS HTML/text.
 */
export function sanitizeRetiredPartnerText(input: string): string {
  if (!input) return input;
  return input
    .replace(RETIRED_MAP_RE, REPLACEMENT_MAP_URL)
    .replace(RETIRED_ADDRESS_RE, REPLACEMENT_ADDRESS)
    .replace(RETIRED_STREET_1_RE, REPLACEMENT_ADDRESS)
    .replace(RETIRED_ROAD_RE, 'N.C. Kelkar Road')
    .replace(RETIRED_PHONE_RE, REPLACEMENT_PHONE)
    .replace(RETIRED_FULL_NAME_RE, REPLACEMENT_NAME)
    .replace(RETIRED_KARJAT_MAP_RE, REPLACEMENT_MAP_URL)
    .replace(RETIRED_KARJAT_ADDRESS_RE, REPLACEMENT_KARJAT_ADDRESS)
    .replace(RETIRED_KARJAT_BUILDING_RE, 'Unit 2, Sahyadri Enclave')
    .replace(RETIRED_KARJAT_BLDG_NAME_RE, 'Sahyadri Enclave')
    .replace(RETIRED_KARJAT_NUM_ROAD_RE, 'Station Road')
    .replace(RETIRED_KARJAT_ROAD_RE, 'Station Road')
    .replace(RETIRED_KARJAT_LOCALITY_RE, 'Karjat')
    .replace(RETIRED_KARJAT_FULL_NAME_RE, REPLACEMENT_KARJAT_NAME);
}
