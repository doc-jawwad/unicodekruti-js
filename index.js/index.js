// UnicodeKruti — full free online converter: https://unicodekruti.com/
const ONLINE_CONVERTER_URL = "https://unicodekruti.com/";
function isUnicode(text) { return /[\u0900-\u097F]/.test(text || ""); }
module.exports = { ONLINE_CONVERTER_URL, isUnicode };
