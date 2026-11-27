(function () {
  var CASE_PATHS = [
    '/projects/rockhood-web/',
    '/projects/bowerbird-mobile/',
    '/projects/rockhood-living/',
  ];

  var COMMON = {
    'Company': '公司',
    'Product': '产品',
    'Role': '职责',
    'Lead / Sole Product Designer': '产品设计负责人 / 唯一产品设计师',
    'Product & Visual Designer · sole designer': '产品与视觉设计师 · 唯一设计师',
    'Team': '团队',
    '5-person startup · partnered with co-founders leading product and engineering': '5 人创业团队 · 与负责产品和工程的两位联合创始人直接合作',
    'Scope': '设计范围',
    'Platform': '平台',
    'Status': '状态',
    'Live · early-stage product': '已上线 · 早期阶段产品',
    'Year': '年份',
    'Core constraint': '核心限制',
    'Shipped outcome': '上线成果',
    'Project overview': '项目概述',
    'Case study chapters': '案例章节',
    'More case studies': '更多案例',
    'Next case study →': '下一个案例 →',
    'Design judgment 01': '设计判断 01',
    'Design judgment 02': '设计判断 02',
  };

  var PAGE_TRANSLATIONS = {
    '/projects/rockhood-web/': {
      'AI Product Design · B2B': 'AI 产品设计 · B2B',
      'An AI workspace for real estate professionals.': '面向房地产专业人士的 AI 工作台。',
      'Product strategy, UX/UI, information architecture, visual direction': '产品策略、用户体验与界面、信息架构、视觉方向',
      'Desktop web': '桌面端网页',
      'Rockhood brings property research, market analysis, client context, and AI-assisted workflows into one professional workspace. Unlike a general-purpose AI assistant, it carries each question into editable property views, map context, reports, and transaction documents.': 'Rockhood 将房源研究、市场分析、客户背景和 AI 辅助工作流整合进一个专业工作台。它不同于通用 AI 助手：每个问题都能继续进入可编辑的房源视图、地图、报告和交易文件，而不是停留在一次回答。',
      'AI-native real estate workflows had few established interaction patterns or reference products. The design needed to make automation useful while keeping professional judgment, evidence, and manual control visible.': 'AI 原生的房地产工作流缺少成熟的交互范式与参考产品。设计既要让自动化真正有用，也要让专业判断、依据与人工控制始终可见。',
      'Designed and shipped the end-to-end web experience, establishing a shared interaction system across property search, CMA analysis, Property Briefs, maps, and client-ready reports.': '主导并上线了完整的网页体验，为房源搜索、CMA 分析、Property Brief、地图与面向客户的报告建立了统一的交互系统。',
      'Problem': '问题',
      'Product · Guided entry': '产品 · 引导入口',
      'Product · CMA workflow': '产品 · CMA 工作流',
      'Product · Property Brief': '产品 · Property Brief',
      'Design judgment 01 · Hybrid interface': '设计判断 01 · 混合界面',
      'Design judgment 02 · Exploration modes': '设计判断 02 · 探索模式',
      'Outcome': '结果',
      'The system problem': '系统问题',
      'A general-purpose model can answer. This product carries the work forward.': '通用模型可以回答问题，而这个产品会把工作继续推进。',
      'A property question can become a search, a market comparison, a client-ready report, or a transaction task. The interface lets agents begin in natural language while keeping the underlying work visible and editable.': '一个房产问题可能继续变成房源搜索、市场比较、客户报告或交易任务。经纪人可以用自然语言开始，同时让底层工作始终可见、可检查、可编辑。',
      'Input': '输入',
      'Natural language': '自然语言',
      'Users can begin with the question they already have, even when it is broad or incomplete.': '即使问题宽泛或不完整，用户也可以直接从脑中已有的问题开始。',
      'Working context': '工作上下文',
      'Property, market, and client data': '房源、市场与客户数据',
      'Listings, maps, comparables, and client history remain visible as first-class objects.': '房源、地图、可比房源和客户记录都作为一等信息对象持续可见。',
      'Deliverable': '交付结果',
      'Reports and transaction documents': '报告与交易文件',
      'The conversation ends in work the agent can review, edit, share, and use.': '对话最终转化为经纪人可以检查、编辑、分享和直接使用的工作成果。',
      'One system connects user intent, real estate data, AI capabilities, and the professional interfaces where work continues.': '同一个系统将用户意图、房地产数据、AI 能力与持续承载工作的专业界面连接起来。',
      'Guided entry': '引导式入口',
      'AI needs visible ways in.': 'AI 也需要清晰可见的入口。',
      'A blank prompt asks users to invent both the question and the workflow. Rockhood places common jobs and suggested questions on the home screen, helping new users begin while giving experienced agents a faster path.': '空白输入框要求用户同时想出问题和工作方式。Rockhood 将常用任务和推荐问题直接放在首页，帮助新用户开始，也让有经验的经纪人更快进入工作。',
      'Preset workflows make the product legible before a user learns how to prompt it.': '在用户学会如何提问之前，预设工作流先让产品变得可理解。',
      'Professional workflow · CMA': '专业工作流 · CMA',
      'AI builds the first CMA. The agent shapes the final one.': 'AI 生成第一版 CMA，经纪人完成最终判断。',
      'Instead of selecting and adjusting every comparable by hand, the system proposes the comps, accounts for property differences, and produces an initial valuation. The agent can then review the evidence on the map, add or remove comps, revise the adjustments, and generate the final report.': '过去，经纪人需要手动挑选并逐一调整可比房源。现在系统可以推荐 comps、根据房屋差异进行调整并给出初步估价；经纪人再通过地图检查依据、增删 comps、修改调整项，并生成最终报告。',
      'Selected comparables remain visible, spatial, and editable until the agent generates the CMA.': '选中的可比房源始终可见、可在地图中核对，也可以继续编辑，直到经纪人生成最终 CMA。',
      'Full CMA report · scroll to inspect the complete analysis': '完整 CMA 报告 · 向下滚动查看完整分析',
      'From analysis to deliverable': '从分析到可交付成果',
      'Making complex analysis clear.': '让复杂分析清晰易懂。',
      'Maps, charts, comparison tables, and a clear visual hierarchy make a complex valuation process easier to follow.': '通过地图、图表、对比表格与清晰的视觉层级，让复杂的估价过程更容易理解。',
      'CMA report sections': 'CMA 报告章节',
      'Comparable map and listing evidence': '可比房源地图与挂牌依据',
      'Map, comps, and key listing facts.': '地图、可比房源与关键挂牌信息。',
      'Price and market analysis': '价格与市场分析',
      'Charts reveal the broader market pattern.': '图表呈现整体市场趋势。',
      'Side-by-side comparison tables': '并列对比表格',
      'Adjustments explain valuation differences.': '调整项解释估价差异。',
      'Suggested range with supporting rationale': '有依据的建议价格区间',
      'A supported price range closes the analysis.': '建议价格区间收束分析。',
      'Agent profile and contact': '经纪人介绍与联系入口',
      'Agent context builds trust and invites contact.': '经纪人信息建立信任并促成联系。',
      'Professional workflow · Property Brief': '专业工作流 · Property Brief',
      'A Property Brief begins from the home being evaluated.': 'Property Brief 从正在评估的房源开始。',
      'Unlike CMA, this workflow starts inside a property detail page. The agent orders a brief, follows the system as it gathers documents and flags gaps, then receives a structured review for the offer decision.': '与 CMA 不同，这条工作流从房源详情页开始。经纪人发起简报，查看系统收集文件并标出信息缺口的过程，最终获得一份用于支持出价决策的结构化审查。',
      '01 · Start in context': '01 · 从当前房源开始',
      'Order the brief from the property detail.': '直接从房源详情页发起简报。',
      'The action lives beside the listing, so the system already knows which property and evidence the agent is reviewing.': '入口紧邻当前房源，因此系统从一开始就知道经纪人正在审查哪套房产和哪些依据。',
      '02 · Gather evidence': '02 · 收集证据',
      'Make the document work visible.': '让文件处理过程变得可见。',
      'Listing details, tax assessment, title, disclosure, inspection, and HOA information appear as explicit progress—not a hidden AI process.': '挂牌信息、税务评估、产权、卖方披露、验房和 HOA 资料都以明确进度呈现，而不是隐藏在 AI 黑箱里。',
      '03 · Deliver the report': '03 · 生成报告',
      'Turn gathered evidence into a usable report.': '将收集到的依据转化为可使用的报告。',
      'Once the review is complete, the workspace surfaces the risk snapshot, source documents, and a downloadable pre-offer review.': '审核完成后，工作台集中呈现风险概览、来源文件和可下载的出价前审查报告。',
      'Full Property Brief report · scroll to inspect the complete review': '完整 Property Brief · 向下滚动查看完整审查',
      '04 · Support the offer decision': '04 · 支持出价决策',
      'A report organized around what matters next.': '围绕下一步决策组织报告。',
      'The Property Brief acts like a doctor for the home: it diagnoses the property and surfaces potential symptoms and risks. It then organizes open questions, inspection priorities, market evidence, and next actions so agents, buyers, and sellers can understand the property and decide what to do next.': 'Property Brief 像一位房屋医生：先诊断房屋，再提示潜在的“病症”和风险。报告随后把未解决问题、验房重点、市场依据与后续行动组织起来，帮助经纪人、买家和卖家共同理解房屋状况，并决定下一步。',
      'Conversation should not become the entire interface.': '对话不应该成为整个界面。',
      'Chat is efficient for expressing intent. It is weak at showing spatial relationships, scanning many options, or returning to work later. I treated conversation as the control layer—not the container for every result.': '聊天适合表达意图，却不擅长呈现空间关系、浏览大量选项或稍后返回继续工作。因此我把对话设计成控制层，而不是承载所有结果的容器。',
      'The design direction combines the strengths of structured browsing and conversation instead of forcing either one to carry the whole experience.': '这个方向结合结构化浏览与对话各自的优势，而不是让其中一种形式承担完整体验。',
      'Conversation handles the changing request; the property card holds the stable evidence.': '对话承接不断变化的需求，房源卡片保存稳定的事实依据。',
      'A deeper detail view can open without losing the thread that led there.': '进入更深层的详情时，也不会丢失引导用户到这里的对话线索。',
      'Chat and map can take turns leading the exploration.': '对话与地图可以轮流主导探索。',
      'In chat-led mode, conversation stays on the left while the map responds on the right. In map-led mode, the map expands to fill the screen and chat becomes a floating layer in the lower-left corner. Both modes keep the same property and spatial context, so users can shift focus without starting over.': '以对话为主时，聊天位于左侧，右侧地图会同步响应；以地图为主时，地图扩展为全屏，聊天悬浮在左下角。两种模式共享同一房源与空间上下文，用户可以切换关注重点，而无需重新开始。',
      'Chat-led exploration keeps the conversation primary while the map responds alongside it.': '对话主导的探索让聊天保持在左侧，地图在右侧同步响应。',
      'Map-led exploration makes the map immersive while keeping chat available as a floating layer.': '地图主导的探索将地图扩展为沉浸式全屏，同时保留悬浮对话。',
      'Designed for real work, then shipped.': '为真实工作而设计，并最终上线。',
      'The product first launched with Rockhood’s internal agent team. CMA and Property Brief were used in real work; a first report could be generated in about a minute, then reviewed, adjusted, and shared with clients.': '产品首先在 Rockhood 内部经纪人团队中上线，CMA 与 Property Brief 已用于实际工作。第一版报告可以在约一分钟内生成，再由经纪人检查、调整并分享给客户。',
      'My contribution was designing the experience around that capability—defining where each workflow begins, making automated work visible and editable, and organizing the result into a client-ready report.': '我的贡献是围绕这项能力设计完整体验：明确每条工作流从哪里开始，让自动化过程保持可见、可编辑，并将结果组织成可直接交付给客户的报告。',
      'Brand extension →': '品牌延展 →',
      'Bowerbird Mobile — an AI homebuying companion': 'Bowerbird — 面向购房者的 AI 购房助手',
      'Rockhood Living — community beyond closing': 'Rockhood Living — 延续到交房之后的社区',
    },

    '/projects/bowerbird-mobile/': {
      'AI Product Design · Consumer Mobile': 'AI 产品设计 · 消费者移动端',
      'An AI homebuying companion for buyers.': '面向购房者的 AI 购房助手。',
      'Product strategy, UX/UI, brand identity, visual direction': '产品策略、用户体验与界面、品牌识别、视觉方向',
      'Mobile': '移动端',
      'Bowerbird began with a simple tension: buyers could describe the life they wanted, but not always translate it into filters. I designed a search experience where conversation surfaces intent, structured views keep it legible, and evidence helps buyers explain a final choice.': 'Bowerbird 源于一个简单的矛盾：购房者能够描述想要的生活，却不一定能把它转化成筛选条件。我设计了一种新的搜索体验——用对话发现意图，用结构化界面保持信息清晰，再用证据帮助用户解释最终选择。',
      'There was no established model for turning evolving lifestyle preferences into an AI-assisted home search that buyers could still inspect, compare, and control.': '当时没有成熟范式可以把不断变化的生活偏好转化为 AI 辅助找房，同时又让购房者能够检查、比较并保持控制。',
      'Designed and shipped the complete mobile experience, combining conversational intent with structured maps, property details, comparisons, and recommendation evidence.': '主导并上线了完整的移动端体验，将对话中的意图与结构化地图、房源详情、对比和推荐依据连接起来。',
      'Brand': '品牌',
      'Context': '背景',
      '01 · Hybrid UI': '01 · 混合界面',
      '02 · Evidence': '02 · 决策依据',
      'Supporting experience': '辅助体验',
      'Summary': '总结',
      'Brand foundation': '品牌基础',
      'The story began with the bowerbird.': '故事从园丁鸟开始。',
      'Known for collecting and arranging objects around its bower, the bird offered a metaphor for home search: bringing scattered possibilities together until a place begins to feel like your own.': '园丁鸟会收集并布置巢穴周围的物件。这个习性成为寻找家的隐喻：把分散的可能性一点点聚拢，直到某个地方开始像属于自己的家。',
      'I reduced the bird to a simple mark and used': '我将鸟的形态提炼成一个简洁标志，并使用',
      'as the brand’s only accent.': '作为品牌唯一的强调色。',
      'The search problem': '搜索问题',
      'Buyers know the life they want before they know the filters.': '购房者先知道想要怎样的生活，之后才知道该如何筛选。',
      '“A quiet place with room to grow” cannot be expressed cleanly through price, beds, and distance. The experience starts with intent, then turns it into criteria the buyer can inspect and revise.': '“一个安静、能陪伴家庭成长的地方”无法只用价格、卧室数量和距离准确表达。体验从生活意图开始，再把它转化成用户可以检查和修改的具体条件。',
      'Traditional filters': '传统筛选',
      'Precise, but require buyers to know the criteria upfront.': '足够精确，但要求购房者一开始就知道正确条件。',
      'General-purpose AI': '通用 AI',
      'Understands intent, but leaves the buyer to translate advice into a search.': '能够理解意图，却仍让用户自己把建议转化成实际搜索。',
      'Turns intent into an editable search that evolves with real homes and tradeoffs.': '把意图转化成可编辑的搜索，并随着真实房源和取舍不断演变。',
      'Conversation discovers intent; structure keeps it usable.': '对话发现意图，结构让结果持续可用。',
      'Rather than letting chat replace the app, I layered it over the map and carried its results into property details. Buyers can ask, explore, and inspect without losing where they are.': '我没有让聊天取代整个 App，而是把它叠加在地图之上，并把结果继续带入房源详情。用户可以提问、探索和查看，同时始终知道自己身处哪个搜索上下文。',
      'Map': '地图',
      'Keep location visible': '始终保留位置上下文',
      'Ask': '提问',
      'Open conversation in place': '在当前位置打开对话',
      'Explore': '探索',
      'Expand only when needed': '只在需要时展开',
      'Inspect': '查看详情',
      'Return to stable detail': '回到稳定的详情界面',
      'The next question is not “what matches?” but “why?”': '下一个问题不是“什么符合条件？”，而是“为什么？”',
      'Recommendations become useful only when buyers can see the evidence. Property Detail anchors the facts, Deep Dive explains one home, Head-to-Head exposes a pairwise tradeoff, and Showdown reveals the strongest option across priorities.': '只有当购房者能够看到依据时，推荐才真正有用。房源详情固定事实，深度分析解释单套房源，双房对比呈现两者取舍，综合对比则根据不同优先级找出最合适的选择。',
      'Property Detail': '房源详情',
      'Deep Dive': '深度分析',
      'Head-to-Head': '双房对比',
      'Showdown': '综合对比',
      'Supporting experience · 01': '辅助体验 · 01',
      'A playful quiz made the first step easier.': '一个轻松的小测试，让第一步更容易。',
      'Bowie Profile turns a short visual quiz into a shareable homebuying archetype. It is an optional entry point—not the preference model behind search.': 'Bowie Profile 将简短的视觉测试转化成可分享的购房人格类型。它是一个可选入口，而不是搜索背后的偏好模型。',
      'Supporting experience · 02': '辅助体验 · 02',
      'One interface, two viewing modes.': '同一套界面，两种浏览模式。',
      'The same hierarchy carries across light and dark themes, adapting to the buyer’s viewing context.': '相同的信息层级延续到浅色和深色主题中，以适应用户不同的浏览环境。',
      'Light': '浅色',
      'Dark': '深色',
      'Design takeaway': '设计总结',
      'Unlike a general-purpose AI assistant, Bowerbird carries buyer preferences, live listing context, and decision evidence forward. Its two-layer model lets unstructured conversation surface intent while structured maps, details, and comparisons keep the search stable, inspectable, and easy to resume.': 'Bowerbird 不同于通用 AI 助手：它会持续保留购房偏好、实时房源上下文和决策依据。双层模型让非结构化对话负责发现意图，让结构化地图、详情和对比保持搜索稳定、可检查，也便于随时继续。',
      '← Professional product': '← 专业端产品',
      'Rockhood Web — an AI workspace for real estate professionals': 'Rockhood Web — 面向房地产专业人士的 AI 工作台',
      'Rockhood Living — community beyond closing': 'Rockhood Living — 延续到交房之后的社区',
    },

    '/projects/rockhood-living/': {
      'Brand & Community Experience': '品牌与社区体验',
      'Experience & Visual Designer · sole designer': '体验与视觉设计师 · 唯一设计师',
      'Live community program & website': '已上线的社区项目与网站',
      'Community strategy, event planning, web & brand design': '社区策略、活动策划、网页与品牌设计',
      'Designing a relationship that continues after closing.': '设计一段延续到交房之后的关系。',
      'Rockhood Living extends a real estate relationship beyond a single transaction. I shaped recurring touchpoints—useful content, invitations, events, and a living website—so the brand could remain relevant after closing.': 'Rockhood Living 将房地产关系延伸到单次交易之外。我设计了可持续重复的触点——实用内容、邀请、活动和持续更新的网站——让品牌在交房之后依然与客户相关。',
      'The project needed to create meaningful reasons to reconnect after closing without an existing service model, established program, or large operating team.': '项目需要在缺少现成服务模式、成熟活动体系和大型运营团队的情况下，为交房后的再次联系创造有意义的理由。',
      'Created and launched a repeatable experience system connecting event planning, invitations, community gatherings, visual identity, and an evolving website.': '创建并上线了一套可重复的体验系统，把活动策划、邀请、社区聚会、视觉识别和持续更新的网站连接起来。',
      'Problem': '问题',
      'Strategy · Relationship loop': '策略 · 关系循环',
      'Planning · Community events': '策划 · 社区活动',
      'Visual · Motion and web': '视觉 · 动效与网页',
      'Outcome': '结果',
      'Closing ended the transaction—and often the relationship.': '交房结束了交易，也常常结束了关系。',
      'The original customer journey was optimized for finding and closing a home. After the keys changed hands, there was no designed reason for clients and the real estate team to stay connected.': '原有的客户旅程围绕找房与交房展开。钥匙交接之后，客户与房地产团队之间缺少一个经过设计、可以继续保持联系的理由。',
      'Search': '找房',
      'Offer': '出价',
      'Closing': '交房',
      'Relationship gap': '关系断点',
      'Strategy': '策略',
      'Design the next reason to reconnect.': '设计下一次重新联系的理由。',
      'Living reframed closing as the beginning of an ongoing relationship. Each touchpoint needed to create value on its own while naturally leading to the next invitation, conversation, or shared experience.': 'Living 将交房重新定义为持续关系的开始。每个触点既要独立创造价值，也要自然地引向下一次邀请、对话或共同体验。',
      'Useful knowledge': '实用知识',
      'Give homeowners a practical reason to return.': '为屋主提供再次回来的实际理由。',
      'A timely invitation': '恰当的邀请',
      'Turn information into a low-pressure reason to meet.': '把信息转化成一次没有压力的见面理由。',
      'A shared experience': '共同体验',
      'Create something people want to join and remember.': '创造人们愿意参与、也会记住的体验。',
      'The next connection': '下一次联系',
      'Use follow-up and shared memories to keep the loop alive.': '用后续沟通与共同记忆让关系循环继续。',
      'Get together.': '一起相聚。',
      'Seasonal gatherings turn familiar names into familiar faces.': '季节性聚会让通讯录里的名字变成生活中熟悉的面孔。',
      'Learn from each other.': '彼此分享经验。',
      'Practical conversations make the community useful between transactions.': '实用的交流让社区在交易之外持续创造价值。',
      'Keep the conversation going.': '让交流继续发生。',
      'Everyday contact carries the relationship from one event to the next.': '日常联系把关系从一次活动延续到下一次相聚。',
      'Experience planning': '体验策划',
      'Events became relationship infrastructure.': '活动成为维系关系的基础设施。',
      'The goal was not simply to host an event. The format, invitation, participation, and follow-up were planned together so each gathering could strengthen the community and open the door to the next contact.': '目标并不只是举办一场活动。活动形式、邀请、参与方式和后续沟通被放在一起策划，让每次聚会都能加强社区关系，并为下一次联系打开入口。',
      'Autumn Sketch Walk · one event designed for shared participation across generations': '秋日写生会 · 一场为不同年龄共同参与而设计的活动',
      'From contact to continuity': '从一次联系到持续关系',
      'Listen': '理解需求',
      'Choose a theme that feels useful and natural to the community.': '选择对社区有用、也足够自然的主题。',
      'Invite': '发出邀请',
      'Make the invitation warm, specific, and easy to say yes to.': '让邀请温暖、具体，也让参与变得容易。',
      'Participate': '共同参与',
      'Give people something to do together—not just a room to stand in.': '让人们真正一起做一件事，而不只是聚在同一个房间。',
      'Continue': '延续关系',
      'Turn photos, artwork, and follow-up into the next reason to reconnect.': '把照片、作品与后续沟通变成下一次联系的理由。',
      'A repeatable program': '可持续重复的活动体系',
      'Different formats, the same relationship rhythm.': '不同的活动形式，共享同一种关系节奏。',
      'Seasonal themes could change—from a family sketch walk to a Mid-Autumn gathering—while the invitation, shared activity, and follow-up remained recognizable.': '季节主题可以变化——从亲子秋日写生到中秋聚会——但邀请、共同参与和后续联系始终保持清晰一致。',
      'Mid-Autumn gathering': '中秋聚会',
      'Immersive relaxation workshop': '沉浸式放松体验',
      'Family floral cake workshop': '亲子蛋糕花艺小课堂',
      'Event posters': '活动海报',
      'Visual expression': '视觉表达',
      'The website needed to feel alive between events.': '即使活动尚未开始，网站也需要保持活力。',
      'Three motion principles bring the community, identity, and brand promise to life.': '三种动效语言，分别让社区、品牌识别和长期承诺变得可见。',
      'Motion makes community activity visible. The opening carousel keeps real gatherings moving through the page, while the Living wordmark changes character to express a brand that is social, playful, and never static.': '动效让社区活动变得可见。首页轮播让真实聚会持续流动，Living 字标则通过变化中的字形，表达一个社交、轻松且不会静止的品牌。',
      'Website motion · 01': '网页动效 · 01',
      'People become the first impression.': '让真实的人成为第一印象。',
      'A continuous gallery replaces a static hero with the rhythm of real gatherings.': '连续轮播以真实聚会的节奏替代静态首屏。',
      'Brand motion · 02': '品牌动效 · 02',
      'Living behaves like a verb.': '让 Living 像一个动词。',
      'One changing letter gives the identity room to shift mood without losing recognition.': '通过一个持续变化的字母，让品牌在不失去识别度的情况下切换不同情绪。',
      'Living wordmark with changing three-dimensional letters': '不断变换三维字母的 Living 字标',
      'Website motion · 03': '网页动效 · 03',
      'A promise designed to stay present.': '让承诺持续出现。',
      'The visual keeps the brand promise present between one gathering and the next.': '视觉让品牌承诺在一次聚会与下一次相聚之间持续存在。',
      'Your home is here.': '家在这里，',
      'So are we.': '我们也在。',
      'The result was a relationship system, not a campaign.': '最终形成的是一套关系系统，而不是一次营销活动。',
      'Planning gave the relationship a repeatable rhythm; visual design made that rhythm recognizable. Events, content, and the website now work as connected touchpoints that give Rockhood a meaningful role after closing.': '策划为关系建立了可重复的节奏，视觉设计让这种节奏可以被识别。活动、内容和网站成为彼此连接的触点，让 Rockhood 在交房之后依然扮演有意义的角色。',
      'Designing a community beyond closing.': '设计一个延续到交房之后的社区。',
      'Brand language, website, events, and ongoing community—designed as one relationship experience.': '品牌语言、网站、活动与持续社区，被设计成一段完整的关系体验。',
      'Real estate brands are built around a transaction.': '房地产服务通常围绕一次交易建立。',
      'People remember what happens after it.': '人们真正记住的，是交易之后发生的事。',
      'Bellevue, Washington': '华盛顿州贝尔维尤',
      'The strategic shift': '策略转变',
      'Closing became the beginning of the relationship.': '交房成为关系的开始。',
      'Rockhood Living extends the role of a real estate team beyond finding and closing a home. The experience creates reasons to reconnect through practical knowledge, shared local life, and gatherings that turn a client network into a community.': 'Rockhood Living 将房地产团队的角色延伸到找房和交房之后。它通过实用知识、共同的本地生活和线下聚会，创造再次联系的理由，并把客户网络逐渐转化成社区。',
      'Brand language': '品牌语言',
      'A warmer voice reframes the promise from “we closed your home” to “we are still here.”': '更温暖的语气把承诺从“我们完成了你的交易”重新定义为“我们依然在这里”。',
      'Website': '网站',
      'An editorial home for the idea, the community rhythm, and the next reason to participate.': '一个承载理念、社区节奏和下一次参与理由的编辑式线上空间。',
      'Events': '活动',
      'Seasonal gatherings and useful conversations make the relationship tangible offline and online.': '季节性聚会和有用的对话，让这段关系在线上线下都变得真实可感。',
      'Community': '社区',
      'An ongoing channel keeps advice, introductions, and everyday contact alive between events.': '持续沟通的渠道，让建议、彼此介绍和日常联系在活动之间继续发生。',
      '“Buy a home once, friends for life.”': '“买一次房，做一生朋友。”',
      'The value of Living is not any single page or event. It is the consistency between the promise and the follow-through: a useful website, a familiar invitation, a welcoming room, and a community that continues after everyone goes home.': 'Living 的价值不在某一个页面或某一场活动，而在承诺与后续行动之间的一致性：一个真正有用的网站、一封熟悉的邀请、一个让人放松的空间，以及所有人回家之后仍然继续的社区。',
      'That turns brand experience into service experience—and gives Rockhood a role in the chapter that starts after the keys change hands.': '这让品牌体验转化为服务体验，也让 Rockhood 在钥匙交接之后开启的新篇章里继续拥有角色。',
      'AI product →': 'AI 产品 →',
      'Rockhood Web — a workspace for real estate professionals': 'Rockhood Web — 面向房地产专业人士的工作台',
      'Consumer product →': '消费者产品 →',
      'Bowerbird Mobile — an AI homebuying companion': 'Bowerbird — 面向购房者的 AI 购房助手',
    },
  };

  var PAGE_TITLES = {
    '/projects/rockhood-web/': {
      en: 'Rockhood Web | Wang Yifan',
      zh: 'Rockhood Web 中文案例 | Wang Yifan',
    },
    '/projects/bowerbird-mobile/': {
      en: 'Bowerbird | Wang Yifan',
      zh: 'Bowerbird 中文案例 | Wang Yifan',
    },
    '/projects/rockhood-living/': {
      en: 'Rockhood Living — Brand & Community Experience | Wang Yifan',
      zh: 'Rockhood Living 中文案例 | Wang Yifan',
    },
  };

  function normalizedPath() {
    var path = window.location.pathname;
    return path.endsWith('/') ? path : path + '/';
  }

  function normalizeText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  function translationMap(path) {
    return Object.assign({}, COMMON, PAGE_TRANSLATIONS[path] || {});
  }

  function reverseMap(map) {
    var reverse = {};
    Object.keys(map).forEach(function (key) {
      reverse[map[key]] = key;
    });
    return reverse;
  }

  function replaceTextNode(node, lookup) {
    var original = node.nodeValue || '';
    var normalized = normalizeText(original);
    if (!normalized || !lookup[normalized]) return;
    var leading = (original.match(/^\s*/) || [''])[0];
    var trailing = (original.match(/\s*$/) || [''])[0];
    node.nodeValue = leading + lookup[normalized] + trailing;
  }

  function translateAttributes(root, lookup) {
    ['data-label', 'aria-label', 'title'].forEach(function (attribute) {
      root.querySelectorAll('[' + attribute + ']').forEach(function (element) {
        var value = normalizeText(element.getAttribute(attribute));
        if (value && lookup[value]) element.setAttribute(attribute, lookup[value]);
      });
    });
  }

  function applyLanguage(language) {
    var path = normalizedPath();
    var root = document.querySelector('.rh-case');
    var switchItem = document.querySelector('.case-language-item');
    var switchButton = document.querySelector('.case-language-toggle');
    var supported = CASE_PATHS.indexOf(path) !== -1 && root;

    if (switchItem) switchItem.hidden = !supported;
    if (!supported) return;

    var map = translationMap(path);
    var lookup = language === 'zh' ? map : reverseMap(map);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) { replaceTextNode(node, lookup); });
    translateAttributes(root, lookup);

    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.dataset.caseLanguage = language;
    document.title = PAGE_TITLES[path][language];

    if (switchButton) {
      switchButton.textContent = language === 'zh' ? 'EN' : '中文';
      switchButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换到中文');
      switchButton.setAttribute('title', language === 'zh' ? 'Switch to English' : '切换到中文');
    }
  }

  function requestedLanguage() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = params.get('lang');
    if (fromUrl === 'zh' || fromUrl === 'en') return fromUrl;
    try {
      var saved = localStorage.getItem('rockhoodCaseLanguage');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (error) {}
    return 'en';
  }

  function updateUrl(language) {
    var url = new URL(window.location.href);
    if (language === 'zh') url.searchParams.set('lang', 'zh');
    else url.searchParams.delete('lang');
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  }

  function setup() {
    applyLanguage(requestedLanguage());
  }

  if (!window.__rockhoodLanguageToggleBound) {
    window.__rockhoodLanguageToggleBound = true;
    document.addEventListener('click', function (event) {
      var button = event.target && event.target.closest && event.target.closest('.case-language-toggle');
      if (!button) return;
      var current = document.documentElement.dataset.caseLanguage === 'zh' ? 'zh' : 'en';
      var next = current === 'zh' ? 'en' : 'zh';
      try { localStorage.setItem('rockhoodCaseLanguage', next); } catch (error) {}
      updateUrl(next);
      applyLanguage(next);
    });
    document.addEventListener('astro:page-load', setup);
  }

  setup();
})();
