// Helper to normalize numeric tokens in XML strings for tolerant comparisons
// It converts numeric element contents like >2.0< into >2<, and numeric attribute values like "-25.0" into "-25".
// Only pure numeric tokens are affected (optional leading minus, optional decimal part).
export function normalizeXmlNumerics(xml: string): string {
  // Normalize numbers in element text nodes: >number<
  const elementsNorm = xml.replace(/>(-?\d+(?:\.\d+)?)(<)/g, (_m, num: string, tail: string) => {
    const n = Number(num);
    // Preserve NaN case just in case (shouldn't happen), then return original
    return ">" + (isNaN(n) ? num : String(n)) + tail;
  });
  // Normalize numbers in attribute values: ="number"
  const attrsNorm = elementsNorm.replace(/="(-?\d+(?:\.\d+)?)"/g, (_m, num: string) => {
    const n = Number(num);
    return "=\"" + (isNaN(n) ? num : String(n)) + "\"";
  });
  return attrsNorm;
}
