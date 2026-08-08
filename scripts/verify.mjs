import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const required = [
  "AGENTS.md",
  "DESIGN.md",
  ".env.example",
  ".gitignore",
  "src/App.tsx",
  "src/supabase.ts",
  "src/vite-env.d.ts",
  "tailwind.config.ts",
  "public/images/README.md",
  "docs/SPEC.md",
  "docs/AI_TEAM_CHECKLIST.md",
  "docs/CONNECT_SUPABASE.md",
  "supabase/migrations/202608030001_create_entries.sql",
  ".cursor/skills/verify-before-done/SKILL.md",
];

const failures = [];
for (const relative of required) {
  if (!fs.existsSync(path.join(root, relative))) failures.push(`필수 파일 없음: ${relative}`);
}

const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
if (!gitignore.split(/\r?\n/).includes(".env.local")) {
  failures.push(".gitignore에 .env.local이 없음");
}

if (failures.length) {
  console.error("사전 검사 실패");
  failures.forEach((item) => console.error(`- ${item}`));
  process.exit(1);
}

const command = process.platform === "win32" ? process.env.ComSpec : "npm";
const args = process.platform === "win32"
  ? ["/d", "/s", "/c", "npm.cmd run build"]
  : ["run", "build"];
const build = spawnSync(command, args, { cwd: root, stdio: "inherit" });
if (build.error) console.error(build.error.message);
if (build.status !== 0) process.exit(build.status ?? 1);

console.log("검증 통과: 필수 파일과 프로덕션 빌드");
