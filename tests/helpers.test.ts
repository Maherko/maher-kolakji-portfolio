import { describe, expect, it } from "vitest";
import { direction, localizedPath, switchLocalePath } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

describe("locale and URL helpers", () => {
  it("switches locale without changing the route", () => expect(switchLocalePath("/en/projects/teamflow", "ar")).toBe("/ar/projects/teamflow"));
  it("sets Arabic direction", () => expect(direction("ar")).toBe("rtl"));
  it("generates locale paths", () => expect(localizedPath("en", "/contact")).toBe("/en/contact"));
  it("generates canonical and alternate metadata", () => {
    const metadata = createMetadata("en", "Title", "Description", "/about");
    expect(metadata.alternates?.canonical?.toString()).toContain("/en/about");
    expect(metadata.alternates?.languages).toHaveProperty("ar");
  });
});
