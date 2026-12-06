import { describe, expect, it } from "vitest";
import { adminEmails, isAdminEmail } from "@/lib/auth/admins";

describe("ADMIN_EMAILS", () => {
  it("reads a comma-separated list, ignoring case, spaces and blanks", () => {
    expect([...adminEmails(" Owner@Example.com, ,second@example.com,not-an-email ")]).toEqual(["owner@example.com", "second@example.com"]);
    expect(isAdminEmail("OWNER@example.com", "owner@example.com")).toBe(true);
    expect(isAdminEmail("someone@example.com", "owner@example.com")).toBe(false);
    expect(isAdminEmail("owner@example.com", "")).toBe(false);
  });
});
