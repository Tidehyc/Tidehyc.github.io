(function () {
  "use strict";

  var EMAIL = "tidehyc3234@163.com";

  var I18N = {
    en: {
      metaTitle: "Tide · AI Agent & Go/Rust Backend · Xiamen University",
      metaDesc: "Tide's homepage — Xiamen University undergrad building AI agent systems and Go/Rust backends, with 21 merged fixes across 12 upstream open-source projects.",
      avatarAlt: "Tide's GitHub avatar",
      role: "AI Agent · Go & Rust Backend",
      affiliation: "Xiamen University · Class of 2028",
      navProjects: "Projects",
      navCases: "Case Studies",
      navActivity: "Activity",
      navContact: "Contact",
      copyLabel: "Copy",
      copiedLabel: "Copied ✓",
      intro1: "I'm Tide, a Communication Engineering undergrad at Xiamen University (Class of 2028), focused on <strong>AI agent systems</strong> and <strong>Go / Rust backend engineering</strong>. I've merged 21 bug fixes and regression tests across 12 upstream open-source projects—including <code>openclaw/openclaw</code>, <code>Significant-Gravitas/AutoGPT</code>, and <code>go-gitea/gitea</code>. Currently seeking an <strong>AI Agent or Backend Engineering internship</strong>.",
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
      secActivity: "News & Activity",
      secContact: "Contact",
      expandAll: "Expand all (9)",
      collapseAll: "Collapse all",
      lblProblem: "Problem",
      lblCause: "Root Cause",
      lblFix: "Fix",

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

      /* Case Studies (Reverse-chronological: 7 -> 6 -> 5 -> 4 -> 1 -> 2 -> 3) */
      c9t: "An unknown initdata digest algorithm panicked the Go runtime",
      c9b: "Returned an unsupported-algorithm error instead of writing through a nil hash.",
      c9p: "An OCI <code>initdata</code> annotation with an unknown or empty digest algorithm crashed <code>addHypervisorInitdataOverrides</code> instead of returning an error.",
      c9q: "The algorithm switch handled only <code>sha256</code>, <code>sha384</code>, and <code>sha512</code> with no <code>default</code> branch, leaving the hash nil before <code>h.Write()</code>.",
      c9r: "Added a <code>default</code> branch that returns an unsupported-algorithm error before modifying hypervisor config, matching the Rust side, with regression tests for <code>md5</code> and the empty algorithm.",
      merged9: "Merged · Dec 22, 2026",
      prLink9: "PR #14737 (related #14703) ↗",

      c8t: "Antigravity startup errors sent chat users setup instructions they could not use",
      c8b: "Split the short user-facing message from full desktop diagnostics.",
      c8p: "When Antigravity failed to start, Telegram and other chat users received desktop setup instructions they could not act on from chat.",
      c8q: "The contained public failure text reused the full diagnostic message instead of an audience-specific short message.",
      c8r: "Gave chat users a short actionable message while keeping complete diagnostics in the internal and desktop messages, with focused regression tests.",
      merged8: "Merged · Dec 22, 2026",
      prLink8: "PR #229242 (closes #229151) ↗",

      c7t: "A late subscriptions/listen could hang ServerSession.Close forever",
      c7b: "Closed a race window between Close() snapshot and listen registration under ss.mu.",
      c7p: "In the official MCP Go SDK, <code>ServerSession.Close</code> snapshots and clears <code>listenIDs</code> under <code>ss.mu</code> and cancels them—but a <code>subscriptions/listen</code> arriving right after the snapshot registers itself and is never cancelled. Its handler parks on <code>ctx.Done</code> while <code>conn.Close</code> waits for in-flight requests to drain, hanging Close forever.",
      c7q: "Registration and the Close snapshot were not mutually exclusive: nothing stopped a late listen from entering <code>listenIDs</code> between the snapshot and drain, leaving it orphaned with no canceller.",
      c7r: "Set a <code>closing</code> flag inside the same critical section that snapshots <code>listenIDs</code>, and check it under the same mutex before registering. Late listens now fail fast with <code>ErrConnClosing</code> while preserving graceful shutdown for other requests; verified with a deterministic blocking regression test under <code>-race</code>.",
      merged7: "Merged · Dec 7, 2026",
      prLink7: "PR #1572 (closes #1568) ↗",

      c6t: "A stray Upgrade header could hijack any plain GET route and leak FDs",
      c6b: "Restricted WebSocket upgrade middleware to marked routes and switched hub keys to server UUIDs.",
      c6p: "In <code>gofr</code>, any request with an <code>Upgrade: websocket</code> header was upgraded—even on plain routes with no WebSocket handler. Because <code>CloseConnection</code> only runs inside <code>App.WebSocket</code> handlers, 500 stray upgrade requests leaked process file descriptors from 6 to 506 until the server stopped serving.",
      c6q: "<code>WSHandlerUpgrade</code> wrapped every route and upgraded purely on the HTTP header without checking whether the route was registered as WebSocket, leaving hijacked connections with no owner or cleanup path.",
      c6r: "After reviewer feedback flagged changing <code>Router.Add</code> as a breaking change, moved route marking into server setup (<code>routemark.MarkWebSocket</code>) so middleware only upgrades marked routes, and replaced client-supplied hub keys with server-generated UUIDs. Verified under both default and <code>GOFR_ROUTER=trie</code>.",
      merged6: "Merged · Dec 3, 2026",
      prLink6: "PR #4662 (closes #4635) ↗",

      c5t: "Close() couldn't interrupt a blocked JetStream Object Store read",
      c5b: "Moved blocking net.Conn.Read outside the object mutex so Close() no longer deadlocks.",
      c5p: "In <code>nats.go</code>'s JetStream Object Store, calling <code>Close()</code> on an object result could hang until timeout because <code>objResult.Read</code> held the object lock across a blocking network read.",
      c5q: "<code>Read</code> acquired the mutex before invoking blocking <code>net.Conn.Read</code>. <code>Close()</code>, <code>Info()</code>, <code>Error()</code>, and internal error paths all queued on the same lock, preventing cancellation from interrupting the blocked read.",
      c5r: "Snapshot reader, context, and digest state under the lock, perform the blocking read outside the lock, then re-lock to update state and propagate errors. Added integration regression tests that reliably blocked for the full 2s timeout on old code and pass cleanly after the fix.",
      merged5: "Merged · Dec 2, 2026",
      prLink5: "PR #2278 (closes #2273) ↗",

      c4t: "ST_GeomFromGeoJSON panicked on NULL SRID instead of returning NULL",
      c4b: "Added early SQL NULL short-circuit matching MySQL semantics; merged over a parallel maintainer PR.",
      c4p: "In Dolt's SQL engine (<code>go-mysql-server</code>), calling <code>ST_GeomFromGeoJSON</code> with a <code>NULL</code> SRID panicked the server instead of returning SQL <code>NULL</code> like MySQL.",
      c4q: "The SRID argument entered <code>geojson.go</code> without a NULL guard, dereferencing it as a concrete integer instead of short-circuiting to SQL <code>NULL</code>.",
      c4r: "Returned <code>NULL</code> early when SRID is <code>NULL</code> to match MySQL semantics, backed by a failing-first regression test. Merged as-is, superseding a parallel fix opened by a maintainer.",
      merged4: "Merged · Nov 24, 2026",
      prLink4: "PR #4207 (closes dolt#12600) ↗",

      c1t: "False “pool exhausted” right after connection re-authentication",
      c1b: "Added a single non-blocking idle recheck at MaxActiveConns before dialing or failing.",
      c1p: "With <code>MaxActiveConns=1</code>, a connection that just finished re-authenticating was already idle, yet the very next command failed with <code>connection pool exhausted</code> (~51/1,000 runs under <code>-race</code>).",
      c1q: "<code>getConn</code> skipped the re-authenticating connection during <code>popIdle</code> while it was marked <code>InUse</code>. By the time capacity check ran, it had returned to <code>Idle</code>, but the check still judged the pool full and hit the dial cap.",
      c1r: "At the capacity limit, perform one immediate idle-list recheck before dialing or erroring—zero added wait time, preserving <code>PoolTimeout</code> and <code>TryGet</code> non-blocking semantics. Strengthened regression test to 200 rapid credential rotations with concurrent PINGs.",
      merged1: "Merged · Nov 18, 2026",
      prLink1: "PR #4333 (closes #4332) ↗",

      c2t: "Optional remote includes errored out offline when uncached",
      c2b: "Moved optional offline cache check earlier into reader.go without swallowing nested required errors.",
      c2p: "Marking a remote include <code>optional: true</code> in a Taskfile still failed with exit code 106 under <code>--offline</code> when no local cache existed.",
      c2q: "<code>include.Optional</code> was checked in <code>NewNode</code> during graph construction, whereas offline cache lookup happened later in <code>Node.Read()</code>, decoupling the guard from the failure site.",
      c2r: "Moved the check into <code>include()</code> in <code>reader.go</code> to probe local cache first and skip uncached optional remote nodes offline, while preserving errors from nested non-optional includes. Covered direct and nested cases in unit tests.",
      merged2: "Merged · Nov 6, 2026",
      prLink2: "PR #3081 (closes #3076) ↗",

      c3t: "Reviving four TLS client tests skipped since 2019",
      c3b: "Fixed missing x509 SANs, opt-in EnableHTTPFallback, and wildcard binds; verified 20x under -race.",
      c3p: "Four TLS client tests in <code>utils/httputil</code> had been skipped since 2019, leaving TLS client paths unverified for six years.",
      c3q: "Two accumulated regressions: test certs carried only <code>CommonName</code> without SANs (rejected since Go 1.15), and a 2022 change made HTTP fallback opt-in via <code>EnableHTTPFallback</code>.",
      c3r: "Added <code>DNSNames</code> to the cert template, enabled <code>EnableHTTPFallback()</code> explicitly in the fallback test, and bound test servers to <code>127.0.0.1:0</code>. Verified locally with <code>-count=20 -race</code>.",
      merged3: "Merged · Oct 27, 2026",
      prLink3: "PR #729 (closes #230) ↗",

      /* Activity & News */
      legendLess: "Less",
      legendMore: "More",
      statTotalLabel: "Contributions (12 mo)",
      statStreakLabel: "Longest streak",
      statMaxLabel: "Peak day",
      newsMore: "Show earlier updates (5)",
      newsLess: "Show less",
      news22: "<b>Fourth PR merged into openclaw/openclaw</b> (<a href=\"https://github.com/openclaw/openclaw/pull/232745\" target=\"_blank\" rel=\"noopener\">#232745</a>): the browser sign-in card in Claude Code chats now survives a page reload instead of vanishing while the agent waits.",
      news21: "<b>Third PR merged into openclaw/openclaw</b> (<a href=\"https://github.com/openclaw/openclaw/pull/232052\" target=\"_blank\" rel=\"noopener\">#232052</a>): <code>openclaw update --json</code> now reports a real <code>confirmedAtMs</code> after a successful update and streams progress to stderr.",
      news20: "<b>Second PR merged into Significant-Gravitas/AutoGPT</b> (<a href=\"https://github.com/Significant-Gravitas/AutoGPT/pull/17902\" target=\"_blank\" rel=\"noopener\">#17902</a>): run inputs holding whole numbers outside the 64-bit range now get a clear 400 validation error naming the input instead of a 500.",
      news19: "<b>PR merged into Significant-Gravitas/AutoGPT</b> (<a href=\"https://github.com/Significant-Gravitas/AutoGPT/pull/18147\" target=\"_blank\" rel=\"noopener\">#18147</a>): tag and branch names are now percent-encoded in GitHub tree URLs so special characters no longer break the link.",
      news18: "<b>PR merged into go-gitea/gitea</b> (<a href=\"https://github.com/go-gitea/gitea/pull/41089\" target=\"_blank\" rel=\"noopener\">#41089</a>): the API now rejects whitespace-only issue, pull request and milestone titles instead of creating untitled entries.",
      news17: "<b>PR merged into mostlygeek/llama-swap</b> (<a href=\"https://github.com/mostlygeek/llama-swap/pull/1548\" target=\"_blank\" rel=\"noopener\">#1548</a>): empty Accept-Encoding headers are now deleted after filtering instead of being forwarded.",
      news16: "<b>PR merged into openclaw/openclaw</b> (<a href=\"https://github.com/openclaw/openclaw/pull/231015\" target=\"_blank\" rel=\"noopener\">#231015</a>): fixed the personal-assistant quick start so it works on an already-onboarded install.",
      news15: "<b>PR merged into kata-containers/kata-containers</b> (<a href=\"https://github.com/kata-containers/kata-containers/pull/14737\">#14737</a>): unknown or empty initdata digest algorithms now return an error instead of panicking the Go runtime.",
      news14: "<b>PR merged into openclaw/openclaw</b> (<a href=\"https://github.com/openclaw/openclaw/pull/229242\" target=\"_blank\" rel=\"noopener\">#229242</a>): stopped sending Antigravity desktop setup instructions to chat users who cannot use them.",
      news13: "<b>PR merged into nats-io/nats.go</b> (<a href=\"https://github.com/nats-io/nats.go/pull/2313\" target=\"_blank\" rel=\"noopener\">#2313</a>): fixed an OrderedConsumer permanently bricking after a failed Consume/Messages/Fetch start.",
      news12: "<b>Merged into dolthub/dolt</b> (<a href=\"https://github.com/dolthub/go-mysql-server/pull/4220\" target=\"_blank\" rel=\"noopener\">#4220</a>): <code>DELETE FROM db.tbl</code> without <code>WHERE</code> no longer fails with \"database not found\" when no DB is selected.",
      news11: "<b>Merged into modelcontextprotocol/go-sdk</b> (<a href=\"https://github.com/modelcontextprotocol/go-sdk/pull/1572\" target=\"_blank\" rel=\"noopener\">#1572</a>): fixed late <code>subscriptions/listen</code> race hanging <code>ServerSession.Close</code>.",
      news10: "<b>Merged into nats-io/nats.go</b> (<a href=\"https://github.com/nats-io/nats.go/pull/2282\" target=\"_blank\" rel=\"noopener\">#2282</a>): fixed headered publishes failing before first connect (v1.56.0 regression).",
      news9: "<b>Merged into gofr-dev/gofr</b> (<a href=\"https://github.com/gofr-dev/gofr/pull/4662\" target=\"_blank\" rel=\"noopener\">#4662</a>): prevented WebSocket upgrade middleware from hijacking plain GET routes and leaking FDs.",
      news8: "<b>Merged into nats-io/nats.go</b> (<a href=\"https://github.com/nats-io/nats.go/pull/2278\" target=\"_blank\" rel=\"noopener\">#2278</a>): fixed JetStream Object Store <code>Close()</code> deadlock during blocked reads.",
      news7: "<b>Started OrangeAgent</b>: pure-Rust coding agent &amp; harness built from scratch, starting with multi-provider streaming.",
      news6: "<b>Merged into dolthub/dolt</b> (<a href=\"https://github.com/dolthub/go-mysql-server/pull/4207\" target=\"_blank\" rel=\"noopener\">#4207</a>): <code>ST_GeomFromGeoJSON</code> now returns <code>NULL</code> on <code>NULL</code> SRID instead of panicking.",
      news1: "<b>Merged into redis/go-redis</b> (<a href=\"https://github.com/redis/go-redis/pull/4333\" target=\"_blank\" rel=\"noopener\">#4333</a>): fixed false pool-exhausted errors right after connection re-authentication.",
      news2: "<b>Opened PR to pingcap/tidb</b>: fixed field-type cloning in memtables.",
      news4: "<b>Merged into go-task/task</b> (<a href=\"https://github.com/go-task/task/pull/3081\" target=\"_blank\" rel=\"noopener\">#3081</a>): offline mode now skips uncached optional remote includes.",
      news5: "<b>Merged into uber/kraken</b> (<a href=\"https://github.com/uber/kraken/pull/729\" target=\"_blank\" rel=\"noopener\">#729</a>): revived four TLS client tests skipped since 2019.",
      eventsTitle: "Recent GitHub Activity",

      /* Contact */
      contactLead: "Open to conversations about AI agents, Go / Rust systems, open source, and internship opportunities.",
      copyEmailBtn: "Copy email",
      githubBtn: "GitHub @Tidehyc ↗",
      footerLeft: "© 2026 Tide · Xiamen"
    },

    cn: {
      metaTitle: "Tide · AI Agent 与 Go/Rust 后端 · 厦门大学",
      metaDesc: "Tide 的个人主页：厦门大学在读，专注 AI Agent 系统与 Go/Rust 后端工程，已向 12 个开源项目合入 21 个 Bug 修复与回归测试。",
      avatarAlt: "Tide 的 GitHub 头像",
      role: "AI Agent · Go & Rust 后端",
      affiliation: "厦门大学 · 2028 届",
      navProjects: "项目",
      navCases: "案例",
      navActivity: "动态",
      navContact: "联系",
      copyLabel: "复制",
      copiedLabel: "已复制 ✓",
      intro1: "我是 Tide，厦门大学通信工程在读（2028 届），专注 <strong>AI Agent 系统</strong>与 <strong>Go / Rust 后端工程</strong>。已向 <code>openclaw/openclaw</code>、<code>Significant-Gravitas/AutoGPT</code>、<code>go-gitea/gitea</code> 等 12 个开源项目合入 21 个 Bug 修复与回归测试。目前正寻找 <strong>AI Agent 或后端开发实习</strong>。",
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
      expandAll: "展开全部 (9)",
      collapseAll: "收起全部",
      lblProblem: "问题",
      lblCause: "根因",
      lblFix: "修复",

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

      /* Case Studies */
      c9t: "未知 initdata digest 算法让 Go runtime 直接 panic",
      c9b: "改为返回不支持算法错误，不再对 nil hash 调用 Write。",
      c9p: "OCI <code>initdata</code> 注解指定未知或空 digest 算法时，<code>addHypervisorInitdataOverrides</code> 会崩溃而非返回错误。",
      c9q: "算法 switch 只处理 <code>sha256</code>、<code>sha384</code>、<code>sha512</code> 且没有 <code>default</code> 分支，hash 保持 nil 后仍调用 <code>h.Write()</code>。",
      c9r: "补 <code>default</code> 分支，在修改 hypervisor 配置前返回不支持算法错误，与 Rust 侧行为一致，并补 <code>md5</code> 与空算法回归测试。",
      merged9: "已合并 · 2026-12-22",
      prLink9: "PR #14737（关联 #14703）↗",

      c8t: "Antigravity 启动错误向聊天用户发送无法执行的设置指令",
      c8b: "将简短的用户提示与完整桌面诊断分离。",
      c8p: "Antigravity 启动失败时，Telegram 等聊天用户会收到无法在聊天中执行的桌面设置指令。",
      c8q: "对外失败文本直接复用了完整诊断信息，没有按受众区分简短提示。",
      c8r: "聊天用户改为收到简短可执行提示，完整诊断保留在内部与桌面消息中，并补聚焦回归测试。",
      merged8: "已合并 · 2026-12-22",
      prLink8: "PR #229242（关闭 #229151）↗",

      c7t: "迟到的 subscriptions/listen 能把 ServerSession.Close 永远挂死",
      c7b: "在 ss.mu 临界区内补齐 closing 标志，消除 Close 快照与注册之间的竞态窗口。",
      c7p: "MCP 官方 Go SDK 中，<code>ServerSession.Close</code> 在 <code>ss.mu</code> 下快照并清空 <code>listenIDs</code> 后逐一取消——但快照之后到达的 <code>subscriptions/listen</code> 仍会注册进 <code>listenIDs</code> 且永不被取消。其 handler 阻塞在 <code>ctx.Done</code>，而 <code>conn.Close</code> 等待在途请求排空，导致 Close 永久挂死。",
      c7q: "注册与 Close 快照缺乏互斥状态标记，快照到排空之间的窗口无人拦截迟到 listen，注册后即成孤儿请求。",
      c7r: "在快照 <code>listenIDs</code> 的同一临界区置位 <code>closing</code> 标志，注册前在同锁下检查并直接返回 <code>ErrConnClosing</code>，同时保持其余请求的优雅停机语义。补充确定性阻塞回归测试并在 <code>-race</code> 下通过。",
      merged7: "已合并 · 2026-12-07",
      prLink7: "PR #1572（关闭 #1568）↗",

      c6t: "一个多余的 Upgrade 请求头就能劫持普通 GET 路由并耗尽文件描述符",
      c6b: "将 WebSocket 升级收敛到已标记路由，并将 hub 键改为服务端生成的 UUID。",
      c6p: "<code>gofr</code> 中携带 <code>Upgrade: websocket</code> 请求头的请求会在任意普通路由上被直接升级；由于 <code>CloseConnection</code> 仅在 <code>App.WebSocket</code> 处理器内执行，500 次普通路由升级请求即可让进程 fd 从 6 涨至 506 直到服务不可用。",
      c6q: "<code>WSHandlerUpgrade</code> 中间件挂在所有路由之前且仅凭请求头升级，未校验路由是否真正注册为 WebSocket，导致被劫持连接无归属、无清理路径。",
      c6r: "根据评审意见避免破坏 <code>Router.Add</code> 签名，改为在服务启动阶段通过 <code>routemark.MarkWebSocket</code> 标记路由，中间件仅升级已标记路由；同时将 hub 键改为服务端 UUID 防止客户端覆写。默认路由与 <code>GOFR_ROUTER=trie</code> 均通过回归测试。",
      merged6: "已合并 · 2026-12-03",
      prLink6: "PR #4662（关闭 #4635）↗",

      c5t: "阻塞中的 Object Store 读取导致 Close() 死锁",
      c5b: "将阻塞的 net.Conn.Read 移出对象互斥锁，解除 Close() 的无限等待。",
      c5p: "<code>nats.go</code> JetStream Object Store 中，<code>objResult.Read</code> 在阻塞等网络数据时持续持有对象锁，导致需要同一把锁的 <code>Close()</code> 只能一直等到超时。",
      c5q: "<code>Read</code> 加锁后直接调用阻塞的 <code>net.Conn.Read</code>，使 <code>Close()</code>、<code>Info()</code>、<code>Error()</code> 与内部错误上报全部排队死等，取消与关闭连接均无法打断读取。",
      c5r: "锁内仅快照 reader、context 与摘要状态，阻塞读取移至锁外执行，完成后再加锁更新状态并传递错误。按评审意见将确定性回归测试合入集成测试套件并合并。",
      merged5: "已合并 · 2026-12-02",
      prLink5: "PR #2278（关闭 #2273）↗",

      c4t: "ST_GeomFromGeoJSON 遇 NULL SRID 直接崩溃而非返回 NULL",
      c4b: "补齐 NULL SRID 短路返回对齐 MySQL 语义，取代维护者并行 PR 原样合入。",
      c4p: "Dolt 的 SQL 引擎（<code>go-mysql-server</code>）在 <code>ST_GeomFromGeoJSON</code> 传入 <code>NULL</code> SRID 时直接 panic，导致整条查询异常终止，与 MySQL 行为不符。",
      c4q: "<code>geojson.go</code> 转换路径未对 SRID 做空值判空，直接按具体整数解引用而触发 panic。",
      c4r: "SRID 为 <code>NULL</code> 时提前短路返回 SQL <code>NULL</code>，配先失败后通过的回归测试；维护者原样合入并关闭了并行开启的同题 PR。",
      merged4: "已合并 · 2026-11-24",
      prLink4: "PR #4207（关闭 dolt#12600）↗",

      c1t: "连接池在重新认证完成瞬间误报「池已耗尽」",
      c1b: "在 MaxActiveConns 上限处增加一次性非阻塞空闲重查，不破坏 PoolTimeout 语义。",
      c1p: "<code>MaxActiveConns=1</code> 时，刚完成重新认证的空闲连接仍会让下一条命令误报 <code>connection pool exhausted</code>（<code>-race</code> 下 1,000 次复现约命中 51 次）。",
      c1q: "<code>getConn</code> 执行 <code>popIdle</code> 时该连接正处于 <code>InUse</code> 被跳过；走到容量检查时连接虽已回到 <code>Idle</code>，但检查逻辑仍误判池满并撞上拨号上限。",
      c1r: "触及容量上限、准备拨号或报错前对空闲列表做一次性重查，若已有可用连接立即重试领取——不新增任何等待，保持 <code>PoolTimeout</code> 与 <code>TryGet</code> 非阻塞语义，并将回归测试加强至 200 次快速凭据轮换并发 PING。",
      merged1: "已合并 · 2026-11-18",
      prLink1: "PR #4333（关闭 #4332）↗",

      c2t: "离线模式下未缓存的 optional 远程 include 直接报错退出",
      c2b: "将离线可选缓存检查前移至 reader.go，同时不吞掉嵌套必填 include 的错误。",
      c2p: "Taskfile 中标为 <code>optional: true</code> 的远程 include，在 <code>--offline</code> 且无本地缓存时未跳过，而是以退出码 106 报错退出。",
      c2q: "<code>include.Optional</code> 仅在构图阶段的 <code>NewNode</code> 检查，而离线缓存读取发生在更晚的 <code>Node.Read()</code>，检查点与报错点错位。",
      c2r: "将检查前移至 <code>reader.go</code> 的 <code>include()</code>：先探查本地缓存，离线且无缓存的可选远程节点直接跳过，同时确保嵌套非 optional 节点的错误不被外层吞掉，并补齐单元测试。",
      merged2: "已合并 · 2026-11-06",
      prLink2: "PR #3081（关闭 #3076）↗",

      c3t: "修复并重新启用四个被跳过六年的 TLS 客户端测试",
      c3b: "补齐 x509 SAN、显式开启 EnableHTTPFallback 并改绑本地回环地址，-count=20 -race 全过。",
      c3p: "<code>utils/httputil</code> 里的 4 个 TLS 客户端测试自 2019 年起长期被 skip，相关链路六年缺乏自动化验证。",
      c3q: "摘掉 skip 后暴露两处历史演进回归：测试证书缺少 SAN（Go 1.15+ x509 校验直接拒绝），以及 2022 年起 HTTP 回退改为显式开启 <code>EnableHTTPFallback</code>。",
      c3r: "为测试证书模板补齐 <code>DNSNames</code>，在回退测试中显式调用 <code>EnableHTTPFallback()</code>，并将监听地址改绑 <code>127.0.0.1:0</code>；本地 <code>-count=20 -race</code> 稳定通过。",
      merged3: "已合并 · 2026-10-27",
      prLink3: "PR #729（关闭 #230）↗",

      /* Activity & News */
      legendLess: "少",
      legendMore: "多",
      statTotalLabel: "近一年总贡献",
      statStreakLabel: "最长连续天数",
      statMaxLabel: "单日最高贡献",
      newsMore: "展开更早动态 (5)",
      newsLess: "收起更早动态",
      news22: "<b>第四个 PR 合并入 openclaw/openclaw</b>（<a href=\"https://github.com/openclaw/openclaw/pull/232745\" target=\"_blank\" rel=\"noopener\">#232745</a>）：Claude Code 聊天里的浏览器登录卡刷新页面后不再消失，agent 等待期间能正常回来完成登录。",
      news21: "<b>第三个 PR 合并入 openclaw/openclaw</b>（<a href=\"https://github.com/openclaw/openclaw/pull/232052\" target=\"_blank\" rel=\"noopener\">#232052</a>）：<code>openclaw update --json</code> 更新成功后现在会返回真实的 <code>confirmedAtMs</code>，进度也改走 stderr 输出。",
      news20: "<b>第二个 PR 合并入 Significant-Gravitas/AutoGPT</b>（<a href=\"https://github.com/Significant-Gravitas/AutoGPT/pull/17902\" target=\"_blank\" rel=\"noopener\">#17902</a>）：运行输入含超出 64 位范围的整数时，现在返回带输入名的明确 400 校验错误，不再报 500。",
      news19: "<b>PR 合并入 Significant-Gravitas/AutoGPT</b>（<a href=\"https://github.com/Significant-Gravitas/AutoGPT/pull/18147\" target=\"_blank\" rel=\"noopener\">#18147</a>）：GitHub tree 链接现在会对标签/分支名做 percent-encode，特殊字符不再拼坏 URL。",
      news18: "<b>PR 合并入 go-gitea/gitea</b>（<a href=\"https://github.com/go-gitea/gitea/pull/41089\" target=\"_blank\" rel=\"noopener\">#41089</a>）：API 现在会拒绝纯空格的 issue、PR 与里程碑标题，不再创建无标题条目。",
      news17: "<b>PR 合并入 mostlygeek/llama-swap</b>（<a href=\"https://github.com/mostlygeek/llama-swap/pull/1548\" target=\"_blank\" rel=\"noopener\">#1548</a>）：Accept-Encoding 过滤后为空时删除该头，不再转发空头。",
      news16: "<b>PR 合并入 openclaw/openclaw</b>（<a href=\"https://github.com/openclaw/openclaw/pull/231015\" target=\"_blank\" rel=\"noopener\">#231015</a>）：修复个人助手快速上手，使其在已 onboard 的安装上也能跑通。",
      news15: "<b>PR 合并入 kata-containers/kata-containers</b>（<a href=\"https://github.com/kata-containers/kata-containers/pull/14737\">#14737</a>）：未知或空 initdata digest 算法改为返回错误，不再让 Go runtime panic。",
      news14: "<b>PR 合并入 openclaw/openclaw</b>（<a href=\"https://github.com/openclaw/openclaw/pull/229242\" target=\"_blank\" rel=\"noopener\">#229242</a>）：不再向聊天用户发送无法执行的 Antigravity 桌面设置指令。",
      news13: "<b>PR 合并入 nats-io/nats.go</b>（<a href=\"https://github.com/nats-io/nats.go/pull/2313\" target=\"_blank\" rel=\"noopener\">#2313</a>）：修掉 OrderedConsumer 在 Consume/Messages/Fetch 启动失败后永久锁死的问题。",
      news12: "<b>PR 合入 dolthub/dolt</b>（<a href=\"https://github.com/dolthub/go-mysql-server/pull/4220\" target=\"_blank\" rel=\"noopener\">#4220</a>）：未选库时 <code>DELETE FROM db.tbl</code> 无 <code>WHERE</code> 不再误报 database not found。",
      news11: "<b>PR 合入 modelcontextprotocol/go-sdk</b>（<a href=\"https://github.com/modelcontextprotocol/go-sdk/pull/1572\" target=\"_blank\" rel=\"noopener\">#1572</a>）：修复迟到 <code>subscriptions/listen</code> 导致 <code>ServerSession.Close</code> 永久挂死的竞态。",
      news10: "<b>PR 合入 nats-io/nats.go</b>（<a href=\"https://github.com/nats-io/nats.go/pull/2282\" target=\"_blank\" rel=\"noopener\">#2282</a>）：修复首连前带 header 请求失败的 v1.56.0 回归。",
      news9: "<b>PR 合入 gofr-dev/gofr</b>（<a href=\"https://github.com/gofr-dev/gofr/pull/4662\" target=\"_blank\" rel=\"noopener\">#4662</a>）：修复 WebSocket 升级中间件劫持普通 GET 路由并泄漏文件描述符。",
      news8: "<b>PR 合入 nats-io/nats.go</b>（<a href=\"https://github.com/nats-io/nats.go/pull/2278\" target=\"_blank\" rel=\"noopener\">#2278</a>）：修复 JetStream Object Store 读取持锁阻塞导致的 <code>Close()</code> 死锁。",
      news7: "<b>启动 OrangeAgent</b>：用纯 Rust 从零构建单二进制 Coding Agent 与 Harness。",
      news6: "<b>PR 合入 dolthub/dolt</b>（<a href=\"https://github.com/dolthub/go-mysql-server/pull/4207\" target=\"_blank\" rel=\"noopener\">#4207</a>）：<code>ST_GeomFromGeoJSON</code> 遇 <code>NULL</code> SRID 改为返回 <code>NULL</code> 不再 panic。",
      news1: "<b>PR 合入 redis/go-redis</b>（<a href=\"https://github.com/redis/go-redis/pull/4333\" target=\"_blank\" rel=\"noopener\">#4333</a>）：修复连接重新认证完成瞬间的误报池耗尽。",
      news2: "<b>向 pingcap/tidb 提交 PR</b>：修复 memtable 字段类型克隆问题。",
      news4: "<b>PR 合入 go-task/task</b>（<a href=\"https://github.com/go-task/task/pull/3081\" target=\"_blank\" rel=\"noopener\">#3081</a>）：离线模式跳过未缓存的可选远程 include。",
      news5: "<b>PR 合入 uber/kraken</b>（<a href=\"https://github.com/uber/kraken/pull/729\" target=\"_blank\" rel=\"noopener\">#729</a>）：修复并重新启用 4 个被跳过六年的 TLS 测试。",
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
      if (cn) return (merged ? "合并" : act === "opened" ? "打开" : act) + "了 <b>" + repo + "</b> 的 PR #" + ev.payload.number;
      return (merged ? "Merged" : act === "opened" ? "Opened" : act) + " PR #" + ev.payload.number + " in <b>" + repo + "</b>";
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
    var merged = [];
    for (var i = 0; i < eventsData.length; i++) {
      var ev = eventsData[i];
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

  /* ---------- Accordion & News Controls ---------- */
  var newsExpanded = false;
  function syncCasesToggleBtn() {
    var btn = document.getElementById("cases-toggle-all");
    if (!btn) return;
    var items = document.querySelectorAll(".case-item");
    var allOpen = Array.prototype.every.call(items, function (el) { return el.open; });
    btn.textContent = allOpen ? t("collapseAll") : t("expandAll");
    btn.setAttribute("data-all-open", allOpen ? "1" : "0");
  }

  function syncNewsToggleBtn() {
    var btn = document.getElementById("news-toggle");
    if (!btn) return;
    btn.textContent = newsExpanded ? t("newsLess") : t("newsMore");
  }

  /* ---------- Apply Language ---------- */
  function applyLang(lang) {
    LANG = lang;
    try { localStorage.setItem("tide-lang", lang); } catch (e) {}
    document.documentElement.lang = lang === "cn" ? "zh-CN" : "en";
    document.title = t("metaTitle");
    var md = document.getElementById("metaDesc");
    if (md) md.setAttribute("content", t("metaDesc"));
    var nodes = document.querySelectorAll("[data-i18n]");
    Array.prototype.forEach.call(nodes, function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.innerHTML = v;
    });
    var av = document.getElementById("avatarImg");
    if (av) av.alt = t("avatarAlt");

    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-btn]"), function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang-btn") === lang);
    });
    syncCasesToggleBtn();
    syncNewsToggleBtn();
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
      Array.prototype.forEach.call(document.querySelectorAll(".case-item"), function (el) {
        el.open = openTarget;
      });
      syncCasesToggleBtn();
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".case-item"), function (el) {
    el.addEventListener("toggle", syncCasesToggleBtn);
  });

  var newsBtn = document.getElementById("news-toggle");
  if (newsBtn) {
    newsBtn.addEventListener("click", function () {
      newsExpanded = !newsExpanded;
      Array.prototype.forEach.call(document.querySelectorAll(".news-extra"), function (li) {
        li.hidden = !newsExpanded;
      });
      syncNewsToggleBtn();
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

  /* Scroll Spy */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#sidenav a"));
  var navMap = {};
  navLinks.forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("active"); });
          var a = navMap[e.target.id];
          if (a) a.classList.add("active");
        }
      });
    }, { rootMargin: "-28% 0px -62% 0px" });
    ["projects", "cases", "activity", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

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
