import { isPublicPath } from "./isPublicPath";

describe("isPublicPath", () => {
  it("matches an exact path", () => {
    expect(isPublicPath("/health", ["/health"])).toBe(true);
  });

  it("ignores trailing slashes on either side", () => {
    expect(isPublicPath("/health/", ["/health"])).toBe(true);
    expect(isPublicPath("/catalogue/health", ["/catalogue/health/"])).toBe(
      true
    );
  });

  it("does not match by prefix", () => {
    expect(isPublicPath("/healthz", ["/health"])).toBe(false);
    expect(isPublicPath("/health/x", ["/health"])).toBe(false);
  });

  it("matches nothing with an empty list", () => {
    expect(isPublicPath("/health", [])).toBe(false);
  });
});
