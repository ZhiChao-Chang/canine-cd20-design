// Each entry describes a published approach or a benchmark, with its own evidence.
// A table is attached only when the measurements in data.json belong to this study.
export const fields = {
  affinity: {
    title:"结合强度与突变效应",
    intro:"绝对亲和力描述一对分子的结合强度，突变效应比较同一亲本与变体的差异。序列模型和结构辅助模型对输入的要求不同。",
    dataSummary:"**AB-Bind** 收录 32 个复合物上的 1,101 个突变观测；**AbAgA** 有 1,953 个亲和力标签；**AbBiBench v3** 的 16 套实验包含 216,560 次测量。",
    dataRefs:["abbind", "abker", "abbibench"],
    studies:[
      {name:'AB-Bind',role:'突变效应基准',summary:'用亲本及其变体的实测差异评估结构打分。',result:'Sirin 等整理了 32 个复合物的 1,101 个变体。对变化幅度大于 1 kcal/mol 的 527 个变体，**FoldX** 区分结合增强或减弱的 AUROC 为 0.87。',refs:['abbind']},
      {name:'MVSF-AB · AbAgKer',role:'配对序列预测',summary:'同时读取抗体与抗原序列，估计这对分子的结合强度。',result:'**MVSF-AB** 在 38 个外部复合物上的 Pearson r 为 0.467。**AbAgKer** 在自己的重链分组验证中加入带临时标签的相互作用对后，Spearman ρ 从 **0.417 提高至 0.654**。两项研究的测试集不同。',refs:['mv','abker'],tables:['bench:mv','tab:original'],figures:['abker']},
      {"name": "ANTIPASTI", "role": "结构辅助预测", "summary": "使用抗原–抗体复合物的**正常模态相关图**估计结合亲和力。", "result": "Michalewicz 等用卷积神经网络学习结构波动特征。输入为复合物结构；输出是这对分子的结合亲和力。", "refs": ["antipasti"]},
      {"name": "PABbind", "role": "突变效应预测", "summary": "以**野生型复合物结构和突变序列**估计相互作用变化。", "result": "Deng 等使用一般突变蛋白互作数据预训练分层几何模型。已核验摘要未列出测试分数，因此没有将其写入数值排名。", "refs": ["pab"]},
      {name:'AbBiBench',role:'零样本比较基准',summary:'比较 **ProteinMPNN**、**ESM-IF1** 等方法对同一批变体的排序。',result:'在十套直接测量 KD 的实验中，**ProteinMPNN** 前十名的五倍改善命中率为 **51%**，随机排序为 **26.8%**。全库排序则按十六套实验分别计算相关性。',refs:['abbibench'],tables:['bench:short','bench:abbi']},
      {name:'AIntibody',role:'前瞻性盲测',summary:'由实验方检测各团队提前提交的候选。',result:'29 家机构在三项任务中共测试 511 个抗体。在 HCDR3 相近的一簇克隆中选出高亲和力成员时，仅一个模型优于随机抽取。',refs:['aint']}
    ]},
  humanization: {
    title:"人源框架与功能保留",
    intro:"人源化保留亲本的识别环，同时改变框架。研究分别测量人源性、重轻链配对和抗原结合。",
    dataSummary:"OAS 提供天然序列背景。**BioPhi** 有 25 对已知亲本和 152 对推定亲本；**p-AbNatiV2** 使用 370 万对人源重轻链配对进行微调。",
    dataRefs:["biophi", "nat2"],
    studies:[
      {name:'CDR 移植',role:'选择受体框架',summary:'把亲本识别环移到人源框架，再检查支撑位点。',result:'在抗 HER2 的 4D5 系列中，Carter 等测得 4D5-8 的结合比最初的移植体紧 **250 倍**，比小鼠亲本紧 **3 倍**。两个参照分别衡量移植后的恢复和相对亲本的改善。',refs:['queen','carter']},
      {"name": "CUMAb", "role": "结构能量排序", "summary": "将亲本 CDR 移植到多种人源框架，再按能量与结构完整性筛选。", "result": "Tennenhouse 等报告，五个抗体的人源化设计保留了与亲本相近的结合亲和力，部分设计的稳定性提高。", "refs": ["cumab"]},
      {name:'Hu-mAb',role:'分类器引导编辑',summary:'用人源序列分类得分逐步选择框架替换。',result:'Campath 重链案例中，**Hu-mAb** 提出了 16 个替换，其中 14 个与实验选择相同或相近。原文对 25 对已知亲本和人源化产物比较了编辑位置。',refs:['human'],figures:['human']},
      {name:'BioPhi：Sapiens / OASis',role:'提出编辑并评分',summary:'**Sapiens** 建议替换，**OASis** 衡量局部九肽在人源库中的常见程度。',result:'在同一批 25 对样本上，单轮 **Sapiens** 和 **Hu-mAb** 都保留了 **89%** 的亲本残基，**OASis** 增量分别为 **30 和 14 个百分点**。',refs:['biophi'],tables:['bench:human']},
      {"name": "AbNatiV", "role": "天然序列评分", "summary": "分别估计序列与人源或骆驼科天然抗体库的相似程度。", "result": "Ramon 等将天然性评分用于人源化，并测量了入选纳米抗体变体的结合。后续 **p-AbNatiV2** 另行评价重轻链配对。", "refs": ["abnativ"]},
      {name:'HuDiff',role:'条件生成',summary:'给定要保留的 CDR，采样多个可选的人源化框架。',result:'作者直接测量了入选构建体。常规抗体案例中，最佳人源化候选的 KD 为 **0.15 nM**，亲本为 **0.12 nM**。',refs:['hudiff']},
      {name:'p-AbNatiV2',role:'重轻链配对评分',summary:'通过链间交叉注意力，学习天然重轻链的组合特征。',result:'模型使用 370 万对人源配对序列微调；在留出比较中，74% 的情况下为天然配对给出了更高分。这里测的是配对偏好。',refs:['nat2']}
    ]},
  maturation: {
    title:"已知结合抗体的亲和力成熟",
    intro:"以一个已经能结合的亲本为起点，比较新变体的亲和力、解离速度、特异性或功能。",
    dataSummary:"曲妥珠单抗研究筛选约 1 万个变体；RESP 的解离分组数据含 75,631 条去重序列。两者的训练标签不同。",
    dataRefs:["mason", "resp"],
    studies:[
      {name:'Mason 等',role:'局部变体分类',summary:'从曲妥珠单抗筛选库学习哪些变体保留 HER2 识别。',result:'约一万个实测变体支持了约一亿条虚拟序列的筛选。随机抽取的 30 个预测阳性候选全部保留 HER2 特异性。',refs:['mason']},
      {name:'Makowski 等',role:'亲和力与特异性联合筛选',summary:'分别学习靶标结合与非特异结合，再寻找兼顾两者的候选。',result:'模型先为 4,000 个变体打分。作者随后表达了靠近预测权衡边界的 41 个 IgG，并逐个测量两类结合。',refs:['pareto'],figures:['pareto']},
      {name:'RESP',role:'有序分组学习',summary:'用解离速度分组训练排序模型，挑选新的变体组合。',result:'在酵母表面实验中，入选的 atezolizumab 变体测得 KD 为 **5.3 pM**，亲本为 **92 pM**。下方的分类指标对应另一项测试：预测变体所属的解离速度组。',refs:['resp'],tables:['bench:resp'],figures:['resp']},
      {name:'蛋白语言模型 · IgLM',role:'序列提案',summary:'用天然序列规律挑选替换，或用两侧上下文补全抗体片段。',result:'Hie 等对七个亲本分别测试至多 20 个变体。成熟与较不成熟两组中，最佳亲和力增益分别为 7 倍和 160 倍。IgLM 的输出是可变长度的候选片段。',refs:['hie','iglm']},
      {"name": "GearBind", "role": "几何图模型", "summary": "对蛋白界面建图并估计突变带来的结合变化。", "result": "两种抗体的实验中，作者报告的最大改善为 ELISA **EC₅₀ 下降 17 倍**、**KD 下降 6.1 倍**。", "refs": ["geo"]},
      {"name": "DualGPT-AB", "role": "条件生成", "summary": "结合条件序列生成和强化学习，按多种性质提出候选。", "result": "在 HER2 研究中，随机选择的 100 个设计里有 **8 个达到作者定义的高亲和力**，作者另做了细胞活性测量。", "refs": ["dual"]},
      {name:'AbOptimizer',role:'多目标生成',summary:'用编辑策略和多个代理评分共同选择序列。',result:'在 siltuximab 比较中，各方法有相同的搜索预算。有候选进一步做了实验：其表观 EC₅₀ 为 0.016 nM，亲本为 0.22 nM。',refs:['opt'],tables:['bench:edit']},
      {"name": "抗 NKG2A 研究", "role": "实验功能评估", "summary": "在亲和力成熟之后测量受体阻断和细胞效应。", "result": "Shin 等还在小鼠移植瘤模型中评价了双特异性格式，该动物终点属于整个构建体。", "refs": ["nkg"]}
    ]},
  ptm: {
    title:"抗体修饰位点、修饰程度与功能",
    intro:"易修饰位点、指定应激下的修饰比例和修饰后的活性，分别需要位点、样品与功能层面的测量。",
    dataSummary:"应激肽图研究包含 131 个抗体；脱酰胺模型有 2,285 条训练位点记录，独立测试为 6 个抗体上的 312 个位点。完整 Fc 质谱还能记录成对糖链。",
    dataRefs:["ng131", "ngml", "pairedgly"],
    studies:[
      {name:'应激肽图 · LAP',role:'基序风险分层',summary:'将序列警示与实测肽图、天然保守性和表面暴露程度对照。',result:'Lu 等在 131 个抗体上做了应激肽图。**LAP** 研究发现每个结合面平均有三至四个警示基序，加入背景信息后约 60% 被列为较低优先级。',refs:['ng131','lap']},
      {name:'FRIDA',role:'结构反应性预测',summary:'利用局部结构环境与残基上下文预测 Asn 或 Asp 的风险。',result:'在 11 个留出抗体的 Asp 异构化对照中，结构 QSAR 的平衡准确率为 **68%**，加入决策树的 **FRIDA** 达到 **79%**。',refs:['strptm'],tables:['bench:frida']},
      {name:'局部序列 + ESM-2',role:'脱酰胺位点预测',summary:'把残基邻域与全局序列表示结合，比较漏检和误报。',result:'独立测试含 312 个位点、36 个热点。模型报出 **34 个阳性**，其中 **28 个得到实验确认**。',refs:['ngml'],tables:['bench:ng'],figures:['ngml']},
      {name:'氧化风险模型',role:'Met / Trp 氧化',summary:'用肽段特征或暴露程度与静电环境评估氧化倾向。',result:'Delmar 等的 Met 和 Trp 模型在五折验证中分别达到 **0.926 和 0.860 AUROC**。Lenka 等进一步测量了降低 Trp 氧化后结合能力是否保留。',refs:['ox','ox26']},
      {"name": "完整 Fc 糖型测量", "role": "糖链配对数据", "summary": "通过完整 Fc 的质谱测量区分同一 IgG 上两条糖链的组合。", "result": "Azzam 等在人体外周样品中观察到不对称的 IgG1 糖基化。其数据单位是同一 Fc 上的一对糖链。", "refs": ["pairedgly"]},
      {name:'Fc 糖型与受体结合',role:'实验机制',summary:'对照不同糖型的受体结合、复合物结构与效应功能。',result:'Shields 等测到去除核心岩藻糖后 Fc 受体结合增强，Ferrara 等的实验结构揭示了受体界面处的糖链接触。',refs:['fucose','ferrara']}
    ]},
  properties: {
    title:"等电点、折叠与溶液性质",
    intro:"等电点是净电荷为零时的 pH。可变域折叠、分子自相互作用和制剂黏度各有独立的测量终点。",
    dataSummary:"等电点比较使用 22 个临床阶段抗体及另 17 个相关 IgG4。折叠研究测量数百万种 CDR；另一研究对 174 个抗体筛查 6,172 个人源胞外蛋白。",
    dataRefs:["pi22", "loopfit", "reap"],
    studies:[
      {name:'序列电荷 · PROPKA · IPC 2.0',role:'等电点预测',summary:'估计可电离基团的电荷，再与实测 pI 比较。',result:'在同一套 22 个抗体上，序列和三维模型与实测 pI 的 **Pearson r 均为 0.97**。IPC 2.0 的蛋白与肽段结果来自其通用数据集。',refs:['pi23','pi22','ipc'],tables:['bench:pi']},
      {name:'CamSol · TAP',role:'溶解度与表面性质',summary:'**CamSol** 估计溶解度；**TAP** 把表面疏水性与电荷等特征放到临床抗体背景中比较。',result:'**CamSol** 研究用一个人源化抗体的 17 个变体比较预测和实验溶解度。**TAP** 提供五个描述指标，帮助定位偏离临床参考范围的区域。',refs:['camsol','tap']},
      {"name": "CDR 折叠谱", "role": "序列与折叠倾向", "summary": "用大规模环区折叠读数训练序列模型。", "result": "Wan 等测量数百万种 CDR 的折叠适应度，并报告两个不稳定纳米抗体的折叠得到改善。", "refs": ["loopfit"]},
      {"name": "自相互作用分类器", "role": "制剂与生理条件", "summary": "用 80 个临床阶段抗体学习自相互作用与非特异结合。", "result": "Makowski 等对三个抗体获得了保留靶标亲和力且改善两种非亲和力性质的变体。", "refs": ["selfassoc"]},
      {"name": "REAP 临床抗体面板", "role": "脱靶特异性测量", "summary": "针对明确的人源胞外蛋白逐一检测脱靶反应。", "result": "Dai 等检测了 174 个临床阶段或已获批抗体，28% 对至少一种非预期胞外蛋白产生反应。", "refs": ["reap"]},
      {name:'浓度–黏度模型',role:'制剂条件外推',summary:'先拟合抗体家族的浓度曲线，再把模型用于不同分子。',result:'Armstrong 等的黏度转折点模型在抗 IL-8 变体上达到 **R²=0.76**；用于单独的测试抗体时为 **0.31**。',refs:['visc'],figures:['visc']},
      {name:'PROPHET-Ab · FLAb2',role:'多性质实验面板和基准',summary:'用标准化实测面板和多研究汇编考察模型在哪些性质上有信号。',result:'**PROPHET-Ab** 测量了 246 个抗体的十项性质。**FLAb2** 按性质统计不同数据集上能否观察到显著相关，其中热稳定性为 24%，聚集为 17%（跨模型平均）。',refs:['highdev','flab2'],tables:['bench:flab']}
    ]},
  ph: {
    title:"不同 pH 下的抗原结合",
    intro:"内体回收通常需要酸性释放；部分肿瘤靶向项目则追求酸性增强结合。研究需说明方向、分子形式和测量 pH。",
    dataSummary:"**SIpHAB** 的结构计算来自 3,490 个复合物，实测评估来自 9 个文献体系。抗 HER2 和抗 TIGIT 研究另有同一构建体跨 pH 的实测结合数据。",
    dataRefs:["phmodel", "herph", "tigit"],
    studies:[
      {name:'抗 IL-6R 回收',role:'酸性释放实验',summary:'保留血浆条件下的结合，在内体酸性环境中释放受体。',result:'Igawa 等在灵长类动物中观察到更长时间的 C 反应蛋白抑制。后续 satralizumab 临床试验评价的是完整药物的效果。',refs:['igawa','sat']},
      {"name": "抗 CTLA-4 研究", "role": "内体解离与功能", "summary": "比较具有不同酸性解离区间的抗体变体。", "result": "Zhang 等在临床前模型中观察到，早期内体 pH 已释放抗原的变体具有更强的肿瘤消退与较轻的不良反应。", "refs": ["phctla"]},
      {name:'抗 HER2 bH1',role:'酸性优先结合实验',summary:'在同一批细胞上跨 pH 测量亲本与改造体的表观 KD。',result:'P5 在 pH 6.0 和 7.3 的表观 KD 分别为 **10.9 和约 176 nM**；中性条件下的结合损失更大。',refs:['herph'],tables:['bench:bh1']},
      {name:'VISTA · SNS-101',role:'靶点与复合物结构',summary:'把跨 pH 的动力学测量与 VISTA–Fab 晶体结构对应。',result:'SNS-101 从 pH 5.8 到 7.4 的结合亲和力降低超过 1,000 倍。原图分别给出速率、平衡亲和力和界面。',refs:['vista','sns'],figures:['sns']},
      {"name": "抗 TIGIT 对照", "role": "同靶点跨 pH 结合", "summary": "在同一 TIGIT 靶点上比较两种抗体的复合物和结合读数。", "result": "从 pH 7.4 降至 6.0 时，ociperlimab 的结合约增强 17 倍；tiragolumab 未出现相当的增强。", "refs": ["tigit"]},
      {name:'SIpHAB',role:'序列预测器',summary:'按目标方向给候选位点排序，分别检验酸性或生理 pH 偏好。',result:'在九个有实测结果的体系中，首选候选在生理 pH 偏好组命中 **2/6**，在酸性偏好组命中 **1/3**。',refs:['phmodel'],tables:['bench:ph']}
    ]}
};

export const publications = {
  "abbibench": {
    "url": "https://arxiv.org/abs/2506.04235v3",
    "author": "Zhao 等"
  },
  "abbind": {
    "url": "https://doi.org/10.1002/pro.2829",
    "author": "Sirin 等"
  },
  "abker": {
    "url": "https://doi.org/10.1093/bioinformatics/btag606",
    "author": "Luo 等"
  },
  "aint": {
    "url": "https://doi.org/10.1038/s41587-026-03238-6",
    "author": "Erasmus 等"
  },
  "biophi": {
    "url": "https://doi.org/10.1080/19420862.2021.2020203",
    "author": "Prihoda 等"
  },
  "camsol": {
    "url": "https://doi.org/10.1080/19420862.2018.1556082",
    "author": "Wolf Pérez 等"
  },
  "carter": {
    "url": "https://doi.org/10.1073/pnas.89.10.4285",
    "author": "Carter 等"
  },
  "ferrara": {
    "url": "https://doi.org/10.1073/pnas.1108455108",
    "author": "Ferrara 等"
  },
  "flab2": {
    "url": "https://doi.org/10.64898/2025.12.27.696706",
    "author": "Chungyoun 与 Gray"
  },
  "fucose": {
    "url": "https://doi.org/10.1074/jbc.m202069200",
    "author": "Shields 等"
  },
  "herph": {
    "url": "https://doi.org/10.1080/19420862.2019.1682866",
    "author": "Sulea 等"
  },
  "hie": {
    "url": "https://doi.org/10.1038/s41587-023-01763-2",
    "author": "Hie 等"
  },
  "highdev": {
    "url": "https://doi.org/10.1080/19420862.2025.2593055",
    "author": "Arsiwala 等"
  },
  "hudiff": {
    "url": "https://doi.org/10.1038/s42256-025-01120-9",
    "author": "Ma 等"
  },
  "human": {
    "url": "https://doi.org/10.1093/bioinformatics/btab434",
    "author": "Marks 等"
  },
  "igawa": {
    "url": "https://doi.org/10.1038/nbt.1691",
    "author": "Igawa 等"
  },
  "iglm": {
    "url": "https://doi.org/10.1016/j.cels.2023.10.001",
    "author": "Shuai 等"
  },
  "ipc": {
    "url": "https://doi.org/10.1093/nar/gkab295",
    "author": "Kozlowski"
  },
  "lap": {
    "url": "https://doi.org/10.1371/journal.pcbi.1011881",
    "author": "Satława 等"
  },
  "mason": {
    "url": "https://doi.org/10.1038/s41551-021-00699-9",
    "author": "Mason 等"
  },
  "mv": {
    "url": "https://doi.org/10.1093/bioinformatics/btae579",
    "author": "Li 等"
  },
  "nat2": {
    "url": "https://doi.org/10.1080/19420862.2026.2646361",
    "author": "Ramon 等"
  },
  "ng131": {
    "url": "https://doi.org/10.1080/19420862.2018.1548233",
    "author": "Lu 等"
  },
  "ngml": {
    "url": "https://doi.org/10.3390/antib13030074",
    "author": "Niu 等"
  },
  "opt": {
    "url": "https://doi.org/10.1038/s41467-026-78533-6",
    "author": "Qiu 等"
  },
  "ox": {
    "url": "https://doi.org/10.1016/j.omtm.2021.03.023",
    "author": "Delmar 等"
  },
  "ox26": {
    "url": "https://doi.org/10.1080/19420862.2026.2713231",
    "author": "Lenka 等"
  },
  "pareto": {
    "url": "https://doi.org/10.1038/s41467-022-31457-3",
    "author": "Makowski 等"
  },
  "phmodel": {
    "url": "https://doi.org/10.1080/19420862.2024.2404064",
    "author": "Wei 与 Sulea"
  },
  "pi22": {
    "url": "https://doi.org/10.1080/19420862.2021.1981805",
    "author": "Thorsteinson 等"
  },
  "pi23": {
    "url": "https://doi.org/10.1016/j.jchromb.2017.09.033",
    "author": "Goyon 等"
  },
  "queen": {
    "url": "https://doi.org/10.1073/pnas.86.24.10029",
    "author": "Queen 等"
  },
  "resp": {
    "url": "https://doi.org/10.1038/s41467-023-36028-8",
    "author": "Parkinson 等"
  },
  "sat": {
    "url": "https://doi.org/10.1056/NEJMoa1901747",
    "author": "Yamamura 等"
  },
  "sns": {
    "url": "https://doi.org/10.1038/s41467-024-47256-x",
    "author": "Thisted 等"
  },
  "strptm": {
    "url": "https://doi.org/10.1080/19420862.2024.2333436",
    "author": "Hoffmann 等"
  },
  "tap": {
    "url": "https://doi.org/10.1073/pnas.1810576116",
    "author": "Raybould 等"
  },
  "visc": {
    "url": "https://doi.org/10.1080/19420862.2024.2438172",
    "author": "Armstrong 等"
  },
  "vista": {
    "url": "https://doi.org/10.1038/s41586-019-1674-5",
    "author": "Johnston 等"
  },
  "antipasti": {
    "url": "https://doi.org/10.1016/j.str.2024.10.001",
    "author": "Michalewicz 等 · Structure (2024)"
  },
  "pab": {
    "url": "https://doi.org/10.1021/acs.jmedchem.6c01588",
    "author": "Deng 等 · Journal of Medicinal Chemistry (2026)"
  },
  "cumab": {
    "url": "https://doi.org/10.1038/s41551-023-01079-1",
    "author": "Tennenhouse 等 · Nature Biomedical Engineering (2024)"
  },
  "abnativ": {
    "url": "https://doi.org/10.1038/s42256-023-00778-3",
    "author": "Ramon 等 · Nature Machine Intelligence (2024)"
  },
  "geo": {
    "url": "https://doi.org/10.1038/s41467-024-51563-8",
    "author": "Cai 等 · Nature Communications (2024)"
  },
  "dual": {
    "url": "https://doi.org/10.1038/s43588-026-00976-0",
    "author": "Xie 等 · Nature Computational Science (2026)"
  },
  "nkg": {
    "url": "https://doi.org/10.1126/sciadv.adu0690",
    "author": "Shin 等 · Science Advances (2026)"
  },
  "pairedgly": {
    "url": "https://doi.org/10.1038/s41467-025-67070-3",
    "author": "Azzam 等 · Nature Communications (2026)"
  },
  "loopfit": {
    "url": "https://doi.org/10.1038/s41594-026-01804-9",
    "author": "Wan 等 · Nature Structural & Molecular Biology (2026)"
  },
  "selfassoc": {
    "url": "https://doi.org/10.1038/s41551-023-01074-6",
    "author": "Makowski 等 · Nature Biomedical Engineering (2024)"
  },
  "reap": {
    "url": "https://doi.org/10.1016/j.str.2026.02.012",
    "author": "Dai 等 · Structure (2026)"
  },
  "tigit": {
    "url": "https://doi.org/10.1016/j.str.2024.02.009",
    "author": "Sun 等 · Structure (2024)"
  },
  "phctla": {
    "url": "https://doi.org/10.1073/pnas.2422731122",
    "author": "Zhang 等 · Proceedings of the National Academy of Sciences (2025)"
  }
};
