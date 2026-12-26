# NEXUS 重制进度

基线 75bbb9022162f4de314162423376aeb9fd02a1d6，工作分支 remake/nexus。保留原静态托管、两件素材、所有人物、正文、密码、解锁顺序、结案条件及深度表。禁止联网查询和新增正式剧情。两份未跟踪资料不参与施工。

采用原生 ES 模块、相对 URL 和本地存储。浏览器通过 HTTP 加载，游戏无需构建、服务端逻辑或第三方运行库。

## P0 · 内容基线、统一权限、进度迁移与可玩回归

完成 js/content、core、save 与应用入口拆分，替换旧 js/data 混合逻辑。测试固定旧提交逐项比较，保留 3 账户、11+1 邮件、14+9+5 网页、31 证据、10 组检索、三结案和残缺拼图文案。保留有效五条门槛，疑点交策划。node --test tests/core.test.js 通过 5 项，node tests/play.cjs 在 Edge 实际从委托进入两邮箱、三个门禁、三结案及五深层页面，修复窗口遮挡后通过。下一步 P1 处理窗口与软件外观。

## P1 · 工作站、浏览器与邮件客户端

完成 index、css/style 与 sites、js/desktop、wm、main、browser、mail、save。窗口支持边缘吸附、切换、最大化与还原、缩放、布局恢复和重置。加入启动、设置、收藏、搜索、邮件阅读及站点主题。保留原文、读信与手动取证分离。npm test 5/5，Edge play 和 layout 通过，截图见 docs/screens，390 宽采用应用切换。下一步 P2 文件、笔记与证据板。

## P2 · 虚拟文件、图纸查看器、档案与证据板

新增 js/workspace、files、case、css/workspace，更新 core、save、mail、browser、endings、main。副本仅存来源和位置，打开时查权限；图纸复用原图，海浪保留网页声效。个人备注和连线不参与结案。npm test 6/6，npm run e2e 两组 Edge 通过，含地图缩放、移动删除恢复、笔记和连线刷新、邮件副本及定位，见 map、board 截图。下一步 P3 声呐与事件。

## P3 · DAS 波形、扫描记录、音频生命周期与原事件

完成 js/sonar、audio、events、core、save、browser、files、main 及 css/sonar，更新 tests、DEV 和本目录交付文档。原五组映射与授权顺序不变，空输入不揭晓答案，可选帮助需要确认。仅合法命中可解锁，新增事件未进入案件。npm test 清单和 8 项通过，npm run e2e 三组通过，额外窄屏流程通过。已保留素材并记录 18 张截图。四阶段完成，不合并、不推送、不部署。后续决策见 NEXT_STEPS.md。
