# 蓝湾之谜内容迁移

基线为 `75bbb9022162f4de314162423376aeb9fd02a1d6`。可机读映射见 [content.json](content.json)。包含旧名、稳定 ID、虚拟地址、类型、门禁、声学属性、链接、关键词、证据引用、原文时间、规则组、深度与素材摘要。

## 比对方法

tests/extract.cjs 通过 git show 读取固定旧版本，在 Node 隔离上下文中展开原模板。只把旧内联导航、取证和登录处理转换为数据属性，保留正文、日期、发件人、段落和原始线索。测试逐字段深比较，再以 SHA-256 核对转换后正文及两件素材。正文摘要针对标准化后的模板，不能直接与旧 JS 源码文件的摘要比较。旧页面内的装饰性符号作为原文保留，工作站软件图标另由 SVG 绘制。

## 页面与访问

| 旧页面 | 新 ID | 访问条件 |
| --- | --- | --- |
| NEXUS 首页、蓝湾水族馆、鳐鱼百科、李清禾 | home、aquarium、ray、li | 公开 |
| 蓝湾造船、蓝湾建筑设计研究院、蓝湾论坛、陈志远 | ship、design、forum、chen | 公开 |
| 蓝湾新闻网、蓝湾海洋研究中心、深海生命计划 | news、research、project | 公开 |
| DSLOP项目报告、DSLOP合作名单、DSLOP公开说明 | report、partners、about | 公开 |
| 9号展缸登录 | entry | 官网旧版入口，允许进入验证页 |
| 内部档案门户、人员名单、分区详情登录、未开放档案登录 | portal、staff、zoneLogin、restrictedLogin | archive |
| 分区详情 | zones | archive 加独立分区密码 |
| 未开放档案 | restricted | archive 加独立档案密码 |
| 9号展缸、陈志远档案 | tank、personnel | 通过 restricted 检索命中对应条目 |

原三道密码分别为 0421、BZ2008、BZ2011。10 组检索结果保留原顺序，纯说明条目没有无效链接。已通过门禁后可回访。旧档有受限检索权限且有相应历史、证据或已开深层记录时恢复命中标记。仅凭旧越权地址不补授门禁。

| 原表网页 | 深度（米） | 旧表名加 _深层 对应的新 ID |
| --- | ---: | --- |
| 蓝湾水族馆 | 2008 | foundation |
| DSLOP项目报告 | 2010 | observations |
| 分区详情 | 2011 | blueprint |
| 9号展缸 | 999 | contact |
| 未开放档案 | 2012 | last |

深层页需 DAS、表页权限和对应解锁记录，使用独立 das 虚拟地址。原图只随 blueprint 提供。海浪保留在声学页面，未增加音频档案。原始实现对名称含 9 号展缸的登录页也触发海浪，该页没有可解锁目标。

## 邮件、证据及报告

| 账户 | 旧数组索引顺序对应的新 ID |
| --- | --- |
| investigator 林默 | assignment、support，授权后追加 das |
| victim 李清禾 | visit、anonymous、diary |
| director 陈志远 | invite、expansion、maintenance、shutdown、notice、draft |

11 封初始邮件与 1 封动态邮件。旧索引仅恢复已读信息，正文和凭据来自只读定义。发送时间缺失时不推测，草稿标明所属账户。31 条证据见清单 evidence，每一项的 text 是旧中文键，time 为原时间线原文，空值不补日期。登录李清禾账户、进入内网、接收授权和有效回波沿用自动收集，其余按原文按钮操作。旧错误大深度产生的异常证据如无对应合法回波，不继承为有效证据。

所有方向均要求至少 5 条证据。以下为组间同时满足、组内任选。选择条件、提交与回读共用 progress。

| 原方向 | ID | 其他条件 |
| --- | --- | --- |
| 1 官方解释 | official | 两条时显示初步判断，到五条启用 |
| 2 深海实验 | experiment | ship 或 contract；tank 或 specimen；invitation、closure、warning、address、credentials、restart 中任一 |
| 3 深渊回响 | truth | rules、underground、tank 或 specimen 二选一、invitation 或 closure 或 warning 三选一 |
| 3 的失败分支 | fragment | 保留“残缺拼图”原文，旧版正常按钮不开放这个分支 |

只有第二或第三种合法报告提交后，点击接收才会开启第二章。一次性邮件、工具授权和原 9→999 文本效果不额外改动源码正文。深层有效扫描才发放 echo、response，各一次。没有增加其他事件。

旧版有些时间线标签与正文细节并不一致，例如职工凭据提示、闭馆报道年份描述。原文全部保留，待确认事项见 [后续清单](NEXT_STEPS.md)。
