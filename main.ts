import { mkdirSync, writeFileSync } from "node:fs";

// The joke is assembled from its three beats so each concrete Monday
// detail lands in order: inbox, deploy, stand-up. The final beat is the
// twist — the avatar, not the agent, is the one that quits.
const BEATS: string[] = [
  "I opened Monday with 400 unread emails",
  "a deploy stuck at 99%",
  "and a stand-up so long my avatar filed for retirement",
];

const LINE = BEATS.join(", ") + ".";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
