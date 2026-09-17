import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { die } from "./log";
import { calculateNextVersion, parseVersion, type Bump, type Channel, type DistTag } from "./version";

export type PublishPlan = {
  channel: Channel;
  bump?: Bump;
  distTag: DistTag;
  sourceVersion: string;
  targetVersion: string;
};

async function ask(question: string): Promise<string> {
  const rl = readline.createInterface({ input, output });

  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

function parseChannel(choice: string): Channel {
  switch (choice) {
    case "1":
    case "beta":
      return "beta";
    case "2":
    case "latest":
      return "latest";
    default:
      die(`Invalid publish channel: ${choice}`);
  }
}

function parseBump(choice: string): Bump {
  switch (choice) {
    case "1":
    case "patch":
      return "patch";
    case "2":
    case "minor":
      return "minor";
    case "3":
    case "major":
      return "major";
    default:
      die(`Invalid version bump: ${choice}`);
  }
}

export async function selectPublishPlan(sourceVersion: string): Promise<PublishPlan> {
  const parsed = parseVersion(sourceVersion);

  console.log(`当前版本: ${sourceVersion}`);
  console.log();
  console.log("请选择发布通道：");
  console.log("  1) beta    -> 预发布，npm publish --tag beta");
  console.log("  2) latest  -> 正式版，npm publish --tag latest");
  const channel = parseChannel(await ask("输入 1/2 或 beta/latest: "));

  let bump: Bump | undefined;

  if (!parsed.isBeta) {
    console.log();
    console.log("请选择版本增量：");
    console.log("  1) patch");
    console.log("  2) minor");
    console.log("  3) major");
    bump = parseBump(await ask("输入 1/2/3 或 patch/minor/major: "));
  }

  return {
    channel,
    bump,
    distTag: channel,
    sourceVersion,
    targetVersion: calculateNextVersion(sourceVersion, channel, bump),
  };
}
