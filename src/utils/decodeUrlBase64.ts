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
};
