# NEXUS 回归报告

## 环境和复现

Windows，Node 24.19.0，Python 3.12，Playwright 1.62.1，Microsoft Edge 无头模式。使用隔离浏览器上下文，未对玩家实际浏览器存档进行写入。旧档由原字段构造，没有使用真实玩家存档。

| 命令 | 实测结果 |
| --- | --- |
| `python -m http.server 4173 --bind 127.0.0.1` | 通过。npm start 使用同一命令。首页、入口模块、页面数据、样式、PNG 和 MP3 均为 200，MIME 正确。本机 8080 已占用 |
| `node tests/browser.cjs` | 执行旧版，记录首页，复现未授权进入分区和两条证据提交被退回 |
| `npm run check` | 通过。固定内容清单和两件原素材摘要一致 |
| `npm test` | 清单通过，8 项 Node 测试全部通过 |
| `npm run e2e` | play、layout、session 三组通过，检查页面异常、HTTP 错误与外部请求 |
| PowerShell 设置 `$env:NARROW='1'` 后运行 `node tests/play.cjs` | 通过。主流程使用 390×844，声呐截图步骤切换各分辨率后返回窄屏 |

测试使用仓库相对子路径 /game/，本地测试端口 49813。测试库通过本机已有运行时提供。在本机 PowerShell 可先执行以下命令。其他开发机可自行在本地测试环境安装 Playwright 并提供 Edge 或 Chromium 可执行文件路径，使用 BROWSER 环境变量指定。游戏运行不依赖 Playwright。

```powershell
$env:NODE_PATH = "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules"
npm test
npm run e2e
```

默认截图会刷新 docs/screens，复测可设 SCREEN_DIR 指向临时目录。内容提取校验需要 Git 基线在本地，只有静态发布文件时不能重建该旧版本。

## 案件路线与回归范围

1. 空档开始，打开静音，读林默的委托与技术协助。输入未授权地址和包含标签的搜索词，验证不进入内部档案、不创建玩家输入的元素。
2. 按英文别名搜索官网，保存闭馆证据。从旧站登录进入门户，查看人员名单，登录分区和未开放检索，分别搜索陈志远和 9 号展缸。检查错误访问码，收集凭据和展缸证据。
3. 访问造船集团和人物资料，登录受害者与馆长邮箱。先试错密码。打开邮件不会代替手动取证，分别保存规则、草稿和警告。
4. 在同一调查中提交原三个合法方向。接收授权后检查 999 变化。按 [五组原映射](CONTENT_MIGRATION.md) 扫描，覆盖空值、错误大深度、重复命中、对比、历史读取、打开里页、前进后退及地址同步。
5. 从深层测绘打开原始 PNG，切换原图、放大与适应，下载到虚拟目录，移到桌面、回收并恢复。测试收藏、放入证据板、连线和删除、备注、笔记、刷新、邮件定位与副本阅读。关闭非当前标签后活动 ID 不变。
6. 独立测试通过音频元素的播放进度、静音与暂停状态确认海浪生命周期。关闭声呐时浏览器仍播放，切到空标签、未知网址、最小化或关闭浏览器时停止。未用听感评价音质。

**最短合法证据数为五。** 另以三个独立新状态分别验证下表，每组恰好五条，只有后两种能发放 DAS。下表是证据数最短的已验证组合，不声称点击次数最少。

| 方向 | 证据 ID |
| --- | --- |
| official | closed、missing、ship、press、lights |
| experiment | address、ship、missing、closed、specimen |
| truth | login、rules、underground、specimen、closure |

## 存档和错误

- v2、v3 纯迁移测试覆盖中文证据、重复与未知项、已读越界索引、旧正文和密码丢弃、权限不足的历史隔离与深层恢复。v3 另在浏览器实测，旧键保留，损坏 v4 后可确认从旧键恢复。
- v4 刷新保留原报告、活动标签、授权、笔记和连线。测试导出再导入、错误 JSON 结构、损坏内容暂停写入、两次确认的取消与完成、保留其他键、存储配额失败提示。
- 首次布局回归发现旧窗口遮挡桌面和任务栏，已改为固定任务栏。窄屏使用单应用切换，后台浏览器仍可向 DAS 提供信号。

## 截图

[旧版首页](screens/baseline.png) · [启动](screens/start.png) · [图纸](screens/map.png) · [证据板](screens/board.png)

| 分辨率 | 桌面 | 浏览器 | 邮件 | 窗口 | 声呐 |
| --- | --- | --- | --- | --- | --- |
| 1920×1080 | [桌面](screens/1920-desktop.png) | [官网](screens/1920-browser.png) | [阅读](screens/1920-mail.png) | [双窗口](screens/1920-pair.png) | [DAS](screens/1920-sonar.png) |
| 1366×768 | [桌面](screens/1366-desktop.png) | [官网](screens/1366-browser.png) | [阅读](screens/1366-mail.png) | [双窗口](screens/1366-pair.png) | [DAS](screens/1366-sonar.png) |
| 390×844 | [桌面](screens/390-desktop.png) | [官网](screens/390-browser.png) | [阅读](screens/390-mail.png) | 任务栏切换 | [DAS](screens/390-sonar.png) |

## 范围限制

未实测 Firefox、Safari、实体触屏、读屏器和外部托管平台。截图与浏览器流程是代表性检查，未穷举全部屏幕、缩放和输入组合。虚拟文件只持久化来源与玩家操作。浏览器不会跨来源自动发现旧档。剧情未做人工改写或补全。
