import { lookupCandidatePincode } from "../../../../services/candidate/candidateServices.js";
import { INDIAN_STATES } from "../constants/onboarding";

export const INDIAN_PIN_REGEX = /^[1-9]\d{5}$/;

const STATE_PIN_RULES = {
  "andaman and nicobar islands": { threeDigit: ["744"] },
  "andhra pradesh": { twoDigit: ["51", "52", "53"] },
  "arunachal pradesh": { threeDigit: ["790", "791", "792"] },
  assam: { twoDigit: ["78"] },
  bihar: { twoDigit: ["80", "81", "84", "85"] },
  chandigarh: { threeDigit: ["160"] },
  chhattisgarh: { twoDigit: ["49"] },
  "dadra and nagar haveli and daman and diu": { threeDigit: ["396"] },
  delhi: { twoDigit: ["11"] },
  goa: { threeDigit: ["403"] },
  gujarat: { twoDigit: ["36", "37", "38", "39"] },
  haryana: { twoDigit: ["12", "13"] },
  "himachal pradesh": { twoDigit: ["17"] },
  "jammu and kashmir": { twoDigit: ["18", "19"], excludeThreeDigit: ["194"] },
  jharkhand: { twoDigit: ["82", "83"], threeDigit: ["814", "815", "816"] },
  karnataka: { twoDigit: ["56", "57", "58", "59"] },
  kerala: { twoDigit: ["67", "68", "69"], excludeThreeDigit: ["682"] },
  ladakh: { threeDigit: ["194"] },
  lakshadweep: { threeDigit: ["682"] },
  "madhya pradesh": { twoDigit: ["45", "46", "47", "48"] },
  maharashtra: { twoDigit: ["40", "41", "42", "43", "44"], excludeThreeDigit: ["403"] },
  manipur: { threeDigit: ["795"] },
  meghalaya: { threeDigit: ["793", "794"] },
  mizoram: { threeDigit: ["796"] },
  nagaland: { threeDigit: ["797", "798"] },
  odisha: { twoDigit: ["75", "76", "77"] },
  puducherry: { threeDigit: ["533", "605", "607", "609", "673"] },
  punjab: { twoDigit: ["14", "15", "16"] },
  rajasthan: { twoDigit: ["30", "31", "32", "33", "34"] },
  sikkim: { threeDigit: ["737"] },
  "tamil nadu": { twoDigit: ["60", "61", "62", "63", "64"] },
  telangana: { twoDigit: ["50"] },
  tripura: { threeDigit: ["799"] },
  "uttar pradesh": { twoDigit: ["20", "21", "22", "23", "24", "25", "26", "27", "28"] },
  uttarakhand: { twoDigit: ["24", "25", "26"] },
  "west bengal": { twoDigit: ["70", "71", "72", "73", "74"], excludeThreeDigit: ["737", "744"] },
};

const STATE_ALIASES = {
  "nct of delhi": "delhi",
  "new delhi": "delhi",
  orissa: "odisha",
  pondicherry: "puducherry",
  uttaranchal: "uttarakhand",
  "dadra and nagar haveli": "dadra and nagar haveli and daman and diu",
  "daman and diu": "dadra and nagar haveli and daman and diu",
};

const CITY_ALIAS_GROUPS = [
  ["bengaluru", "bangalore"],
  ["mumbai", "bombay", "greater bombay"],
  ["chennai", "madras"],
  ["kolkata", "calcutta"],
  ["gurugram", "gurgaon"],
  ["prayagraj", "allahabad"],
  ["varanasi", "benares", "banaras"],
  ["thiruvananthapuram", "trivandrum"],
  ["kochi", "cochin", "ernakulam"],
  ["vadodara", "baroda"],
  ["visakhapatnam", "vizag"],
  ["mysuru", "mysore"],
  ["mangaluru", "mangalore"],
  ["puducherry", "pondicherry"],
  ["delhi", "new delhi", "central delhi", "north delhi", "south delhi", "east delhi", "west delhi"],
  ["hyderabad", "secunderabad", "rangareddy", "k v rangareddy", "medchal malkajgiri"],
  ["noida", "gautam buddha nagar"],
  ["navi mumbai", "thane", "raigad"],
];

const CITY_ALIAS_MAP = new Map();
for (const group of CITY_ALIAS_GROUPS) {
  for (const name of group) {
    CITY_ALIAS_MAP.set(name, group);
  }
}

const pincodeCache = new Map();

export const normalizeText = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const normalizeStateName = (state) => {
  const cleaned = normalizeText(state);
  return STATE_ALIASES[cleaned] || cleaned;
};

const INDIAN_STATE_LOOKUP = new Map(
  INDIAN_STATES.map((option) => [normalizeStateName(option), option])
);

/**
 * Resolve a backend state string to the exact option value in INDIAN_STATES.
 */
export const resolveIndianStateOption = (state) =>
  INDIAN_STATE_LOOKUP.get(normalizeStateName(state)) || "";

const expandCityVariants = (city) => {
  const norm = normalizeText(city);
  if (!norm) return [];
  const aliases = CITY_ALIAS_MAP.get(norm);
  return aliases ? Array.from(new Set([norm, ...aliases])) : [norm];
};

export const doesCityMatchLocations = (city, locations) => {
  const cityVariants = expandCityVariants(city);
  if (cityVariants.length === 0) return true;

  const normalizedLocs = locations.map(normalizeText).filter((val) => val && val !== "na");
  return cityVariants.some((variant) =>
    normalizedLocs.some((loc) => {
      if (loc === variant) return true;
      const locWords = loc.split(" ");
      const variantWords = variant.split(" ");
      return (
        variantWords.every((w) => locWords.includes(w)) ||
        (locWords.length >= 1 && locWords.every((w) => variantWords.includes(w)))
      );
    })
  );
};

export const validatePinMatchesStatePrefix = (state, pin) => {
  if (!INDIAN_PIN_REGEX.test(pin)) return "";
  const normState = normalizeStateName(state);
  if (!normState) return "";

  const rule = STATE_PIN_RULES[normState];
  if (!rule) return "";

  const p2 = pin.slice(0, 2);
  const p3 = pin.slice(0, 3);
  if (rule.excludeThreeDigit?.includes(p3)) {
    return "Pin Code does not match the selected State";
  }

  const matchesThree = rule.threeDigit?.includes(p3);
  const matchesTwo = rule.twoDigit?.includes(p2);
  if (matchesThree || matchesTwo) return "";

  return "Pin Code does not match the selected State";
};

/**
 * Look up a 6-digit Indian PIN code via GET /api/v1/candidate/pincode/:pincode
 * with an in-memory cache to avoid redundant network requests.
 */
export const lookupIndianPincode = async (pin, lookupImpl = lookupCandidatePincode) => {
  if (!INDIAN_PIN_REGEX.test(pin)) {
    return { status: "invalid", state: null, districts: [], cities: [] };
  }
  if (pincodeCache.has(pin)) {
    return pincodeCache.get(pin);
  }
  if (typeof lookupImpl !== "function") {
    return { status: "unavailable", state: null, districts: [], cities: [] };
  }

  try {
    const res = await lookupImpl(pin);
    if (!res?.success) {
      return { status: "unavailable", state: null, districts: [], cities: [] };
    }
    const payload = res.data?.data || res.data || {};
    if (payload.valid === true) {
      const result = {
        status: "valid",
        state: payload.state || "",
        districts: Array.isArray(payload.districts) ? payload.districts : [],
        cities: Array.isArray(payload.cities) ? payload.cities : [],
      };
      pincodeCache.set(pin, result);
      return result;
    }
    if (payload.valid === false) {
      const result = { status: "invalid", state: null, districts: [], cities: [] };
      pincodeCache.set(pin, result);
      return result;
    }
    return { status: "unavailable", state: null, districts: [], cities: [] };
  } catch {
    return { status: "unavailable", state: null, districts: [], cities: [] };
  }
};

export const validateAddressPincodeMatch = ({ state, city, pin, lookupResult }) => {
  if (!INDIAN_PIN_REGEX.test(pin)) return "";

  const prefixError = validatePinMatchesStatePrefix(state, pin);
  if (prefixError) return prefixError;

  if (!lookupResult) return "";
  if (lookupResult.status === "invalid") {
    return "Enter a valid Indian Pin Code";
  }
  if (lookupResult.status !== "valid") return "";

  const normState = normalizeStateName(state);
  if (normState && normalizeStateName(lookupResult.state) !== normState) {
    return "Pin Code does not match the selected State";
  }

  const knownCities = [...(lookupResult.cities || []), ...(lookupResult.districts || [])];
  if (normalizeText(city) && !doesCityMatchLocations(city, knownCities)) {
    return "Pin Code does not match the entered City";
  }

  return "";
};

/**
 * Extract backend validation field errors (e.g. currentPin / permanentPin) into an object map.
 */
export const mapBackendFieldErrors = (fieldErrors) => {
  if (!Array.isArray(fieldErrors)) return {};
  const mapped = {};
  for (const item of fieldErrors) {
    if (item?.field && item?.message) {
      mapped[item.field] = item.message;
    }
  }
  return mapped;
};

export const clearPincodeLookupCache = () => {
  pincodeCache.clear();
};
