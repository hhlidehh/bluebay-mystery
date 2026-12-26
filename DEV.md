# 蓝湾之谜 · NEXUS 开发指南

在仓库根目录运行 `npm start`，打开 [本机工作站](http://127.0.0.1:4173/)。需要 Python 3。也可直接运行 `python -m http.server 4173 --bind 127.0.0.1`。按 Ctrl+C 停止。无需安装游戏依赖。使用 ES 模块分离内容和界面，因此通过 HTTP 加载。静态托管只需 index.html、js、css 和 assets，相对路径支持子目录。

**带进度升级时先核对来源。** 同一个浏览器配置、协议、主机名和端口下才共享 localStorage。旧站用 localhost 时，127.0.0.1 是另一个来源。原来双击 HTML 的存档也无法由 HTTP 页面自动读取。可在原站浏览器开发工具的本地存储中把 `aquarium_save` 的值原样保存为本地 JSON，在新站设置里导入。旧数据含案件密码与邮件，勿公开。

## 代码入口

| 文件 | 职责 |
| --- | --- |
| index.html、js/main.js | 工作站骨架、启动、存档提示和 UI 动作分发 |
| js/content/ | 只读案件定义。index.js 冻结数据并声明门禁和报告规则 |
| js/core.js、events.js | 进度动作、访问校验、历史、报告判定和事件 |
| js/save.js、workspace.js | v2/v3/v4 纯迁移、存储边界、文件引用和个人工作区 |
| js/wm.js、desktop.js | 唯一窗口控制器、任务栏、时钟、通知、壁纸 |
| js/browser.js、mail.js、case.js、endings.js | 网页、邮件、证据和结案界面 |
| js/files.js、sonar.js、audio.js | 虚拟文件、查看器、扫描面板、唯一海浪播放实例 |
| css/ | style 定义工作站令牌与通用组件，sites、workspace、sonar 分管网站、档案和仪器 |

## 怎样扩展

1. 新应用在 main.js 的 `windows` 注册表声明固定 ID 和标签，在 wm.js 的 paths 加入线性图标。控制器生成 id 及 idBody 容器。用应用工厂接收 context，调用 open、save、changed、toast，独占内容区。受限应用要在 allowed 回调和核心动作中都检查条件。需要还原几何信息时更新 save.js 的窗口白名单。
2. 页面在 pages.js 声明稳定 id、legacy、type、title、url、keywords、theme、gate、wave、body、links、evidence。虚拟 URL 由 resolve 解析，所有跳转通过 navigate 和 canAccess。内网密码用 locks，检索结果用 archive，深层映射用 depths。内页不进入搜索。主题用 sites.css 的 #web 作用域，必要的结构在 browser.js 中生成。
3. 邮件在 accounts 和 mail 中关联账户。保留旧 index，新增 ID 不与网页重复。动态邮件由事件发放，canAccess 限制接收前的可见性。证据在 evidence.js 写入原文、来源、已有时间，并在文档声明引用。正文用 `data-page`、`data-collect`、`data-action` 标记交互。正文模板仅允许审阅过的本地内容。玩家输入通过 textContent、value 或 esc 写入，禁止拼接可执行 HTML。
4. 核心动作修改案件状态，成功后 changed 刷新界面并落盘。报告使用 rules 的组间全部满足、组内任一满足，matches 是纯匹配接口，progress 还检查五条门槛。连线不进入判定。事件在 core.js 声明 id、trigger、when、effect，按数组顺序执行，默认一次，可设 enabled 为 false。在 save.js 按验证后的事实恢复事件标记，避免执行存档提供的效果。测试事件只在 tests 里定义。
5. 在 workspace.js 通过 original 声明原件及权限，在 files.js 用 registerViewer 注册查看器。副本保存来源，媒体只允许白名单内相对路径。新增查看器如持有资源需返回清理函数。当前音频只用于网页，没有可见音频文件。
6. 新字段先在 fresh 提供默认值，再在 migrate 或 restoreWorkspace 校验。案件进度与 ui、work 分开。键为 `aquarium_save_v4`，首次迁移保留 `aquarium_save`。不保存正文、账户密码或扫描 HTML。手动导入覆盖前确认，重置需两次确认并清除本游戏两个键。纯静态门禁只服务解谜，不能保护实际秘密。

## 验证

- `npm run check` 对比固定清单，无需浏览器。`npm test` 还需 Node 24、Git 和包含基线提交的历史。
- `npm run e2e` 依次运行流程、布局和会话测试，需要 Playwright、Edge 或 Chromium。详细环境见 [回归报告](docs/TEST_REPORT.md)。
- tests/extract.cjs 仅从固定 Git 基线生成旧内容期望值。直接执行会重新生成内容文件，日常校验只运行 npm test。正式内容获批变更后先审阅差异，再同步冻结基线测试及清单。`node tests/manifest.js --write` 会重写清单，不应用于消除未解释的差异。
