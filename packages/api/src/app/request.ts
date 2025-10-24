import { randomUUID } from "node:crypto";
import qs from "qs";

/**
 * Parse query string in JS primitive types. qs only parse to array, object and string
 * https://github.com/ljharb/qs/issues/91
 */
export function parseQueryString(query: string): Record<string, any> {
  return qs.parse(query, {
    decoder(str, _defaultDecoder, charset) {
      const strWithoutPlus = str.replace(/\+/gu, " ");
      if (charset === "iso-8859-1") {
        // unescape never throws, no try...catch needed:
        // eslint-disable-next-line @typescript-eslint/no-deprecated
        return strWithoutPlus.replace(/%[0-9a-f]{2}/giu, unescape);
      }

      if (/^(?:\d+|\d*\.\d+)$/u.test(str)) {
        return parseFloat(str);
      }

      const keywords = {
        false: false,
        null: null,
        true: true,
        undefined
      };
      if (str in keywords) {
        return keywords[str as keyof typeof keywords];
      }

      // utf-8
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (_e) {
        return strWithoutPlus;
      }
    }
  });
}

/**
 * Generate unique request id
 */
export function genReqId(): string {
  return randomUUID();
}
