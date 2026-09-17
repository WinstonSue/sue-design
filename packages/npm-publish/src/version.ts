export type Channel = "beta" | "latest";
export type Bump = "patch" | "minor" | "major";
export type DistTag = Channel;

export type ParsedVersion = {
  major: number;
  minor: number;
  patch: number;
  isBeta: boolean;
  betaN: number | null;
};

const VERSION_PATTERN = /^(\d+)\.(\d+)\.(\d+)(?:-beta(?:\.(\d+))?)?$/;

export function parseVersion(version: string): ParsedVersion {
  const match = VERSION_PATTERN.exec(version);

  if (!match) {
    throw new Error(
      `Unsupported version format: ${version}. Expected x.y.z, x.y.z-beta, or x.y.z-beta.N. Please update package versions before publishing.`,
    );
  }

  const isBeta = version.includes("-beta");
  const betaNumber = match[4];

  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    isBeta,
    betaN: isBeta ? (betaNumber === undefined ? 0 : Number(betaNumber)) : null,
  };
}

export function formatBaseVersion(version: ParsedVersion): string {
  return `${version.major}.${version.minor}.${version.patch}`;
}

export function calculateNextVersion(version: string, channel: Channel, bump?: Bump): string {
  const parsed = parseVersion(version);

  if (parsed.isBeta) {
    if (channel === "beta") {
      return `${formatBaseVersion(parsed)}-beta.${(parsed.betaN ?? 0) + 1}`;
    }

    return formatBaseVersion(parsed);
  }

  if (!bump) {
    throw new Error("Version bump is required when the current version is stable.");
  }

  let { major, minor, patch } = parsed;

  if (bump === "patch") {
    patch += 1;
  } else if (bump === "minor") {
    minor += 1;
    patch = 0;
  } else {
    major += 1;
    minor = 0;
    patch = 0;
  }

  const base = `${major}.${minor}.${patch}`;
  return channel === "beta" ? `${base}-beta.1` : base;
}
