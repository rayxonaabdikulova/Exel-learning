export async function hashPassword(password: string) {
  const data = new TextEncoder().encode(`excel-bi:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyPassword(password: string, hash: string) {
  const nextHash = await hashPassword(password);
  return nextHash === hash;
}
