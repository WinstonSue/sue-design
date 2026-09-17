import { describe, expect, it } from "vitest";

import { calculateNextVersion, parseVersion } from "../src/version";

describe("parseVersion", () => {
  it("parses a stable version", () => {
    expect(parseVersion("0.0.3")).toEqual({
      major: 0,
      minor: 0,
      patch: 3,
      isBeta: false,
      betaN: null,
    });
  });

  it("treats a bare -beta suffix as beta.0", () => {
    expect(parseVersion("0.0.3-beta")).toEqual({
      major: 0,
      minor: 0,
      patch: 3,
      isBeta: true,
      betaN: 0,
    });
  });

  it("parses a numbered beta", () => {
    expect(parseVersion("0.0.4-beta.1")).toEqual({
      major: 0,
      minor: 0,
      patch: 4,
      isBeta: true,
      betaN: 1,
    });
  });

  it("rejects unsupported formats", () => {
    expect(() => parseVersion("1.0.0-rc.1")).toThrow(/Unsupported version format/);
  });
});

describe("calculateNextVersion from a stable version", () => {
  it("composes a patch beta", () => {
    expect(calculateNextVersion("0.0.3", "beta", "patch")).toBe("0.0.4-beta.1");
  });

  it("composes a minor beta", () => {
    expect(calculateNextVersion("0.0.3", "beta", "minor")).toBe("0.1.0-beta.1");
  });

  it("composes a major beta", () => {
    expect(calculateNextVersion("0.0.3", "beta", "major")).toBe("1.0.0-beta.1");
  });

  it("bumps a stable patch", () => {
    expect(calculateNextVersion("0.0.3", "latest", "patch")).toBe("0.0.4");
  });

  it("bumps a stable minor", () => {
    expect(calculateNextVersion("0.0.3", "latest", "minor")).toBe("0.1.0");
  });

  it("bumps a stable major", () => {
    expect(calculateNextVersion("0.0.3", "latest", "major")).toBe("1.0.0");
  });

  it("requires a bump for stable versions", () => {
    expect(() => calculateNextVersion("0.0.3", "beta")).toThrow(/Version bump is required/);
  });
});

describe("calculateNextVersion from a beta version", () => {
  it("increments the beta number on the locked line", () => {
    expect(calculateNextVersion("0.0.4-beta.1", "beta")).toBe("0.0.4-beta.2");
  });

  it("promotes a bare beta suffix to beta.1", () => {
    expect(calculateNextVersion("0.0.4-beta", "beta")).toBe("0.0.4-beta.1");
  });

  it("graduates to the same x.y.z on latest", () => {
    expect(calculateNextVersion("0.0.4-beta.1", "latest")).toBe("0.0.4");
  });

  it("ignores bump while locked on a beta line", () => {
    expect(calculateNextVersion("0.0.4-beta.1", "beta", "minor")).toBe("0.0.4-beta.2");
    expect(calculateNextVersion("0.0.4-beta.1", "latest", "major")).toBe("0.0.4");
  });
});
