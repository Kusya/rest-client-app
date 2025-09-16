const fromServerOrClientDecodeBase64 = (urlDecoded: string) => {
  if (typeof window === 'undefined') {
    return Buffer.from(urlDecoded, 'base64').toString('utf-8');
  } else {
    return atob(urlDecoded);
  }
};

export const decodeUrlBase64 = (value: string, part: string) => {
  if (value) {
    try {
      const urlDecoded = decodeURIComponent(value);
      return fromServerOrClientDecodeBase64(urlDecoded);
    } catch {
      throw new Error(
        `Something went wrong with decoding. Can't decode ${value} in ${part} string from uri base64 string`
      );
    }
  } else {
    if (part === 'body') {
      return '';
    } else {
      throw new Error(`Value in ${part} string is missing. Can't decode.`);
    }
  }
  return '';
};

export function encodeUrlToBase64(url: string): string {
  const encodedUrl = encodeURIComponent(url);

  if (typeof window !== 'undefined' && typeof window.btoa === 'function') {
    return btoa(encodedUrl);
  } else if (
    typeof Buffer !== 'undefined' &&
    typeof Buffer.from === 'function'
  ) {
    return Buffer.from(encodedUrl).toString('base64');
  } else {
    throw new Error('Base64 encoding not supported in this environment.');
  }
}
