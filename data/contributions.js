// Auto-generated from data/contributions.json by scripts/sync-oss.mjs. Do not edit directly.
window.OSS_DATA = {
  "repos": [
    {
      "id": "openclaw",
      "repo": "openclaw/openclaw",
      "shortName": "openclaw",
      "url": "https://github.com/openclaw/openclaw",
      "stars": "396k",
      "prs": [
        {
          "number": 231959,
          "url": "https://github.com/openclaw/openclaw/pull/231959",
          "closes": "#231949",
          "mergedAt": "2026-12-28",
          "summary": {
            "en": "Usage query suggestions on the phone layout no longer replace a completed search term after a trailing space.",
            "cn": "修复手机版 Usage 查询建议在已完成搜索词加空格后仍出现、点选会替换掉已完成词的问题"
          }
        },
        {
          "number": 232745,
          "url": "https://github.com/openclaw/openclaw/pull/232745",
          "closes": "#232730",
          "mergedAt": "2026-12-25",
          "featured": true,
          "featuredOrder": 1,
          "summary": {
            "en": "Browser sign-in card in Claude Code chats now survives a page reload instead of vanishing while the agent waits.",
            "cn": "修复 Claude Code 聊天中浏览器登录卡刷新页面后消失、agent 干等的问题"
          },
          "readme": "修复 Claude Code 聊天刷新后浏览器登录卡消失导致 Agent 干等 15 分钟的问题：新增 WeakMap 缓存的 `hasBrowserToolHistory` 检测 `mcp__openclaw__browser` 历史以触发 Gateway 恢复，并补双侧回归测试",
          "caseStudy": {
            "en": {
              "title": "Browser sign-in card vanished after reloading a Claude Code chat",
              "brief": "Switched recovery gate from tab-preview details to WeakMap-cached browser tool history detection.",
              "problem": "When an agent on Claude Code requested a website sign-in, reloading the page or opening the chat in another window made the sign-in card disappear (3/3 repro), leaving the agent waiting 15 minutes until timeout while the built-in engine kept the card.",
              "cause": "<code>ChatBrowserSignIn</code> only queried the Gateway for a pending sign-in when <code>latestBrowserTabCards</code> found a result carrying <code>details.browserTab</code>. Saved Claude Code history keeps the <code>mcp__openclaw__browser</code> call and text result but omits those tab details, so the UI skipped recovery.",
              "fix": "Added <code>WeakMap</code>-cached <code>hasBrowserToolHistory</code> in <code>browser-tab-preview.ts</code> using <code>unwrapToolCallForDisplay</code> to normalize the <code>mcp__openclaw__</code> prefix, and wired <code>ChatBrowserSignIn</code>'s <code>recover</code> gate to it—restoring reload recovery while keeping non-browser chats zero-query. Added failing-first and no-query regression tests."
            },
            "cn": {
              "title": "Claude Code 聊天刷新页面后浏览器登录卡消失、Agent 干等超时",
              "brief": "将恢复触发门控从 tab 预览详情改为 WeakMap 缓存的浏览器工具历史检测。",
              "problem": "Claude Code 会话请求用户登录网站时，刷新页面或新开窗口会导致聊天内的登录卡彻底消失（3/3 必现），Agent 在后台干等 15 分钟直至超时误判取消，而内置引擎可正常保留卡片。",
              "cause": "<code>ChatBrowserSignIn</code> 仅在 <code>latestBrowserTabCards</code> 找到带 <code>details.browserTab</code> 的结果时才向 Gateway 查询待完成登录；而保存后的 Claude Code 历史仅保留 <code>mcp__openclaw__browser</code> 调用与文本结果、不含该字段，导致前端误判未使用过浏览器而跳过恢复。",
              "fix": "在 <code>browser-tab-preview.ts</code> 新增按历史数组做 <code>WeakMap</code> 缓存的 <code>hasBrowserToolHistory</code>，复用 <code>unwrapToolCallForDisplay</code> 归一 <code>mcp__openclaw__</code> 前缀，并将 <code>ChatBrowserSignIn</code> 的 <code>recover</code> 门控切换至此——既恢复刷新后的登录卡，又保持未用浏览器会话零额外查询，并补齐先失败后通过与无查询双侧回归测试。"
            }
          }
        },
        {
          "number": 232052,
          "url": "https://github.com/openclaw/openclaw/pull/232052",
          "mergedAt": "2026-12-25",
          "featured": false,
          "summary": {
            "en": "<code>openclaw update --json</code> now reports a real <code>confirmedAtMs</code> after a successful update and streams progress to stderr.",
            "cn": "修复 <code>openclaw update --json</code> 更新成功后 <code>confirmedAtMs</code> 恒为 null 且 stderr 无进度的问题"
          }
        },
        {
          "number": 231015,
          "url": "https://github.com/openclaw/openclaw/pull/231015",
          "mergedAt": "2026-12-23",
          "featured": false,
          "summary": {
            "en": "Fixed the personal-assistant quick start so it works on an already-onboarded install.",
            "cn": "修复个人助手快速上手在已 onboard 安装上跑不通的问题（<code>channels login</code> 缺 <code>--channel</code>、minimal config 被整块替换）"
          }
        },
        {
          "number": 229242,
          "url": "https://github.com/openclaw/openclaw/pull/229242",
          "closes": "#229151",
          "mergedAt": "2026-12-22",
          "featured": false,
          "summary": {
            "en": "Stopped sending Antigravity desktop setup instructions to chat users who cannot use them.",
            "cn": "修复 Antigravity 启动错误向聊天用户发送无法执行的桌面设置指令，改为简短提示并保留完整诊断"
          },
          "readme": "修复 Antigravity 启动错误向 Telegram 等聊天用户发送无法执行的桌面设置指令，改为简短提示并保留完整诊断",
          "caseStudy": {
            "en": {
              "title": "Antigravity startup errors sent chat users setup instructions they could not use",
              "brief": "Split the short user-facing message from full desktop diagnostics.",
              "problem": "When Antigravity failed to start, Telegram and other chat users received desktop setup instructions they could not act on from chat.",
              "cause": "The contained public failure text reused the full diagnostic message instead of an audience-specific short message.",
              "fix": "Gave chat users a short actionable message while keeping complete diagnostics in the internal and desktop messages, with focused regression tests."
            },
            "cn": {
              "title": "Antigravity 启动错误向聊天用户发送无法执行的设置指令",
              "brief": "将简短的用户提示与完整桌面诊断分离。",
              "problem": "Antigravity 启动失败时，Telegram 等聊天用户会收到无法在聊天中执行的桌面设置指令。",
              "cause": "对外失败文本直接复用了完整诊断信息，没有按受众区分简短提示。",
              "fix": "聊天用户改为收到简短可执行提示，完整诊断保留在内部与桌面消息中，并补聚焦回归测试。"
            }
          }
        }
      ]
    },
    {
      "id": "autogpt",
      "repo": "Significant-Gravitas/AutoGPT",
      "shortName": "AutoGPT",
      "url": "https://github.com/Significant-Gravitas/AutoGPT",
      "stars": "188k",
      "prs": [
        {
          "number": 17902,
          "url": "https://github.com/Significant-Gravitas/AutoGPT/pull/17902",
          "mergedAt": "2026-12-25",
          "featured": false,
          "summary": {
            "en": "Run inputs holding whole numbers outside the 64-bit range now return a clear 400 validation error naming the input instead of a 500.",
            "cn": "修复运行输入含超出 64 位范围整数时返回 500 的问题，改为带输入名的 400 校验错误"
          }
        },
        {
          "number": 18147,
          "url": "https://github.com/Significant-Gravitas/AutoGPT/pull/18147",
          "mergedAt": "2026-12-24",
          "featured": false,
          "summary": {
            "en": "Percent-encoded tag and branch names in GitHub tree URLs so special characters no longer break links.",
            "cn": "修复 GitHub tree 链接未对标签/分支名做 percent-encode 导致特殊字符拼坏 URL 的问题"
          }
        }
      ]
    },
    {
      "id": "gitea",
      "repo": "go-gitea/gitea",
      "shortName": "gitea",
      "url": "https://github.com/go-gitea/gitea",
      "stars": "59.8k",
      "prs": [
        {
          "number": 41089,
          "url": "https://github.com/go-gitea/gitea/pull/41089",
          "mergedAt": "2026-12-24",
          "featured": false,
          "summary": {
            "en": "API now rejects whitespace-only issue, pull request, and milestone titles instead of creating untitled entries.",
            "cn": "修复 API 接受纯空格标题创建 issue、PR 与里程碑的问题，编辑时空标题保持原值不变"
          }
        }
      ]
    },
    {
      "id": "weknora",
      "repo": "Tencent/WeKnora",
      "shortName": "WeKnora",
      "url": "https://github.com/Tencent/WeKnora",
      "stars": "40.1k",
      "prs": [
        {
          "number": 7306,
          "url": "https://github.com/Tencent/WeKnora/pull/7306",
          "closes": "#7268",
          "mergedAt": "2026-12-28",
          "summary": {
            "en": "Batch session delete now submits the selected session IDs instead of calling delete-all, so sessions that were never loaded are no longer wiped.",
            "cn": "修复批量删除会话全选时走 delete-all 接口的问题，改为只提交当前来源已加载的选中会话 ID，未加载的会话不再被误删"
          }
        },
        {
          "number": 7281,
          "url": "https://github.com/Tencent/WeKnora/pull/7281",
          "closes": "#7245",
          "mergedAt": "2026-12-28",
          "summary": {
            "en": "Source preview now highlights every chunk loaded by <code>read_document</code> in the Markdown body, not just the first chunk.",
            "cn": "修复原文预览只高亮首个分块的问题，read_document 加载的每个分块都会在 Markdown 正文实际高亮"
          }
        }
      ]
    },
    {
      "id": "pulumi",
      "repo": "pulumi/pulumi",
      "shortName": "pulumi",
      "url": "https://github.com/pulumi/pulumi",
      "stars": "26.1k",
      "prs": [
        {
          "number": 26353,
          "url": "https://github.com/pulumi/pulumi/pull/26353",
          "closes": "#26347",
          "mergedAt": "2026-12-30",
          "summary": {
            "en": "Fixed <code>joinStore.Values()</code> iterator reuse and a concurrent-iteration data race that could crash with concurrent map writes.",
            "cn": "修复 <code>joinStore.Values()</code> 迭代器复用失效与并发迭代 data race，避免并发 map 写崩溃"
          }
        }
      ]
    },
    {
      "id": "rust-sdk",
      "repo": "modelcontextprotocol/rust-sdk",
      "shortName": "rust-sdk",
      "url": "https://github.com/modelcontextprotocol/rust-sdk",
      "stars": "4.3k",
      "prs": [
        {
          "number": 1714,
          "url": "https://github.com/modelcontextprotocol/rust-sdk/pull/1714",
          "mergedAt": "2026-12-29",
          "summary": {
            "en": "Server-cancelled subscriptions with a full notification buffer now end cleanly as <code>Cancelled</code> instead of surfacing an abrupt error and a redundant client-side cancellation.",
            "cn": "修复服务端取消订阅且通知缓冲区已满时误报 Abrupt 错误并回发多余取消通知的问题，改为以 Cancelled 干净结束"
          }
        }
      ]
    },
    {
      "id": "llama-swap",
      "repo": "mostlygeek/llama-swap",
      "shortName": "llama-swap",
      "url": "https://github.com/mostlygeek/llama-swap",
      "stars": "6.6k",
      "prs": [
        {
          "number": 1548,
          "url": "https://github.com/mostlygeek/llama-swap/pull/1548",
          "mergedAt": "2026-12-23",
          "featured": false,
          "summary": {
            "en": "Deleted empty <code>Accept-Encoding</code> headers after filtering instead of forwarding an empty header.",
            "cn": "修复 <code>Accept-Encoding</code> 过滤后为空仍保留空头的问题，改为空时删除该头"
          }
        }
      ]
    },
    {
      "id": "kata-containers",
      "repo": "kata-containers/kata-containers",
      "shortName": "kata-containers",
      "url": "https://github.com/kata-containers/kata-containers",
      "stars": "9.4k",
      "prs": [
        {
          "number": 14737,
          "url": "https://github.com/kata-containers/kata-containers/pull/14737",
          "related": "#14703",
          "mergedAt": "2026-12-22",
          "featured": false,
          "summary": {
            "en": "Unknown or empty <code>initdata</code> digest algorithms now return an error instead of panicking the Go runtime.",
            "cn": "修复 OCI <code>initdata</code> 注解指定未知或空 digest 算法时 Go runtime 空指针 panic，改为返回错误"
          },
          "caseStudy": {
            "en": {
              "title": "An unknown initdata digest algorithm panicked the Go runtime",
              "brief": "Returned an unsupported-algorithm error instead of writing through a nil hash.",
              "problem": "An OCI <code>initdata</code> annotation with an unknown or empty digest algorithm crashed <code>addHypervisorInitdataOverrides</code> instead of returning an error.",
              "cause": "The algorithm switch handled only <code>sha256</code>, <code>sha384</code>, and <code>sha512</code> with no <code>default</code> branch, leaving the hash nil before <code>h.Write()</code>.",
              "fix": "Added a <code>default</code> branch that returns an unsupported-algorithm error before modifying hypervisor config, matching the Rust side, with regression tests for <code>md5</code> and the empty algorithm."
            },
            "cn": {
              "title": "未知 initdata digest 算法让 Go runtime 直接 panic",
              "brief": "改为返回不支持算法错误，不再对 nil hash 调用 Write。",
              "problem": "OCI <code>initdata</code> 注解指定未知或空 digest 算法时，<code>addHypervisorInitdataOverrides</code> 会崩溃而非返回错误。",
              "cause": "算法 switch 只处理 <code>sha256</code>、<code>sha384</code>、<code>sha512</code> 且没有 <code>default</code> 分支，hash 保持 nil 后仍调用 <code>h.Write()</code>。",
              "fix": "补 <code>default</code> 分支，在修改 hypervisor 配置前返回不支持算法错误，与 Rust 侧行为一致，并补 <code>md5</code> 与空算法回归测试。"
            }
          }
        }
      ]
    },
    {
      "id": "nats-go",
      "repo": "nats-io/nats.go",
      "shortName": "nats.go",
      "url": "https://github.com/nats-io/nats.go",
      "stars": "6.8k",
      "prs": [
        {
          "number": 2313,
          "url": "https://github.com/nats-io/nats.go/pull/2313",
          "mergedAt": "2026-12-16",
          "featured": false,
          "summary": {
            "en": "Fixed an <code>OrderedConsumer</code> permanently bricking after a failed <code>Consume</code>/<code>Messages</code>/<code>Fetch</code> start.",
            "cn": "修复 <code>OrderedConsumer</code> 在 <code>Consume</code>/<code>Messages</code>/<code>Fetch</code> 启动失败后永久锁死的问题"
          }
        },
        {
          "number": 2282,
          "url": "https://github.com/nats-io/nats.go/pull/2282",
          "closes": "#2281",
          "mergedAt": "2026-12-03",
          "featured": false,
          "summary": {
            "en": "Fixed headered publishes failing before first connect (v1.56.0 regression).",
            "cn": "修复首连前带 header 请求失败的 v1.56.0 回归"
          }
        },
        {
          "number": 2278,
          "url": "https://github.com/nats-io/nats.go/pull/2278",
          "closes": "#2273",
          "mergedAt": "2026-12-02",
          "featured": true,
          "featuredOrder": 4,
          "summary": {
            "en": "Fixed JetStream Object Store <code>Close()</code> deadlock during blocked reads.",
            "cn": "修复 JetStream Object Store 读取持锁阻塞导致的 <code>Close()</code> 死锁"
          },
          "readme": "将阻塞 `net.Conn.Read` 移出对象锁，解除 JetStream Object Store `Close()` 死锁并补集成回归测试",
          "caseStudy": {
            "en": {
              "title": "Close() couldn't interrupt a blocked JetStream Object Store read",
              "brief": "Moved blocking net.Conn.Read outside the object mutex so Close() no longer deadlocks.",
              "problem": "In <code>nats.go</code>'s JetStream Object Store, calling <code>Close()</code> on an object result could hang until timeout because <code>objResult.Read</code> held the object lock across a blocking network read.",
              "cause": "<code>Read</code> acquired the mutex before invoking blocking <code>net.Conn.Read</code>. <code>Close()</code>, <code>Info()</code>, <code>Error()</code>, and internal error paths all queued on the same lock, preventing cancellation from interrupting the blocked read.",
              "fix": "Snapshot reader, context, and digest state under the lock, perform the blocking read outside the lock, then re-lock to update state and propagate errors. Added integration regression tests that reliably blocked for the full 2s timeout on old code and pass cleanly after the fix."
            },
            "cn": {
              "title": "阻塞中的 Object Store 读取导致 Close() 死锁",
              "brief": "将阻塞的 net.Conn.Read 移出对象互斥锁，解除 Close() 的无限等待。",
              "problem": "<code>nats.go</code> JetStream Object Store 中，<code>objResult.Read</code> 在阻塞等网络数据时持续持有对象锁，导致需要同一把锁的 <code>Close()</code> 只能一直等到超时。",
              "cause": "<code>Read</code> 加锁后直接调用阻塞的 <code>net.Conn.Read</code>，使 <code>Close()</code>、<code>Info()</code>、<code>Error()</code> 与内部错误上报全部排队死等，取消与关闭连接均无法打断读取。",
              "fix": "锁内仅快照 reader、context 与摘要状态，阻塞读取移至锁外执行，完成后再加锁更新状态并传递错误。按评审意见将确定性回归测试合入集成测试套件并合并。"
            }
          }
        }
      ]
    },
    {
      "id": "dolt",
      "repo": "dolthub/dolt",
      "shortName": "dolt",
      "url": "https://github.com/dolthub/dolt",
      "stars": "25k",
      "prs": [
        {
          "number": 4220,
          "url": "https://github.com/dolthub/go-mysql-server/pull/4220",
          "mergedAt": "2026-12-10",
          "featured": false,
          "summary": {
            "en": "<code>DELETE FROM db.tbl</code> without <code>WHERE</code> no longer fails with \"database not found\" when no DB is selected.",
            "cn": "未选库时无 <code>WHERE</code> 的 <code>DELETE FROM db.tbl</code> 不再误报 database not found"
          }
        },
        {
          "number": 4207,
          "url": "https://github.com/dolthub/go-mysql-server/pull/4207",
          "closes": "dolt#12600",
          "mergedAt": "2026-11-24",
          "featured": false,
          "summary": {
            "en": "<code>ST_GeomFromGeoJSON</code> now returns <code>NULL</code> on <code>NULL</code> SRID instead of panicking.",
            "cn": "<code>ST_GeomFromGeoJSON</code> 遇 <code>NULL</code> SRID 改为返回 <code>NULL</code> 不再 panic"
          },
          "readme": "修复 `go-mysql-server` 中 `ST_GeomFromGeoJSON` 遇 `NULL` SRID 崩溃问题，对齐 MySQL 语义（取代维护者并行 PR）",
          "caseStudy": {
            "en": {
              "title": "ST_GeomFromGeoJSON panicked on NULL SRID instead of returning NULL",
              "brief": "Added early SQL NULL short-circuit matching MySQL semantics; merged over a parallel maintainer PR.",
              "problem": "In Dolt's SQL engine (<code>go-mysql-server</code>), calling <code>ST_GeomFromGeoJSON</code> with a <code>NULL</code> SRID panicked the server instead of returning SQL <code>NULL</code> like MySQL.",
              "cause": "The SRID argument entered <code>geojson.go</code> without a NULL guard, dereferencing it as a concrete integer instead of short-circuiting to SQL <code>NULL</code>.",
              "fix": "Returned <code>NULL</code> early when SRID is <code>NULL</code> to match MySQL semantics, backed by a failing-first regression test. Merged as-is, superseding a parallel fix opened by a maintainer."
            },
            "cn": {
              "title": "ST_GeomFromGeoJSON 遇 NULL SRID 直接崩溃而非返回 NULL",
              "brief": "补齐 NULL SRID 短路返回对齐 MySQL 语义，取代维护者并行 PR 原样合入。",
              "problem": "Dolt 的 SQL 引擎（<code>go-mysql-server</code>）在 <code>ST_GeomFromGeoJSON</code> 传入 <code>NULL</code> SRID 时直接 panic，导致整条查询异常终止，与 MySQL 行为不符。",
              "cause": "<code>geojson.go</code> 转换路径未对 SRID 做空值判空，直接按具体整数解引用而触发 panic。",
              "fix": "SRID 为 <code>NULL</code> 时提前短路返回 SQL <code>NULL</code>，配先失败后通过的回归测试；维护者原样合入并关闭了并行开启的同题 PR。"
            }
          }
        }
      ]
    },
    {
      "id": "go-sdk",
      "repo": "modelcontextprotocol/go-sdk",
      "shortName": "go-sdk",
      "url": "https://github.com/modelcontextprotocol/go-sdk",
      "stars": "5.4k",
      "prs": [
        {
          "number": 1572,
          "url": "https://github.com/modelcontextprotocol/go-sdk/pull/1572",
          "closes": "#1568",
          "mergedAt": "2026-12-07",
          "featured": true,
          "featuredOrder": 2,
          "summary": {
            "en": "Fixed late <code>subscriptions/listen</code> race hanging <code>ServerSession.Close</code> forever.",
            "cn": "修复迟到 <code>subscriptions/listen</code> 导致 <code>ServerSession.Close</code> 永久挂死的竞态"
          },
          "readme": "修复 `ServerSession.Close` 与迟到 `subscriptions/listen` 的竞态挂死，并补充确定性回归测试",
          "caseStudy": {
            "en": {
              "title": "A late subscriptions/listen could hang ServerSession.Close forever",
              "brief": "Closed a race window between Close() snapshot and listen registration under ss.mu.",
              "problem": "In the official MCP Go SDK, <code>ServerSession.Close</code> snapshots and clears <code>listenIDs</code> under <code>ss.mu</code> and cancels them—but a <code>subscriptions/listen</code> arriving right after the snapshot registers itself and is never cancelled. Its handler parks on <code>ctx.Done</code> while <code>conn.Close</code> waits for in-flight requests to drain, hanging Close forever.",
              "cause": "Registration and the Close snapshot were not mutually exclusive: nothing stopped a late listen from entering <code>listenIDs</code> between the snapshot and drain, leaving it orphaned with no canceller.",
              "fix": "Set a <code>closing</code> flag inside the same critical section that snapshots <code>listenIDs</code>, and check it under the same mutex before registering. Late listens now fail fast with <code>ErrConnClosing</code> while preserving graceful shutdown for other requests; verified with a deterministic blocking regression test under <code>-race</code>."
            },
            "cn": {
              "title": "迟到的 subscriptions/listen 能把 ServerSession.Close 永远挂死",
              "brief": "在 ss.mu 临界区内补齐 closing 标志，消除 Close 快照与注册之间的竞态窗口。",
              "problem": "MCP 官方 Go SDK 中，<code>ServerSession.Close</code> 在 <code>ss.mu</code> 下快照并清空 <code>listenIDs</code> 后逐一取消——但快照之后到达的 <code>subscriptions/listen</code> 仍会注册进 <code>listenIDs</code> 且永不被取消。其 handler 阻塞在 <code>ctx.Done</code>，而 <code>conn.Close</code> 等待在途请求排空，导致 Close 永久挂死。",
              "cause": "注册与 Close 快照缺乏互斥状态标记，快照到排空之间的窗口无人拦截迟到 listen，注册后即成孤儿请求。",
              "fix": "在快照 <code>listenIDs</code> 的同一临界区置位 <code>closing</code> 标志，注册前在同锁下检查并直接返回 <code>ErrConnClosing</code>，同时保持其余请求的优雅停机语义。补充确定性阻塞回归测试并在 <code>-race</code> 下通过。"
            }
          }
        }
      ]
    },
    {
      "id": "gofr",
      "repo": "gofr-dev/gofr",
      "shortName": "gofr",
      "url": "https://github.com/gofr-dev/gofr",
      "stars": "20.8k",
      "prs": [
        {
          "number": 4662,
          "url": "https://github.com/gofr-dev/gofr/pull/4662",
          "closes": "#4635",
          "mergedAt": "2026-12-03",
          "featured": true,
          "featuredOrder": 3,
          "summary": {
            "en": "Prevented WebSocket upgrade middleware from hijacking plain GET routes and leaking FDs.",
            "cn": "修复 WebSocket 升级中间件劫持普通 GET 路由并泄漏文件描述符"
          },
          "readme": "限制 WebSocket 升级中间件仅作用于标记路由，杜绝普通 GET 劫持与 FD 耗尽，并补回归测试",
          "caseStudy": {
            "en": {
              "title": "A stray Upgrade header could hijack any plain GET route and leak FDs",
              "brief": "Restricted WebSocket upgrade middleware to marked routes and switched hub keys to server UUIDs.",
              "problem": "In <code>gofr</code>, any request with an <code>Upgrade: websocket</code> header was upgraded—even on plain routes with no WebSocket handler. Because <code>CloseConnection</code> only runs inside <code>App.WebSocket</code> handlers, 500 stray upgrade requests leaked process file descriptors from 6 to 506 until the server stopped serving.",
              "cause": "<code>WSHandlerUpgrade</code> wrapped every route and upgraded purely on the HTTP header without checking whether the route was registered as WebSocket, leaving hijacked connections with no owner or cleanup path.",
              "fix": "After reviewer feedback flagged changing <code>Router.Add</code> as a breaking change, moved route marking into server setup (<code>routemark.MarkWebSocket</code>) so middleware only upgrades marked routes, and replaced client-supplied hub keys with server-generated UUIDs. Verified under both default and <code>GOFR_ROUTER=trie</code>."
            },
            "cn": {
              "title": "一个多余的 Upgrade 请求头就能劫持普通 GET 路由并耗尽文件描述符",
              "brief": "将 WebSocket 升级收敛到已标记路由，并将 hub 键改为服务端生成的 UUID。",
              "problem": "<code>gofr</code> 中携带 <code>Upgrade: websocket</code> 请求头的请求会在任意普通路由上被直接升级；由于 <code>CloseConnection</code> 仅在 <code>App.WebSocket</code> 处理器内执行，500 次普通路由升级请求即可让进程 fd 从 6 涨至 506 直到服务不可用。",
              "cause": "<code>WSHandlerUpgrade</code> 中间件挂在所有路由之前且仅凭请求头升级，未校验路由是否真正注册为 WebSocket，导致被劫持连接无归属、无清理路径。",
              "fix": "根据评审意见避免破坏 <code>Router.Add</code> 签名，改为在服务启动阶段通过 <code>routemark.MarkWebSocket</code> 标记路由，中间件仅升级已标记路由；同时将 hub 键改为服务端 UUID 防止客户端覆写。默认路由与 <code>GOFR_ROUTER=trie</code> 均通过回归测试。"
            }
          }
        }
      ]
    },
    {
      "id": "go-redis",
      "repo": "redis/go-redis",
      "shortName": "go-redis",
      "url": "https://github.com/redis/go-redis",
      "stars": "22.3k",
      "prs": [
        {
          "number": 4333,
          "url": "https://github.com/redis/go-redis/pull/4333",
          "closes": "#4332",
          "mergedAt": "2026-11-18",
          "featured": true,
          "featuredOrder": 5,
          "summary": {
            "en": "Fixed false pool-exhausted errors right after connection re-authentication.",
            "cn": "修复连接重新认证完成瞬间的误报池耗尽"
          },
          "readme": "修复连接池触及 `MaxActiveConns` 上限时的空闲连接复查逻辑，消除重认证后误报池耗尽",
          "caseStudy": {
            "en": {
              "title": "False “pool exhausted” right after connection re-authentication",
              "brief": "Added a single non-blocking idle recheck at MaxActiveConns before dialing or failing.",
              "problem": "With <code>MaxActiveConns=1</code>, a connection that just finished re-authenticating was already idle, yet the very next command failed with <code>connection pool exhausted</code> (~51/1,000 runs under <code>-race</code>).",
              "cause": "<code>getConn</code> skipped the re-authenticating connection during <code>popIdle</code> while it was marked <code>InUse</code>. By the time capacity check ran, it had returned to <code>Idle</code>, but the check still judged the pool full and hit the dial cap.",
              "fix": "At the capacity limit, perform one immediate idle-list recheck before dialing or erroring—zero added wait time, preserving <code>PoolTimeout</code> and <code>TryGet</code> non-blocking semantics. Strengthened regression test to 200 rapid credential rotations with concurrent PINGs."
            },
            "cn": {
              "title": "连接池在重新认证完成瞬间误报「池已耗尽」",
              "brief": "在 MaxActiveConns 上限处增加一次性非阻塞空闲重查，不破坏 PoolTimeout 语义。",
              "problem": "<code>MaxActiveConns=1</code> 时，刚完成重新认证的空闲连接仍会让下一条命令误报 <code>connection pool exhausted</code>（<code>-race</code> 下 1,000 次复现约命中 51 次）。",
              "cause": "<code>getConn</code> 执行 <code>popIdle</code> 时该连接正处于 <code>InUse</code> 被跳过；走到容量检查时连接虽已回到 <code>Idle</code>，但检查逻辑仍误判池满并撞上拨号上限。",
              "fix": "触及容量上限、准备拨号或报错前对空闲列表做一次性重查，若已有可用连接立即重试领取——不新增任何等待，保持 <code>PoolTimeout</code> 与 <code>TryGet</code> 非阻塞语义，并将回归测试加强至 200 次快速凭据轮换并发 PING。"
            }
          }
        }
      ]
    },
    {
      "id": "task",
      "repo": "go-task/task",
      "shortName": "task",
      "url": "https://github.com/go-task/task",
      "stars": "16.4k",
      "prs": [
        {
          "number": 3081,
          "url": "https://github.com/go-task/task/pull/3081",
          "closes": "#3076",
          "mergedAt": "2026-11-06",
          "featured": false,
          "summary": {
            "en": "Offline mode now skips uncached optional remote includes without swallowing nested errors.",
            "cn": "离线模式下跳过未缓存的 optional 远端 include，同时不吞掉嵌套必填错误"
          },
          "caseStudy": {
            "en": {
              "title": "Optional remote includes errored out offline when uncached",
              "brief": "Moved optional offline cache check earlier into reader.go without swallowing nested required errors.",
              "problem": "Marking a remote include <code>optional: true</code> in a Taskfile still failed with exit code 106 under <code>--offline</code> when no local cache existed.",
              "cause": "<code>include.Optional</code> was checked in <code>NewNode</code> during graph construction, whereas offline cache lookup happened later in <code>Node.Read()</code>, decoupling the guard from the failure site.",
              "fix": "Moved the check into <code>include()</code> in <code>reader.go</code> to probe local cache first and skip uncached optional remote nodes offline, while preserving errors from nested non-optional includes. Covered direct and nested cases in unit tests."
            },
            "cn": {
              "title": "离线模式下未缓存的 optional 远程 include 直接报错退出",
              "brief": "将离线可选缓存检查前移至 reader.go，同时不吞掉嵌套必填 include 的错误。",
              "problem": "Taskfile 中标为 <code>optional: true</code> 的远程 include，在 <code>--offline</code> 且无本地缓存时未跳过，而是以退出码 106 报错退出。",
              "cause": "<code>include.Optional</code> 仅在构图阶段的 <code>NewNode</code> 检查，而离线缓存读取发生在更晚的 <code>Node.Read()</code>，检查点与报错点错位。",
              "fix": "将检查前移至 <code>reader.go</code> 的 <code>include()</code>：先探查本地缓存，离线且无缓存的可选远程节点直接跳过，同时确保嵌套非 optional 节点的错误不被外层吞掉，并补齐单元测试。"
            }
          }
        }
      ]
    },
    {
      "id": "kraken",
      "repo": "uber/kraken",
      "shortName": "kraken",
      "url": "https://github.com/uber/kraken",
      "stars": "6.8k",
      "prs": [
        {
          "number": 729,
          "url": "https://github.com/uber/kraken/pull/729",
          "closes": "#230",
          "mergedAt": "2026-10-27",
          "featured": false,
          "summary": {
            "en": "Revived four TLS client tests skipped since 2019 (SANs, opt-in HTTP fallback, loopback binds).",
            "cn": "修复并重新启用 4 个自 2019 年起被跳过的 TLS 客户端测试"
          },
          "caseStudy": {
            "en": {
              "title": "Reviving four TLS client tests skipped since 2019",
              "brief": "Fixed missing x509 SANs, opt-in EnableHTTPFallback, and wildcard binds; verified 20x under -race.",
              "problem": "Four TLS client tests in <code>utils/httputil</code> had been skipped since 2019, leaving TLS client paths unverified for six years.",
              "cause": "Two accumulated regressions: test certs carried only <code>CommonName</code> without SANs (rejected since Go 1.15), and a 2022 change made HTTP fallback opt-in via <code>EnableHTTPFallback</code>.",
              "fix": "Added <code>DNSNames</code> to the cert template, enabled <code>EnableHTTPFallback()</code> explicitly in the fallback test, and bound test servers to <code>127.0.0.1:0</code>. Verified locally with <code>-count=20 -race</code>."
            },
            "cn": {
              "title": "修复并重新启用四个被跳过六年的 TLS 客户端测试",
              "brief": "补齐 x509 SAN、显式开启 EnableHTTPFallback 并改绑本地回环地址，-count=20 -race 全过。",
              "problem": "<code>utils/httputil</code> 里的 4 个 TLS 客户端测试自 2019 年起长期被 skip，相关链路六年缺乏自动化验证。",
              "cause": "摘掉 skip 后暴露两处历史演进回归：测试证书缺少 SAN（Go 1.15+ x509 校验直接拒绝），以及 2022 年起 HTTP 回退改为显式开启 <code>EnableHTTPFallback</code>。",
              "fix": "为测试证书模板补齐 <code>DNSNames</code>，在回退测试中显式调用 <code>EnableHTTPFallback()</code>，并将监听地址改绑 <code>127.0.0.1:0</code>；本地 <code>-count=20 -race</code> 稳定通过。"
            }
          }
        },
        {
          "number": 720,
          "url": "https://github.com/uber/kraken/pull/720",
          "mergedAt": "2026-10-21",
          "featured": false,
          "summary": {
            "en": "Wrapped backend config parse errors instead of discarding original root errors.",
            "cn": "修复后端配置解析原始错误被丢弃的问题，改为包装保留错误链"
          }
        },
        {
          "number": 713,
          "url": "https://github.com/uber/kraken/pull/713",
          "mergedAt": "2026-10-14",
          "featured": false,
          "summary": {
            "en": "Named the registry backend explicitly in config parse errors for clearer attribution.",
            "cn": "修复 <code>registrybackend</code> 配置解析报错缺失后端名称归因的问题"
          }
        }
      ]
    }
  ]
};
