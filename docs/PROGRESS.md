# Norr 开发进展

## 2026-11-25 · TestFlight 1031

0.2.1（1031）来自 `1bed2ca`，已加入「Norr 公测」。App Store Connect 显示「正在测试」。[构建记录](https://appstoreconnect.apple.com/teams/57610506-1097-4e33-ad27-ca8b70ac357a/apps/6836276990/testflight/ios/4ff2e389-0af1-4bf4-a123-1997f4910f9e)

P4 会话恢复返回 HTTP 400、业务码 6666 时，用户可从前台或自动采集提示直接重新登录。指令记录支持只读核对，超过十分钟后可刷新当前车况。手机局部回读复用已有的上报时间检查。Watch 在等待回读时区分车辆正在更新、缺少上报时间和上报早于操作。车窗、尾门解锁和充电口盖显示对应的能力缺失原因。主应用外观增加「跟随系统」，兼容已保存的浅色、深色选择。

固定样本验证了两处登录入口、取消、模拟登录后的首次读取、从记录重查以及系统主题切换。110 项 Rust 测试、33 项 Web 测试、Watch 离线检查和前端生产构建通过。iPhone、Watch 及两个小组件的签名与构建号均已核对。1031 主程序没有旧版 iOS 崩溃日志中的 SQLite 符号依赖。

待测试员复核受影响账号的首次读取、手机和 Watch 的实车回读、多车快捷指令、Duo 横屏与下拉流畅度，以及 iOS 18.5 冷启动。P4 电动开闭尾门尚未实现。

## 2026-11-25 · 关于与应用更新

「设置 → 关于」显示当前安装版本和Norr 的 MITNC-1.0 与 Hisingen 的 MIT 许可全文。macOS ARM64、Windows x64 与 Android ARM64 默认在前台异步检查 GitHub Releases，每次成功检查后间隔 24 小时。可关闭自动检查，也可随时手动检查。仅在用户选择「下载并更新」后下载安装包。按平台和语义版本比较正式版及公开测试版，跳过草稿和缺少本机安装包的发布。iOS 显示安装包版本与构建号。HarmonyOS 显示版本与协议，GitHub Release 目前缺少面向用户分发的鸿蒙安装包。

| 验收 | 结果 | 依据 |
| --- | --- | --- |
| Hard Gate | PASS | iOS Duo 模拟器实际打开「关于」，读到安装版本，无更新入口。320 像素视口检查通过。 |
| Purpose Gate | PASS | Android 36 模拟器从本地 0.1.0 发起更新，授权安装来源并确认后，系统报告已覆盖至公开的 0.2.1-alpha.9（1025），首次安装时间一致。 |
| Liveliness | PASS | 固定样本验证发现版本后可选「稍后」，关闭自动检查重启后仍生效，手动更新失败可重试。 |
| Craftsmanship | PASS | macOS 隔离目录使用实际 Release 包验证 SHA-256、签名、原位替换和启动助手失败回滚。Windows NSIS 交叉打包通过，Android、iOS、macOS 与 HarmonyOS 本地打包通过。 |

**ToDo** Windows 实机完成 NSIS 覆盖安装和重启验收。

## 2026-11-25 Duo 横屏历史页与 P4 地图偏好

TestFlight 0.2.1（1030）已加入 Norr 公测组，App Store Connect 显示「正在测试」。签名归档来自 `7f51548`。展开横屏时历史页按侧栏剩余宽度排版，弹窗靠近底部。P4 可按设备和车辆记住高德地图自动显示偏好。Duo 27.2.1 真机复核为 ToDo。[模拟器验收记录](design/iphone-duo/review-2026-11-24.md) · [TestFlight 构建](https://appstoreconnect.apple.com/teams/57610506-1097-4e33-ad27-ca8b70ac357a/apps/6836276990/testflight/ios/e771f795-01e9-4334-a795-495b4f836df5)

## 2026-11-24 充电时间与首页下拉刷新

GitHub [`0.2.1-alpha.9`](https://github.com/pepsing/Norr/releases/tag/v0.2.1-alpha.9) 与 TestFlight `0.2.1 (1025)` 已发布，均来自 `db6c9dd`。TestFlight 已加入现有 Norr 公测组并显示“正在测试”；按用户确认，不在法国分发。GitHub 常规 CI、四平台构建及发布步骤全部成功，提供五个安装包与 `SHA256SUMS.txt`，已逐一核对发布资产摘要。[发布构建](https://github.com/pepsing/Norr/actions/runs/45359695531)

签名归档的主应用、iOS 小组件、Watch App 和 Watch 小组件均为 `0.2.1 (1025)`，嵌套签名通过。GitHub Android 包沿用升级证书并通过 16 KB 对齐检查；两份 IPA 的嵌套版本、隐私声明、Siri 元数据及 Android / iOS 内置登录配置均已核对。本轮未替换当前运行的 macOS 应用。

P2 / P4 充电页统一使用 `minutesToFull`；原生首页在充电时显示剩余时间及车辆上报时间，字段缺失时明确提示。首页接入天幕下拉刷新，复用原有读取入口与请求锁，区分成功、部分失败和失败。

32 项前端、108 项原生、42 项脚本测试、前端构建、格式与严格 Clippy 检查通过。P2 充电及未充电实车返回已核对；P4 映射与固定样本通过，移动端物理手势及 P4 实车充电待验收。[兼容性审查](charging-refresh-review.md) · [本版说明](releases/0.2.1-alpha.9.md)

## 2026-11-24 后续 GitHub 默认构建范围

按用户要求，后续默认检查与发布矩阵移除 macOS Intel 和 iOS 模拟器，保留 macOS Apple Silicon、Windows x64、Android ARM64、含 Watch 与无 Watch 两份 iOS 真机 IPA。发布清单、校验文件和说明同步收窄，本地开发构建入口保留。25 项发布测试与 actionlint 通过；当前 `0.2.1-alpha.8` 构建继续按已启动的旧矩阵完成，新规则从下一轮生效。

## 2026-11-24 跨入口修复发布

GitHub [`0.2.1-alpha.8`](https://github.com/pepsing/Norr/releases/tag/v0.2.1-alpha.8) 已发布七个安装包及校验文件；TestFlight `0.2.1 (1024)` 已加入现有 Norr 公测组，显示“正在测试”，覆盖 34 名测试员。源码为 `ee01860`，发布前补齐 Swift 小组件桥接函数的 Release 导出声明。所有平台构建成功；Actions 创建 Release 时遇到 HTTP 403，使用现有标签和本机 GitHub 凭据完成发布，资产摘要已核对。[构建记录](https://github.com/pepsing/Norr/actions/runs/45338879861) · [本版说明](releases/0.2.1-alpha.8.md)

本地归档读取 `.env.secrets`，对应配置同步至 GitHub Actions Secrets，密钥值不展示或提交。归档四个 Bundle 均为 `0.2.1 (1024)`，嵌套签名通过；GitHub APK 的升级签名保持兼容，Android 和两份 IPA 的内置配置与本地文件匹配。真机 Siri、Watch 配对与 P4 实车操作仍待验收。

## 2026-11-24 剩余跨入口问题本地修复

完成前轮四项剩余代码修复：Watch 待核对只阻止十分钟内的同类操作，过期保留未确认结果且不自动重发；P4 能力查询失败或缺少车辆类型时，在核对账号车库后继续读取车况，控制权限保持未知；Siri 局部回读合并到当前账号历史并通知页面、同步同账号同车辆的小组件；iOS/macOS 在无对应快照时清空旧车记录。保留 P2 兼容与既有入口，不增加控制功能。

108 项 Rust、30 项前端、42 项脚本测试、Swift Siri/Watch 样本、宿主与 iOS ARM64 严格 Clippy、iOS ARM64 库构建和 Watch 模拟器构建通过。修复随后纳入上文 alpha.8 与 TestFlight 1024；此前桌面的 macOS 测试包未替换，真机 Siri、Watch 和系统小组件刷新仍待验收。详细规则及测试范围见 [P4 跨入口修复](polestar4-entrypoint-fixes.md#剩余问题修复)。

## 2026-11-24 Android P4 凭据 hotfix

GitHub `v0.2.1-alpha.6 (1022)` 的 Android 凭据白名单遗漏 `polestar-geely-session`，P4 读取在解密前就被拒绝，却显示“无法解密本机登录会话”。发布 APK 的摘要、反编译代码和提取函数复现均已确认。补齐 P4 会话及本地配置类型，保留原 Keystore 别名、AES-GCM 格式与按类型绑定的附加认证数据，区分未知凭据类型和真正的解密失败。

本次同时处理 Android 切换账号/车辆后的小组件旧数据：无对应快照时清除旧车记录并刷新为空态，保留组件外观设置。Watch/Siri 三项留在下方待办，Apple 端本地适配不纳入此 hotfix。仅构建发布 Android；[原因、验证和发布记录](android-p4-credential-hotfix.md)。

## 2026-11-24 P4 小组件、Siri 与 Watch 适配

按 P2 现有功能范围修正 P4 入口：小组件使用车辆上报时间并标识待更新；Siri 尾门映射为解锁、关闭提前说明不支持，并复用主应用的 P4 待核对规则。iOS 服务按应用基础目录复用，账号历史仍隔离，修复新安装与登录/换号后 Siri 的路径冲突。Watch 新接 P4 现有读取、门锁和空调操作，访问授权由手机续期同步，手表独立签名请求；车图和表盘缓存按 P4 数据更新。补齐 Android 的共用 P4 服务标记。

本轮仅构建本地 macOS `0.2.1-dev.1023`，不提交远端或更新 TestFlight。代码、自动检查与设备验收边界见 [P4 跨入口修复](polestar4-entrypoint-fixes.md)。

## 2026-11-23 Android P4 会话目录与文件锁修复

反馈中的“用户目录不可用”来自 P4 会话锁在 Android 上仍读取 `HOME/Library/Application Support`。改为移动插件初始化时传入应用私有数据目录，未初始化时明确报错。Android 16 ARM64 隔离模拟器进一步确认 Rust 1.91 的 `File::try_lock()` 返回 Unsupported，而系统 `flock` 可用；Android 改用非阻塞独占 `flock`，随文件关闭释放，真实锁冲突与其他系统错误分别报告。桌面锁位置、凭据存储、会话恢复与车控发送策略保持兼容。

本地 101 项原生测试、40 项脚本测试、工作区严格 Clippy、Android 核心严格 Clippy 与 actionlint 通过。新增回归在宿主和实际 Android ARM64 测试程序中运行：子进程移除 HOME，校验初始化、私有目录、中文路径、0600 权限、独占锁、释放与重复初始化。Android 测试在隔离模拟器运行，未访问真实用户凭据或发送实车请求；反馈手机的登录和车况仍待更新后验收。

发布工作流新增 `platform=android`，本次仅构建和发布 Android APK。提交使用现有 `[skip ci]` / `[skip release]` 标记避免默认或定时全平台构建，再手动运行 Android 发布任务。验收：Hard Gate PASS（固定样本与隔离模拟器）；Purpose Gate PASS（覆盖目录和锁两处阻断）；Liveliness 不适用（无界面改动）；Craftsmanship PASS（Android 运行时、文件锁和单平台发布回归）。

## 2026-11-23 P4 会话恢复修复

对照官方 Android 4.25.0，修复 build 1020 在一次续期拒绝后持久阻断当前登录的问题。旧失败标记可迁移；续期授权被拒绝时用中国区外层 token 重新交换，失败限频 60 秒，成功后继续只读回读。补齐嵌套错误码、实际 HTTP 状态和授权 / 签名 / 服务异常分类，校验账号一致，保留缺省续期字段。车辆写入仍只发一次。

新增 11 项固定样本回归，覆盖旧缓存恢复、并发刷新、重启限频、新登录、账号变化及重试上限。原始证据、验收范围和未完成的实车验证见 [token 续期对照](polestar4-token-refresh-audit.md)。GitHub 与 TestFlight 从同一修复提交构建，发布状态以平台结果为准。

## 2026-11-23 P4 标准版发布接入

标准原生构建默认启用 `polestar4`，独立 `polestar4-test` 仅保留测试包身份与凭据隔离。macOS、Windows、Android、iOS 共用 xchanger 读写适配器；标准版保留 P2、现有应用标识、桌面组件及 Siri。Watch 独立请求仍按 ICUP / AccountLinking 判断车型，不宣称支持 P4。

P4 iOS、Windows、Android 的「设置 → 隐私与数据」使用可开启、结束和导出的诊断记录，macOS 继续使用已有 P4 日志入口。构建同时校验登录密钥与 xchanger 配置；GitHub 使用对应 Actions Secrets，工作副本中的 `.env.secrets` 不提交。

本地 89 项原生、28 项前端、39 项脚本测试、严格 Clippy 与 iOS ARM64 编译检查通过。Android 深色车图此前已在 vivo V2408A 完成真机验证。新发布包的 P4 逐项实车控制、其他厂商桌面及 P4 Watch 支持未验证或未实现；后续发布结果见 GitHub Release 和 TestFlight 的构建状态。


更新日期为 2026-11-18，记录时区为 Asia/Jakarta（UTC+07:00）。基础版本为 0.1.0，工程位于独立的 `Norr` 仓库。

## 当前状态

### iOS Siri 与快捷指令测试包

2026-11-18 已在 iOS 主应用实现五个动作：查询电量与续航、查询门锁、锁车、开启空调和关闭空调。Siri 与 Tauri 页面共用会话、车辆服务和命令记录。控制需要本机认证和动作确认。收到足够新的车辆回读后才播报完成，结果不明时保存待核对记录。

iPhone 17 的 iOS 27.2 隔离模拟器已安装并启动。模拟器包及待个人重签 IPA 均通过归档、嵌套签名、动作元数据、认证策略与中文短语检查。44 项 Rust 测试、严格 Clippy、Swift 桥接样本和 2 项 iOS 签名回归通过。系统实际调用、后台冷启动、锁屏、旧版本、重签安装和实车验收待验证。详见[接入方案](plans/siri-integration.md)与[实施任务计划](plans/siri-implementation-plan.md)。

### Apple Watch 原生首版与模拟器预览

后续补齐自动授权同步：成功恢复车辆连接、切车读取和定时读取续期时自动提交，重复授权去重；手动清除暂停，手动同步恢复。实际配对模拟器在不点同步按钮的情况下解除 Watch 授权到期提示并读回真实车辆状态。最新 simulator 与 unsigned IPA 已构建并安装；同步策略测试通过。后续按用户要求改为常规字号优先单屏：40mm 首页、空调、门锁和充电主要内容无需滚动，46mm 真实首页同屏；大字号允许滚动，充电及确认取消已补查。最新三个构建和两个 Watch 模拟器安装完成；23:12 完成 46mm 空调、门锁和充电详情末轮复查，主要内容均在首屏完整显示，模拟器保留真实车辆首页。具体证据与边界见 Watch 验收文档。

后续根据小屏内容被挤出首屏的反馈，新增隔离 40mm 模拟器逐页检查：调整首页与确认页的小屏布局、补充底部留白、大字号使用纵向入口及可换行按钮，待核对反馈自动定位到可见区域。常规 / 大字号的实际覆盖与未覆盖状态见 `docs/design/watch/layout-qa.md`。修正版构建和覆盖安装完成，原配对 Watch 保持真实模式；用户完成 iPhone 登录后，已修复 `sync_watch` 遗漏 ACL 权限造成的拦截，重新编译覆盖安装，实际点击同步后 Watch 自动读回 31%、130 km 与已锁车状态，与手机一致。授权命令权限回归通过，未发送真实车控指令。

2026-11-17 新增 watchOS 10+ SwiftUI 配套 App、圆形与矩形 Widget，以及 iPhone 设置中的授权同步和清除入口。支持车辆概览、解锁 / 锁车二次确认、默认 22 °C 空调启停及充电读取。Watch 使用 URLSession 执行请求，WatchConnectivity 同步 access token 到手表 Keychain；不复制 refresh token。待核对命令按账号与 VIN 持久化，超时不重发，切车后切回可恢复。

已下载并安装 watchOS 27.2 官方运行时，在隔离配对的 Series 11 46mm 模拟器中完成明确标记的演示验收：门锁确认 / 取消、空调启停、独立橙色入口、超时只读核对、充电刷新及未配置引导。随后真实联调已将 Device Hub 的 `Norr Watch Preview` 切换到正常模式。车图、字体和 App 图标复用现有素材。

独立 Watch simulator / device SDK、完整 iOS simulator 与设备 unsigned IPA 构建通过；同一 IPA 已包含 Watch App 及 Widget，嵌套签名 / 平台回归和纯 Swift 协议 / 生命周期 / 记录分区测试通过。配对模拟器的真实授权同步和车辆读取已通过；真实车控、真机网络与授权同步、后台、表盘和真机签名安装仍待验收。截图、验证边界及 Hard / Purpose / Liveliness / Craftsmanship 四项 PASS 证据见 `docs/design/watch/native-qa.md`；构建使用说明见 `apps/native/src-tauri/watch/README.md`。

### HarmonyOS 生产服务测试包

2026-11-17 完成 DevEco Studio 26.0.0 Release 与 SDK 检查，创建 HarmonyOS 5.1 / API 18 的 ARM64 手机模拟器。`apps/harmonyos` 已接入 ArkTS + ArkWeb 宿主和 Rust 中国区 Polestar 核心，共用真实登录与车辆界面。`npm run build:harmonyos` 交叉编译 Rust / C++ 并构建 Release HAP，输出为 `target/harmonyos/entry-default-unsigned.hap`。

已实现限定来源的异步原生调用、官方手机验证页面、Asset Store 保护的加密凭据、文件选择与导出、设备身份确认、历史记录及前台刷新。系统通知与桌面卡片待接入。HAP 构建、包结构检查、20 项前端回归与 42 项原生测试通过，模拟器覆盖安装与启动成功，日志确认加密存储读写、登录配置和主题桥接就绪。DevEco ArkUI 检查器已显示「连接你的 Polestar」页面及登录入口。

用户此前确认预览包显示及深浅主题切换正常，当前修复版已由用户完成真实短信登录。检查器显示 P2 车辆概览，电量 31%、续航 130 km。其他系统桥接与真实车辆控制待逐项实测。目标真机为 Pura 80 Pro，系统版本、调试签名与真机运行待核对。本轮适用项检查和实现细节见 `apps/harmonyos/README.md`。

2026-11-17 用户完成后续鸿蒙模拟器测试，反馈暂未发现其他问题。当前记录已确认短信登录、验证弹框关闭、主题切换与 P2 概览读取，其他逐项操作、长时间运行及真机结果继续补充。

首次手机号测试反馈验证成功后弹框未关闭。官方默认回调只分支处理 Android / iOS，现改用其 `from=webview` 消息回调，限定同源同窗口接收，并保证 WebView 清理异常仍执行关闭回调。新增 4 项消息桥接回归通过，修复版 Release 已覆盖安装。用户复测确认弹框自动关闭、登录成功，运行日志确认验证结果接收与关闭回调完成。

### 0.1.0 正式发布准备

2026-11-15 用户转达 iOS 小组件反馈者已确认问题来自个人签名配置。此前命令入口修复、AltStore 共享权限修复及真实 iPad 同步验证记录保留，GitHub issue 的状态沿用反馈者后续处理。

alpha.14 的六种安装包均已完成 CI 检查与发布。正式发布流程支持指定 `0.1.0`、全平台重建、递增原生构建号、正式版 Latest 标记和版本说明。草稿重试沿用原构建号，正式版后的每日 alpha 自动推进至下一补丁版本。版本说明列出当前支持的车型、签名安装条件及实测范围。

本轮发布文案适用项检查如下。

- Hard Gate PASS。功能与验证状态依据代码、已完成构建及用户反馈，明确标注签名条件和待验证范围。
- Purpose Gate PASS。版本说明按车辆功能、小组件和安装条件组织，便于下载者选择与安装。
- Liveliness PASS。沿用 Norr 术语与具体功能描述，界面设计参数保持 ENERGY 2 / RHYTHM 2 / MOTION 1。
- Craftsmanship PASS。正式版晋升、草稿重试、版本冲突、后续 alpha 与版本注入回归通过，工作流通过 actionlint。

### macOS 桌面小组件本地预览

2026-11-15 接入 macOS WidgetKit 扩展，复用现有 iOS 小、中、大三种尺寸与浅深主题，保持 ENERGY 2 / RHYTHM 2 / MOTION 1。扩展最低系统为 macOS 14，主程序继续支持 macOS 13。组件随 `npm run build:mac` 嵌入同一个 `.app`，沿用现有 ad-hoc 签名。

主程序通过已有小组件 IPC 写入专用车辆快照目录，组件沙盒只读该目录。Foundation 的用户目录 API 在沙盒内返回容器路径，现改为读取当前用户账户的主目录。真实沙盒探针确认能读车辆 JSON、解码深浅车图，且无法读取上层车辆历史文件。新增沙盒路径回归与小组件 URL 路由测试。组件入口接入 macOS 打开 URL 事件，并显示主窗口及对应控制确认界面。

已通过 macOS 构建、嵌套代码签名校验、43 项 Rust release 测试、严格 Clippy、20 项前端测试、9 项原生脚本测试及 iOS 模拟器构建回归。新版已覆盖 `/Applications/Norr.app`，系统已注册 `app.norr.mac.widgets`，主程序已写入真实车辆快照和深浅车图。旧应用备份位于本机 `/tmp/Norr-before-macos-widgets.zip`。用户添加组件后的桌面截图确认小、中、大三种尺寸均显示真实车辆数据，电量 30%、续航 130 km、门锁与空调状态一致，大号深色车图完整。通过系统 URL 入口验证门锁与空调确认框，空调入口冷启动后也能恢复到确认框，取消操作正常；刷新入口更新了车辆快照。上述入口验证使用系统打开 URL，桌面组件的实际鼠标点击仍待核对。浅色离屏渲染确认读数与车图，ImageRenderer 无法渲染 Link 控件，浅色桌面实显及系统主题双向切换仍待核对。

2026-11-15 全平台发布首轮发现直接 Cargo 检查采用 Swift 桥接默认部署版本 macOS 10.13，CI 的 Xcode 16.4 因 WidgetKit 可用版本检查失败。已在工作区 Cargo 配置中设置默认 `MACOSX_DEPLOYMENT_TARGET=13.0`，与主程序最低系统保持一致。清除外部同名环境变量后重新执行 43 项 Rust release 测试通过，构建日志确认 Swift 目标为 `arm64-apple-macosx13.0`。

### iOS 发布包小组件命令入口修复

2026-11-15 收到 `No command updateWidgets found for plugin norr-mobile` 反馈。检查 GitHub alpha.11 的实际 IPA，发现主程序的 Objective-C 方法名区缺少 `updateWidgets:error:`，调用在进入共享权限检查之前失败。此前本地修复包的真机验收与发布包权限检查未覆盖这个差异。

将 `@objc updateWidgets` 入口放入 `NorrPlugin` 类主体，显式调用独立文件中的数据同步实现，使静态链接保留实现。打包阶段检查最终可执行文件的 Objective-C 方法名区，缺少入口时终止打包。[Apple 静态库动态方法链接说明](https://developer.apple.com/library/archive/qa/qa1490/_index.html)

真机 IPA 和模拟器均已构建通过。解压新 IPA 后确认命令入口、主 App 与扩展的 App Groups、深度代码签名校验通过。26 项原生脚本及发布测试与 Swift 共享组解析、文件读写回归通过；新增校验确认拒绝 alpha.11 原包及仅含同名普通字符串的测试程序，接受包含 Objective-C 入口的程序。

模拟器覆盖安装并启动后，通过 LLDB 对实际运行的 `NorrPlugin` 执行 `instancesRespondToSelector(updateWidgets:error:)` 返回 YES。恢复车辆会话后，共享目录中的 `vehicle.json` 于本次启动后重新写入，电量、续航与深浅车图文件均已核对。反馈者真机重签后的验证待完成。

反馈者随后提供 iOS 27.2.1 环境信息，表示 alpha.11、alpha.12 均出现问题。截图确认 App 已取得车辆数据，错误完整文本为上述命令缺失提示，桌面组件显示占位画面。下载并校验 alpha.12 的 GitHub IPA（build 1012，SHA-256 `c332fcdf96227a1af2dab1924ad238cb4adbb92f16450277cde2473336153779`），确认同样缺少命令入口。alpha.11 与 alpha.12 指向相同源提交 `4f5395f`，均未包含本次入口修复。签名工具和重签后共享权限仍待确认。

### AltStore 重签后的小组件数据共享修复

2026-11-14 用户在 iPad mini（A17 Pro）通过 AltStore 安装 alpha.10，App 已登录并显示车辆，小组件却提示连接车辆。设备查询确认 build 1010 的 `appGroupIdentifiers` 为空。排查发现发布脚本移除代码签名时丢失 App Groups 权限声明；App 与扩展也写死了原始共享组名称，未适配 AltStore 添加团队后缀后的标识。

修复版在待个人签名 IPA 中用 ad-hoc 签名保留主 App 与扩展的 App Groups 权限，移除嵌套描述文件，并在打包时读取两端权限验证。文件名继续使用 `unsigned`，不含个人证书，安装前仍需 AltStore 等工具重签。App 与扩展共用共享目录解析代码，优先读取各自的 `ALTAppGroups`，缺失时兼容原始签名；显式空权限、其他应用的组、歧义配置均不回退到其他目录。

App 显示小组件同步错误；组件分别显示等待车辆数据、共享权限不可用和车辆数据读取失败，避免把共享失败误报为未连接车辆。保留原有界面配色、字号和留白，ENERGY 2 / RHYTHM 2 / MOTION 1。

已通过 Swift 标识解析及共享文件读写回归、真实 ARM64 Mach-O 打包权限回归、20 项前端测试、15 项发布测试、TypeScript 和 actionlint。iOS 模拟器与真机 IPA 均构建成功。模拟器覆盖安装后恢复已有车辆，写入 30% 电量、130 km 续航及深浅车图；注入空权限配置时，App 与小号、大号组件均显示明确提示，文字完整。验证后恢复正常构建。

随后用户通过 AltStore 在 iPad mini（A17 Pro）覆盖安装桌面的修复 IPA，并打开 Norr 刷新车辆。设备查询确认 App Groups 已从空列表变为带个人签名团队后缀的 Norr 共享组，用户确认小组件显示正常。真机重签后的共享权限及组件显示验证通过；长期续签和凭据跨续签保留仍需后续验证。

- Hard Gate PASS。正常车辆数据与缺少共享权限分开显示，小号和大号错误文字无裁切。
- Purpose Gate PASS。同步错误用于说明失败原因和重签操作，复用已有提示样式。
- Liveliness PASS。保持 Norr 字标、原有字体与暖橙电量条，状态信息层级沿用现有组件。
- Craftsmanship PASS。两种 iOS 产物构建、共享目录和签名权限回归、模拟器正常与缺权限状态检查通过；iPad 覆盖安装后共享权限已确认，用户核对组件显示正常。

### Android 桌面小组件开发

2026-11-23 已同步大号组件的深色抠图：共用桥接传递对应车辆的透明 WebP，Android 保存含透明通道的 PNG，并按组件固定外观或桌面昼夜资源选择图片。旧记录缺少深色图时回退到对应浅色车图。第一轮按要求未构建；用户随后授权 USB 安装测试，已将 `0.1.0-dev.1007` release 包覆盖安装到 vivo V2408A，保留登录和配置。64 项原生测试及 debug 变体的 5 项真机仪器测试通过；release 桌面实测固定深色、跟随系统浅→深→浅、返回固定深色及首次车辆刷新正常，实际 PNG 缓存保留透明通道。测试后恢复系统浅色与大号固定深色，未发送车控命令或触发 GitHub 构建；[改动、素材来源与验证边界](design/android-widgets/README.md)。以下为此前版本的构建与设备记录。

已接入原生 AppWidget，提供小号、中号、大号三个入口，支持拖动调整尺寸和每个组件独立选择跟随系统、浅色、深色。Android 12 及以上使用响应式 RemoteViews，旧版本按横竖屏可用尺寸选择布局。小号、中号采用 20 dp 内边距，大号采用 24 dp，字体与暖橙电量条沿用 iOS 组件设计。

Android 与 iOS 共用前端快照整理和 Rust 资源校验，Android 插件原子写入车图并保存对应读数。组件显示最近同步的车辆，刷新入口打开应用读取车辆，门锁和空调入口交给应用原有能力检查及确认弹框。冷启动通过保留 Intent 目标交给前端，运行中通过事件通知前端读取目标。字体来源与授权存于 Android assets 目录。

已通过 20 项前端测试、41 项原生测试、Android release 构建及 APK 签名校验。共用桥接调整后的 iOS 模拟器构建通过。安卓模拟器与 vivo V2408A 真机均已覆盖安装。真机恢复既有登录，三个组件显示当前车辆的 30% 电量、130 km 续航、已锁车和空调关闭状态；用户确认小号、大号效果正常。大号空调入口已实测进入确认弹框并关闭，未发送控车命令。模拟器已添加深色小号，未登录提示与原生外观配置可正常显示。

真机反馈小号、中号无法继续缩短，检查发现 `minResizeHeight=150dp` 限制了桌面网格可选高度。两者最低高度改为 110 dp，并增加紧凑布局，覆盖安装后用户确认能够缩短一档。按后续反馈调整中号，恢复与大号一致的字标、读数及按钮字号和 20 dp 内边距，主要收紧内容区间距，不再整体缩小文字。[Android 组件尺寸说明](https://developer.android.com/develop/ui/views/appwidgets/layouts)

最终中号布局已构建并覆盖安装到真机和模拟器。真机将大号与缩小后的中号放在同一桌面，字标、读数及按钮字号一致，中号保留较小的内容区间距，所有文字完整显示。另已实测中号空调冷启动：先显示缓存及恢复连接，连接完成后出现“开启空调”确认框，随后关闭，未发送命令。门锁的运行中入口也已验证至确认页。

2026-11-14 收尾时复现“跟随系统”组件在切换系统主题后保留浅色。现将系统模式的文字、背景和按钮颜色交给昼夜资源解析，固定深浅色继续使用各自配置。Android 16 模拟器的 3 项仪器测试通过，覆盖 5 种响应式布局的双主题、固定外观与相反宿主主题、空状态、缺失读数和最小尺寸文字边界。真机大号、中号已实际确认随系统从浅到深、再恢复浅色。

真机中号门锁完成后台进程被回收后的冷启动验证，连接恢复后显示解锁确认框。大号门锁、中号与大号已有记录中的空调入口，以及中号和大号刷新入口均已验证。控制验证停在确认框并关闭。另补齐 Android 13 及以上通知发送前的显式权限判断，完整 Android lint 现为 0 错误、81 警告、1 提示，兼容性和生成代码的原有警告仍保留。

16:56 最终 APK 覆盖安装到 vivo V2408A，三个尺寸均完成实际系统深浅双向切换，文字、按钮和读数完整。系统恢复原来的浅色设置。小号点击进入首页，随后恢复已有车辆连接。手机安装包与最终交付包的 SHA-256 一致。最终包同步安装到 Android 模拟器。

本次缩放和中号排版调整的交付检查，范围限于已验证的真机浅色布局。

- Hard Gate PASS。真机小号、中号缩短后读数和状态均完整，中号空调入口正确进入确认框；字号调整沿用原有浅色对比度配色。
- Purpose Gate PASS。缩小组件时优先压缩内容区空白，保留字号和外侧留白，用于协调同一桌面的大号与中号。
- Liveliness PASS。沿用 ENERGY 2 / RHYTHM 2 / MOTION 1、Archivo 字标与暖橙电量条，以电量和续航作为信息焦点。
- Craftsmanship PASS。最终 Android release 构建、签名及差异检查通过，两端覆盖安装成功，真机实际拖动缩放由用户确认，最终中号排版已通过投屏核对。

### iOS 桌面小组件开发

已接入 WidgetKit 扩展，支持 iOS 17 及以上的小、中、大三种尺寸，外观可选择跟随系统、浅色或深色。小号展示电量、续航、门锁及数据时间，中号增加门锁与空调入口，大号增加车辆图片和充电状态。字体沿用 Archivo，原生字体来源与 OFL 授权见 `apps/native/src-tauri/ios/Widgets/manifest.json`。

主应用通过 App Group 原子写入当前车辆快照与对应车图。组件展示最近同步的数据，刷新入口打开应用读取车辆。控制入口沿用应用内能力检查与确认弹框，切换车辆时核对当前账号车队。失败读数显示未知，时间取所显示有效读数中最早的上报时间。

已通过 20 项前端测试、41 项原生测试、iOS 模拟器构建与嵌入扩展签名校验。浏览器模拟 IPC 验证门锁与空调入口均先显示确认弹框，未发送命令，账号外车辆被拦截。模拟器 App Group 已写入当前车辆的 30% 电量、130 km 续航、已锁车状态和对应车图。

按用户反馈将小号、中号组件内边距调整为 20 pt，大号调整为 24 pt，并由组件统一管理边距。中号移除重复的电量与续航标签，为操作入口保留空间。大号车图按首页的车身范围裁切，完整展示轮胎。

模拟器已核对加大留白后的三种尺寸及深浅两种外观，文字、按钮和轮胎均完整显示。独立外观切换、小号打开首页、中号门锁和空调确认弹框、刷新入口均已实测。最终大号深色组件停留在 iPhone 17 模拟器桌面，供用户检查效果。

2026-11-14 补齐 iOS 大号组件的深色车辆图片。主应用同步当前配置的浅底 JPG 与透明 WebP，分别按内容摘要写入共享缓存，完成图片保存后原子更新记录。组件按自身外观选择图片，深色车图区使用与首页一致的 `#20231F` 炭灰背景，两套图片沿用同一裁切范围。旧记录缺少深色图片字段时仍可解码，主应用恢复车辆后会补齐新缓存。

本地修复版已构建并覆盖安装到 iPhone 17 模拟器，确认共享缓存生成双图、大号深浅双向切换及完整轮胎。三种尺寸的深浅原始截图均已重新保存至桌面 `Norr-iOS-小红书` 文件夹。TypeScript、20 项前端测试、41 项 Rust 测试及差异检查通过。

测试发现 Tao 0.37.2 在首次场景连接时遗漏 URL 上下文，导致冷启动只打开首页。已在保留原场景配置处理的同时，将启动链接交给原生待处理目标。最新构建覆盖安装后，分别终止应用并点击大号空调、门锁入口，恢复连接后正确显示“开启空调”和“解锁车辆”确认弹框，随后关闭。模拟器验证仅到确认页，iOS 实机签名与实机组件验证仍待完成。场景启动链接的处理依据见 Apple 文档。[自定义 URL Scheme](https://developer.apple.com/documentation/xcode/defining-a-custom-url-scheme-for-your-app)

本轮 iOS 组件交付检查限于已实现功能与模拟器验证范围。

- Hard Gate PASS。六种尺寸与外观组合已检查，原生入口及确认框可操作，辅助文字在浅色底上的对比度为 5.47，在纯黑底上为 10.04。
- Purpose Gate PASS。20 / 24 pt 内边距用于避开圆角并分隔内容，尺寸差异承载不同信息量，车图来自已选车辆素材，Archivo 与暖橙电量条延续 Norr 视觉。
- Liveliness PASS。沿用 ENERGY 2 / RHYTHM 2 / MOTION 1，以电量为信息焦点，大号增加车图，留白分隔读数和控制区。
- Craftsmanship PASS。20 项前端测试、41 项原生测试通过，最新 iOS 构建、嵌套签名及差异检查通过，门锁与空调的冷启动和运行中入口均已验证。

Norr 北行采用 React + TypeScript 共用界面、Tauri 2 宿主和 Rust 本地车辆核心，各设备直接访问厂商服务。当前原生车辆适配覆盖中国区 Polestar 2 的 ICUP / AccountLinking 平台。Polestar 4 的外观素材已内置，HUANFU / Geely 服务适配与实车验证待完成。

| 平台 | 已完成实现 | 已取得的验证结果 | 仍待验证或实现 |
| --- | --- | --- | --- |
| macOS | 车辆核心、短信登录、钥匙串、历史与备份、菜单栏、登录启动、通知、地图 | 已安装，已有会话恢复与续期、14 类读取、停用日程与充电窗口写入回读、历史备份往返、测试通知点击、登录启动注册、原生地图及五页界面通过 | 新账号短信端到端、实际系统登录启动、完整睡眠唤醒、真实充电事件通知、车旁动作 |
| Windows 10/11 x64 | 共用页面与核心、WebView2 验证、DPAPI、文件面板、托盘、启动项、通知、Windows Hello | 交叉编译、专属代码与测试目标编译、NSIS 包结构、模拟登录流程通过，已生成安装包 | 安装与运行、真实短信、DPAPI 跨重启、通知与启动唤醒、Windows Hello，用户已安排拿到包后测试 |
| Android ARM64 | 共用页面与核心、官方验证 WebView、Keystore、设备身份确认、通知、系统文件选择、前台采集、指令局部回读、控制页布局修复 | vivo V2408A / Android 16 真实短信登录、P2 读取与会话恢复、五页及主题检查通过，最新修正版已覆盖安装并核对 APK 摘要 | 修复后的实车自动刷新反馈、车窗与尾门动作、设备身份确认、通知、备份、长时间恢复与过期续期 |
| iOS ARM64 模拟器 | 共用页面与核心、Swift 官方验证窗口、iOS 钥匙串、设备身份确认、通知、系统文件选择、前台采集 | iPhone 17 / iOS 27.2 release 安装与启动、首次登录入口、浅深主题、安全区、共享账号覆盖安装后会话恢复与 14 类读取、空调启动回执与车辆回读通过 | 短信流程现场复核、空调关闭与其他车控、通知与文件往返、实体设备签名与分发 |
| 原生 HarmonyOS | ArkTS + ArkWeb、Rust 生产服务核心、官方登录验证、加密凭据、文件桥接与前台刷新 | API 18 模拟器真实短信登录和 P2 概览通过，用户后续测试反馈暂未发现其他问题，20 项前端、42 项原生、4 项验证桥接回归通过 | 逐项操作与长时间运行记录、通知与卡片、Pura 80 Pro 真机验收 |

Android 与 iOS 自动采集在应用前台运行，进入后台后暂停。macOS 和 Windows 提供关闭窗口后留驻菜单栏或托盘的实现。平台的具体构建方式与历次验证证据见宿主说明。[原生应用记录](../apps/native/README.md)

## 2026-11-13 alpha.7 全平台发布

- 高德和 Apple 地图位置经用户在本地 macOS 验证通过后，源提交 `febccdd` 已推送到 main，发布 `v0.1.0-alpha.7`，构建号为 1007。
- macOS Apple Silicon、macOS Intel、Windows x64、Android ARM64、iOS ARM64 模拟器和 iOS ARM64 未签名 IPA 六个包全部构建成功。前端与各桌面端测试、严格 Clippy、附件上传及 SHA-256 校验通过，发布后的六项摘要已与 GitHub 文件摘要逐项核对。
- 全平台更新说明以上次全平台 `alpha.5` 为基线，包含 `alpha.6` 的 Windows 验证回调权限修复及本次地图坐标修复。各端新包的实机安装与登录按已有待测范围继续验证。[Release 下载](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.7) · [完整构建记录](https://github.com/pepsing/Norr/actions/runs/43445504044)

## 2026-11-13 Apple 地图坐标修正

- 用户确认上一版本高德位置已修复，Apple 地图可以打开但存在位置偏移。Apple 此前与 Google 共用旧坐标偏好，默认把车辆 GCJ-02 值直接传入链接。
- Apple 改为独立按车辆坐标来源输出 WGS84，GCJ-02 执行一次逆转换，WGS84 直接传递。界面标注为“高德与 Apple 坐标来源”，按车辆保存。高德及 Google 的链接通过回归比对。
- 14 项前端测试、类型检查及生产前端构建通过，覆盖 GCJ-02、WGS84、境外坐标与旧 Google 偏好组合。macOS release 已替换 `/Applications/Norr.app`，签名和安装后二进制 SHA-256 比对通过。点击原生页面 Apple 地图按钮已打开网页，接收到转换后的经纬度。用户随后确认 Apple 地图位置修复有效。
- 本地验证包为 `target/map-check/Norr_0.1.0_macos-arm64-apple-map-check.zip`，用户已确认提交到 GitHub 并触发全平台发布。适用交付项 Hard Gate、Purpose Gate、Liveliness、Craftsmanship 均为 PASS，采用原有视觉与交互，坐标选择说明已覆盖高德和 Apple 的实际作用范围。

## 2026-11-13 高德位置偏移本地验证

- 用户确认 Google Maps 中位置准确，高德内嵌图存在偏移。当前前端对原始坐标执行 WGS84 转 GCJ-02，本机缓存坐标经转换约向东南偏移 500 米。检查高德嵌入页脚本确认其直接使用传入坐标，用户随后确认取消重复转换后高德位置准确。
- 本地验证版将高德默认改为直接标注车辆坐标。高德内嵌与跳转共用坐标结果，GPS 转换选项独立按车辆保存，旧 Google / Apple URL 与坐标偏好通过回归核对。
- 13 项前端测试及类型检查、生产前端构建通过。新增回归覆盖两种高德模式、嵌入与跳转一致性、Google / Apple URL、境外坐标、车辆偏好、存储不可用和无效读数。
- macOS release 已本地构建并替换 `/Applications/Norr.app`，签名校验与安装后二进制 SHA-256 比对通过。应用恢复已有会话，原生窗口确认高德默认直接标注、地图成功显示，外部高德落点与内嵌参数一致。验证包位于 `target/map-check/Norr_0.1.0_macos-arm64-map-check.zip`，用户已核对实际停车点并确认修复有效。
- 本轮适用交付项 Hard Gate、Purpose Gate、Liveliness、Craftsmanship 均为 PASS，沿用原有页面视觉，地图设置表达实际作用范围，验证结果与坐标系推断分别记录。

## 2026-11-13 Windows 单平台发布

- 手动发布新增 `platform` 选择，`windows` 只执行前端检查、Windows 测试与打包，上传 Windows x64 安装程序和 SHA-256 清单。`all` 与每日定时任务生成全平台包。
- 发布元数据记录平台范围，全平台任务以上次全平台版本为基线，Windows 单平台发布后仍可补齐其他平台。草稿重试同时匹配源提交与平台。
- `v0.1.0-alpha.6` 已发布 Windows x64 安装程序和 `SHA256SUMS.txt`，源提交为 `62414c9`，构建号为 1006。前端检查、43 项 Windows Rust 测试、严格 Clippy 与 NSIS 打包通过。
- 云端自动发布遇到单个构建产物直接解压到根目录的差异。已补齐单产物目录处理与回归，14 项发布脚本测试、actionlint 和差异检查通过。复用本次 CI 安装包，由本机发布脚本完成上传并核对远端 SHA-256 与大小，未重新编译安装包。[Release 下载](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.6) · [构建记录](https://github.com/pepsing/Norr/actions/runs/43438726666)
- 本轮文案交付检查的 Hard Gate、Purpose Gate、Liveliness、Craftsmanship 均为 PASS，发布范围、恢复过程与实机待测状态按实际结果记录。

## 2026-11-13 Windows 验证结果提交权限修复

- `alpha.5` 已收到官方滑块回调，但 Tauri 自定义协议 IPC 按 HTTP `Origin` 校验权限，来源仅含 `https://h5.app.polestar-auto.com/`。先前权限只匹配完整验证页面，导致结果提交继续被 ACL 拦截。
- 验证窗口权限新增官方域名来源，保留完整页面匹配用于 postMessage 传输。原生命令继续核对窗口当前完整地址、待处理窗口标识和验证字段。
- ACL 回归改为读取构建生成的权限与能力配置，使用 Tauri 的 Windows 解析器测试域名来源与完整页面来源，在 Mac 上也可执行。新增来源用例修复前失败，修复后通过。
- 提交错误按权限拦截、连接未就绪和已知原生校验原因显示提示，未知错误使用通用提示。41 项 Rust 测试、6 项 JavaScript 回归、严格 Clippy 通过。Windows 的 43 项 Rust 测试也已通过，修复已随 `alpha.6` Windows 包发布。Windows 真机滑块完成后继续发送短信仍待复测。

## 2026-11-13 密码登录 ACL 与 Windows 滑块回调修复

- `alpha.3` 和 `alpha.4` 的密码登录命令漏加主窗口 ACL，导致请求在原生权限检查时被拒绝。已补齐共用 `main-app` 权限，四端随新包取得修复。
- Windows 官方滑块页面的默认回调仅处理 Android / iOS 浏览器标识，Windows 验证成功后无法返回结果。验证窗口改用官方 `?from=webview` 回调，接收同来源、当前主框架的消息，再提交给原生验证处理。失败显示重试提示，重复回调仅提交一次。
- 原生测试使用与应用启动相同的 Tauri Context，确认短信与密码登录可从本地主窗口调用，其他窗口与远程来源被拒绝。新增 Windows 验证窗口 ACL 测试，检查带查询参数的官方页面可以提交验证结果。
- 密码 ACL 回归在修复前复现失败，修复后本机 40 项 Rust 测试和严格 Clippy 通过。4 项 JavaScript 回归覆盖官方回调模式、来源校验、提交失败重试和取消，并接入 CI。使用下载的官方页面脚本离线复现 Windows 默认回调丢失，改用 webview 模式后成功传入原生 IPC。
- `v0.1.0-alpha.5` 已发布，源提交为 `a639905`，构建号为 1005。Windows 原生权限回归、release 测试与 Clippy 通过，六个包构建、上传与 SHA-256 校验全部成功。Windows 实机滑块完成后发送短信、收到短信并登录，以及真实密码登录仍待车友复测。[Release 下载](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.5) · [构建记录](https://github.com/pepsing/Norr/actions/runs/43434058122)

## 2026-11-13 iOS 未签名真机 IPA

- 新增 `npm run build:ios:unsigned`，使用 iPhoneOS SDK 和 `aarch64-apple-ios` 构建，输出 `Payload/Norr.app` 结构的未签名 IPA。安装前需使用有效证书与匹配的描述文件重新签名。
- GitHub iOS 任务分别构建模拟器 ZIP 和真机未签名 IPA，Release 要求六个包齐全，并将 IPA 纳入 SHA-256 校验。发布说明标明重新签名要求。
- 本地真机归档、IPA 压缩包完整性、ARM64 架构、Mach-O `IOS` 平台与无签名状态检查通过，模拟器与真机归档混用会报错。模拟器重新构建与签名验证、10 项发布脚本测试、actionlint 和差异检查通过。重签名安装及真机运行待验证。
- `v0.1.0-alpha.4` 已发布，源提交为 `7470b4e`，构建号为 1004。云端六个包全部构建成功，附件与 SHA-256 上传校验通过。下载后的 IPA 已独立核对真机平台、ARM64、构建号及无签名状态。[Release 下载](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.4) · [构建记录](https://github.com/pepsing/Norr/actions/runs/43419885890)
- 文案 Hard Gate PASS，签名与待测范围明确。Purpose Gate PASS，命令和附件名称对应实际用途。Craftsmanship PASS，上述构建与校验结果已记录。Liveliness 为本轮构建流程改动的非适用项。

## 2026-11-13 alpha.3 发布

- `v0.1.0-alpha.3` 已发布，源提交为 `7039607`，构建号为 1003。包含国行手机号密码登录和 Android 桌面图标 N 占比与留白调整。[Release 下载](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.3)
- macOS ARM64、macOS Intel、Windows x64、Android ARM64 和 iOS ARM64 模拟器五个包均已上传，SHA-256 校验通过。全部构建与发布任务成功。[构建记录](https://github.com/pepsing/Norr/actions/runs/43361629675)
- 本次完成云端构建与发布。真实密码登录、车辆读取及重启恢复仍待验证。

## 2026-11-13 国行密码登录

- 共用登录表单增加「短信登录 / 密码登录」切换，密码登录填写中国大陆手机号与 Polestar 账号密码。macOS、Windows、Android 和 iOS 共用这一入口与原生处理流程。
- 对照本机留存的官方 Android 4.25.0 客户端 `VerificationCodeLoginViewModel`、`PscnAccountRepo` 与 API 声明，确认 `POST /user/api/v2/oauth/login/password`，请求字段为 `clientId`、`phone`、`password`、`autocrt`。通过现有签名网关发送，沿用既有登录响应解析和会话续期。
- 密码按原文提交，提交结束、切换方式、取消和更改手机号时清空输入。Rust 请求入口使用 Zeroizing 管理密码字符串，持久化仍只保存登录会话。密码请求失败时显示专用提示，原生登录互斥锁防止并发提交。
- TypeScript、39 项 Rust 测试、9 项前端回归、严格 Clippy 通过。模拟 IPC 检查错误重试、短信切换、忙碌状态、键盘提交、会话接入、取消清空与缺少登录配置。四个平台标识下的 320 / 1280 像素浅深主题共 16 组布局通过，页面错误为 0。
- 已随 `v0.1.0-alpha.3` 发布四端安装包。真实账号密码换取会话、车辆读取及重启恢复仍待验证。
- Hard Gate PASS，密码遮罩、错误提示与禁用状态已检查。
- Purpose Gate PASS，登录方式切换复用已有页签样式，表单字段对应官方接口。
- Liveliness PASS，沿用项目 ENERGY 2 / RHYTHM 2 / MOTION 1、字标与浅深配色。
- Craftsmanship PASS，类型检查、回归测试及上述模拟交互与布局通过，实测范围明确记录。

## 2026-11-13 macOS Intel 自动构建

- GitHub Actions 新增 `macos-15-intel` 任务，与 ARM64 分别运行测试、Clippy 和原生打包，归档前校验主程序架构与签名。
- 每日 alpha 发布要求同时具备 `macos-arm64.zip` 与 `macos-x64.zip`，Release 下载表与 SHA-256 清单覆盖两种 Mac 架构。
- `v0.1.0-alpha.2` 已发布，五个安装包与 `SHA256SUMS.txt` 上传并校验通过，源提交为 `6e8d790`。[Release 下载](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.2)
- 本地 actionlint 与 10 项发布脚本测试通过。Intel 云端测试、Clippy、打包与上传通过，下载后的应用主程序确认是 `x86_64`，ad-hoc 签名校验通过。Intel Mac 安装、启动和登录仍待车友验证。[构建记录](https://github.com/pepsing/Norr/actions/runs/43354167152)

## 2026-11-13 充电设置档位修复

- 原生充电设置加入快捷档位和步进滑杆。目标电量默认快捷值为 40%、50%、60%、70%、80%、90%、100%，滑杆按 5% 调节。交流电流默认快捷值为 6、8、10、13、16、20、24、32 A，滑杆按 1 A 调节。
- 选项按车辆返回的范围过滤，并补入范围端点。已有非标准目标电量如 83% 保留原值供确认，缺失读数使用范围内的默认值。异常范围禁用提交。
- 改动位于四端共用 React 页面，发送仍经过操作确认、车辆能力检查、厂商回执和局部回读。验证使用模拟 IPC，实际充电写入与四端安装包运行待后续验证，本轮完成源码修复。
- `npm run build`、9 项前端测试和 `git diff --check` 通过。浏览器模拟原生入口逐一点击全部快捷值，核对 75% 与 15 A 的发送参数、键盘步进和端点、发送中禁用、失败提示与恢复重试。
- Hard Gate PASS。320、390、1280 像素宽度的两类弹窗在浅深主题下无页面横向溢出，窄屏档位换行、单位完整，键盘和取消操作通过。
- Purpose Gate PASS。大字号突出待提交设置值，快捷档位支持常用值选择，滑杆提供范围内调节，复用现有确认弹窗。
- Liveliness PASS。沿用 DESIGN.md 的 ENERGY 2 / RHYTHM 2 / MOTION 1、Archivo 数字、橙色滑杆和细线分隔。
- Craftsmanship PASS。测试覆盖默认范围、特殊端点、已有非标准值、固定范围、无效能力值及共享账号能力门控。实车与打包验证范围已明确记录。

## 已完成的功能

- 中国大陆手机号短信登录与密码登录、短信官方滑块、会话保存、已有会话恢复、global 授权续期、服务发现和车辆列表。密码登录自 `v0.1.0-alpha.3` 起随包提供，真实账号验证待完成。
- 14 类车辆读取，包括电池、车身、空调、里程、目标电量、电流上限、健康、空气质量、位置、软件信息与安装计划、空调日程、全局充电窗口和充电地点。
- 23 类命令已接入协议和界面，覆盖门锁、空调、寻车、尾门、车窗、空气预清洁、充电设置、日程与软件安装。发送前检查当前会话车辆、适配平台、逐车能力和参数范围，厂商服务校验操作授权，回执记录服务结果与独立回读证据。
- SQLite 长期历史、近期离线缓存、日期与车辆筛选、电量及里程趋势、充电片段和推算行程、指令与采集记录、CSV/JSON 导出、版本 1/2 JSON 备份恢复及重复合并。
- 高德免 Key 嵌入地图，有有效车辆坐标时默认加载，以及高德、Google Maps、Apple 地图外部入口。最新 macOS 安装包已实查自动加载地图与位置标记，位置坐标系和停车点准确性仍需车旁核对。
- 车辆、控制、充电、记录和设置共用页面，浅深主题、手机布局、P2/P4 的 176 张官方来源素材。控制页已恢复设计稿的分类和主卡片，历史页已补齐摘要、趋势、记录详情与数据管理布局。
- Hisingen 会话与历史导入限定在 macOS 开发构建。release 提供 Norr 备份恢复，已导入记录继续保留来源。

命令的实车验证结果按下方具体操作记录。快捷组合、充电费用与优化等浏览器演示功能的原生接入状态见待办。[车辆核心范围](../crates/vehicle-core/README.md) · [界面与素材记录](../apps/web/README.md)

## 2026-11-12 实施记录

### 设计与独立工程

- 完成界面工具与技术栈研究，确定可复用 React 页面和极星视觉方向。
- 品牌命名为 Norr 北行，演示主车型调整为 Polestar 2，加入 P2/P4 外观素材与选择器。
- 建立独立仓库及前端、原生宿主、车辆核心和鸿蒙目录，完成初始化构建与素材校验。

### macOS 与 P2

- 接入 Rust 车辆核心与 macOS 宿主，通过开发入口复用原有 Hisingen 会话，完成真实续期与 14 类读取。
- 17:11 至 17:16，用户完成停用空调日程的新增、生效星期编辑和删除。独立列表回读核对新增身份、编辑字段和删除后的完整空列表，结果均一致。
- 17:19 与 17:21，用户保存和编辑停用的跨午夜充电窗口。服务回执保持 accepted，后续专属读取确认起止时间、分钟精度与停用状态一致。
- 完成历史导入预览、重复合并、CSV/JSON 导出与版本 1/2 备份恢复验证。开发导入的旧记录与 Norr 指令按来源显示。
- 接入系统登录启动、通知、睡眠唤醒和地图。用户确认收到测试通知，点击返回设置页。
- 根据用户提供的截图修正控制页、充电页与设置页结构，补查五个主页面并美化历史页。移除 release 中的 Hisingen 导入入口及对应命令。
- 补齐首次安装的短信登录流程，完成原生官方滑块加载、重载和取消验证。Mac 真实短信换取授权仍待测试。

### Windows

- 完成 Windows 系统适配和 x64 交叉编译，生成 NSIS 安装包，包含 WebView2 安装引导。
- 接入当前用户 DPAPI、托盘、系统启动项、通知、睡眠唤醒、Windows Hello 和文件面板。
- 提供可手动触发的 GitHub Actions 构建工作流。Windows 实机安装与登录等待用户或车友验证。

### Android

- 完成 Kotlin 原生插件、Rust 移动入口、Android 构建与签名配置，生成约 35 MB 的 ARM64 测试 APK，最低 Android 7.0。
- 用户在 vivo V2408A / Android 16 上通过另一部可收短信的手机完成登录，读取到绑定的 P2。用户确认此次使用共享车辆账号。
- 强制关闭后重新打开，应用恢复登录会话和车辆。覆盖安装修正版后继续恢复成功，安装 APK 与交付 APK 的 SHA-256 一致。
- 实机检查五个主页面、浅深主题、权限提示和返回键关闭操作弹窗。修复充电页说明在窄屏被挤成单字竖排的问题，并验证修正版。
- 早期共享账号的控制按钮被本地车主条件禁用，随后用户实测确认该条件有误。修复与后续验证见下方共享账号记录，Android 修正版已构建并覆盖安装，车控与设备身份确认继续作为待测项。

### iOS

- 建立 Tauri iOS 工程与 Swift 系统插件，最低部署版本为 iOS 15.0。Android 与 iOS 共用移动宿主入口，iOS 使用独立应用标识 `app.norr.ios`、数据目录与钥匙串。
- 接入官方短信验证 WebView、设备密码或 Face ID 确认、通知、文件导入导出与前台生命周期。移动端 TLS 使用内置根证书集合。
- 完成 Apple Silicon 模拟器 release 构建，应用随包携带界面、字体与车型素材。补齐顶部与底部安全区间距。
- 修复通知跳转读取同步阻塞主线程导致的白屏，补齐模拟器钥匙串权限与 Xcode 登录配置传递。修正版已安装并启动，登录配置提示正常，主题偏好在覆盖安装与重新打开后保留。
- 检查未登录页面、短信登录表单、浅深主题、状态栏与上下安全区。本轮没有发送短信或车辆指令，登录后的车辆页面与系统功能继续按待测项记录。

### 共享账号控制修复

- 用户确认同一共享账号可在官方 Polestar App 控制空调。iOS 本地真实快照同时返回 `owner=false`、`supportsParkingClimatization=true` 和 `platform=ICUP`。
- 前端 `unavailableReason` 和 Rust `command_request` 原先都要求 `owner=true`，导致请求在本地被拦截。两处判断已修正为逐项能力检查，归属字段继续保留，实际授权由厂商服务判定。当前会话车辆、平台、能力缺失或 false、参数范围检查继续生效。
- 增加前端 3 项回归，以及 Rust 共享账号空调验证测试，覆盖车主、共享账号、归属未知、未绑定车辆、未适配平台和能力状态。前端回归、TypeScript、前端生产构建、Rust 工作区 37 项测试及格式检查通过。
- 修正版已重新构建并覆盖安装到 iPhone 17 / iOS 27.2。原共享账号会话自动恢复，14 类读取成功。实查“控制 → 调节空调 → 开启空调 → 确认页 → 取消”，入口与确认按钮可用，取消后返回控制页。
- 22:24:33，用户在 iOS 模拟器用该共享账号执行开启空调。厂商回执为 `completed`，消息为“服务报告已完成”。22:24:55 的独立回读确认为“回读一致”，车辆上报时间晚于指令，空调状态为 `active`、目标温度 22 °C、剩余 30 分钟。22:25:14 再次读取保持运行状态。空调关闭与其他车控仍待逐项实测。

本次修复的适用交付检查如下。

- Hard Gate PASS，真实快照、回归测试、厂商完成回执与指令后的车辆上报共同确认共享账号空调启动成功，其余动作按实际验证范围记录。
- Purpose Gate PASS，移除错误的归属条件，使控制入口依据逐项车辆能力显示可用状态。
- Liveliness PASS，实查控制页沿用 Norr 字标、Archivo、暖橙活动导航与空调状态卡片。
- Craftsmanship PASS，37 项 Rust 与 3 项前端测试通过，iOS 覆盖安装、会话恢复、确认页与取消动作通过，用户执行空调启动后约 21 秒取得一致回读。

### 橙色运行状态与地图默认展示

- 按用户提供的官方 App 截图，为空调运行、空气预清洁运行和车辆解锁加入橙色背景。车辆页快捷控制、控制页主卡片、净化入口及对应停止或锁车按钮共用状态样式。采用 `#FF8000` 橙底与深色文字，普通文字对比度约 6.37∶1，悬停约 5.64∶1。
- 橙色状态由成功的车辆读取驱动，空调 `active`、车锁 `locked=false`、空气预清洁 `state=1` 分别触发。等待回执、未知值、读取失败以及停止或锁车后的回读均有对应测试。
- 高德地图在有效位置到达时自动展示，支持收起与重新展开，按车辆保存的坐标系在首次渲染时恢复。设置页同步说明自动加载会向高德提供车辆坐标。
- 前端 5 项回归、TypeScript 与生产构建通过。模拟原生 IPC 检查浅深主题和 320、393、768、1280 像素共 8 种布局，均无横向溢出。键盘打开和关闭弹窗、减少动态效果、模拟命令失败及独立回读后的颜色切换通过。本轮实车命令发送数为 0。
- 地图模拟响应检查自动加载、无位置与读取失败、保存坐标系、收起与重开，以及 320、393、1280 像素布局。另用公开测试坐标确认高德实际地图渲染。
- macOS 与 Android 完成最终打包。macOS 已覆盖更新到 `/Applications/Norr.app`，用户允许钥匙串访问后会话恢复，车辆读取成功。实际窗口显示高德底图与车辆位置标记，进入页面时自动加载。当前回读为空调关闭、车门已锁，控件显示普通状态。
- Android 包沿用此前实机安装的测试证书，签名与 16 KB 对齐通过。用户连接手机后已完成覆盖安装，读取手机已安装的 APK，SHA-256 与交付包一致。应用恢复原有会话，显示 22:46:30 的新车辆上报，车门与空调快捷控制恢复可用。运行中橙色效果的实车核对仍待用户操作。iOS 与 Windows 可在重新构建共用界面后取得本轮修改。

本轮界面交付检查如下。

- Hard Gate PASS，成功回读驱动状态，模拟数据明确标识，8 种主题与宽度组合无溢出，橙色文字对比度达标，空值与失败状态回归通过。
- Purpose Gate PASS，橙色表达正在运行或已解锁的状态，地图自动加载减少查看位置的操作步骤，短颜色过渡帮助识别状态变化。
- Liveliness PASS，沿用 ENERGY 2 / RHYTHM 2 / MOTION 1、Archivo 与车型影像，橙色集中用于运行反馈，保持极星方向的留白和细线分区。
- Craftsmanship PASS，5 项前端测试、类型检查、两端构建与包校验通过，键盘和减少动态效果检查通过，本机覆盖安装、会话恢复及地图自动显示完成实查。

### 指令触发的局部回读修复

- 用户在 Android 测试空调与车门后发现，界面需要手动刷新才能显示新状态。原实现会在指令后立即读取全部 14 类数据，随后由 10 秒检查周期的采集任务跟进。首次读取可能取得车辆上报前的状态，整组请求也会等待较慢的其他接口。
- 指令收到服务结果后通过原生事件立即唤醒回读任务。空调操作读取 `climate`，门锁及车窗、尾门操作读取 `exterior`，净化操作读取 `airQuality`。其余支持独立回读的命令沿用已有接口映射。
- 读取结果合并到对应车辆的最新快照，保留其他项目原有的观测时间。通过 `vehicle-updated` 事件更新界面，顶部提示同步显示等待、新旧数据、失败或回读一致。命令结果未知时仍继续核对车辆。
- 车辆尚未上报目标状态时，每次回读结束后间隔 2 秒继续检查，指令发出后最多跟进约 2 分钟。确认、拒绝或目标被新指令替代后结束对应跟进。普通自动采集关闭时，指令回读仍生效。切换车辆后继续核对原指令，并更新指令历史。
- 前端 5 项测试、TypeScript、Rust 38 项测试与严格 Clippy 通过。新增回归覆盖自动采集关闭、不同车辆、相反指令、拒绝、确认、超时，以及空调和车身交替回读。
- 浏览器模拟原生事件验证空调开关、门锁开关、净化开关共 6 次操作。初始全量读取为 1 次，操作后通过局部读数自动更新，手动刷新次数为 0。另验证拒绝及读取失败保持真实状态，回读提示在 320、393、1280 像素浅深主题下无溢出。
- Android 修正版已构建，并在用户解锁手机后成功覆盖安装到 vivo V2408A。从手机读回的 APK 与交付文件 SHA-256 一致。APK 沿用原测试证书，v2 签名、ZIP 与 ELF 16 KB 对齐、包内原生库一致性均通过。实车按钮后的自动回读效果交由用户验证。
- 本轮先交付 Android。macOS、iOS 和 Windows 现有安装包待重新构建后取得这次回读修复。

本轮交付检查如下。

- Hard Gate PASS，读数与服务结果分别呈现，延迟、拒绝和失败场景均有验证，6 组提示布局无溢出，实车验证范围如实记录。
- Purpose Gate PASS，按钮操作事件触发相关数据回读，局部结果直接更新状态，短时跟进覆盖车辆延迟上报。
- Liveliness PASS，沿用 Norr 现有提示、字体、色彩和橙色运行反馈，ENERGY 2 / RHYTHM 2 / MOTION 1。
- Craftsmanship PASS，38 项 Rust 与 5 项前端测试通过，6 类操作模拟更新通过，Android 构建、签名与覆盖安装通过。

### 控制页布局与车窗尾门确认

- 用户指出控制页操作顺序和手机布局偏离设计稿。车窗、尾门弹窗此前复用了 12 项车身状态表，窄屏通用样式又将列表操作按钮排到说明下方。这两处已修正。
- 控制列表恢复设计稿的文字在左、操作在右，以及主卡片的栅格、留白与字号。原先用于充电页的窄屏换行规则限定在充电区域。
- 车窗与尾门依据成功回读显示打开或关闭动作，点击操作后直接进入确认。状态未知时提供明确的动作选择，能力缺失与不支持继续显示原因。仅支持尾门解锁的车辆直接进入解锁确认。
- 为保留额外开关与尾门解锁功能，确认弹窗增加默认收起的“其他车窗操作”和“其他尾门操作”。完整车身读数可通过“查看车身开闭状态”查看。
- 对照运行中的设计稿，浅深主题与 320、393、600、760、1280 像素共 10 组布局的首行尺寸、按钮位置、字体、间距和主卡片栅格均一致。20 组车窗及尾门确认弹窗检查通过，确认按钮在首屏可见，页面无横向溢出，Escape 关闭后焦点返回入口。
- 模拟原生 IPC 验证状态未知、读取失败、能力不支持、仅尾门解锁，以及额外动作仍进入确认。完整 12 项车身状态保留。前端 6 项测试、Rust 工作区 38 项测试、TypeScript 与 Android 生产构建通过。实车车窗及尾门动作仍待用户验证。
- Android APK 已完成 v2 签名、ZIP 与 ELF 16 KB 对齐、包内原生库一致性校验。用户解锁手机后重试成功，已覆盖安装到 vivo V2408A。从手机读回的 APK 与交付包 SHA-256 一致。
- 共用界面源码包含本轮修复，macOS、iOS 与 Windows 现有安装包待重新构建。

本轮界面交付检查如下。

- Hard Gate PASS，未知状态与能力限制有明确反馈，10 组布局和 20 组弹窗检查通过，安装与实车验证范围按实际结果记录。
- Purpose Gate PASS，主要开关动作直接进入确认，额外动作默认折叠，完整状态通过独立入口查看。
- Liveliness PASS，复用设计稿的 Archivo、细线分区、左右对齐与留白，沿用 ENERGY 2 / RHYTHM 2 / MOTION 1。
- Craftsmanship PASS，6 项前端与 38 项 Rust 测试通过，设计尺寸对照、键盘焦点、Android 构建、包校验与实机覆盖安装通过。

## 2026-11-13 进展汇总与鸿蒙准备

- 最新 Android 测试包已覆盖安装到用户的 vivo V2408A，手机读回 APK 与交付文件摘要一致。包含共享账号能力判断、橙色运行状态、高德地图自动加载、指令触发的局部回读，以及车窗和尾门的确认弹窗与手机列表布局修复。修复后的实车自动刷新、车窗与尾门操作反馈待用户提供。
- 最近一轮已通过前端 6 项、Rust 38 项测试，以及 10 组布局对照和 20 组弹窗检查。macOS、iOS 和 Windows 的现有包需要重新构建才能取得最新局部回读与控制页布局修改。
- 已按用户要求关闭 iOS 模拟器，执行完成后确认运行中的模拟设备列表为空。已有模拟器安装与实车空调启动验证记录保留在上文。
- 鸿蒙当前处于方案与环境准备阶段。可以先用模拟器推进共用页面、ArkTS 与 Web 桥接、Rust 核心编译、网络及登录流程验证。官方验证码在模拟器中的实际兼容性待验证，后续真机核对安全存储、身份确认、通知、前后台恢复及车辆控制。ArkWeb 支持模拟器及 Web 与原生通信。[ArkWeb 说明](https://developer.huawei.com/consumer/cn/doc/HarmonyOS-Guides/web-component-overview/)
- 本机为 Apple Silicon，已有 Node.js、npm、Rust 和 Cargo。常用应用与 SDK 目录检查未发现 DevEco Studio 或鸿蒙 SDK，`hdc`、`ohpm` 和 `hvigorw` 未在 PATH 中发现。后续准备 DevEco Studio、匹配的 HarmonyOS SDK 与模拟器镜像，并配置 Rust OHOS 编译目标和 Native 链接工具。[开发环境说明](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/ide-software-install/) · [Rust OHOS 目标](https://doc.rust-lang.org/rustc/platform-support/openharmony.html)
- 真机阶段准备华为开发者账号和对应设备的调试签名，账号登录及实名认证由用户完成。首轮评估 DevEco 自动签名。[自动签名说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/ide-signing-auto/)
- 按当前 P2 短信登录、读取与控制范围，初步估算页面可运行版约 1～2 天、核心测试版约 3～7 个工作日、补齐系统能力及真机问题约 1～2 周。各阶段按累计工作量理解，待 Rust TLS / HTTP/2 / gRPC 与官方验证码验证后修订。鸿蒙工程尚待初始化，当前完成项为调研与环境检查。

## 2026-11-13 Issue 规范与自动构建

- 新增“问题反馈”和“功能建议”表单。问题表单保留版本、平台、设备、复现步骤、预期与实际结果，并为车控提供发生时间、服务回执及独立回读字段。字段 ID 固定，便于后续 Codex 读取和定位。表单开头说明截图与日志脱敏范围。
- 新增 PR 模板和 `CONTRIBUTING.md`，说明 issue 验收条件、Codex 接手方式、检查结果与真机待验证项。`AGENTS.md` 补充共享账号能力、局部刷新、回读证据与回归审查要求。
- `Checks and packages` 覆盖 PR 检查、main 自动打包和手动触发。PR 执行前端与 macOS、Windows 原生检查，主分支生成 macOS ARM64、Windows x64、Android ARM64 和 iOS ARM64 模拟器产物，保留 14 天。
- 已配置登录构建配置及 Android 签名所需的 5 项仓库 Secrets。Android 复用当前测试证书。首次 CI 修正了旧 Android SDK 安装动作、桌面测试前的前端资源生成，以及 iOS Xcode 子进程的配置传递。iOS 构建使用权限为 `0600` 的临时 `.env.secrets`，任务结束时删除。
- 提交 `30a3524` 的 5 个 CI 任务全部成功。前端 6 项测试、类型检查与生产构建通过，macOS 39 项、Windows 40 项 release 测试及两端格式、严格 Clippy 通过。四端安装产物已上传，主分支 push 自动触发验证成功。[构建运行](https://github.com/pepsing/Norr/actions/runs/43290331554)
- 下载后的 macOS、Android、iOS 文件通过 ZIP 完整性检查。两个 Apple 应用的 ARM64 架构和签名通过，iOS 包标识为 `iPhoneSimulator`。Android APK 签名与此前安装包证书一致，16 KB ZIP 对齐通过。Windows NSIS 完整性通过，包内程序为 x86-64。已核对四端构建日志未出现登录构建配置原值。
- 四端产物已下载至本机 `target/ci/43290331554/` 下各平台目录。本轮完成 CI 构建与产物校验，新包的安装、登录和实车验收继续按下方待办记录。Windows 本轮在 GitHub 原生 Windows runner 上执行了 DPAPI 与验证码解析回归。

本地 Codex 继续承担设备、模拟器、钥匙串和真实账号调试。Cloud 可按 issue 承担独立修复与 PR 工作，启用前需要重新授权当前 Codex GitHub 连接并选择仓库环境。当前由维护者发起 issue 修复任务，GitHub PR 自动审查可在 Codex 仓库设置中配置。[参与开发](../CONTRIBUTING.md)

本轮表单与文档的适用项检查如下。

- Hard Gate PASS，表单 YAML、字段 ID 和标签存在性检查通过，已完成与待验证范围按实际结果记录。
- Purpose Gate PASS，复现字段服务于问题定位，车控证据字段用于区分服务处理与车辆状态，PR 模板承接验收结果。
- Liveliness PASS，采用面向车友的中文字段和 Norr 车型、账号与控制术语，表单使用 GitHub 原生控件。
- Craftsmanship PASS，工作流通过 actionlint，新增与修改说明中的 32 个本地链接有效，Git 差异格式检查通过，四端 CI 与下载产物校验通过。

## 2026-11-13 每日 alpha 发布

- 用户确认每天北京时间 03:20 检查 main，版本从 `v0.1.0-alpha.1` 递增。`Daily alpha release` 按上次成功发布的源提交判断是否存在更新，未发布的失败构建会在后续运行中重试。支持从 Actions 选择 main 手动运行。
- 发布任务固定源提交，复用四端构建，并在全部成功后上传四个安装包及 `SHA256SUMS.txt`。上传完成后核对远端 SHA-256，再将草稿发布为预发行版。发布串行执行，同一提交的未完成草稿复用版本号与构建号。
- 自动说明汇总上次发布后的 PR 标题与直接提交摘要，关联 issue 来自提交、PR 正文及 GitHub 的关闭关联，展示标题、链接和状态。当前仓库没有 issue，首版据此显示未关联。PR 关联接口与关闭关联字段已进行只读校验，固定样本覆盖 issue 去重和说明生成。
- 首版 `v0.1.0-alpha.1` 对应提交 `085f6f4`，构建号为 `1001`。发布流程的 7 个任务全部通过，包含发布脚本 9 项、前端 6 项、macOS 39 项与 Windows 40 项测试，以及四端打包。[首版 Release](https://github.com/pepsing/Norr/releases/tag/v0.1.0-alpha.1) · [完整发布运行](https://github.com/pepsing/Norr/actions/runs/43310237585)
- 再次对相同提交手动执行，仅提交检查任务运行，构建与发布均跳过，Release 数量和版本号保持为首版。[无更新跳过验证](https://github.com/pepsing/Norr/actions/runs/43314007690)
- 从 Release 下载的 5 个附件与远端摘要一致，四个安装包全部通过 `SHA256SUMS.txt` 校验。Mac 与 iOS 签名、Android 签名与 16 KB ZIP 对齐、Windows NSIS 完整性通过。四端安装包均包含登录构建配置，测试包保存于 `target/releases/v0.1.0-alpha.1/`。
- macOS 与 Android 版本为 `0.1.0-alpha.1`。Android versionCode、Mac 与 iOS bundleVersion 均为 `1001`，iOS 系统短版本按平台格式使用 `0.1.0`。下一版会继续递增原生构建号。各端正式签名及新包真机、实车验收继续保留在待办中。

本轮版本说明与发布流程的适用项检查如下。

- Hard Gate PASS，Release 已标记预发行，平台、签名、P4 支持与实测范围按现有结果说明，首次关联 issue 为空时如实显示。
- Purpose Gate PASS，安装附件按版本与平台命名，摘要和 issue 链接用于定位改动，校验文件用于核对下载内容。
- Liveliness PASS，采用 Norr、Polestar 2、alpha 版本及具体车辆功能用语，说明沿用中文与 GitHub 原生排版。
- Craftsmanship PASS，actionlint、9 项发布回归、完整 GitHub 发布和无更新跳过验证通过，5 个附件摘要与安装包结构校验通过。

## 当前测试包与分发

2026-11-13 完成 GitHub 提交准备检查，用户确认创建私有仓库。已通过本机 GitHub CLI 创建 `pepsing/Norr` 并配置 `origin`，源码使用 `main` 作为远端默认分支。Codex GitHub 连接返回需要重新认证，本轮使用已验证登录的 GitHub CLI。[私有仓库](https://github.com/pepsing/Norr)

提交范围已补充排除 Playwright 调试快照，现有忽略规则覆盖本地登录配置、签名材料和构建目录。README 同步当前 P2 支持范围、最新 Android 修复与原生构建配置。代码许可、第三方字体和图标许可、车辆素材来源说明已保留。

以下保留此前本机交付包，路径相对于仓库根目录。最新 CI 产物及验证结果见上方构建记录。

| 平台 | 本地构建产物 | 分发状态 |
| --- | --- | --- |
| macOS | `target/release/bundle/macos/Norr_0.1.0_macos-arm64.zip` | 17,096,664 字节，应用已更新到 `/Applications/Norr.app`，本地 ad-hoc 签名，Developer ID、公证及 Intel 构建待完成 |
| Windows | `target/x86_64-pc-windows-msvc/release/bundle/nsis/Norr_0.1.0_x64-setup.exe` | 约 16.6 MiB，Windows 代码签名与实机测试待完成 |
| Android | `target/android/Norr_0.1.0_arm64-test.apk` | 36,580,624 字节，包含指令局部回读和控制页布局修复，沿用原 Android 测试证书签名，已覆盖安装到 vivo V2408A |
| iOS 模拟器 | `target/ios/Norr_0.1.0_ios-arm64-simulator.zip` | 15,578,953 字节，包含共享账号控制修复，已在本机 iPhone 17 模拟器运行，实体设备分发待完成 |

Android 交付包 SHA-256 为 `77c978bcb36643f3ac9177c9423ee2d41063ea79d766be4ea16170037e618ddb`。APK v2 签名、ZIP 与 ELF 的 16 KB 对齐检查通过，包内原生库与当前构建产物一致。

macOS ZIP 的 SHA-256 为 `715d39c82b138e3183d0a12aba60acea8aabe066c0d9822609d44e64bae1d611`。应用严格签名校验与 ZIP 完整性检查通过，已安装的可执行文件与交付构建一致。

iOS 模拟器 ZIP 的 SHA-256 为 `219a0aad198c7437e63c49394143bb25b242fdd4a223d1f6134c336b101f1a6f`。模拟器包不能直接安装到实体 iPhone。macOS、Android 与该 iOS 包均包含共享账号修复。橙色状态与地图默认展示已打入 macOS、Android，iOS 与 Windows 现有包需重新构建后包含本轮界面修改，Windows 包还需合入共享账号修复。

最新四端 alpha 包已发布到 GitHub Release，并下载到 `target/releases/v0.1.0-alpha.1/`。前一轮 CI 包位于 `target/ci/43290331554/`，此前本机交付包按上表记录。Polestar 车辆图片的公开分发授权状态仍待确认，素材来源与摘要已记录。[Release 下载](https://github.com/pepsing/Norr/releases) · [第三方说明](../THIRD_PARTY_NOTICES.md)

## 待办与验证条件

2026-11-24 新增两阶段适配待办：第一阶段先交付 CarPlay 车辆信息小组件，第二阶段交付 iPhone Duo 深度适配。独立 CarPlay App 与 Live Activities 保留为后续评估项。

2026-11-14 使用 Norr 当前会话验证中国区 2021 款 Polestar 2（ICUP）的 `HealthService/GetHealth`。09:14 收到 169 字节响应，原始 Protobuf 中四轮告警字段 9–12、实测压力字段 39–42、参考压力字段 43–44 全部缺失，保养数据正常返回。车辆上报时间为 2026-11-10 07:32。Norr 本机快照、页面与直接请求的解析结果一致，相关缺失值及参考压力解析测试通过。此结果记录本次车辆响应，告警是否仅在异常时上报仍待确认。

| 工作 | 当前状态与验证条件 |
| --- | --- |
| 第一阶段：CarPlay 车辆信息小组件 | 已按[设计稿](design/carplay/preview.html)实现「北行车影」。iOS 26 起可在 iPhone「设置 → 通用 → CarPlay → 对应车辆 → 小组件」添加。车图跟随 App 外观，在北行「设置 → 偏好 → CarPlay 小组件」选择侧面或前侧。车下仅列车型与可用电量。已在 iOS 模拟器安装应用、识别小组件扩展，并以固定数据[渲染两个视角](design/carplay/native-preview.png)。**ToDo**：实体 iPhone 与车机显示验收。 |
| TestFlight 0.2.1 (1026) | CarPlay 构建已上传，Apple 已处理完成并加入现有「Norr 公测」组，状态为「正在测试」。此归档包含「北行车影」，Duo 首轮适配在归档后本地提交。[TestFlight 构建记录](https://appstoreconnect.apple.com/teams/57610506-1097-4e33-ad27-ca8b70ac357a/apps/6836276990/testflight/ios/64596c1d-3ba7-4c5e-8c62-b2916e619d03) |
| 第二阶段：iPhone Duo 首页与弹窗 | 已接入 iOS 窗口左右安全区和 UIKit 当前有效的折叠分割区域。P2/P4 首页按内容宽度切换单列与双列，书本姿态将两列放在折线两侧，桌面半折姿态在上区展示车辆和导航，确认弹窗限制在单个可用区域。复用当前车辆与指令状态。[Apple 适配指南](https://developer.apple.com/iphone-duo/prepare/) |
| Duo 验证 | 浏览器固定样本覆盖 382、385、594、669、951 px 和非对称安全区。模拟切换姿态时，24.5 °C 输入、进行中的指令与回读保持，模拟发送次数为 1。普通 iPhone 模拟器的 WKWebView 键盘与旋转测试通过。已在 iOS 27.1（24A94425）的 iPhone Duo 模拟器安装并启动北行。使用同一原生折线代码与固定 P2 样本，在 Device Hub 实测合盖外屏、内屏展开、书本与桌面半折；951 × 669 pt 书本姿态的车图和电量分处折线两侧，669 × 951 pt 桌面姿态的车图与导航位于上区。**ToDo**：系统分屏与 Duo 真机验收。 |
| Duo 截图审查与 TestFlight 反馈 | 已审查 P2 六种姿态、控制页与空调弹窗，对照 1021、1024、1025 的三条 Duo 真机反馈。1027 已修复外屏横向、书本式控制页分栏与内屏竖向车图比例，加入系统底栏、下拉刷新优化、仅重查车况的入口及快捷指令车辆列表。P2 六种姿态已复查。**ToDo**：真机下拉性能、实车和 Watch 回读、多车快捷指令。[审查记录与截图](design/iphone-duo/review-2026-11-24.md) |
| TestFlight 0.2.1 (1027) | 已加入「Norr 公测」，状态为「正在测试」。测试说明涵盖 Duo 各姿态、刷新、待核对指令与多车快捷指令。[TestFlight 构建记录](https://appstoreconnect.apple.com/teams/57610506-1097-4e33-ad27-ca8b70ac357a/apps/6836276990/testflight/ios/013df4a8-4ec6-4956-beb5-7361628eb93e) |
| TestFlight 0.2.1 (1028) | 已加入「Norr 公测」，状态为「正在测试」。源码 `b7ac5b6`。Duo 外屏和完全展开的横向内屏使用系统侧栏，展开后转为竖屏时恢复底栏。模拟器中旋转保留控制页；真机体验待测试员反馈。[TestFlight 构建记录](https://appstoreconnect.apple.com/teams/57610506-1097-4e33-ad27-ca8b70ac357a/apps/6836276990/testflight/ios/6c10bfaf-cf42-4c27-b10f-46b32a77a5bc) |
| TestFlight 0.2.1 (1029) | 已加入「Norr 公测」，状态为「正在测试」。源码 `ddc01e5`。修复 Duo 展开横屏侧栏的显示及点击范围，外屏左右横放在安全区内展示底栏。五种模拟器布局各点按五个入口通过，iOS 27.2.1 真机待回访。[构建记录](https://appstoreconnect.apple.com/teams/57610506-1097-4e33-ad27-ca8b70ac357a/apps/6836276990/testflight/ios/96a61c6e-8466-49fc-83a6-9a39eb7fd934) |
| Duo 后续页面 | **ToDo**：逐页检查控制、充电、历史和设置的跨折线排布，以及换车后的状态。独立多窗口与内外屏同时显示另行评估。 |
| Android P4 会话凭据（优先） | hotfix 代码和隔离模拟器检查已完成，按 Android 单平台工作流发布。覆盖首次空存储、P2/P4 加密写入和恢复、续期覆盖、旧格式兼容、未知类型拒绝与密文认证失败；反馈手机真实登录仍待验收。 |
| 小组件切换账号/车辆后的旧数据 | Android 已纳入 alpha.7 hotfix；iOS/macOS 修复已纳入 alpha.8 / TestFlight 1024。无对应快照时清空，保留外观设置；旧更新按队列和读取时间校验。系统桌面换号、换车、首读失败仍待真机验收。 |
| Watch 待核对命令阻断后续控制 | P2/P4 修复与固定样本通过，已纳入 alpha.8 / TestFlight 1024。仅十分钟内同类操作阻断；无关操作不阻断，过期仍标记未确认，不自动重发。待真机检查状态再次变化后的刷新、核对和重新操作。 |
| Watch P4 能力查询异常影响车况 | 模拟 HTTP 回归通过，已纳入 alpha.8 / TestFlight 1024。账号车库核对仍必需，能力失败或车辆类型缺失时继续读取车况，控制保持未知；真实服务降级及恢复待验收。 |
| Siri 回读同步到页面与小组件 | 持久化、回执、旧时间及账号/车辆隔离测试通过，已纳入 alpha.8 / TestFlight 1024。局部回读合并到历史、发送页面事件并更新对应小组件；旧版无账号标记的组件需主应用刷新一次。真机语音、冷启动及桌面刷新待验收。 |
| 关于北行 | 待实现。在设置中加入「关于北行」，显示当前安装包的应用版本和构建号，例如 `0.1.0 (1016)`。验收时对照安装包元数据，确认两次应用版本相同的构建仍可区分。 |
| Windows 首轮测试 | 用户或车友安装 x64 包，验证短信登录、车辆读取、退出后恢复、托盘和通知 |
| Android 系统功能 | 使用现有手机验证通知权限与点击、JSON 备份导出恢复、后台与锁屏暂停、返回后刷新、过期续期 |
| Android 最新修复反馈 | 最新包已安装，待用户验证指令后的自动状态更新、车窗与尾门确认交互和实车动作 |
| 四端 alpha 更新包 | `v0.1.0-alpha.1` 已发布，macOS、Windows、Android、iOS 模拟器均已构建并校验，包含局部回读与控制页布局修复，新包安装与实车验收待执行 |
| iOS 验证 | 已有共享账号会话恢复、车辆读取及空调启动回读通过，短信流程现场复核、空调关闭与其他车控、通知与备份待验证，实体设备还需开发签名 |
| macOS 新账号登录 | 使用可收短信的账号完成登录、退出后恢复与续期，保留现有原生验证窗口结果 |
| P2 车旁验证 | 使用具备相应授权的账号核对闪灯、空调与其他车辆动作，目标电量、电流上限和临时充电在有充电条件时验证 |
| 手机首页精简 | 2026-11-14 已实现窄屏首页的电量、续航、门锁和空调快捷控制，车辆详情与位置通过全屏详情入口查看，总里程移入行程读数。320、393、402、760 CSS 像素下无横向溢出，首轮 393 × 852 的 Polestar 2 首页入口下沿为 671px，底栏上沿为 783px；320 × 740 时分别为 652px 与 671px。深浅主题、键盘返回、详情滚动固定关闭按钮、失败数据及能力受限状态检查通过。iPhone 17 模拟器已安装并恢复真实数据，详情触控滚动、胎压隐藏、地图加载与返回首页通过。vivo V2408A 已覆盖安装本地测试版 0.1.0-dev.1006（versionCode 1006），用户确认系统安装提示后成功，09:50 最终版已打开并恢复车辆连接，首屏完整显示核心读数、快捷控制及详情与位置入口 |
| Polestar 2 胎压明细展示 | 2026-11-14 已按厂商返回的真实车型隐藏 P2 四轮实测压力、参考压力及逐轮状态。保养、健康和行程数据继续展示，其他或未识别车型保留已返回的胎压数据。组件回归和模拟 IPC 的 P2/P4 切换检查通过。后续取得有效胎压或告警响应后重新评估展示方式 |
| 多设备会话 | 核对各设备续期、重新登录及厂商授权策略是否相互影响 |
| P4 服务 | 接入 HUANFU / Geely 分支，后续需要已绑定 P4 的账号和车辆，目前可用测试车辆为 P2 |
| 共用功能缺口 | 退出账号、完整实时状态订阅、充电地点编辑、快捷组合、更多空调参数、历史保留与删除管理、行程标签、应用自动更新等待实现 |
| 原生 HarmonyOS | 先准备 DevEco、SDK 与模拟器，建立 ArkTS + ArkWeb 工程并验证 Rust 网络和官方验证码，后续安排真机系统能力及车控验收 |
| 充电费用 | 按用户要求暂缓 |

本次手机首页与胎压调整通过 17 项前端测试及 41 项 Rust 测试，Android 与 iOS 模拟器构建成功。真实车辆控制操作验收仍沿用上述待办。

2026-11-14 随后将手机首页的充电入口合并到卡片状态区，左侧为状态与简短上报时间，右侧为“充电详情”。393px 视口下卡片由约 200px 降至 174px，点击区域高 44px。早于当前年份的数据保留年份，完整时间可在车辆详情中查看。320px 深浅主题、读取失败、跨年时间、充电跳转和桌面布局检查通过，17 项前端回归测试通过，Android 与 iOS 模拟器构建成功。09:57 安卓覆盖安装成功，09:58 两端均已打开新版并恢复车辆连接，实际截图确认充电入口与状态区并排显示。

随后按用户确认的四入口方案，将手机首页快捷控制调整为车锁、空调、尾门与寻车横排，默认行高 96px。尾门与寻车通过选项面板复用现有能力判断和操作确认，车锁与空调显示实时读取状态。320–760px 四列排列无横向溢出，1280px 桌面入口检查通过，键盘打开/返回、运行状态强调、能力缺失与读取失败状态通过。模拟 IPC 验证所有新增入口与确认流程，鸣笛闪灯测试指令仅发送至模拟接口。10:05 四入口版已覆盖安装到 vivo V2408A 与 iPhone 17 模拟器，两端连接真实车辆后首屏截图检查通过。17 项前端回归测试通过。

用户评审四入口版后认为首页过于繁杂，已恢复门锁与空调两张卡片。充电入口采用合并后的紧凑状态区，尾门与寻车仍可通过全部控制进入。四入口试验组件与专用样式已移除，双卡确认流程、320px 深色布局、桌面布局及 17 项前端回归检查通过。双卡版已安装并启动 iPhone 17 模拟器，真实数据首屏截图检查通过。Android 双卡版于 2026-11-14 10:13 成功覆盖安装，已启动并通过手机首页截图核对：门锁与空调两张卡片、紧凑充电入口均显示正常。

2026-11-14 10:19 按用户反馈为手机首页增加有上限的自适应纵向间距。随可视区域高度在三个主要区块间分别增加 0–24px，700px 及以下保持紧凑间距。360×740 与 393×852 首屏入口可见，320×568 深色布局可滚动访问全部入口，桌面仍为三张卡片。详情和门锁确认弹窗通过模拟 IPC 检查，未发送真实车辆指令。两端构建成功并安装至安卓手机和 iPhone 17 模拟器，截图检查通过。首次同时构建产生共享资源目录冲突，已改为顺序构建并确认车辆图片恢复。

随后用户验收发现 iOS 首屏仍有滚动且详情入口偏低。原间距按完整屏高计算，未扣除顶部 62px 与底部 34px 安全区，页面实测高 899px，超过 874px 屏幕。已按安全区内高度计算间距，并按底栏高度加 16px 设置底部留白。重新构建、安装 iPhone 17 模拟器后，原生 WebView 实测 scrollHeight 与 innerHeight 均为 874px，尝试滚动后 scrollY 仍为 0。两个底部入口上移约 25px，与导航栏相距约 23px，最终截图核对通过。

- Hard Gate PASS。正式模拟器构建中的页面无额外滚动，底部入口与导航栏没有重叠。
- Purpose Gate PASS。安全区从可用高度中扣除，区块间距与底栏留白按实际可用空间计算。
- Liveliness PASS。保持既有车辆摄影、字体和状态配色，间距延续双卡布局。
- Craftsmanship PASS。iOS 构建、安装、真实 WebView 尺寸测量与截图检查完成，320px 深色页面可滚动访问底部入口。

2026-11-14 10:38 修复 iOS“车身与门锁”弹框无法关闭。模拟器复现时背景页面 scrollY 为 100，触摸事件命中关闭图标，合成 click 的纵坐标却减去了 100 并落在 HTML 元素。Modal 原先仅设置 body overflow:hidden，现改为固定背景并保存滚动位置，关闭后恢复样式、滚动位置与触发按钮焦点。普通弹框高度扣除上下安全区，全屏车辆详情保留完整视口布局。新版已构建并安装至 iPhone 17 模拟器，通过实际点击验证滚动后的“车身与门锁”及操作确认弹框关闭。未执行真实车控指令。浏览器模拟 IPC 验证关闭及 Escape、100px 滚动位置和焦点恢复，17 项前端测试通过。

- Hard Gate PASS。模拟器复现旧版点击失效，并在新版实际点击关闭成功。
- Purpose Gate PASS。固定背景消除滚动坐标偏移，安全区约束保证标题与关闭按钮可触达。
- Liveliness PASS。沿用现有弹框、图标和配色。
- Craftsmanship PASS。关闭恢复滚动及焦点，iOS 构建安装与 17 项前端测试通过。

2026-11-14 10:42 完成弹框与页面滚动相关补查，另确认底部导航切换保留旧页滚动位置。320×568 复现控制页滚动 350px 后切回首页，首页仍滚动 166px，标题位于屏幕上方。现于页面切换后的布局阶段归顶。浏览器复测首页 scrollY 为 0，弹框关闭仍恢复原 100px 位置；iPhone 17 模拟器实际翻页后返回首页，标题与车图完整显示。新版已安装至模拟器。另检查详情、位置、确认弹框、遮罩关闭、Escape、弹框切换及小屏长内容，未复现新的关闭失效，17 项前端测试通过。本轮覆盖上述相关流程。

- Hard Gate PASS。模拟器实际点击验证详情、位置和确认弹框关闭，切页后首页顶部完整可见。
- Purpose Gate PASS。新页面从顶部展示，关闭弹框恢复原阅读位置。
- Liveliness PASS。沿用现有页面及弹框视觉。
- Craftsmanship PASS。320px、402px 和桌面弹框检查、17 项前端测试及 iOS 构建安装通过。

本次界面交付检查采用 antislop DURING。

- Hard Gate PASS。320–1280px 的适用布局及深浅主题检查通过，详情与位置入口、关闭、充电跳转、全部控制、确认弹窗和键盘焦点已在模拟 IPC 中检查，浏览器无页面异常。
- Purpose Gate PASS。两张快捷卡对应门锁与空调，状态区合并充电入口以减少独立行高，详情与定位图标提示各自入口。
- Liveliness PASS。沿用 DESIGN.md 的 ENERGY 2 / RHYTHM 2 / MOTION 1、Archivo、车辆摄影和橙色状态强调，电量与续航作为首屏主要读数。
- Craftsmanship PASS。复用原有控制确认、能力判断与 Modal 焦点管理，新增车型与地图分离回归测试，检查数据缺失和读取失败状态。

### Android 系统栏主题同步

2026-11-14 在 vivo V2408A / Android 16 真机确认应用深色页面上下仍有浅色系统区域。现通过主窗口命令同步 Android 内容背景、状态栏及导航栏图标颜色，本机保存主题并在启动和系统配置变化时恢复。应用选择的主题覆盖系统区域外观。实现沿用 [Android 系统栏适配说明](https://developer.android.com/develop/ui/views/layout/edge-to-edge)。

修复 APK 已构建并安装到该手机，真机截图确认深色背景配浅色系统图标、浅色背景配深色系统图标，浅色冷启动恢复通过。浏览器模拟 IPC 检查深浅切换调用和深色刷新恢复。TypeScript 检查、17 项前端测试、41 项 Rust 测试及差异格式检查通过。

- Hard Gate PASS。真机深浅主题下系统图标清晰，首页内容与导航完整可见。
- Purpose Gate PASS。系统区域背景随应用主题同步，图标颜色与背景保持对比。
- Liveliness PASS。沿用 DESIGN.md 的配色、车辆摄影、电量读数与橙色选中状态。
- Craftsmanship PASS。Android 构建安装、双向主题切换、浅色冷启动及 58 项现有测试通过。其他 Android 系统版本的原生系统栏行为尚待真机验证。

### 纯黑背景预览

2026-11-14 按用户要求先将系统栏同步修复提交为 `18a3b89`，随后将深色页面背景、浏览器主题色和 Android 系统区域背景设为 `#000000`，卡片使用深灰层级。此版本供用户比较效果。

Android 与 iOS 构建通过，iPhone 17 模拟器已安装并实际查看纯黑首页。Android 首次安装因手机锁屏取消，解锁后重试安装成功，vivo V2408A / Android 16 真机确认页面、状态栏和手势区域均为纯黑，系统图标清晰。浏览器模拟 IPC 验证 320、360、402、430、1280px 无横向溢出，详情弹层背景为纯黑，关闭与浅色切换正常，17 项前端测试通过。

- Hard Gate PASS。当前预览验收范围内，模拟器首页文字与导航可读，五种宽度无横向溢出。
- Purpose Gate PASS。纯黑页面和系统区域对应用户提出的显示效果比较，深灰卡片区分内容。
- Liveliness PASS。车辆摄影、电量读数和橙色强调提供页面焦点。
- Craftsmanship PASS。双端构建、模拟器与 Android 16 真机实看、浏览器主题切换和 17 项前端测试通过。

### 手机首页车图裁切修复

2026-11-14 确认手机首页 `3.8:1` 居中裁切截掉轮胎下缘。现改为 `3.2:1`，纵向取景位置为 60%，并将自适应留白的基准高度从 700px 调为 730px。检查 80 张 Polestar 2 / 4 侧面素材，车身主要像素位于源图 y=242～645，新的取景范围 y=216～666 能保留车顶和轮胎下缘。

- Hard Gate PASS。360×750、402×874、430×932 浏览器检查无多余纵向滚动或横向溢出，320px 小屏可正常滚动。
- Purpose Gate PASS。车图区增加高度，自动留白相应收缩，保证车辆轮廓完整。
- Liveliness PASS。沿用已确认的纯黑主题、车图和双卡首页。
- Craftsmanship PASS。17 项前端测试、Android 与 iOS 构建通过，修复版已安装到 Android 16 手机和 iPhone 17 模拟器，两端实际查看轮胎下缘完整。

### 深色首页汽车卡片

2026-11-14 将深色首页汽车卡片设为炭灰背景，车型、年份和门锁状态使用浅色文字。用户授权本地批量抠图后，从准确配置的官方棚拍图派生 80 张透明侧面图，覆盖 P2 的 30 套、P4 的 50 套车漆、轮毂和下饰板组合。深浅车图统一为 1440 × 810，切换主题保持车身位置和完整轮胎。素材清单记录原始图、分割参考图、方法和 SHA-256，可通过 `scripts/prepare-vehicle-cutouts.py` 重建。

80 张透明图已逐张在炭灰背景联系表中核对，尺寸和摘要全部通过。macOS、Android 与 iOS 模拟器构建通过。本机 `/Applications/Norr.app` 已更新、通过签名校验并恢复真实车辆连接；iPhone 17 模拟器已覆盖安装，首页深浅切换和轮胎下缘实际查看通过。Android 最终版已安装到 vivo V2408A 和模拟器。TypeScript、20 项前端测试、41 项 Rust 测试、3 项 Android 仪器测试与差异格式检查通过。iOS 真机验证按用户要求保留待办。

- Hard Gate PASS。已查看的双端首页车型文字清晰，车顶及轮胎下缘完整。
- Purpose Gate PASS。炭灰车图背景与纯黑页面形成可辨认层级。
- Liveliness PASS。沿用车辆摄影、橙色强调和现有字号层级。
- Craftsmanship PASS。80 张素材校验、64 项测试、类型检查、Android lint 及三个宿主构建安装通过。Android 小组件三尺寸的系统主题切换已在真机检查，iOS 真机验证保留待办。

### 桌面车辆详情布局

2026-11-14 将健康与保养、行程读数、车辆位置拆为三个独立区块。窗口宽度达到 1280px 时并排三列，761–1279px 时健康与行程并排、地图占下一行，760px 及以下纵向排列。各区块按内容高度排布，消除健康区被右侧地图和行程拉长产生的大块空白。

本机 macOS 应用已重新构建、覆盖安装并通过签名校验，实际查看三栏排列。此次本机截图使用缓存车辆读数，车辆服务尚未连接、地图未加载。浏览器检查 320、760、800、1000、1100、1279、1280、1440px，以及深浅主题、P4 胎压表、空读数和独立详情弹层，均无页面横向溢出；地图设置展开及显示切换通过。TypeScript、20 项前端测试和差异格式检查通过。

- Hard Gate PASS。已检查的宽度下内容完整，桌面三栏及窄屏换行符合预期。
- Purpose Gate PASS。健康、行程和地图各自占据独立区域，减少无内容的纵向留白。
- Liveliness PASS。沿用现有字体、读数层级、主题配色和地图控件。
- Craftsmanship PASS。复用现有详情组件与数据逻辑，类型检查、20 项测试及 macOS 构建安装通过。

## 验证记录与文档检查

截至 Android 交付，TypeScript 检查、macOS 的 36 项开发回归与 37 项 release 回归、macOS 严格 Clippy 均通过。Windows 专属代码与测试目标通过编译检查。Android release APK 构建、签名与对齐通过。

iOS 接入后重新通过 TypeScript、前端生产构建、iOS 编译与严格 Clippy、macOS 36 项回归，以及 Windows / Android 编译检查。最终模拟器包通过本地签名校验、安装与实际启动检查，已修复本轮发现的白屏、钥匙串权限和登录配置问题。

Android 浏览器模拟 IPC 检查了 320、393、756 像素的浅深主题登录布局，覆盖取消、发送失败、冷却、换号、错误验证码重试、车辆读取失败与空车辆状态，页面错误为 0。修复后的充电操作行另在 320、393、600、756、1280 像素检查。此前 macOS 历史页、设计还原和实车操作的详细记录保留在宿主说明中。[历次验证记录](../apps/native/README.md#验证记录)

本次进展文档检查适用项如下。

- Hard Gate PASS，平台、账号权限、测试结果和待办均依据现有记录及用户确认，记录正文通过链接与格式检查。
- Purpose Gate PASS，平台表用于定位当前可测范围，实施记录用于追踪结果，待办表保留对应的设备和账号条件。
- Liveliness PASS，记录沿用 Norr 名称及项目术语，以具体操作和验证结果表达进展。
- Craftsmanship PASS，测试包路径、Android 文件大小与摘要已核对，鸿蒙宿主说明同步模拟器先行安排及环境准备，文档链接与格式检查通过。
