// All plotted values come from the published benchmark CSV. Each view selects
// a single test population, endpoint and unit before comparing methods.
export const topics = [
  {
    id:'affinity', label:'亲和力预测', question:'只测前十个候选，能选中多少真正改善的变体？',
    finding:'ProteinMPNN 排在前十的变体中，平均 51% 的实测亲和力至少提高五倍；随机选取的期望比例为 26.8%。',
    context:'AbBiBench v3 · 10 套直接测量 KD 的实验', paper:'affinity', figures:['abker'],
    views:[
      {label:'前十命中',table:'bench:short',metric:'Mean precision at 10',title:'前十候选的五倍改善命中率',unit:'%',factor:100,max:100,dp:1,highlight:['ProteinMPNN','ESM-IF1'],note:'每套实验权重相同。理想上限按已知阳性优先排列，用来说明候选池本身允许的最高命中率。'},
      {label:'全库排序',table:'bench:abbi',metric:'Mean Spearman',title:'16 套实验的平均排序相关性',max:1,dp:3,highlight:['ProteinMPNN','ESM-IF1'],note:'Spearman ρ 衡量全库顺序。前两种方法的 95% 自举区间分别为 0.154–0.416 和 0.144–0.399，区间有重叠。'},
      {label:'有监督预测',table:'tab:original',metric:'Spearman mean (SD)',title:'AbAgA 五折验证 · Spearman ρ',max:1,dp:3,highlight:['AbAgKerwAbAgI','AbAgKer'],note:'1,953 个实测抗体–抗原对，按重链 95% 一致性分组。加入带临时标签的相互作用对后，均值从 0.417 升至 0.654。'}
    ]
  },
  {
    id:'humanization',label:'抗体人源化',question:'保留同样多的亲本残基，哪种方法更接近人源序列？',
    finding:'在 25 对已知亲本上，单轮 Sapiens 和 Hu-mAb 都保留了 89% 的亲本残基；OASis 人源性得分分别提高 30 和 14 个百分点。',
    context:'BioPhi · 25 对有明确亲本的历史人源化抗体',paper:'humanization',figures:['human'],
    views:[
      {label:'人源性增量',table:'bench:human',metric:'OASis gain',title:'OASis 人源性得分提高多少',unit:' pp',max:40,dp:0,highlight:['Sapiens, pass 1','Hu-mAb'],note:'pp 指百分点。历史人源化产物是原研究的参照。这个得分衡量人源序列特征。'},
      {label:'亲本保留',table:'bench:human',metric:'Parent retained',title:'与亲本完全相同的残基比例',unit:'%',max:100,dp:0,highlight:['Sapiens, pass 1','Hu-mAb'],note:'整条可变区的序列一致性。保留抗原结合能力，需要对新构建体和亲本做配对实验。'},
      {label:'支撑位点保留',table:'bench:human',metric:'Vernier retained',title:'Vernier 支撑位点的亲本保留率',unit:'%',max:100,dp:0,highlight:['Straight graft','Vernier graft'],note:'Vernier 位点位于支持 CDR 构象的框架区域。直接移植和保留支撑位点的移植在此指标上分别为 80% 和 100%。'}
    ]
  },
  {
    id:'maturation',label:'亲和力成熟',question:'怎样从已知结合的亲本里，选出值得再做的变体？',
    finding:'RESP 从解离速度分组学习筛选候选。在随后的酵母表面实验中，一个入选变体的 KD 为 5.3 pM，亲本为 92 pM。',
    context:'RESP · atezolizumab–PD-L1',paper:'maturation',figures:['resp','pareto'],
    views:[
      {label:'候选分类',table:'bench:resp',metric:'Fully connected NN',title:'不同编码配合同一全连接分类器',max:1,dp:3,highlight:['One-hot','Autoencoder'],note:'75,631 条过滤后的变体序列，随机留出 20%。MCC 衡量三个解离速度组的分类表现；one-hot 与自编码器均为 0.734。'},
      {label:'贝叶斯排序',table:'bench:resp',metric:'Bayesian ordinal NN',title:'相同编码配合贝叶斯有序分类器',max:1,dp:3,highlight:['One-hot','Autoencoder'],note:'沿用同一留出集和 MCC 指标。图中仅列出原文报告了测试分数的编码。'},
      {label:'生成方法',table:'bench:edit',metric:'Fitness',title:'siltuximab 的计算适应度得分',max:1,dp:3,highlight:['AbOptimizer','Siltuximab (parent)'],note:'另一项研究在同一亲本上比较生成策略。每种方法的预算为 128 条；图示三个种子的平均代理得分，亲本为单次基线。'}
    ]
  },
  {
    id:'ptm',label:'PTM 与化学稳定性',question:'少漏掉修饰热点，还是少报需要复核的位点？',
    finding:'在 36 个实测脱酰胺热点上，基序规则找回 94.4%，但近半数报警未获确认。局部序列加 ESM-2 提高了阳性预测的可信度。',
    context:'Niu 等 · 6 个留出抗体，312 个位点',paper:'ptm',figures:['ngml'],
    views:[
      {label:'检出率',table:'bench:ng',metric:'Recall',title:'实测热点中被找到的比例',factor:100,unit:'%',max:100,dp:1,highlight:['Motif rule','Local + ESM-2'],note:'分母是 36 个已确认的热点。序列模型找回 28 个，漏掉 8 个。'},
      {label:'报警准确度',table:'bench:ng',metric:'Precision',title:'报警位点中经实验确认的比例',factor:100,unit:'%',max:100,dp:1,highlight:['Motif rule','Local + ESM-2'],note:'分母换成各方法报出的位点数。序列模型报出 34 个，其中 28 个是热点；简单基序规则的精确率为 58.6%。'},
      {label:'Asp 异构化',table:'bench:frida',metric:'Balanced accuracy',title:'独立抗体面板上的平衡准确率',unit:'%',max:100,dp:0,highlight:['FRIDA decision tree + QSAR'],note:'这是另一种化学反应。Hoffmann 等在 11 个抗体上比较结构 QSAR 和加入决策树的 FRIDA，阳性与阴性类别各占一半权重。'}
    ]
  },
  {
    id:'properties',label:'等电点与理化性质',question:'电荷能解释哪些性质，什么时候需要直接测量？',
    finding:'在 22 个临床阶段抗体上，序列和三维电荷模型都能很好追踪等电点。换到浓溶液黏度，研究者看到同家族拟合与外部测试的差距。',
    context:'Thorsteinson 等 · 全长抗体实测 pI',paper:'properties',figures:['visc'],
    views:[
      {label:'临床抗体',table:'bench:pi',metric:'22 clinical antibodies',title:'预测 pI 与实测 pI 的 Pearson r',max:1,dp:2,highlight:['Sequence charge calculation','PROPKA structure-based pI'],note:'22 个临床阶段抗体。相关系数描述分子间变化趋势；如果产品要求具体 pH 窗口，还需要看绝对误差。'},
      {label:'同类 IgG4',table:'bench:pi',metric:'17 related IgG4s',title:'17 个相关 IgG4 上的 Pearson r',max:1,dp:2,highlight:['Sequence charge calculation','PROPKA structure-based pI'],note:'换到序列更接近的面板，序列模型和结构模型分别为 0.92 与 0.95。'},
      {label:'跨性质泛化',table:'bench:flab',metric:'Datasets with a significant correlation',title:'出现显著相关的数据集比例',unit:'%',max:100,dp:0,highlight:['Thermostability','Aggregation'],note:'FLAb2 预印本按性质统计，再对模型取平均。此处每个观测单位是一套数据集。'}
    ]
  },
  {
    id:'ph',label:'pH 选择性',question:'酸性选择性来自酸性结合变强，还是中性结合变弱？',
    finding:'同样在 HER2 阳性细胞上测量，P5 在 pH 6.0 的表观 KD 为 10.9 nM，在 pH 7.3 约为 176 nM。中性条件下的结合损失更大。',
    context:'Sulea 等 · 全长抗体与 SKOV3 细胞',paper:'ph',figures:['sns'],
    views:[
      {label:'实测 pH 曲线',kind:'curve',table:'bench:bh1',title:'同一变体在不同 pH 下的表观 KD',note:'纵轴为对数刻度，KD 越小表示结合越紧。改造体在 pH 7.3 的数据因未完全饱和，为近似值。'},
      ...[1,5,10].map(k=>({label:'前 '+k+' 个',table:'bench:ph',metric:'Top '+k,title:'SIpHAB 在候选前 '+k+' 位的命中比例',unit:'%',max:100,dp:1,highlight:['Neutral preference: SIpHAB-p','Acidic preference: SIpHAB-a'],note:'按方向分别与随机对照比较：6 个偏好生理 pH 的体系，3 个偏好酸性的体系。指标是入选候选中命中的平均比例。'}))
    ]
  }
];
export const figureText = {
 abker:['AbAgKer 怎样把两条序列的信息合在一起？','从左上方的抗体和抗原输入读起，沿箭头看 CDR 信息与抗原表面特征在哪一步进入专家模块。','Luo 等 · 图 1'],
 human:['哪些框架位置在 Campath 人源化中改变了？','从上方亲本读到下方实验产物。深蓝区为保留的 CDR；Hu-mAb 建议的 16 个替换中，14 个与实验选择相同或相近。','Marks 等 · 图 3'],
 resp:['入选的变体在复合物上改了哪里？','黄字标出 21 个设计涉及的位置。绿、橙、蓝分别是重链、轻链和 PD-L1；这些位置分布在不同候选上。','Parkinson 等 · 图 7'],
 pareto:['亲和力和特异性能同时改善吗？','图 A 给出 4,000 个变体的模型得分。图 D 展示 41 个实测 IgG：向右表示靶点结合增强，向下表示非特异结合减弱。','Makowski 等 · 图 4'],
 ngml:['一个报警怎样被认定为真正的热点？','图 a 将预测与实测逐位点配对，图 b 比较不同阈值下的 ROC 曲线，图 c 给出单个位点的色谱证据。','Niu 等 · 图 5'],
 visc:['黏度模型换到新分子后还准吗？','d 图取同家族抗 IL-8 变体，e 图加入独立测试分子（星号）。作者报告的 R² 从拟合面板的 0.76 降到测试面板的 0.31。','Armstrong 等 · 图 7d–e'],
 sns:['VISTA 的结合界面怎样对应 pH 响应？','a、b 是动力学与实测 KD；c、d 依次显示实验复合物和接触区。此研究考察酸性条件下增强的结合。','Thisted 等 · 图 1a–d']
};
export const labels={
 'AbAgKerwAbAgI':'AbAgKer + AbAgI','Random ranking (prevalence)':'随机排序','Finite-dataset oracle ceiling':'已知阳性优先（上限）',
 'Published humanized product':'历史人源化产物','Straight graft':'直接移植','Vernier graft':'保留 Vernier 位点移植','Decision tree':'决策树','Random forest':'随机森林','Motif rule':'基序规则','Sequence charge calculation':'序列电荷计算','PROPKA structure-based pI':'PROPKA 结构模型','Ensemble force-field charge':'构象集合电荷模型','Neutral preference: SIpHAB-p':'生理 pH · SIpHAB-p','Neutral preference: random control':'生理 pH · 随机对照','Acidic preference: SIpHAB-a':'酸性 · SIpHAB-a','Acidic preference: random control':'酸性 · 随机对照'
};
