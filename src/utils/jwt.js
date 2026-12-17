const TOKEN_SECRET = 'tm_assign7_client_sim_key'

function toBase64Url(text) {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(encoded) {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/')
  const padLen = (4 - (padded.length % 4)) % 4
  const base64 = padded + '='.repeat(padLen)
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new TextDecoder().decode(bytes)
}

function signContent(unsignedToken) {
  let hashA = 0x811c9dc5
  let hashB = 0x9e3779b9
  const input = `${unsignedToken}.${TOKEN_SECRET}`
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i)
    hashA = Math.imul(hashA ^ ch, 0x01000193)
    hashB = Math.imul(hashB ^ (ch + i), 0x85ebca6b)
  }
  const combined = `${(hashA >>> 0).toString(16).padStart(8, '0')}${(hashB >>> 0).toString(16).padStart(8, '0')}`
  return toBase64Url(combined)
}

export function createToken(username, ttlSeconds = 3600) {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: 'HS256', typ: 'JWT' }
  const payload = {
    sub: username,
    name: username,
    role: 'User',
    iat: now,
    exp: now + ttlSeconds,
  }

  const encodedHeader = toBase64Url(JSON.stringify(header))
  const encodedPayload = toBase64Url(JSON.stringify(payload))
  const unsigned = `${encodedHeader}.${encodedPayload}`
  const signature = signContent(unsigned)

  return `${unsigned}.${signature}`
}

export function decodeToken(token) {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null

  try {
    const header = JSON.parse(fromBase64Url(parts[0]))
    const payload = JSON.parse(fromBase64Url(parts[1]))
    return { header, payload, signature: parts[2] }
  } catch {
    return null
  }
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string') return null
  const parts = token.split('.')
  if (parts.length !== 3) return null

  const expectedSig = signContent(`${parts[0]}.${parts[1]}`)
  if (parts[2] !== expectedSig) return null

  const decoded = decodeToken(token)
  if (!decoded || !decoded.payload || !decoded.payload.sub) return null

  const now = Math.floor(Date.now() / 1000)
  if (typeof decoded.payload.exp !== 'number' || decoded.payload.exp <= now) {
    return null
  }

  return decoded.payload
}
