import iconv from 'iconv-lite';

export const supportedTextEncodings = ['ascii', 'utf-8', 'shift-jis', 'euc-jp', 'utf-16le'] as const;
export type SupportedTextEncoding = (typeof supportedTextEncodings)[number];

/**
 * Decode a null-terminated byte buffer in the requested encoding.
 * For UTF-16LE, stops at the first aligned 0x0000 code unit.
 */
export function decodeNullTerminated(data: Buffer, encoding: SupportedTextEncoding = 'ascii'): string {
  if (encoding === 'utf-16le') {
    let end = data.length - (data.length % 2);
    for (let i = 0; i + 1 < data.length; i += 2) {
      if (data[i] === 0 && data[i + 1] === 0) {
        end = i;
        break;
      }
    }
    return iconv.decode(data.subarray(0, end), 'utf-16le');
  }

  const nul = data.indexOf(0);
  const slice = nul >= 0 ? data.subarray(0, nul) : data;
  if (encoding === 'ascii') return slice.toString('ascii');
  if (encoding === 'utf-8') return slice.toString('utf8');
  return iconv.decode(slice, encoding);
}

/** Encode a string to raw bytes in the requested encoding for memory searching. */
export function encodeSearchText(text: string, encoding: SupportedTextEncoding = 'shift-jis'): Buffer {
  if (text.length === 0) throw new Error('Search text must not be empty');
  if (encoding === 'ascii') return Buffer.from(text, 'ascii');
  if (encoding === 'utf-8') return Buffer.from(text, 'utf8');
  return iconv.encode(text, encoding);
}
