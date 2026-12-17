function toHex(buffer) {
  return Array.from(new Uint8Array(buffer), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("")
}

export async function createHmac(message, secretKey) {
  const encoder = new TextEncoder()
  const keyData = encoder.encode(secretKey)
  const messageData = encoder.encode(message)

  const key = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  )

  const signature = await crypto.subtle.sign("HMAC", key, messageData)

  return toHex(signature)
}

export async function verifyHmac(message, secretKey, expectedHmac) {
  const actualHmac = await createHmac(message, secretKey)
  return actualHmac === expectedHmac
}