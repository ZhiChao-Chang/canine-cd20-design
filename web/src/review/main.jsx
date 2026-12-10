import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer} from 'recharts';
import data from './data.json';
import {topics, figureText, labels} from './topics.js';
import {fields, publications} from './studies.js';
import paper from './article.html?raw';
import './visual.css';

const {measurements, figures} = data;
const files = './files/';
const paperLink = (id='abstract') => './?view=paper#'+id;
const reviewModules = [...topics, {id:'open-model', label:'OpenDDE-v2 专题'}];
const topicById = id => reviewModules.find(topic=>topic.id===id);
const original = key => figures[key].original_pdf+'#page='+figures[key].page;
function metricRows(view) {
  const rows=measurements.filter(row=>row.table===view.table && row.metric===view.metric);
  if(view.table!=='bench:short')return rows;
  const control=row=>row.model.startsWith('Random ranking')||row.model.startsWith('Finite-dataset');
  return [...rows.filter(row=>!control(row)),...rows.filter(control)];
}
function paperAnchor(hash) {
  return hash && !topicById(hash) && !['topics','public-data','open-model'].includes(hash) && paper.includes('id="'+hash+'"');
}

// Review copy uses paired asterisks for editorial emphasis; all content stays plain React text.
function Emphasis({text}) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part,index)=>
    part.startsWith('**') ? <strong key={index}>{part.slice(2,-2)}</strong> : part);
}

function Choices({options, selected, onSelect, label}) {
  return <div className="choices" role="group" aria-label={label}>{options.map((name,index)=>
    <button type="button" key={name} aria-pressed={selected===index} onClick={()=>onSelect(index)}>{name}</button>)}</div>;
}
function Hero() {
  const [panel, setPanel] = useState(0);
  return <header className="atlas-hero"><div className="atlas-wrap hero-layout">
    <div className="hero-intro"><p className="section-kicker">ANTIBODY ENGINEERING REVIEW</p>
      <h1>抗体工程<br/>研究综述</h1><p className="hero-description">从序列预测到实验验证，比较六个研发方向的模型表现、分子结构与测量结果。</p>
      <div className="hero-links"><a className="atlas-primary" href="#topics">探索六个方向 <span aria-hidden="true">↓</span></a><a href={paperLink()}>阅读英文全文 <span aria-hidden="true">→</span></a><a href={files+'antibody_engineering.pdf'}>报告 PDF ↗</a></div>
    </div>
    <figure className="hero-structure"><div className="specimen-top"><span>VISTA × SNS-101</span><Choices options={['复合物','结合界面']} selected={panel} onSelect={setPanel} label="切换晶体结构视图"/></div>
      <div className="specimen-stage"><img key={panel} src={files+(panel?'vista-interface.webp':'vista-complex.webp')} alt={panel?'VISTA 与 SNS-101 的局部接触界面':'绿色 VISTA 与 SNS-101 Fab 实验复合物，红色为结合足迹'}/></div>
      <figcaption><span>{panel?'绿色为 VISTA，蓝色与浅棕色为抗体两条链。':'红色是结合足迹。pH 从 5.8 升至 7.4 时，亲和力降低超过 1,000 倍。'}</span><a href={original('sns')} target="_blank" rel="noreferrer">Thisted 等 · 图 1{panel?'d':'c'} ↗</a></figcaption>
    </figure>
  </div></header>;
}
function Bars({view}){
  const rows=metricRows(view);
  return <div className="bar-plot" role="img" aria-label={view.title+'。'+rows.map(row=>(labels[row.model]||row.model)+' '+(row.value*(view.factor||1)).toFixed(view.dp)+(view.unit||'')).join('；')}>
    <div className="bar-axis" aria-hidden="true"><div/><div><span>0</span><span>{view.max/2}</span><span>{view.max}{view.unit||''}</span></div><div/></div>
    {rows.map(row=>{const value=row.value*(view.factor||1);
      return <div className={'plot-row '+(view.highlight?.includes(row.model)?'emphasis':'')} key={row.model} aria-hidden="true">
        <span className="plot-label">{labels[row.model]||row.model}</span>
        <div className="plot-track"><div style={{width:(value/view.max*100)+'%'}}/></div>
        <strong>{value.toFixed(view.dp)}{view.unit||''}</strong></div>;})}
  </div>;
}
function Curve({variant,onChange}){
  const phRows=measurements.filter(r=>r.table==='bench:bh1');
  const models=[...new Set(phRows.map(x=>x.model))].filter(x=>x!=='bH1 parent');
  const points=[6,6.4,6.8,7.3].map(ph=>{
    const metric='Apparent KD at pH '+ph.toFixed(1);
    const val=model=>phRows.find(x=>x.model===model && x.metric===metric);
    return {ph, parent:val('bH1 parent').value, edited:val(variant).value, reported:val(variant).reported};
  });
  return <><label className="select-label">改造体 <select value={variant} onChange={e=>onChange(e.target.value)}>{models.map(m=><option key={m}>{m}</option>)}</select></label>
  <div className="line-legend"><small>KD（nM）</small><span>亲本 bH1</span><span>{variant}</span></div>
  <div className="line-box"><ResponsiveContainer width="100%" height="100%">
    <LineChart data={points} margin={{top:12,bottom:6,left:5,right:24}} accessibilityLayer>
      <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4"/>
      <XAxis type="number" dataKey="ph" domain={[6,7.3]} ticks={points.map(p=>p.ph)} tickFormatter={n=>'pH '+n.toFixed(1)} tick={{fontSize:11}} tickLine={false}/>
      <YAxis scale="log" domain={[1,1000]} ticks={[1,10,100,1000]} width={34} tick={{fontSize:11}} tickLine={false} axisLine={false}/>
      <Tooltip content={({active,payload})=> active && payload?.length ? <div className="plot-tip">pH {payload[0].payload.ph.toFixed(1)}<br/>亲本 {payload[0].payload.parent} nM<br/>{variant} {payload[0].payload.reported} nM</div>:null}/>
      <Line type="linear" dataKey="parent" name="亲本" stroke="#82919c" strokeWidth={2.5} dot={{r:4}} isAnimationActive={false}/>
      <Line type="linear" dataKey="edited" name={variant} stroke="#1778cd" strokeWidth={3} dot={{r:4}} isAnimationActive={false}/>
    </LineChart>
  </ResponsiveContainer></div></>;
}
function SourceFigure({name,onOpen}){
  const [title,caption,credit]=figureText[name];
  return <figure className="study-figure"><button type="button" className="figure-open" onClick={()=>onOpen(name)} aria-label={'放大原图：'+title}><img src={files+name+'.webp'} loading="lazy" alt={title}/><span>放大 ↗</span></button><figcaption><b>{title}</b><p>{caption}</p><a href={original(name)} target="_blank" rel="noreferrer">{credit} ↗</a><small> · CC BY 4.0</small></figcaption></figure>;
}
function ChartCard({views}){
  const [viewIndex,setView]=useState(0);
  const [showData,setShowData]=useState(false);
  const [variant,setVariant]=useState('bH1-P5');
  const view=views[viewIndex];const curve=view.kind==='curve';
  const rows=curve?measurements.filter(r=>r.table===view.table && ['bH1 parent',variant].includes(r.model)):metricRows(view);
  return <section className="chart-card" aria-label="交互基准对照">{views.length>1 && <Choices options={views.map(v=>v.label)} selected={viewIndex} onSelect={setView} label="比较指标"/>}
    <h4>{view.title}</h4>
    {curve?<Curve variant={variant} onChange={setVariant}/>:<Bars view={view}/>}
    <p className="chart-note">{view.note}</p>
    <div className="chart-foot"><button type="button" onClick={()=>setShowData(!showData)} aria-expanded={showData}>{showData?'收起数值':'查看原始数值'} {showData?'−':'+'}</button><a href={rows[0].source} target="_blank" rel="noreferrer">论文来源 ↗</a></div>
    {showData&&<div className="raw-data"><table><caption>{rows[0].locator}</caption><thead><tr><th>比较对象</th>{curve&&<th>pH</th>}<th>原文数值</th></tr></thead><tbody>{rows.map(r=><tr key={r.model+r.metric}><td>{labels[r.model]||r.model}</td>{curve&&<td>{r.metric.split(' ').at(-1)}</td>}<td>{r.reported}</td></tr>)}</tbody></table></div>}
  </section>;
}
function StudyMap({topic,onOpen}){
  const field=fields[topic.id];
  const [selected,choose]=useState(()=>field.studies.findIndex(study=>study.tables?.length));
  const study=field.studies[selected];
  const views=topic.views.filter(view=>study.tables?.includes(view.table));
  const sources=study.refs.map(ref=>publications[ref]);
  return <div className="study-map">
    <header><h3>{field.title}</h3></header>
    <div className="field-facts"><section><h4>研究背景</h4><p>{field.intro}</p></section>
      <section><h4>数据与测量对象</h4><p><Emphasis text={field.dataSummary}/></p><div className="study-links">{field.dataRefs.map(k=><a key={k} href={publications[k].url} target="_blank" rel="noreferrer">{publications[k].author} ↗</a>)}</div></section></div>
    <h4 className="field-methods">模型与实验方法</h4>
    <div className="study-options" role="group" aria-label="代表研究与方法">{field.studies.map((item,i)=>
      <button key={item.name} type="button" aria-pressed={i===selected} aria-controls="study-evidence" onClick={()=>choose(i)}>
        <small>{item.role}</small><strong>{item.name}</strong><span><Emphasis text={item.summary}/></span>
      </button>)}</div>
    <section className={'study-evidence '+(views.length?'with-chart':'')} id="study-evidence" aria-labelledby="study-title">
      <div className="study-result"><p className="evidence-label">性能与实验结果</p><h4 id="study-title">{study.name}</h4><p><Emphasis text={study.result}/></p>
        <div className="study-links">{sources.map(({url,author})=><a key={url} target="_blank" rel="noreferrer" href={url}>{author} ↗</a>)}<a href={paperLink(topic.id)}>阅读全文 →</a></div>
      </div>
      {views.length>0 && <ChartCard key={study.name} views={views}/>}
    </section>
    {study.figures?.map(key=><div className="figure-grid single" key={key}><SourceFigure name={key} onOpen={onOpen}/></div>)}
  </div>;
}

function Topics({topic,setTopic,onOpen}){
  return <section className="atlas-wrap topic-block" id="topics"><div className="section-heading"><h2>研究方向与专题</h2></div>
    <nav aria-label="研究方向与专题" className="topic-tabs">{reviewModules.map(t=><a key={t.id} href={'#'+t.id} aria-current={topic===t?'true':undefined} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();setTopic(t.id);}}>{t.label}</a>)}</nav>
    {topic.id==='open-model' ? <OpenDDE/> : <StudyMap key={topic.id} topic={topic} onOpen={onOpen}/>}
  </section>;
}

const ddeViews=[
  ['结构复折叠','7 / 9','用 Protenix v2 复核时，OpenDDE 与 SolubleMPNN 的组合在九个靶点中的七个领先。','改用 OpenDDE 自身复折叠，领先数变为九个。外部复折叠通过的 432 个设计中，273 个来自 CXCR4。','https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf'],
  ['亲和力排序','0.353','开发方在 16 个靶点上分别计算 Pearson 相关，再取平均。','ScoringBench 共 598 对抗体–抗原；相同设置下 ESMFold2 为 0.253。','https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf'],
  ['前瞻性实验','20.6%','Aureka 团队提交的 VHH 设计中，20.6% 达到亲和力与脱靶筛选标准。','命中门槛为 3.2 μM，达到 30 nM 或更紧的占 12.4%。提交方案同时使用了内部后训练模型。','https://github.com/aurekaresearch/OpenDDE/blob/main/assets/OpenDDE_v2.pdf']
];
const resources=[
  ['序列与结构',[['OAS','超过 15 亿条','抗体库序列；区分配对与未配对链。','https://opig.stats.ox.ac.uk/webapps/oas/'],['SAbDab2','22,543 个','结构实例，来自 6,945 种不同可变区序列（2026-10-09）。','https://sabdab.opig.stats.ox.ac.uk/']]],
  ['结合与动力学',[['ASD','1,097,946 对','来自 15 个来源的相互作用，含定量与定性记录。','https://naturalantibody.com/asd/'],['AbAgKer','1,953 对','带亲和力标签，另有 272 对带解离速率。','https://doi.org/10.5281/zenodo.19691211']]],
  ['可开发性',[['Jain 等','137 个抗体','统一 IgG1 格式，使用 12 种理化检测。','https://doi.org/10.1073/pnas.1616408114'],['PROPHET-Ab','246 个抗体','使用 10 种检测，覆盖获批和临床阶段分子。','https://doi.org/10.1080/19420862.2025.2593055']]]
];
const routes=[
  '只有序列与配对记录时，可以适配人源性或重轻链配对模型，用框架保留率和天然配对检索结果评价。',
  '若有亲本与变体的实测 KD，可学习相对亲本的变化，再按新的亲本或靶点检验候选排名。',
  '若记录了配方、浓度或应激时间，可针对相同条件下的性质训练预测器，再用保留的抗体家族检查泛化。'
];
function OpenDDE(){
  const [selected,change]=useState(0);
  const item=ddeViews[selected];
  return <section id="open-model" className="study-map model-study">
    <header><h3>OpenDDE-v2 的三种评估</h3></header>
    <Choices options={ddeViews.map(x=>x[0])} selected={selected} onSelect={change} label="OpenDDE 证据类型"/>
    <div className="dde-reading"><strong>{item[1]}</strong><p>{item[2]}</p><p>{item[3]}</p>
      <a href={item[4]} target="_blank" rel="noreferrer">技术报告 ↗</a>
    </div>
  <p className="chart-note">从头生成研究另见 <a href="https://doi.org/10.1038/s41586-025-09721-5">RFdiffusion · Nature</a> 与 <a href="https://doi.org/10.1038/s41587-026-03187-0">Germinal · Nature Biotechnology</a>。这两项研究报告的是新设计的实测结合，和已知亲本的成熟倍数使用不同分母。</p>
  </section>;
}
function PublicData(){
  const [r,changeR]=useState(0);
  return <section id="public-data" className="landscape"><div className="atlas-wrap landscape-layout">
    <header><p className="section-kicker">PUBLIC DATA</p><h2>数据库里的一条记录是什么？</h2>
      <Choices options={resources.map(x=>x[0])} selected={r} onSelect={changeR} label="公开数据类型"/></header>
    <div><div className="resource-list">{resources[r][1].map(([name,n,desc,url])=><div key={name}><a href={url} target="_blank" rel="noreferrer">{name} ↗</a><strong>{n}</strong><p>{desc}</p></div>)}</div>
      <p className="resource-route"><b>可选建模路线</b>{routes[r]}</p><a className="resource-index" href={paperLink('tab-resources')}>查看数据资源全表 →</a>
    </div>
  </div></section>;
}
function FigureDialog({name,close}){
  const ref=useRef(null);
  useEffect(()=>{const el=ref.current;if(name && !el.open)el.showModal();else if(!name && el.open)el.close();},[name]);
  return <dialog ref={ref} className="figure-dialog" aria-labelledby="figure-title" onCancel={close} onClose={close} onClick={e=>{if(e.target===ref.current)close()}}>
    {name&&<div><header><h2 id="figure-title">{figureText[name][0]}</h2><button type="button" autoFocus onClick={close}>关闭 ×</button></header><img src={files+name+'.webp'} alt={figureText[name][0]}/><p>{figureText[name][1]}</p><a href={original(name)} target="_blank" rel="noreferrer">{figureText[name][2]} · 原始论文页 ↗</a></div>}
  </dialog>;
}
function App(){
  const initial=location.hash.slice(1);const [id,setId]=useState(topicById(initial)?.id||'affinity'),[image,showImage]=useState(null);
  useEffect(()=>{
    function follow(){
      const hash=location.hash.slice(1);
      if(paperAnchor(hash)){location.replace(paperLink(hash));return;}
      if(!hash || hash==='topics')setId('affinity');
      if(topicById(hash)){setId(hash);document.getElementById('topics')?.scrollIntoView();}
    }
    follow();window.addEventListener('hashchange',follow);return ()=>window.removeEventListener('hashchange',follow);
  },[]);
  const select=id=>{setId(id);if(location.hash!=='#'+id)history.pushState(null,'','#'+id)};
  return <div className="atlas"><Hero/><Topics topic={topicById(id)} setTopic={select} onOpen={showImage}/><PublicData/><footer className="atlas-wrap atlas-footer"><div><h2>全文与数据</h2><p>66 项参考资料 · 修订于 2026 年 12 月 10 日</p></div><div><a href={paperLink()}>英文网页版 →</a><a href={files+'antibody_engineering.pdf'}>完整 PDF ↗</a><a href={files+'benchmark_data.csv'} download>基准数据 CSV ↓</a><a href={files+'literature_search.json'} download>检索记录 ↓</a></div></footer><FigureDialog name={image} close={()=>showImage(null)}/></div>;
}
const hash=location.hash.slice(1);
const legacy=paperAnchor(hash);
const reader=new URLSearchParams(location.search).get('view')==='paper'||legacy;
if(reader) {
  const main=document.getElementById('review-root');main.className='module-page reader';
  main.innerHTML='<nav class="reader-nav"><a href="./">← 返回可视化综述</a><a href="./files/antibody_engineering.pdf">英文 PDF ↗</a></nav>'+paper;
  if(hash)requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView());
} else createRoot(document.getElementById('review-root')).render(<App/>);
