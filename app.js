(function () {
  "use strict";

  var EMAIL = "tidehyc3234@163.com";

  /* ---------- Parse Single Source of Truth (window.OSS_DATA) ---------- */
  function loadOssData() {
    var raw = window.OSS_DATA;
    var repos = (raw && Array.isArray(raw.repos)) ? raw.repos : [];
    var sortedRepos = repos
      .map(function (repo, idx) {
        var prs = (repo.prs || []).slice().sort(function (a, b) {
          if (a.mergedAt !== b.mergedAt) return a.mergedAt < b.mergedAt ? 1 : -1;
          return b.number - a.number;
        });
        return {
          id: repo.id,
          repo: repo.repo,
          shortName: repo.shortName,
          url: repo.url,
          stars: repo.stars,
          prs: prs,
          _idx: idx,
          _latest: prs.length ? prs[0].mergedAt : ""
        };
      })
      .sort(function (a, b) {
        if (a._latest !== b._latest) return a._latest < b._latest ? 1 : -1;
        return a._idx - b._idx;
      });

    var featuredPrs = [];
    var prCount = 0;
    sortedRepos.forEach(function (repo) {
      prCount += repo.prs.length;
      repo.prs.forEach(function (pr) {
        if (pr.featured && pr.caseStudy) {
          featuredPrs.push({ repo: repo, pr: pr, key: repo.id + "#" + pr.number });
        }
      });
    });

    featuredPrs.sort(function (a, b) {
      var ao = a.pr.featuredOrder != null ? a.pr.featuredOrder : 999;
      var bo = b.pr.featuredOrder != null ? b.pr.featuredOrder : 999;
      if (ao !== bo) return ao - bo;
      if (a.pr.mergedAt !== b.pr.mergedAt) return a.pr.mergedAt < b.pr.mergedAt ? 1 : -1;
      return b.pr.number - a.pr.number;
    });

    return {
      sortedRepos: sortedRepos,
      featuredPrs: featuredPrs,
      repoCount: sortedRepos.length,
      prCount: prCount
    };
  }

  var OSS = loadOssData();

  var I18N = {
    en: {
      metaTitle: "Tide · AI Agent & Go/Rust Backend · Xiamen University",
      metaDesc: "Tide's homepage — Xiamen University undergrad building AI agent systems and Go/Rust backends, with {prs} merged fixes across {repos} upstream open-source projects.",
      avatarAlt: "Tide's GitHub avatar",
      role: "AI Agent · Go & Rust Backend",
      affiliation: "Xiamen University · Class of 2028",
      navProjects: "Projects",
      navCases: "Case Studies",
      navActivity: "Activity",
      navContact: "Contact",
      copyLabel: "Copy",
      copiedLabel: "Copied ✓",
      intro1: "I'm Tide, a Communication Engineering undergrad at Xiamen University (Class of 2028), focused on <strong>AI agent systems</strong> and <strong>Go / Rust backend engineering</strong>. I've merged {prs} bug fixes and regression tests across {repos} upstream open-source projects—including <code>openclaw/openclaw</code>, <code>Significant-Gravitas/AutoGPT</code>, and <code>go-gitea/gitea</code>. Currently seeking an <strong>AI Agent or Backend Engineering internship</strong>.",
      sumOssLbl: "Upstream OSS Projects",
      sumPrLbl: "Merged Bug Fixes",
      sumStackLbl: "Systems & Agent Harness",
      nowTitle: "Now",
      nowUpdated: "Updated Dec 2026",
      now1: "<b>Iterating on OrangeAgent</b> — pure-Rust single-binary coding agent &amp; harness, paired with its <a href=\"https://tidehyc.github.io/learn-orangeagent/\" target=\"_blank\" rel=\"noopener\">13-lesson interactive tutorial</a>.",
      now2: "<b>Contributing upstream to Go &amp; Rust infrastructure</b> — every PR starts with a local reproduction and ships with a deterministic regression test.",
      now3: "<b>Deepening cloud-native &amp; systems practice</b> while preparing for 2027 summer AI Agent / Backend Engineering internships.",
      secProjects: "Featured Projects",
      secCases: "Case Studies — Upstream Fixes",
      secActivity: "Activity",
      secContact: "Contact",
      expandAll: "Expand all ({n})",
      collapseAll: "Collapse all",
      lblProblem: "Problem",
      lblCause: "Root Cause",
      lblFix: "Fix",

      /* Archive */
      archiveTitle: "All Merged PRs",
      archiveSub: "{prs} PRs across {repos} upstream repos · grouped by repo",
      archiveExpand: "Expand archive ▾",
      archiveCollapse: "Collapse ▴",
      chipAll: "All ({n})",
      badgeFeatured: "Featured",

      /* Projects */
      oaHook: "A cache-first, single-binary Rust coding agent harness with kernel-level sandboxing.",
      oa1Name: "Prompt", oa1Sub: "plain-language task",
      oa2Name: "Agent Loop", oa2Sub: "ReAct · steerable",
      oa3Name: "Tools", oa3Sub: "read · edit · bash",
      oa4Name: "Sandbox", oa4Sub: "Landlock · Seatbelt",
      oaKpi1: "Single binary",
      oaKpi2: "Cold start (P50)",
      oaKpi3: "Cache hit rate",
      oaKpi4: "Escape tests",
      oaKpi5: "SWE-bench (23/50)",
      oaDesc: "Written in pure Rust with a model-neutral architecture supporting CLI, UDS/SSE daemon attach, and IDE ACP protocol. Append-only static-prefix context keeps prompt caching predictable, while native OS sandboxing isolates every tool invocation. Paired with a <a href=\"https://tidehyc.github.io/learn-orangeagent/\" target=\"_blank\" rel=\"noopener\">13-lesson interactive tutorial</a> contrasting its milestones against <code>codex-rs</code>.",
      feedHook: "End-to-end short-video feed backend from publish to fan-out, consumption, and notifications.",
      fn1Name: "Publish", fn1Sub: "video ingest",
      fn2Name: "Fan-out", fn2Sub: "push–pull hybrid",
      fn3Name: "Feed", fn3Sub: "cursor pagination",
      fn4Name: "Engage", fn4Sub: "likes &amp; saves",
      fn5Name: "Notify", fn5Sub: "async queue",
      feedKpi1: "Global feed (64c, P99 37.9ms)",
      feedKpi2: "Hot chart (+67% w/ local cache)",
      feedKpi3: "Deep page P50 (~page 9,950)",
      feedDesc: "Organized by <b>vertical slices</b> so each stage owns its domain cleanly; split at runtime into a monolithic API and standalone workers so async workloads never block request paths. Benchmarked on an 8-core host over 100k videos (Dec 2026).",
      taskHook: "Transactional MySQL task queue for Go — no lost jobs on commit, safe handoff on worker crash.",
      tn1Name: "Enqueue", tn1Sub: "same TX as data",
      tn2Name: "Claim", tn2Sub: "lease + fencing",
      tn3Name: "Execute", tn3Sub: "local handler",
      tn4Name: "Done", tn4Sub: "ack / DLQ",
      taskKpi1: "Same-TX enqueue integrity",
      taskKpi2: "Lease takeover after crash",
      taskKpi3: "CI + real MySQL tests",
      taskDesc: "Embeds directly into Go services so business state and task rows commit atomically. Lease claiming with <b>fencing tokens</b> rejects stale writes from partitioned workers, while exponential backoff and a dead-letter queue bound failure blast radius.",
      tagTaskQueue: "Task Queue",
      repoLink: "GitHub Repo ↗",
      tutorialLink: "Interactive Tutorial ↗",

      /* Activity */
      legendLess: "Less",
      legendMore: "More",
      statTotalLabel: "Contributions (12 mo)",
      statStreakLabel: "Longest streak",
      statMaxLabel: "Peak day",
      eventsTitle: "Recent GitHub Activity",

      /* Contact */
      contactLead: "Open to conversations about AI agents, Go / Rust systems, open source, and internship opportunities.",
      copyEmailBtn: "Copy email",
      githubBtn: "GitHub @Tidehyc ↗",
      footerLeft: "© 2026 Tide · Xiamen"
    },

    cn: {
      metaTitle: "Tide · AI Agent 与 Go/Rust 后端 · 厦门大学",
      metaDesc: "Tide 的个人主页：厦门大学在读，专注 AI Agent 系统与 Go/Rust 后端工程，已向 {repos} 个开源项目合入 {prs} 个 Bug 修复与回归测试。",
      avatarAlt: "Tide 的 GitHub 头像",
      role: "AI Agent · Go & Rust 后端",
      affiliation: "厦门大学 · 2028 届",
      navProjects: "项目",
      navCases: "案例",
      navActivity: "动态",
      navContact: "联系",
      copyLabel: "复制",
      copiedLabel: "已复制 ✓",
      intro1: "我是 Tide，厦门大学通信工程在读（2028 届），专注 <strong>AI Agent 系统</strong>与 <strong>Go / Rust 后端工程</strong>。已向 <code>openclaw/openclaw</code>、<code>Significant-Gravitas/AutoGPT</code>、<code>go-gitea/gitea</code> 等 {repos} 个开源项目合入 {prs} 个 Bug 修复与回归测试。目前正寻找 <strong>AI Agent 或后端开发实习</strong>。",
      sumOssLbl: "开源上游项目",
      sumPrLbl: "已合并 Bug 修复",
      sumStackLbl: "系统工程与 Agent",
      nowTitle: "Now · 近况",
      nowUpdated: "更新于 2026-12",
      now1: "<b>持续迭代 OrangeAgent</b>（纯 Rust 单二进制 Coding Agent &amp; Harness），同步维护 13 节交互式源码教程 <a href=\"https://tidehyc.github.io/learn-orangeagent/\" target=\"_blank\" rel=\"noopener\">learn-orangeagent</a>。",
      now2: "<b>活跃贡献 Go / Rust 开源基础设施</b>——先本地稳定复现，再交付带回归测试的修复。",
      now3: "<b>深入云原生与系统工程实践</b>，准备 2027 暑期 AI Agent / 后端开发实习。",
      secProjects: "代表项目 · Projects",
      secCases: "开源案例 · Upstream Fixes",
      secActivity: "动态 · Activity",
      secContact: "联系 · Contact",
      expandAll: "展开全部 ({n})",
      collapseAll: "收起全部",
      lblProblem: "问题",
      lblCause: "根因",
      lblFix: "修复",

      /* Archive */
      archiveTitle: "全部已合并 PR 归档",
      archiveSub: "共 {repos} 个上游项目 · {prs} 个已合并 PR",
      archiveExpand: "展开归档 ▾",
      archiveCollapse: "收起归档 ▴",
      chipAll: "全部 ({n})",
      badgeFeatured: "精选",

      /* Projects */
      oaHook: "缓存优先、内核级沙箱的纯 Rust 单二进制 Coding Agent Harness。",
      oa1Name: "提问", oa1Sub: "自然语言任务",
      oa2Name: "Agent 循环", oa2Sub: "ReAct · 可干预",
      oa3Name: "工具执行", oa3Sub: "read · edit · bash",
      oa4Name: "原生沙箱", oa4Sub: "Landlock · Seatbelt",
      oaKpi1: "单二进制 · 零依赖",
      oaKpi2: "冷启动耗时 (P50)",
      oaKpi3: "Cache 命中率",
      oaKpi4: "沙箱逃逸测试通过",
      oaKpi5: "SWE-bench Verified (23/50)",
      oaDesc: "纯 Rust 模型中立架构，支持 CLI、UDS/SSE 守护进程多端附着与 IDE ACP 协议。只追加静态前缀保障高缓存命中，原生 OS 沙箱隔离每次工具执行。配套 <a href=\"https://tidehyc.github.io/learn-orangeagent/\" target=\"_blank\" rel=\"noopener\">13 节交互式源码教程</a>，逐里程碑对照 <code>codex-rs</code> 拆解设计取舍。",
      feedHook: "覆盖发布 → 分发 → 消费 → 互动 → 通知全链路的短视频 Feed 流后端。",
      fn1Name: "发布", fn1Sub: "视频投稿入库",
      fn2Name: "分发", fn2Sub: "推拉结合策略",
      fn3Name: "消费", fn3Sub: "游标分页 Feed",
      fn4Name: "互动", fn4Sub: "点赞收藏计数",
      fn5Name: "通知", fn5Sub: "异步队列解耦",
      feedKpi1: "游客全局流 (64并发 · P99 37.9ms)",
      feedKpi2: "热榜接口 (进程内缓存 +67%)",
      feedKpi3: "万页深分页 P50 (~第 9,950 页)",
      feedDesc: "按<b>垂直切片</b>组织代码，各环节边界清晰；运行时拆分为单体 API + 独立 Worker，耗时通知走异步队列不阻塞主链路。2026-12 于 8 核机器、10 万视频数据表完成压测验证。",
      taskHook: "可嵌入 Go 服务的 MySQL 事务型持久化任务队列——提交不丢、宕机自动接管。",
      tn1Name: "入队", tn1Sub: "业务同事务提交",
      tn2Name: "租约领取", tn2Sub: "fencing token",
      tn3Name: "执行", tn3Sub: "本地 Handler",
      tn4Name: "完成", tn4Sub: "原子确认 / 死信",
      taskKpi1: "同事务入队完整率",
      taskKpi2: "宕机后租约接管耗时",
      taskKpi3: "CI + 真库集成测试",
      taskDesc: "直接嵌入现有 Go 服务，业务数据与任务行在同一 MySQL 事务提交；领取走租约 + <b>fencing token</b> 拦截旧节点迟到写回，配合指数退避与死信队列控制故障半径。",
      tagTaskQueue: "任务队列",
      repoLink: "GitHub 仓库 ↗",
      tutorialLink: "交互式教程 ↗",

      /* Activity */
      legendLess: "少",
      legendMore: "多",
      statTotalLabel: "近一年总贡献",
      statStreakLabel: "最长连续天数",
      statMaxLabel: "单日最高贡献",
      eventsTitle: "GitHub 最近动态",

      /* Contact */
      contactLead: "欢迎交流 AI Agent、Go / Rust 系统工程、开源协作或实习机会：",
      copyEmailBtn: "复制邮箱",
      githubBtn: "GitHub @Tidehyc ↗",
      footerLeft: "© 2026 Tide · 厦门"
    }
  };

  /* ---------- Language Detection & State ---------- */
  function detectLang() {
    try {
      var saved = localStorage.getItem("tide-lang");
      if (saved === "cn" || saved === "en") return saved;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return nav.indexOf("zh") === 0 ? "cn" : "en";
  }

  var LANG = detectLang();
  function t(key) {
    return (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || "";
  }
  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] != null ? String(vars[k]) : "";
    });
  }

  /* ---------- Theme State ---------- */
  function detectTheme() {
    try {
      var saved = localStorage.getItem("tide-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  var THEME = detectTheme();
  function applyTheme(theme) {
    THEME = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("tide-theme", theme); } catch (e) {}
    var btns = document.querySelectorAll("[data-theme-toggle]");
    Array.prototype.forEach.call(btns, function (btn) {
      btn.textContent = theme === "dark" ? "☀" : "☾";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  /* ---------- Case Studies & Archive State ---------- */
  var openCaseKeys = {};
  OSS.featuredPrs.forEach(function (item, idx) {
    if (idx < 2) openCaseKeys[item.key] = true;
  });

  var archiveOpen = false;
  var selectedRepo = "all";

  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtMergedDate(isoDate, lang) {
    if (lang === "cn") return "已合并 · " + isoDate;
    var parts = isoDate.split("-");
    if (parts.length !== 3) return "Merged · " + isoDate;
    var m = MONTHS_EN[parseInt(parts[1], 10) - 1] || parts[1];
    var d = parseInt(parts[2], 10);
    return "Merged · " + m + " " + d + ", " + parts[0];
  }

  function fmtPrLink(pr, lang) {
    if (pr.closes) {
      return lang === "cn"
        ? "PR #" + pr.number + "（关闭 " + pr.closes + "）↗"
        : "PR #" + pr.number + " (closes " + pr.closes + ") ↗";
    }
    if (pr.related) {
      return lang === "cn"
        ? "PR #" + pr.number + "（关联 " + pr.related + "）↗"
        : "PR #" + pr.number + " (related " + pr.related + ") ↗";
    }
    return "PR #" + pr.number + " ↗";
  }

  function fmtRepoPrCount(n, lang) {
    if (lang === "cn") return n + " 个 PR";
    return n + (n === 1 ? " PR" : " PRs");
  }

  function syncCasesToggleBtn() {
    var btn = document.getElementById("cases-toggle-all");
    if (!btn) return;
    var items = document.querySelectorAll("#case-list .case-item");
    var allOpen = items.length > 0 && Array.prototype.every.call(items, function (el) { return el.open; });
    btn.textContent = allOpen ? t("collapseAll") : fmt(t("expandAll"), { n: OSS.featuredPrs.length });
    btn.setAttribute("data-all-open", allOpen ? "1" : "0");
  }

  function renderCases() {
    var list = document.getElementById("case-list");
    if (!list) return;
    list.innerHTML = "";
    OSS.featuredPrs.forEach(function (item) {
      var repo = item.repo;
      var pr = item.pr;
      var cs = (pr.caseStudy && pr.caseStudy[LANG]) || (pr.caseStudy && pr.caseStudy.en);
      if (!cs) return;

      var details = document.createElement("details");
      details.className = "case-item";
      details.setAttribute("data-case-key", item.key);
      if (openCaseKeys[item.key]) details.open = true;

      var repoLabel = repo.repo.replace("/", " / ").toUpperCase();
      details.innerHTML =
        "<summary>" +
          "<div class=\"case-sum-main\">" +
            "<div class=\"case-meta-row\">" +
              "<span class=\"case-proj\">" + repoLabel + "</span>" +
              "<span class=\"case-star\">" + repo.stars + "★</span>" +
              "<span class=\"case-date\">" + pr.mergedAt + "</span>" +
            "</div>" +
            "<h3>" + cs.title + "</h3>" +
            "<p class=\"case-brief\">" + cs.brief + "</p>" +
          "</div>" +
          "<span class=\"case-chevron\" aria-hidden=\"true\">▾</span>" +
        "</summary>" +
        "<div class=\"case-content\">" +
          "<div class=\"case-row\"><span class=\"k\">" + t("lblProblem") + "</span><div class=\"v\">" + cs.problem + "</div></div>" +
          "<div class=\"case-row\"><span class=\"k\">" + t("lblCause") + "</span><div class=\"v\">" + cs.cause + "</div></div>" +
          "<div class=\"case-row\"><span class=\"k\">" + t("lblFix") + "</span><div class=\"v\">" + cs.fix + "</div></div>" +
          "<div class=\"case-foot\">" +
            "<span class=\"merged\">" + fmtMergedDate(pr.mergedAt, LANG) + "</span>" +
            "<a href=\"" + pr.url + "\" target=\"_blank\" rel=\"noopener\">" + fmtPrLink(pr, LANG) + "</a>" +
          "</div>" +
        "</div>";

      details.addEventListener("toggle", function () {
        if (details.open) openCaseKeys[item.key] = true;
        else delete openCaseKeys[item.key];
        syncCasesToggleBtn();
      });

      list.appendChild(details);
    });
    syncCasesToggleBtn();
  }

  function renderArchive() {
    var titleEl = document.getElementById("archive-title");
    var subEl = document.getElementById("archive-sub");
    var toggleBtn = document.getElementById("archive-toggle");
    var chipsEl = document.getElementById("repo-chips");
    var bodyEl = document.getElementById("archive-body");
    if (!titleEl || !subEl || !toggleBtn || !chipsEl || !bodyEl) return;

    titleEl.textContent = t("archiveTitle");
    subEl.textContent = fmt(t("archiveSub"), { repos: OSS.repoCount, prs: OSS.prCount });
    toggleBtn.textContent = archiveOpen ? t("archiveCollapse") : t("archiveExpand");
    toggleBtn.setAttribute("aria-expanded", archiveOpen ? "true" : "false");

    chipsEl.innerHTML = "";
    var allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "repo-chip" + (archiveOpen && selectedRepo === "all" ? " active" : "");
    allBtn.setAttribute("role", "tab");
    allBtn.setAttribute("aria-selected", archiveOpen && selectedRepo === "all" ? "true" : "false");
    allBtn.textContent = fmt(t("chipAll"), { n: OSS.prCount });
    allBtn.addEventListener("click", function () {
      selectedRepo = "all";
      archiveOpen = true;
      renderArchive();
    });
    chipsEl.appendChild(allBtn);

    OSS.sortedRepos.forEach(function (repo) {
      var btn = document.createElement("button");
      btn.type = "button";
      var isActive = archiveOpen && selectedRepo === repo.id;
      btn.className = "repo-chip" + (isActive ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.innerHTML = repo.shortName + " <span class=\"chip-count\">×" + repo.prs.length + "</span>";
      btn.addEventListener("click", function () {
        if (archiveOpen && selectedRepo === repo.id) {
          selectedRepo = "all";
        } else {
          selectedRepo = repo.id;
          archiveOpen = true;
        }
        renderArchive();
      });
      chipsEl.appendChild(btn);
    });

    bodyEl.hidden = !archiveOpen;
    if (!archiveOpen) {
      bodyEl.innerHTML = "";
      return;
    }

    var visibleRepos = selectedRepo === "all"
      ? OSS.sortedRepos
      : OSS.sortedRepos.filter(function (r) { return r.id === selectedRepo; });

    bodyEl.innerHTML = visibleRepos.map(function (repo) {
      var repoLabel = repo.repo.replace("/", " / ").toUpperCase();
      var rows = repo.prs.map(function (pr) {
        var desc = (pr.summary && pr.summary[LANG]) || (pr.summary && pr.summary.en) || "";
        var badge = pr.featured
          ? "<span class=\"archive-pr-badge\">" + t("badgeFeatured") + "</span>"
          : "";
        return (
          "<li class=\"archive-pr-row\">" +
            "<span class=\"archive-pr-meta\">" +
              "<a class=\"archive-pr-num\" href=\"" + pr.url + "\" target=\"_blank\" rel=\"noopener\">#" + pr.number + "</a>" +
              "<span class=\"archive-pr-date\">" + pr.mergedAt + "</span>" +
            "</span>" +
            "<span class=\"archive-pr-desc\">" + desc + badge + "</span>" +
          "</li>"
        );
      }).join("");

      return (
        "<div class=\"archive-repo-group\">" +
          "<div class=\"archive-repo-head\">" +
            "<a class=\"archive-repo-name\" href=\"" + repo.url + "\" target=\"_blank\" rel=\"noopener\">" + repoLabel + "</a>" +
            "<span class=\"case-star\">" + repo.stars + "★</span>" +
            "<span class=\"archive-repo-count\">" + fmtRepoPrCount(repo.prs.length, LANG) + "</span>" +
          "</div>" +
          "<ul class=\"archive-pr-list\">" + rows + "</ul>" +
        "</div>"
      );
    }).join("");
  }

  /* ---------- Live GitHub Data ---------- */
  var contribData = null;
  var eventsData = null;

  function fmtDate(dt) {
    var m = String(dt.getMonth() + 1).padStart(2, "0");
    var dd = String(dt.getDate()).padStart(2, "0");
    return dt.getFullYear() + "-" + m + "-" + dd;
  }

  function renderContrib() {
    if (!contribData) return;
    var grid = document.getElementById("contrib-grid");
    grid.innerHTML = "";
    var todayStr = fmtDate(new Date());
    var cur = new Date(contribData.start);
    while (cur <= contribData.end) {
      var key = fmtDate(cur);
      var cell = document.createElement("i");
      var d = contribData.byDate[key];
      if (d && key <= todayStr) {
        var lv = Math.max(0, Math.min(4, d.level || 0));
        if (lv > 0) cell.className = "l" + lv;
        cell.title = LANG === "cn"
          ? key + " · " + d.count + " 次贡献"
          : key + " · " + d.count + (d.count === 1 ? " contribution" : " contributions");
      }
      grid.appendChild(cell);
      cur.setDate(cur.getDate() + 1);
    }
    document.getElementById("stat-total").textContent = contribData.total;
    document.getElementById("stat-streak").textContent = LANG === "cn"
      ? contribData.streak + " 天"
      : contribData.streak + (contribData.streak === 1 ? " day" : " days");
    document.getElementById("stat-max").textContent = contribData.maxDay;
    document.getElementById("activity-wrap").hidden = false;
    var gridScroll = document.querySelector("#activity-wrap .grid-scroll");
    if (gridScroll) {
      requestAnimationFrame(function () {
        gridScroll.scrollLeft = gridScroll.scrollWidth;
      });
    }
  }

  function relTime(iso) {
    var diff = Date.now() - new Date(iso).getTime();
    var min = Math.floor(diff / 60000);
    var cn = LANG === "cn";
    if (min < 1) return cn ? "刚刚" : "just now";
    if (min < 60) return cn ? min + " 分钟前" : min + "m ago";
    var h = Math.floor(min / 60);
    if (h < 24) return cn ? h + " 小时前" : h + "h ago";
    var d = Math.floor(h / 24);
    if (d < 30) return cn ? d + " 天前" : d + "d ago";
    var m = Math.floor(d / 30);
    if (m < 12) return cn ? m + " 个月前" : m + "mo ago";
    return cn ? Math.floor(m / 12) + " 年前" : Math.floor(m / 12) + "y ago";
  }

  function evText(ev) {
    var repo = ev.repo && ev.repo.name;
    if (!repo) return null;
    var cn = LANG === "cn";
    if (ev.type === "PushEvent") {
      var n = (ev.payload.commits || []).length || 1;
      return cn
        ? "向 <b>" + repo + "</b> 推送了 " + n + " 个提交"
        : "Pushed " + n + (n === 1 ? " commit" : " commits") + " to <b>" + repo + "</b>";
    }
    if (ev.type === "PullRequestEvent") {
      var merged = ev.payload.pull_request && ev.payload.pull_request.merged;
      var act = ev.payload.action;
      if (cn) {
        var verb = (merged || act === "merged") ? "合并" : act === "opened" ? "打开" : act === "closed" ? "关闭" : act;
        return verb + "了 <b>" + repo + "</b> 的 PR #" + ev.payload.number;
      }
      var verbEn = (merged || act === "merged") ? "Merged" : act === "opened" ? "Opened" : act === "closed" ? "Closed" : (act ? act.charAt(0).toUpperCase() + act.slice(1) : "Updated");
      return verbEn + " PR #" + ev.payload.number + " in <b>" + repo + "</b>";
    }
    if (ev.type === "IssuesEvent") {
      var opened = ev.payload.action === "opened";
      if (cn) return "在 <b>" + repo + "</b> " + (opened ? "打开了" : "更新了") + " issue #" + ev.payload.issue.number;
      return (opened ? "Opened" : "Updated") + " issue #" + ev.payload.issue.number + " in <b>" + repo + "</b>";
    }
    if (ev.type === "CreateEvent" && ev.payload.ref_type === "repository") {
      return cn ? "创建了仓库 <b>" + repo + "</b>" : "Created repository <b>" + repo + "</b>";
    }
    return null;
  }

  function renderEvents() {
    if (!eventsData) return;
    var sorted = eventsData.slice().sort(function (a, b) {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    var merged = [];
    for (var i = 0; i < sorted.length; i++) {
      var ev = sorted[i];
      var repo = ev.repo && ev.repo.name;
      if (!repo) continue;
      if (ev.type === "PushEvent" && merged.length && merged[merged.length - 1].type === "PushEvent" && merged[merged.length - 1].repo.name === repo) {
        var prev = merged[merged.length - 1];
        var addN = (ev.payload.commits || []).length || 1;
        prev._count = (prev._count || (prev.payload.commits || []).length || 1) + addN;
        continue;
      }
      var copy = Object.assign({}, ev);
      if (ev.type === "PushEvent") copy._count = (ev.payload.commits || []).length || 1;
      merged.push(copy);
    }
    var items = [];
    for (var j = 0; j < merged.length && items.length < 5; j++) {
      var m = merged[j];
      var txt = m.type === "PushEvent"
        ? (LANG === "cn"
            ? "向 <b>" + m.repo.name + "</b> 推送了 " + m._count + " 个提交"
            : "Pushed " + m._count + (m._count === 1 ? " commit" : " commits") + " to <b>" + m.repo.name + "</b>")
        : evText(m);
      if (txt) items.push("<li>" + relTime(m.created_at) + " · " + txt + "</li>");
    }
    if (!items.length) return;
    document.getElementById("events-list").innerHTML = items.join("");
    document.getElementById("events").hidden = false;
  }

  /* ---------- Apply Language ---------- */
  function applyLang(lang) {
    LANG = lang;
    try { localStorage.setItem("tide-lang", lang); } catch (e) {}
    document.documentElement.lang = lang === "cn" ? "zh-CN" : "en";
    document.title = t("metaTitle");
    var md = document.getElementById("metaDesc");
    if (md) md.setAttribute("content", fmt(t("metaDesc"), { prs: OSS.prCount, repos: OSS.repoCount }));

    var nodes = document.querySelectorAll("[data-i18n]");
    Array.prototype.forEach.call(nodes, function (el) {
      var key = el.getAttribute("data-i18n");
      var v = t(key);
      if (!v) return;
      if (key === "intro1") v = fmt(v, { prs: OSS.prCount, repos: OSS.repoCount });
      el.innerHTML = v;
    });

    var sumOss = document.getElementById("sum-oss-count");
    var sumPr = document.getElementById("sum-pr-count");
    if (sumOss) sumOss.textContent = String(OSS.repoCount);
    if (sumPr) sumPr.textContent = String(OSS.prCount);

    var av = document.getElementById("avatarImg");
    if (av) av.alt = t("avatarAlt");

    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang-btn") === lang);
    });
    renderCases();
    renderArchive();
    renderContrib();
    renderEvents();
  }

  /* ---------- Event Wiring ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang-btn"));
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-theme-toggle]"), function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(THEME === "dark" ? "light" : "dark");
    });
  });

  var casesBtn = document.getElementById("cases-toggle-all");
  if (casesBtn) {
    casesBtn.addEventListener("click", function () {
      var openTarget = casesBtn.getAttribute("data-all-open") !== "1";
      Array.prototype.forEach.call(document.querySelectorAll("#case-list .case-item"), function (el) {
        el.open = openTarget;
        var key = el.getAttribute("data-case-key");
        if (key) {
          if (openTarget) openCaseKeys[key] = true;
          else delete openCaseKeys[key];
        }
      });
      syncCasesToggleBtn();
    });
  }

  var archiveToggleBtn = document.getElementById("archive-toggle");
  if (archiveToggleBtn) {
    archiveToggleBtn.addEventListener("click", function () {
      archiveOpen = !archiveOpen;
      renderArchive();
    });
  }

  /* Copy Email with Fallback */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      resolve();
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy-email]"), function (btn) {
    btn.addEventListener("click", function () {
      copyText(EMAIL).then(function () {
        var labelEl = btn.querySelector("[data-copy-label]") || btn;
        btn.classList.add("copied");
        labelEl.textContent = t("copiedLabel");
        setTimeout(function () {
          btn.classList.remove("copied");
          labelEl.textContent = btn.hasAttribute("data-copy-mini") ? t("copyLabel") : t("copyEmailBtn");
        }, 1600);
      });
    });
  });

  /* Scroll Spy (deterministic single-active) */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#sidenav a"));
  var navMap = {};
  navLinks.forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  var spyIds = ["projects", "cases", "activity", "contact"];
  var spyRaf = null;
  function updateScrollSpy() {
    spyRaf = null;
    var activeId = null;
    if (window.scrollY >= 100) {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        activeId = "contact";
      } else {
        var threshold = window.innerHeight * 0.35;
        for (var i = 0; i < spyIds.length; i++) {
          var el = document.getElementById(spyIds[i]);
          if (el && el.getBoundingClientRect().top <= threshold) {
            activeId = spyIds[i];
          }
        }
      }
    }
    navLinks.forEach(function (a) { a.classList.remove("active"); });
    if (activeId && navMap[activeId]) navMap[activeId].classList.add("active");
  }
  window.addEventListener("scroll", function () {
    if (spyRaf == null) spyRaf = requestAnimationFrame(updateScrollSpy);
  }, { passive: true });
  updateScrollSpy();

  /* Initial Render */
  applyTheme(THEME);
  applyLang(LANG);

  /* Live GitHub Contributions */
  fetch("https://github-contributions-api.jogruber.de/v4/Tidehyc")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var all = (data && data.contributions) || [];
      if (!all.length) return;
      all.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      var win = all.slice(-364);
      if (!win.length) return;
      var total = 0, maxDay = 0, streak = 0, run = 0, byDate = {};
      win.forEach(function (d) {
        byDate[d.date] = d;
        total += d.count;
        if (d.count > maxDay) maxDay = d.count;
        if (d.count > 0) { run++; if (run > streak) streak = run; }
        else run = 0;
      });
      var last = new Date(win[win.length - 1].date + "T00:00:00");
      var end = new Date(last); end.setDate(end.getDate() + (6 - end.getDay()));
      var start = new Date(end); start.setDate(start.getDate() - (52 * 7 - 1));
      contribData = { byDate: byDate, total: total, maxDay: maxDay, streak: streak, start: start, end: end };
      renderContrib();
    })
    .catch(function () {});

  /* Live GitHub Public Events */
  fetch("https://api.github.com/users/Tidehyc/events/public?per_page=30")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (events) {
      eventsData = events;
      renderEvents();
    })
    .catch(function () {});
})();
