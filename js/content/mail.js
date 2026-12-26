export default {
  "assignment": {
    "id": "assignment",
    "account": "investigator",
    "index": 0,
    "title": "📋 委托通知：蓝湾水族馆失踪案",
    "from": "NEXUS调查总局 <dispatch@nexus.gov>",
    "evidence": [],
    "links": [],
    "body": `
<h2>案件委托通知</h2>

<p>
调查员 <b>林默</b>，您好：
</p>

<p>
现正式委托您调查 <b>李清禾</b>（女，24岁）失踪一案。
</p>

<p>
<b>案件编号：</b>NX-2025-0713<br>
<b>失踪时间：</b>2025年7月13日<br>
<b>失踪地点：</b>蓝湾市废弃水族馆（蓝湾海洋馆）
</p>

<p>
我们对李清禾的网络账户进行了初步调查。她的个人邮箱为：
</p>

<blockquote style="background:#0a141c;padding:10px;border-left:3px solid #54dfff;">
📧 <b>qinghe_li@165.com</b>
</blockquote>

<p>
该邮箱目前处于<b>加密锁定</b>状态。我们未能获取访问权限。
</p>

<p>
技术部门分析发现，李清禾习惯使用<b>她最熟悉的事物组合作为密码</b>。
初步判断密码由<b>某个地点的英文名中的重要词汇 + 重要年份</b>构成。具体细节请查看下方"技术协助"邮件。
</p>

<p>
请您查看下方"技术协助"邮件，获取更多密码线索。
</p>

<hr>

<p style="color:#58dcff;">
⚠ 注意：收集到的所有证据请及时保存至案件档案。
</p>
`
  },
  "support": {
    "id": "support",
    "account": "investigator",
    "index": 1,
    "title": "🔑 技术协助：密码分析报告",
    "from": "NEXUS技术部 <tech@nexus.gov>",
    "evidence": [],
    "links": [],
    "body": `
<h2>密码分析报告</h2>

<p>
调查员林默，关于李清禾邮箱的密码，我们有以下发现：
</p>

<div class="clue">
<span class="tag">分析结果：</span>
李清禾在多个平台上使用的密码模式为：<b>一个对她有意义的地点的英文名的其中一个词 + 该地点的重要年份</b>
</div>

<p>
根据她的社交平台足迹，李清禾对<b>蓝湾水族馆</b>怀有特殊感情——她在个人博客中反复提及那里。
</p>

<p>
我们建议你在<b>NEXUS搜索</b>中查找该水族馆的官方网站：
</p>

<ul>
<li>找到水族馆的<b>官方英文名称</b>,提取<b>关键词</b></li>
<li>找到该馆的<b>成立/建馆年份</b></li>
<li>将二者组合尝试</li>
</ul>

<p>
<b>密码格式应为：</b>水族馆英文名中的关键词 + 建馆年份（四位数）
</p>

<p>
请在邮箱客户端中输入李清禾的邮箱地址和密码登录。
</p>

<button data-action="addAccount">
🔓 前往解锁受害者邮箱
</button>
`
  },
  "das": {
    "id": "das",
    "account": "investigator",
    "index": 2,
    "title": "📡 新工具授权：深海声呐系统 (DAS)",
    "from": "NEXUS深海监测部 <deep@nexus.gov>",
    "evidence": [],
    "links": [],
    "body": `
<h2>深海声呐系统授权通知</h2>

<p>调查员林默：</p>

<p>我们审阅了你提交的报告。并且注意到了部分网页出现的<b>声学异常</b>——海浪声——需要给你提供更深层的分析工具。</p>

<p>现开放 <b>NEXUS深海声呐系统（DAS）</b>。通过勘测具有声学异常的网页的特殊深度你可以获取新的信息。</p>

<p><b>通过这种方式,你将获取更多线索</b>。</p>

<p style="color:#788;">—— NEXUS深海监测部</p>
`
  },
  "visit": {
    "id": "visit",
    "account": "victim",
    "index": 0,
    "title": "蓝湾海洋馆系统通知",
    "from": "system@ray-bay-aquarium.com",
    "evidence": [
      "rules"
    ],
    "links": [],
    "body": `
<h2>访客须知</h2>

尊敬的李清禾：

<br><br>

感谢您参与：
<b>深海生命观察计划</b>

<br><br>

访问日期：2025年7月13日

<br><br>

访问区域：B区

<br><br>

请严格遵守以下规则：

<br><br>

① 不要回应玻璃另一侧的人。

<br><br>

② 如果工作人员告诉你水族馆不存在，请立即离开。

<br><br>

③ 不要观察9号展缸超过60秒。

<br><br>

④ 如果听见有人敲击玻璃，不要敲回去。

<br><br>

<button data-collect="rules">保存证据</button>
`
  },
  "anonymous": {
    "id": "anonymous",
    "account": "victim",
    "index": 1,
    "title": "未知发件人：不要继续寻找",
    "from": "unknown@unknown.com",
    "evidence": [
      "unknown"
    ],
    "links": [],
    "body": `
<h2>未知邮件</h2>

你正在调查错误的事情。

<br><br>

她不是失踪。

<br><br>

她只是进入了水里。

<br><br>

你还记得吗?那年我们侥幸瞥见的,9号展缸。

<br><br>

<button data-collect="unknown">保存证据</button>
`
  },
  "diary": {
    "id": "diary",
    "account": "victim",
    "index": 2,
    "title": "草稿箱：如果我没有回来",
    "from": "李清禾",
    "evidence": [
      "underground"
    ],
    "links": [],
    "body": `
<h2>未发送草稿</h2>

哥哥：

<br><br>

如果你看到这封邮件，说明我没有离开那里。

<br><br>

我调查发现：
<br>
蓝湾水族馆地下没有海。

<br><br>

但是地下传来了海浪声。

<br><br>

还有一点：
<br>
他们展示的"鱼"不是鱼。

<br><br>

<button data-collect="underground">保存证据</button>
`
  },
  "invite": {
    "id": "invite",
    "account": "director",
    "index": 0,
    "title": "📩 邀请：重返深海生命观察计划",
    "from": "蓝湾海洋研究中心 <contact@bay-marine-research.org>",
    "evidence": [
      "invitation"
    ],
    "links": [],
    "body": `
<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;">
<p style="color:#788;font-size:12px;margin:0;">发件人：蓝湾海洋研究中心 &lt;contact@bay-marine-research.org&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2025年5月20日 09:00</p>
<p style="color:#788;font-size:12px;margin:0;">主题：重返深海生命观察计划（DSLOP）</p>
</div>

<p>陈志远先生：</p>

<p>十三年了。我们决定<b>重启深海生命观察计划（DSLOP）</b>。</p>

<p>蓝湾海洋馆旧址的B区设施仍然完好。造船集团已经完成了设备更新。我们计划在<b>2025年7月</b>重新启动观测。</p>

<p>我们需要您回来。</p>

<p>
作为当年唯一了解B区全部情况的人，您的经验对本次资料复核工作至关重要。
</p>

<p>
本次DSLOP项目复核工作由以下协作方共同参与：
</p>

<ul>
<li>现场调查与资料整理组（负责人：李清禾）</li>
<li>蓝湾造船集团深海工程部</li>
<li>蓝湾海洋研究中心观测团队</li>
</ul>

<p style="color:#f0a030;">请您在2025年6月15日前回复。重启会议定于6月20日。</p>

<p style="color:#788;font-size:12px;">—— 蓝湾海洋研究中心</p>

<hr style="border-color:#1d3a48;">

<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;background:#0f1418;">
<p style="color:#788;font-size:12px;margin:0;">发件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：蓝湾海洋研究中心 &lt;contact@bay-marine-research.org&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2025年5月20日 23:45</p>
<p style="color:#788;font-size:12px;margin:0;">主题：Re：重返深海生命观察计划</p>
</div>

<p>我会来。</p>

<p>但我有一个条件：<b>任何进入B区的人必须先阅读我留下的档案。</b></p>

<p style="color:#d94a4a;">十三年前我关闭它的原因，至今没有改变。</p>

<p style="color:#788;font-size:12px;">—— 陈志远</p>

<button data-collect="invitation">保存证据</button>
`
  },
  "expansion": {
    "id": "expansion",
    "account": "director",
    "index": 1,
    "title": "📩 关于B区扩建项目最终确认",
    "from": "蓝湾造船集团项目部 <project@bay-shipyard.com>",
    "evidence": [
      "contract"
    ],
    "links": [],
    "body": `
<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;">
<p style="color:#788;font-size:12px;margin:0;">发件人：蓝湾造船集团项目部 &lt;project@bay-shipyard.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2011年3月21日 14:30</p>
<p style="color:#788;font-size:12px;margin:0;">主题：关于B区扩建项目最终确认</p>
</div>

<p>陈馆长：</p>

<p>B区地下扩建工程已经完成。按照合作协议，地下区域将不再属于水族馆公开运营范围。</p>

<p>关于新增设施：</p>
<ul>
<li>不列入游客地图</li>
<li>不记录于公开档案</li>
<li>非相关工作人员禁止进入核心区域</li>
</ul>

<p>请您确认。</p>
<p style="color:#788;font-size:12px;">—— 蓝湾造船集团项目部</p>

<hr style="border-color:#1d3a48;">

<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;background:#0f1418;">
<p style="color:#788;font-size:12px;margin:0;">发件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：蓝湾造船集团项目部 &lt;project@bay-shipyard.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2011年3月21日 16:12</p>
<p style="color:#788;font-size:12px;margin:0;">主题：Re：关于B区扩建项目最终确认</p>
</div>

<p><b>我不同意。</b></p>
<p>水族馆不是实验基地。</p>
<p>如果你们继续使用9号区域，我会向董事会报告。</p>
<p style="color:#788;font-size:12px;">—— 陈志远</p>

<blockquote style="color:#5a7a88;font-size:13px;border-left:2px solid #1d3a48;padding-left:10px;">
&gt; 陈馆长：<br>
&gt; B区地下扩建工程已经完成...
</blockquote>

<button data-collect="contract">保存证据</button>
`
  },
  "maintenance": {
    "id": "maintenance",
    "account": "director",
    "index": 2,
    "title": "📩 9号展缸维护报告（最高权限）",
    "from": "B区研究部 <b-dept@ray-bay-aquarium.com>",
    "evidence": [
      "specimen"
    ],
    "links": [],
    "body": `
<h2>9号展缸维护报告（最高权限）</h2>

<p>馆长：</p>

<p>关于TANK-09维护情况：</p>
<p>1. 展缸结构正常。</p>
<p>2. 水循环系统正常。</p>
<p>3. <b>生物编号问题仍无法解决。</b></p>

<p style="color:#788;font-size:12px;">—— B区研究部</p>

<hr style="border-color:#1d3a48;">

<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;background:#0f1418;">
<p style="color:#788;font-size:12px;margin:0;">发件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：B区研究部 &lt;b-dept@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2011年8月4日 10:02</p>
<p style="color:#788;font-size:12px;margin:0;">主题：Re：9号展缸维护报告</p>
</div>

<p>为什么系统里没有它的编号？</p>
<p style="color:#788;font-size:12px;">—— 陈志远</p>

<hr style="border-color:#1d3a48;">

<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;">
<p style="color:#788;font-size:12px;margin:0;">发件人：B区研究部 &lt;b-dept@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2011年8月4日 11:30</p>
<p style="color:#788;font-size:12px;margin:0;">主题：Re：Re：9号展缸维护报告</p>
</div>

<p>因为它不是我们登记的生物。</p>
<p style="color:#788;font-size:12px;">—— B区研究部</p>

<hr style="border-color:#1d3a48;">

<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;background:#0f1418;">
<p style="color:#788;font-size:12px;margin:0;">发件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：B区研究部 &lt;b-dept@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2011年8月4日 11:35</p>
<p style="color:#788;font-size:12px;margin:0;">主题：Re：Re：Re：9号展缸维护报告</p>
</div>

<p style="color:#d94a4a;">那它是什么？</p>
<p style="color:#788;font-size:12px;">—— 陈志远</p>

<hr style="border-color:#1d3a48;">

<div style="border:1px solid #1d3a48;padding:12px;margin:8px 0;border-radius:4px;">
<p style="color:#788;font-size:12px;margin:0;">发件人：B区研究部 &lt;b-dept@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">收件人：陈志远 &lt;zhiyuan_chen@ray-bay-aquarium.com&gt;</p>
<p style="color:#788;font-size:12px;margin:0;">时间：2011年8月4日 14:00</p>
<p style="color:#788;font-size:12px;margin:0;">主题：Re：Re：Re：Re：9号展缸维护报告</p>
</div>

<p><b>建议不要继续询问。</b></p>
<p style="color:#788;font-size:12px;">—— B区研究部</p>

<button data-collect="specimen">保存证据</button>
`
  },
  "shutdown": {
    "id": "shutdown",
    "account": "director",
    "index": 3,
    "title": "📩 闭馆申请",
    "from": "陈志远 <zhiyuan_chen@ray-bay-aquarium.com>",
    "evidence": [
      "closure"
    ],
    "links": [],
    "body": `
<h2>闭馆申请</h2>

<p>蓝湾水族馆申请停止运营。</p>

<p>原因：设备维护成本过高。</p>

<hr>

<p style="color:#f0a030;">附件：真正原因.txt</p>

<blockquote style="border-left:3px solid #d94a4a;padding-left:10px;">
<p>2012年6月15日之后，</p>
<p>请不要打开地下区域。</p>
<p>不要相信任何关于"继续研究"的承诺。</p>
<p>那东西不是展品。</p>
<p><b>它只是被困在那里。</b></p>
</blockquote>

<button data-collect="closure">保存证据</button>
`
  },
  "notice": {
    "id": "notice",
    "account": "director",
    "index": 4,
    "title": "📩 给周建国最后一次警告",
    "from": "陈志远 <zhiyuan_chen@ray-bay-aquarium.com>",
    "evidence": [
      "mimic"
    ],
    "links": [],
    "body": `

<p>我不知道你们到底在研究什么。</p>

<p>但是我知道一件事。</p>

<p><b>9号展缸里的东西已经开始回应声音。</b></p>

<p>昨晚监控记录：</p>

<blockquote style="border-left:3px solid #d94a4a;padding-left:10px;">
它模仿了工作人员的声音。
</blockquote>

<p>停止实验。</p>

<p>这是最后通知。</p>

<button data-collect="mimic">保存证据</button>
`
  },
  "draft": {
    "id": "draft",
    "account": "director",
    "index": 5,
    "title": "草稿箱：如果有人找到这里",
    "from": "陈志远（未发送）",
    "evidence": [
      "warning"
    ],
    "links": [],
    "body": `
<h2>草稿箱：如果有人找到这里</h2>

<p>我不知道这封邮件是否会有人看到。</p>

<p>请不要相信"深海生命计划"。</p>

<p>那不是研究。</p>

<p>那是一次错误。</p>

<p>十三年前，我们以为我们发现了海洋里的生命。</p>

<p>后来我们发现：</p>

<p style="color:#d94a4a;"><b>它一直在观察我们。</b></p>

<button data-collect="warning">保存证据</button>
`
  }
}
