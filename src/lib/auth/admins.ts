/**
 * Site administrators (content review in /admin) come from ADMIN_EMAILS (comma-separated), so a live site never
 * needs demo accounts: a listed parent account becomes ADMIN when it signs up or next logs in.
 */
export function adminEmails(raw = process.env.ADMIN_EMAILS ?? ""): Set<string> {
  return new Set(raw.split(",").map((e) => e.trim().toLowerCase()).filter((e) => e.includes("@")));
}

export function isAdminEmail(email: string, raw?: string): boolean {
  return adminEmails(raw).has(email.trim().toLowerCase());
}
