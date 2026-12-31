import { base64Encode, convert } from 'encoding-japanese'
import { sha1 } from 'js-sha1'

/**
 * 12 桁トリップを生成する
 */
export const create12DigitsTrip = (key: string) => {
  const arrayBuffer = convert(key, { from: 'UNICODE', to: 'SJIS', type: 'arraybuffer', fallback: 'html-entity' })
  const byteArray = new Uint8Array(arrayBuffer)

  return base64Encode(sha1.array(byteArray)).replace(/\+/g, '.').substr(0, 12)
}
