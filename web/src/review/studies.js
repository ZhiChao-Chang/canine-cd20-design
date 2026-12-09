// Each entry describes a published approach or a benchmark, with its own evidence.
// A table is attached only when the measurements in data.json belong to this study.
export const fields = {
  affinity: {
    title:'从已知复合物的突变效应，到新候选的亲和力排序',
    intro:'出发点是估计一次替换会让亲和力改变多少；配对序列模型进一步学习抗体和抗原之间的作用，盲测再检验模型能否挑中值得测的克隆。',
    studies:[
      {name:'AB-Bind',role:'突变效应基准',summary:'用亲本及其变体的实测差异评估结构打分。',result:'Sirin 等整理了 32 个复合物的 1,101 个变体。对变化幅度大于 1 kcal/mol 的 527 个变体，FoldX 区分结合增强或减弱的 AUROC 为 0.87。',refs:['abbind']},
      {name:'MVSF-AB · AbAgKer',role:'配对序列预测',summary:'同时读取抗体与抗原序列，估计这对分子的结合强度。',result:'MVSF-AB 在 38 个外部复合物上的 Pearson r 为 0.467。AbAgKer 在自己的重链分组验证中加入带临时标签的相互作用对后，Spearman ρ 从 0.417 提高至 0.654。两项研究的测试集不同。',refs:['mv','abker'],tables:['bench:mv','tab:original'],figures:['abker']},
      {name:'AbBiBench',role:'零样本比较基准',summary:'比较 ProteinMPNN、ESM-IF1 等方法对同一批变体的排序。',result:'在十套直接测量 KD 的实验中，ProteinMPNN 前十名的五倍改善命中率为 51%，随机排序为 26.8%。全库排序则按十六套实验分别计算相关性。',refs:['abbibench'],tables:['bench:short','bench:abbi']},
      {name:'AIntibody',role:'前瞻性盲测',summary:'由实验方检测各团队提前提交的候选。',result:'29 家机构在三项任务中共测试 511 个抗体。在 HCDR3 相近的一簇克隆中选出高亲和力成员时，仅一个模型优于随机抽取。',refs:['aint']}
    ]},
  humanization: {
    title:'从选择人源框架，到生成框架和检查重轻链配对',
    intro:'这些方法分别回答三个问题：哪些框架残基可以替换，怎样生成更接近人源库的序列，以及新构建体能否保留亲本的结合。',
    studies:[
      {name:'CDR 移植',role:'选择受体框架',summary:'把亲本识别环移到人源框架，再检查支撑位点。',result:'在抗 HER2 的 4D5 系列中，Carter 等测得 4D5-8 的结合比最初的移植体紧 250 倍，比小鼠亲本紧 3 倍。两个参照分别衡量移植后的恢复和相对亲本的改善。',refs:['queen','carter']},
      {name:'Hu-mAb',role:'分类器引导编辑',summary:'用人源序列分类得分逐步选择框架替换。',result:'Campath 重链案例中，Hu-mAb 提出了 16 个替换，其中 14 个与实验选择相同或相近。原文对 25 对已知亲本和人源化产物比较了编辑位置。',refs:['human'],figures:['human']},
      {name:'BioPhi：Sapiens / OASis',role:'提出编辑并评分',summary:'Sapiens 建议替换，OASis 衡量局部九肽在人源库中的常见程度。',result:'在同一批 25 对样本上，单轮 Sapiens 和 Hu-mAb 都保留了 89% 的亲本残基，OASis 增量分别为 30 和 14 个百分点。',refs:['biophi'],tables:['bench:human']},
      {name:'HuDiff',role:'条件生成',summary:'给定要保留的 CDR，采样多个可选的人源化框架。',result:'作者直接测量了入选构建体。常规抗体案例中，最佳人源化候选的 KD 为 0.15 nM，亲本为 0.12 nM。',refs:['hudiff']},
      {name:'p-AbNatiV2',role:'重轻链配对评分',summary:'通过链间交叉注意力，学习天然重轻链的组合特征。',result:'模型使用 370 万对人源配对序列微调；在留出比较中，74% 的情况下为天然配对给出了更高分。这里测的是配对偏好。',refs:['nat2']}
    ]},
  maturation: {
    title:'从筛选已知亲本的变体，到多性质联合编辑',
    intro:'有的研究先测一个局部突变库，再学习下一轮怎么选；另一些研究用天然序列先验提出编辑。读结果时要区分结合保留、亲和力增益和多性质得分。',
    studies:[
      {name:'Mason 等',role:'局部变体分类',summary:'从曲妥珠单抗筛选库学习哪些变体保留 HER2 识别。',result:'约一万个实测变体支持了约一亿条虚拟序列的筛选。随机抽取的 30 个预测阳性候选全部保留 HER2 特异性。',refs:['mason']},
      {name:'Makowski 等',role:'亲和力与特异性联合筛选',summary:'分别学习靶标结合与非特异结合，再寻找兼顾两者的候选。',result:'模型先为 4,000 个变体打分。作者随后表达了靠近预测权衡边界的 41 个 IgG，并逐个测量两类结合。',refs:['pareto'],figures:['pareto']},
      {name:'RESP',role:'有序分组学习',summary:'用解离速度分组训练排序模型，挑选新的变体组合。',result:'在酵母表面实验中，入选的 atezolizumab 变体测得 KD 为 5.3 pM，亲本为 92 pM。下方的分类指标对应另一项测试：预测变体所属的解离速度组。',refs:['resp'],tables:['bench:resp'],figures:['resp']},
      {name:'蛋白语言模型 · IgLM',role:'序列提案',summary:'用天然序列规律挑选替换，或用两侧上下文补全抗体片段。',result:'Hie 等对七个亲本分别测试至多 20 个变体。成熟与较不成熟两组中，最佳亲和力增益分别为 7 倍和 160 倍。IgLM 的输出是可变长度的候选片段。',refs:['hie','iglm']},
      {name:'AbOptimizer',role:'多目标生成',summary:'用编辑策略和多个代理评分共同选择序列。',result:'在 siltuximab 比较中，各方法有相同的搜索预算。有候选进一步做了实验：其表观 EC₅₀ 为 0.016 nM，亲本为 0.22 nM。',refs:['opt'],tables:['bench:edit']}
    ]},
  ptm: {
    title:'从识别序列警示，到测出位点修饰及其功能代价',
    intro:'序列中存在易修饰基序、样品中确实发生修饰、修饰影响药物功能，是三个不同层次的证据。',
    studies:[
      {name:'应激肽图 · LAP',role:'基序风险分层',summary:'将序列警示与实测肽图、天然保守性和表面暴露程度对照。',result:'Lu 等在 131 个抗体上做了应激肽图。LAP 研究发现每个结合面平均有三至四个警示基序，加入背景信息后约 60% 被列为较低优先级。',refs:['ng131','lap']},
      {name:'FRIDA',role:'结构反应性预测',summary:'利用局部结构环境与残基上下文预测 Asn 或 Asp 的风险。',result:'在 11 个留出抗体的 Asp 异构化对照中，结构 QSAR 的平衡准确率为 68%，加入决策树的 FRIDA 达到 79%。',refs:['strptm'],tables:['bench:frida']},
      {name:'局部序列 + ESM-2',role:'脱酰胺位点预测',summary:'把残基邻域与全局序列表示结合，比较漏检和误报。',result:'独立测试含 312 个位点、36 个热点。模型报出 34 个阳性，其中 28 个得到实验确认。',refs:['ngml'],tables:['bench:ng'],figures:['ngml']},
      {name:'氧化风险模型',role:'Met / Trp 氧化',summary:'用肽段特征或暴露程度与静电环境评估氧化倾向。',result:'Delmar 等的 Met 和 Trp 模型在五折验证中分别达到 0.926 和 0.860 AUROC。Lenka 等进一步测量了降低 Trp 氧化后结合能力是否保留。',refs:['ox','ox26']},
      {name:'Fc 糖型与受体结合',role:'实验机制',summary:'对照不同糖型的受体结合、复合物结构与效应功能。',result:'Shields 等测到去除核心岩藻糖后 Fc 受体结合增强，Ferrara 等的实验结构揭示了受体界面处的糖链接触。',refs:['fucose','ferrara']}
    ]},
  properties: {
    title:'从计算净电荷，到预测特定条件下的溶液行为',
    intro:'等电点有直接的物理测量。溶解度、自相互作用和高浓度黏度各有独立实验，单一电荷分数覆盖不了全部性质。',
    studies:[
      {name:'序列电荷 · PROPKA · IPC 2.0',role:'等电点预测',summary:'估计可电离基团的电荷，再与实测 pI 比较。',result:'在同一套 22 个抗体上，序列和三维模型与实测 pI 的 Pearson r 均为 0.97。IPC 2.0 的蛋白与肽段结果来自其通用数据集。',refs:['pi23','pi22','ipc'],tables:['bench:pi']},
      {name:'CamSol · TAP',role:'溶解度与表面性质',summary:'CamSol 估计溶解度；TAP 把表面疏水性与电荷等特征放到临床抗体背景中比较。',result:'CamSol 研究用一个人源化抗体的 17 个变体比较预测和实验溶解度。TAP 提供五个描述指标，帮助定位偏离临床参考范围的区域。',refs:['camsol','tap']},
      {name:'浓度–黏度模型',role:'制剂条件外推',summary:'先拟合抗体家族的浓度曲线，再把模型用于不同分子。',result:'Armstrong 等的黏度转折点模型在抗 IL-8 变体上达到 R²=0.76；用于单独的测试抗体时为 0.31。',refs:['visc'],figures:['visc']},
      {name:'PROPHET-Ab · FLAb2',role:'多性质实验面板和基准',summary:'用标准化实测面板和多研究汇编考察模型在哪些性质上有信号。',result:'PROPHET-Ab 测量了 246 个抗体的十项性质。FLAb2 按性质统计不同数据集上能否观察到显著相关，其中热稳定性为 24%，聚集为 17%（跨模型平均）。',refs:['highdev','flab2'],tables:['bench:flab']}
    ]},
  ph: {
    title:'从两种方向相反的结合需求，到序列优先级预测',
    intro:'内体回收需要抗体在酸性条件下释放抗原；肿瘤选择性结合则可能希望酸性环境下结合更强。以下区分已实现的实验路线与计算预测器。',
    studies:[
      {name:'抗 IL-6R 回收',role:'酸性释放实验',summary:'保留血浆条件下的结合，在内体酸性环境中释放受体。',result:'Igawa 等在灵长类动物中观察到更长时间的 C 反应蛋白抑制。后续 satralizumab 临床试验评价的是完整药物的效果。',refs:['igawa','sat']},
      {name:'抗 HER2 bH1',role:'酸性优先结合实验',summary:'在同一批细胞上跨 pH 测量亲本与改造体的表观 KD。',result:'P5 在 pH 6.0 和 7.3 的表观 KD 分别为 10.9 和约 176 nM；中性条件下的结合损失更大。',refs:['herph'],tables:['bench:bh1']},
      {name:'VISTA · SNS-101',role:'靶点与复合物结构',summary:'把跨 pH 的动力学测量与 VISTA–Fab 晶体结构对应。',result:'SNS-101 从 pH 5.8 到 7.4 的结合亲和力降低超过 1,000 倍。原图分别给出速率、平衡亲和力和界面。',refs:['vista','sns'],figures:['sns']},
      {name:'SIpHAB',role:'序列预测器',summary:'按目标方向给候选位点排序，分别检验酸性或生理 pH 偏好。',result:'在九个有实测结果的体系中，首选候选在生理 pH 偏好组命中 2/6，在酸性偏好组命中 1/3。',refs:['phmodel'],tables:['bench:ph']}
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
  }
};
