#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JSON_PATH = path.resolve(__dirname, "../data/contributions.json");
const JS_OUT_PATH = path.resolve(__dirname, "../data/contributions.js");

function parseArgs(argv) {
  let readmePath = path.resolve(__dirname, "../../Tidehyc/README.md");
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--readme" && argv[i + 1]) {
      readmePath = path.resolve(process.cwd(), argv[i + 1]);
      i++;
    }
  }
  return { readmePath };
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`Validation failed: ${msg}`);
  }
}

function validateData(data) {
  assert(data && Array.isArray(data.repos) && data.repos.length > 0, "repos must be a non-empty array");
  const seenIds = new Set();
  for (const repo of data.repos) {
    for (const field of ["id", "repo", "shortName", "url", "stars"]) {
      assert(typeof repo[field] === "string" && repo[field].trim() !== "", `repo missing ${field}`);
    }
    assert(!seenIds.has(repo.id), `duplicate repo id: ${repo.id}`);
    seenIds.add(repo.id);
    assert(Array.isArray(repo.prs) && repo.prs.length > 0, `repo ${repo.id} must have non-empty prs[]`);

    const seenPrs = new Set();
    for (const pr of repo.prs) {
      assert(Number.isInteger(pr.number) && pr.number > 0, `${repo.id} PR number must be positive integer`);
      assert(!seenPrs.has(pr.number), `${repo.id} duplicate PR #${pr.number}`);
      seenPrs.add(pr.number);
      assert(typeof pr.url === "string" && pr.url.startsWith("http"), `${repo.id}#${pr.number} invalid url`);
      assert(typeof pr.mergedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(pr.mergedAt), `${repo.id}#${pr.number} mergedAt must be YYYY-MM-DD`);
      assert(pr.summary && typeof pr.summary.en === "string" && typeof pr.summary.cn === "string", `${repo.id}#${pr.number} missing summary.en/cn`);
      if (pr.featured) {
        assert(pr.caseStudy && pr.caseStudy.en && pr.caseStudy.cn, `${repo.id}#${pr.number} featured PR requires caseStudy.en and caseStudy.cn`);
        for (const lang of ["en", "cn"]) {
          for (const f of ["title", "brief", "problem", "cause", "fix"]) {
            assert(typeof pr.caseStudy[lang][f] === "string" && pr.caseStudy[lang][f].trim() !== "", `${repo.id}#${pr.number} caseStudy.${lang}.${f} required`);
          }
        }
      }
    }
  }
}

function htmlCodeToMarkdown(str) {
  return String(str).replace(/<\/?code>/g, "`");
}

function sortData(repos) {
  const sortedRepos = repos
    .map((repo, idx) => {
      const prs = [...repo.prs].sort((a, b) => {
        if (a.mergedAt !== b.mergedAt) return a.mergedAt < b.mergedAt ? 1 : -1;
        return b.number - a.number;
      });
      return { ...repo, prs, _idx: idx, _latest: prs[0].mergedAt };
    })
    .sort((a, b) => {
      if (a._latest !== b._latest) return a._latest < b._latest ? 1 : -1;
      return a._idx - b._idx;
    })
    .map(({ _idx, _latest, ...rest }) => rest);

  const featured = [];
  for (const repo of sortedRepos) {
    for (const pr of repo.prs) {
      if (pr.featured) {
        featured.push({ repo, pr });
      }
    }
  }
  featured.sort((a, b) => {
    const ao = a.pr.featuredOrder ?? 999;
    const bo = b.pr.featuredOrder ?? 999;
    if (ao !== bo) return ao - bo;
    if (a.pr.mergedAt !== b.pr.mergedAt) return a.pr.mergedAt < b.pr.mergedAt ? 1 : -1;
    return b.pr.number - a.pr.number;
  });

  const prCount = sortedRepos.reduce((sum, r) => sum + r.prs.length, 0);
  return { sortedRepos, featured, repoCount: sortedRepos.length, prCount };
}

function buildReadmeBlock({ sortedRepos, featured, repoCount, prCount }) {
  const lines = [
    "<!-- OSS:START -->",
    "",
    `> 已向 **${repoCount} 个**上游开源项目合入 **${prCount} 个** Bug 修复与回归测试 —— 下表展示精选 **${featured.length} 项**代表修复，完整列表见下方按仓库分组归档。`,
    "",
    "| 项目 | 核心修复与测试 | PR |",
    "| :--- | :--- | :--- |"
  ];

  for (const { repo, pr } of featured) {
    const badge = `https://img.shields.io/github/stars/${repo.repo}?style=flat-square&label=&color=1F2937&logo=github`;
    const desc = pr.readme ? pr.readme : htmlCodeToMarkdown(pr.summary.cn);
    lines.push(
      `| **[${repo.repo}](${repo.url})**<br><a href="${repo.url}/stargazers"><img alt="Stars" src="${badge}"></a> | ${desc} | [#${pr.number}](${pr.url}) |`
    );
  }

  lines.push("");
  lines.push("<details>");
  lines.push(`<summary><b>查看全部 ${prCount} 个已合并 PR（按仓库分组 · 共 ${repoCount} 个项目）</b> —— 点击展开</summary>`);
  lines.push("");
  lines.push("<br>");
  lines.push("");

  for (const repo of sortedRepos) {
    const unit = repo.prs.length > 1 ? "PRs" : "PR";
    lines.push(`- **[${repo.repo}](${repo.url})**（\`${repo.stars}★\` · ${repo.prs.length} ${unit}）`);
    for (const pr of repo.prs) {
      const text = pr.readmeArchive ? pr.readmeArchive : htmlCodeToMarkdown(pr.summary.cn);
      const tag = pr.featured ? " `精选`" : "";
      lines.push(`  - [#${pr.number}](${pr.url}) \`${pr.mergedAt}\` — ${text}${tag}`);
    }
  }

  lines.push("");
  lines.push("</details>");
  lines.push("");
  lines.push("<!-- OSS:END -->");
  return lines.join("\n");
}

async function main() {
  const { readmePath } = parseArgs(process.argv.slice(2));
  const raw = await readFile(JSON_PATH, "utf8");
  const data = JSON.parse(raw);
  validateData(data);

  const jsContent =
    "// Auto-generated from data/contributions.json by scripts/sync-oss.mjs. Do not edit directly.\n" +
    `window.OSS_DATA = ${JSON.stringify(data, null, 2)};\n`;
  await writeFile(JS_OUT_PATH, jsContent, "utf8");

  const sorted = sortData(data.repos);
  const block = buildReadmeBlock(sorted);
  const readme = await readFile(readmePath, "utf8");
  const startMarker = "<!-- OSS:START -->";
  const endMarker = "<!-- OSS:END -->";
  const startIdx = readme.indexOf(startMarker);
  const endIdx = readme.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(
      `Missing ${startMarker} / ${endMarker} markers in ${readmePath}. Wrap the Open Source section body with both markers before running sync-oss.mjs.`
    );
  }

  const nextReadme =
    readme.slice(0, startIdx) + block + readme.slice(endIdx + endMarker.length);
  await writeFile(readmePath, nextReadme, "utf8");

  console.log(
    `Synced ${sorted.repoCount} repos / ${sorted.prCount} PRs (${sorted.featured.length} featured) -> data/contributions.js & ${path.basename(readmePath)}`
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
