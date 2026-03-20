import { useState, useEffect, useRef, useMemo } from "react";
import { ResponsiveGridLayout } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    orders: <><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    edit: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    save: <><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>,
    arrowLeft: <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    barChart: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    lineChart: <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>,
    pieChart: <><path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/></>,
    areaChart: <><path d="M3 3v18h18"/><path d="M3 15l4-8 4 6 4-4 4 5"/></>,
    scatter: <><circle cx="7.5" cy="7.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="7.5" r="1.5"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="12" cy="12" r="1.5"/></>,
    table: <><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></>,
    kpi: <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    warning: <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    drag: <><circle cx="9" cy="5" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="19" r="1"/></>,
    tip: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    money: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></>,
    package: <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
    users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    chevronDown: <><polyline points="6 9 12 15 18 9"/></>,
    gridAdd: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><line x1="17.5" y1="14" x2="17.5" y2="21"/><line x1="14" y1="17.5" x2="21" y2="17.5"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
    filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{display:"block",flexShrink:0}}>
      {icons[name] || null}
    </svg>
  );
};

const P = {
  bg:"#060a14", surface:"#0c1220", card:"#101828", border:"rgba(255,255,255,0.07)",
  text:"#f1f5f9", muted:"#64748b", subtle:"rgba(255,255,255,0.03)",
  violet:"#7c3aed", violetL:"#a78bfa", violetG:"rgba(124,58,237,0.18)",
  cyan:"#06b6d4", cyanL:"#67e8f9", cyanG:"rgba(6,182,212,0.15)",
  rose:"#f43f5e", roseL:"#fb7185", roseG:"rgba(244,63,94,0.15)",
  amber:"#f59e0b", amberL:"#fcd34d", amberG:"rgba(245,158,11,0.15)",
  emerald:"#10b981", emeraldL:"#6ee7b7", emeraldG:"rgba(16,185,129,0.15)",
  indigo:"#4f46e5", indigoL:"#818cf8",
};

const CHART_PALETTE = ["#7c3aed","#06b6d4","#f43f5e","#f59e0b","#10b981","#4f46e5","#ec4899","#8b5cf6"];

const PRODUCTS = ["Fiber Internet 300 Mbps","5G Unlimited Mobile Plan","Fiber Internet 1 Gbps","Business Internet 500 Mbps","VoIP Corporate Package"];
const COUNTRIES = ["United States","Canada","Australia","Singapore","Hong Kong"];
const STATUSES = ["Pending","In Progress","Completed"];
const CREATORS = ["Mr. Michael Harris","Mr. Ryan Cooper","Ms. Olivia Carter","Mr. Lucas Martin"];
const DATE_FILTERS = ["All time","Today","Last 7 Days","Last 30 Days","Last 90 Days"];
const WIDGET_TYPES = { BAR:"Bar Chart", LINE:"Line Chart", PIE:"Pie Chart", AREA:"Area Chart", SCATTER:"Scatter Plot", TABLE:"Table", KPI:"KPI Value" };
const WIDGET_ICONS_MAP = { BAR:"barChart", LINE:"lineChart", PIE:"pieChart", AREA:"areaChart", SCATTER:"scatter", TABLE:"table", KPI:"kpi" };
const WIDGET_COLORS = { BAR:P.violet, LINE:P.cyan, PIE:P.rose, AREA:P.emerald, SCATTER:P.amber, TABLE:P.indigo, KPI:P.violet };
const METRICS = ["Customer ID","Customer name","Email id","Address","Order date","Product","Created by","Status","Total amount","Unit price","Quantity"];
const CHART_AXES = ["Product","Quantity","Unit price","Total amount","Status","Created by","Duration"];
const TABLE_COLS = ["Customer ID","Customer name","Email id","Phone number","Address","Order ID","Order date","Product","Quantity","Unit price","Total amount","Status","Created by"];
const UNIT_PRICES = {"Fiber Internet 300 Mbps":49.99,"5G Unlimited Mobile Plan":39.99,"Fiber Internet 1 Gbps":89.99,"Business Internet 500 Mbps":149.99,"VoIP Corporate Package":199.99};
const STATUS_C = {"Pending":P.amber,"In Progress":P.cyan,"Completed":P.emerald};
const STATUS_BG = {"Pending":P.amberG,"In Progress":P.cyanG,"Completed":P.emeraldG};

function gid() { return Math.random().toString(36).slice(2,9); }

function mkOrder(idx) {
  const product = PRODUCTS[idx % PRODUCTS.length];
  const qty = Math.floor(Math.random()*5)+1;
  const unitPrice = [49.99,39.99,89.99,149.99,199.99][idx%5];
  const d = new Date(); d.setDate(d.getDate()-idx*3);
  return { id:gid(), customerId:`C${String(idx+1).padStart(4,"0")}`, firstName:["Alice","Bob","Carol","David","Eva","Frank","Grace","Henry"][idx%8], lastName:["Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis"][idx%8], email:`user${idx+1}@example.com`, phone:`+1-555-${String(1000+idx).slice(1)}`, street:`${100+idx} Main St`, city:["New York","Los Angeles","Toronto","Sydney","Singapore"][idx%5], state:["NY","CA","ON","NSW","SG"][idx%5], postalCode:`1000${idx}`, country:COUNTRIES[idx%5], product, qty, unitPrice, totalAmount:qty*unitPrice, status:STATUSES[idx%3], createdBy:CREATORS[idx%4], orderDate:d.toISOString().split("T")[0], createdAt:d.toISOString() };
}

function getFieldValue(o, field) {
  const map = { "Product":o.product, "Quantity":o.qty, "Unit price":o.unitPrice, "Total amount":o.totalAmount, "Status":o.status, "Created by":o.createdBy, "Duration":o.qty, "Customer ID":o.customerId, "Customer name":`${o.firstName} ${o.lastName}`, "Email id":o.email, "Phone number":o.phone, "Address":o.street, "Order date":o.orderDate, "Order ID":o.id };
  return map[field] ?? "";
}

function processChart(orders, xAxis, yAxis) {
  const g = {};
  orders.forEach(o => { const k=String(getFieldValue(o,xAxis)); g[k]=(g[k]||0)+(parseFloat(getFieldValue(o,yAxis))||1); });
  return Object.entries(g).map(([label,value])=>({label,value}));
}

function processKPI(orders, metric, agg) {
  const vals = orders.map(o=>parseFloat(getFieldValue(o,metric))).filter(v=>!isNaN(v));
  if (!vals.length) return 0;
  if (agg==="Count") return orders.length;
  if (agg==="Sum") return vals.reduce((a,b)=>a+b,0);
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}

function fmtKPI(val, fmt, prec) {
  const n = parseFloat(val)||0;
  const s = n.toFixed(prec).replace(/\B(?=(\d{3})+(?!\d))/g,",");
  return fmt==="Currency" ? `$${s}` : s;
}

function filterDate(orders, df) {
  if (df==="All time") return orders;
  const cut=new Date();
  if (df==="Today") cut.setHours(0,0,0,0);
  else if (df==="Last 7 Days") cut.setDate(cut.getDate()-7);
  else if (df==="Last 30 Days") cut.setDate(cut.getDate()-30);
  else if (df==="Last 90 Days") cut.setDate(cut.getDate()-90);
  return orders.filter(o=>new Date(o.createdAt)>=cut);
}

function defaultWidget(type) {
  const b={id:gid(),type,title:"Untitled",description:""};
  if (type==="KPI") return {...b,width:2,height:2,metric:"Total amount",aggregation:"Sum",dataFormat:"Currency",decimalPrecision:0};
  if (type==="PIE") return {...b,width:4,height:4,chartData:"Product",showLegend:true};
  if (type==="TABLE") return {...b,width:4,height:4,columns:["Customer name","Product","Status","Total amount"],sortBy:"Order date",pagination:10,fontSize:13,headerBg:P.violet};
  return {...b,width:5,height:5,xAxis:"Product",yAxis:"Total amount",chartColor:WIDGET_COLORS[type]||P.violet,showDataLabel:false};
}

// ── CHARTS ─────────────────────────────────────────────────────────────────
function NoData() {
  return <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:8,color:P.muted}}>
    <Icon name="eye" size={22} color={P.muted}/><span style={{fontSize:11}}>No data available</span>
  </div>;
}

function BarChart({ data, color=P.violet, showLabel }) {
  const [hovIdx, setHovIdx] = useState(null);
  if (!data?.length) return <NoData/>;
  const max = Math.max(...data.map(d=>d.value),1);
  
  return (
    <div style={{display:"flex",alignItems:"flex-end",gap:5,height:"100%",padding:"6px 2px 24px",overflow:"visible"}}>
      {data.slice(0,12).map((d,i)=>(
        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,minWidth:0,position:"relative"}}
          onMouseEnter={()=>setHovIdx(i)} onMouseLeave={()=>setHovIdx(null)}>
          {showLabel && <span style={{fontSize:7,color:"#94a3b8",whiteSpace:"nowrap"}}>{d.value.toFixed(0)}</span>}
          <div style={{width:"100%",background:`linear-gradient(180deg,${CHART_PALETTE[i%CHART_PALETTE.length]},${CHART_PALETTE[i%CHART_PALETTE.length]}99)`,borderRadius:"4px 4px 0 0",height:`${(d.value/max)*100}%`,minHeight:3,boxShadow:hovIdx===i?`0 0 8px ${CHART_PALETTE[i%CHART_PALETTE.length]}88`:`0 0 4px ${CHART_PALETTE[i%CHART_PALETTE.length]}33`,transition:"all 0.2s cubic-bezier(.4,0,.2,1)",cursor:"pointer"}}/>
          <span style={{fontSize:7,color:P.muted,textAlign:"center",maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",transition:"color 0.2s",color:hovIdx===i?P.text:P.muted}}>{d.label.slice(0,8)}</span>
          {hovIdx===i && <div style={{position:"absolute",bottom:"calc(100% + 14px)",left:"50%",transform:"translateX(-50%)",background:P.card,color:P.text,padding:"8px 14px",borderRadius:7,fontSize:11,fontWeight:600,whiteSpace:"nowrap",border:`1px solid ${P.border}`,zIndex:1000,boxShadow:"0 4px 16px rgba(0,0,0,0.5)",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
            <div style={{fontWeight:700,color:CHART_PALETTE[i%CHART_PALETTE.length]}}>{d.label}</div>
            <div style={{fontSize:10,color:P.muted}}>Value: {d.value.toFixed(1)}</div>
            <div style={{width:0,height:0,borderLeft:"5px solid transparent",borderRight:"5px solid transparent",borderTop:`5px solid ${P.card}`,marginTop:2}}/>
          </div>}
        </div>
      ))}
    </div>
  );
}

function LineChart({ data, color=P.cyan, showLabel, filled }) {
  const [hovIdx, setHovIdx] = useState(null);
  if (!data?.length) return <NoData/>;
  const pts = data.slice(0,12);
  const max=Math.max(...pts.map(d=>d.value),1), min=Math.min(...pts.map(d=>d.value),0), rng=max-min||1;
  const W=290,H=105,pad=12;
  const mp = pts.map((d,i,a)=>({ x:pad+(i/(a.length-1||1))*(W-2*pad), y:H-pad-((d.value-min)/rng)*(H-2*pad), ...d }));
  const path = mp.map((p,i)=>`${i===0?"M":"L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${path} L${mp[mp.length-1].x},${H+pad} L${mp[0].x},${H+pad} Z`;
  const lg = `lg${color.replace("#","")}`;
  return (
    <div style={{position:"relative"}}>
      <svg viewBox={`0 0 ${W} ${H+pad}`} style={{width:"100%",height:"100%"}}>
        <defs>
          <linearGradient id={lg} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.4"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient>
          <filter id="glow2"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {filled && <path d={area} fill={`url(#${lg})`}/>}
        <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow2)"/>
        {mp.map((p,i)=><g key={i} onMouseEnter={()=>setHovIdx(i)} onMouseLeave={()=>setHovIdx(null)} style={{cursor:"pointer"}}>
          <circle cx={p.x} cy={p.y} r={hovIdx===i?"5.5":"4"} fill={P.card} stroke={color} strokeWidth={hovIdx===i?"2.5":"2"} style={{transition:"all 0.2s"}}/>
          {showLabel&&<text x={p.x} y={p.y-8} fontSize="7" fill="#94a3b8" textAnchor="middle">{p.value.toFixed(0)}</text>}
        </g>)}
        {hovIdx!==null && mp[hovIdx] && (
          <g>
            <line x1={mp[hovIdx].x} y1={0} x2={mp[hovIdx].x} y2={H+pad} stroke={color} strokeWidth="1" opacity="0.3" strokeDasharray="3,3" pointerEvents="none"/>
            <rect x={mp[hovIdx].x-30} y={mp[hovIdx].y-32} width="60" height="24" rx="4" fill={P.card} stroke={P.border} strokeWidth="1" pointerEvents="none"/>
            <text x={mp[hovIdx].x} y={mp[hovIdx].y-16} fontSize="10" fontWeight="600" fill={color} textAnchor="middle" pointerEvents="none">{mp[hovIdx].label}</text>
            <text x={mp[hovIdx].x} y={mp[hovIdx].y-7} fontSize="9" fill={P.muted} textAnchor="middle" pointerEvents="none">{mp[hovIdx].value.toFixed(1)}</text>
          </g>
        )}
      </svg>
    </div>
  );
}

function PieChart({ data, showLegend }) {
  const [hovIdx, setHovIdx] = useState(null);
  if (!data?.length) return <NoData/>;
  const total = data.reduce((s,d)=>s+d.value,0);
  let ang = 0;
  const slices = data.map((d,i)=>{ const a=(d.value/total)*360; const s={...d,start:ang,angle:a,color:CHART_PALETTE[i%CHART_PALETTE.length]}; ang+=a; return s; });
  const polar=(cx,cy,r,a)=>({x:cx+r*Math.cos((a-90)*Math.PI/180),y:cy+r*Math.sin((a-90)*Math.PI/180)});
  const cx=75,cy=75,r=60,ri=28;
  return (
    <div style={{display:"flex",alignItems:"center",height:"100%",gap:10,position:"relative"}}>
      <div style={{position:"relative",width:showLegend?"48%":"100%",height:"100%",flexShrink:0}}>
        <svg viewBox="0 0 150 150" style={{width:"100%",height:"100%"}}>
          {slices.map((s,i)=>{
            const s1=polar(cx,cy,r,s.start),e1=polar(cx,cy,r,s.start+s.angle),s2=polar(cx,cy,ri,s.start+s.angle),e2=polar(cx,cy,ri,s.start),lg=s.angle>180?1:0;
            return <path key={i} d={`M${s1.x.toFixed(1)},${s1.y.toFixed(1)} A${r},${r},0,${lg},1,${e1.x.toFixed(1)},${e1.y.toFixed(1)} L${s2.x.toFixed(1)},${s2.y.toFixed(1)} A${ri},${ri},0,${lg},0,${e2.x.toFixed(1)},${e2.y.toFixed(1)} Z`} fill={s.color} stroke={P.card} strokeWidth="2" onMouseEnter={()=>setHovIdx(i)} onMouseLeave={()=>setHovIdx(null)} style={{filter:hovIdx===i?`drop-shadow(0 0 8px ${s.color})`:` drop-shadow(0 0 2px ${s.color}22)`,transition:"all 0.2s",cursor:"pointer",opacity:hovIdx===i?1:0.85}}/>;
          })}
          <circle cx={cx} cy={cy} r={ri-1} fill={P.card}/>
          <text x={cx} y={cy-3} fontSize="11" fill={P.text} textAnchor="middle" fontWeight="800">{data.length}</text>
          <text x={cx} y={cy+9} fontSize="7" fill={P.muted} textAnchor="middle">groups</text>
        </svg>
        {hovIdx!==null && slices[hovIdx] && (
          <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",background:P.surface,border:`2px solid ${slices[hovIdx].color}`,padding:"8px 12px",borderRadius:8,pointerEvents:"none",textAlign:"center",zIndex:100}}>
            <div style={{fontSize:11,fontWeight:700,color:slices[hovIdx].color}}>{slices[hovIdx].label}</div>
            <div style={{fontSize:10,color:P.muted,marginTop:2}}>{slices[hovIdx].value.toFixed(1)} ({((slices[hovIdx].value/total)*100).toFixed(1)}%)</div>
          </div>
        )}
      </div>
      {showLegend && (
        <div style={{flex:1,overflow:"auto",display:"flex",flexDirection:"column",gap:6,maxHeight:"100%"}}>
          {slices.slice(0,8).map((s,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:7,padding:"6px 8px",borderRadius:7,cursor:"pointer",background:hovIdx===i?"rgba(255,255,255,0.06)":"transparent",border:hovIdx===i?`1px solid ${s.color}33`:"1px solid transparent",transition:"all 0.15s"}}
              onMouseEnter={()=>setHovIdx(i)} onMouseLeave={()=>setHovIdx(null)}>
              <div style={{width:12,height:12,borderRadius:3,background:s.color,flexShrink:0,boxShadow:hovIdx===i?`0 0 8px ${s.color}`:"none",transition:"all 0.2s"}}/>
              <span style={{fontSize:11,color:P.muted,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",transition:"color 0.15s",color:hovIdx===i?P.text:P.muted}}>{s.label}</span>
              <span style={{fontSize:10,color:s.color,fontWeight:700,flexShrink:0,minWidth:48,textAlign:"right"}}>{((s.value/total)*100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScatterChart({ data, color=P.amber }) {
  const [hovIdx, setHovIdx] = useState(null);
  if (!data?.length) return <NoData/>;
  const xs=data.map(d=>d.x),ys=data.map(d=>d.y);
  const xMn=Math.min(...xs),xMx=Math.max(...xs)||1,yMn=Math.min(...ys),yMx=Math.max(...ys)||1;
  const W=280,H=105,pad=10;
  const tx=v=>pad+((v-xMn)/(xMx-xMn||1))*(W-2*pad);
  const ty=v=>H-pad-((v-yMn)/(yMx-yMn||1))*(H-2*pad);
  const hovData = hovIdx !== null ? data[hovIdx] : null;
  const hx = hovData ? tx(hovData.x) : 0;
  const hy = hovData ? ty(hovData.y) : 0;
  
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%",height:"100%"}}>
      {data.slice(0,50).map((d,i)=>(
        <g key={i} onMouseEnter={()=>setHovIdx(i)} onMouseLeave={()=>setHovIdx(null)} style={{cursor:"pointer"}}>
          <circle cx={tx(d.x)} cy={ty(d.y)} r={hovIdx===i?"6":"4.5"} fill={color} fillOpacity={hovIdx===i?"0.9":"0.7"} style={{transition:"all 0.2s",filter:`drop-shadow(0 0 ${hovIdx===i?6:3}px ${color})`}}/>
        </g>
      ))}
      {hovData && (
        <g>
          <line x1={hx} y1={0} x2={hx} y2={H} stroke={color} strokeWidth="1" opacity="0.3" strokeDasharray="2,2"/>
          <line x1={0} y1={hy} x2={W} y2={hy} stroke={color} strokeWidth="1" opacity="0.3" strokeDasharray="2,2"/>
          <rect x={hx-40} y={hy-28} width="80" height="26" rx="4" fill={P.card} stroke={P.border} strokeWidth="1.5"/>
          <text x={hx} y={hy-16} fontSize="9" fontWeight="600" fill={color} textAnchor="middle">X: {hovData.x.toFixed(1)}</text>
          <text x={hx} y={hy-6} fontSize="9" fontWeight="600" fill={color} textAnchor="middle">Y: {hovData.y.toFixed(1)}</text>
        </g>
      )}
    </svg>
  );
}

function TableWidget({ widget, orders }) {
  const cols = widget.columns||["Customer name","Product","Status","Total amount"];
  
  const filteredOrders = useMemo(() => {
    if (!widget.applyFilter || !widget.filterField || !widget.filterValue) return orders;
    
    return orders.filter(o => {
      const val = String(getFieldValue(o, widget.filterField)).toLowerCase();
      const filterVal = widget.filterValue.toLowerCase();
      
      if (widget.filterCondition === "contains") {
        return val.includes(filterVal);
      } else if (widget.filterCondition === "notEquals") {
        return val !== filterVal;
      } else {
        return val === filterVal;
      }
    });
  }, [orders, widget.applyFilter, widget.filterField, widget.filterCondition, widget.filterValue]);

  return (
    <div style={{height:"100%",overflow:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:widget.fontSize||13}}>
        <thead><tr style={{background:widget.headerBg||P.violet}}>
          {cols.map(c=><th key={c} style={{padding:"7px 10px",textAlign:"left",fontSize:10,color:"#fff",fontWeight:700,whiteSpace:"nowrap",letterSpacing:0.5}}>{c}</th>)}
        </tr></thead>
        <tbody>
          {filteredOrders.slice(0,widget.pagination||10).map((o,i)=>(
            <tr key={o.id} style={{background:i%2===0?"rgba(255,255,255,0.02)":"transparent",borderBottom:`1px solid ${P.border}`}}>
              {cols.map(c=>{
                const v=getFieldValue(o,c)||"—";
                const isSt=c==="Status";
                return <td key={c} style={{padding:"6px 10px",color:isSt?STATUS_C[v]||"#94a3b8":"#cbd5e1",fontSize:(widget.fontSize||13)-1,whiteSpace:"nowrap",maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",fontWeight:isSt?700:400}}>{v}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {filteredOrders.length===0&&<div style={{textAlign:"center",padding:24,color:P.muted,fontSize:12}}>No data {widget.applyFilter?"matching filter":"available"}</div>}
    </div>
  );
}

function WidgetContent({ widget, orders }) {
  const chartData = useMemo(()=>{
    if (["BAR","LINE","AREA","SCATTER"].includes(widget.type)) return processChart(orders,widget.xAxis||"Product",widget.yAxis||"Total amount");
    if (widget.type==="PIE") return processChart(orders,widget.chartData||"Product","Quantity");
    return [];
  },[orders,widget]);
  const kpiVal = useMemo(()=>{
    if (widget.type!=="KPI") return null;
    return fmtKPI(processKPI(orders,widget.metric||"Total amount",widget.aggregation||"Sum"),widget.dataFormat||"Number",widget.decimalPrecision||0);
  },[orders,widget]);
  const ac = WIDGET_COLORS[widget.type]||P.violet;

  if (widget.type==="KPI") return (
    <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100%",gap:8}}>
      <div style={{width:46,height:46,borderRadius:14,background:`${ac}22`,border:`1px solid ${ac}44`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="kpi" size={20} color={ac}/></div>
      <div style={{fontSize:9,color:P.muted,textTransform:"uppercase",letterSpacing:2,textAlign:"center"}}>{widget.metric||"Metric"}</div>
      <div style={{fontSize:30,fontWeight:800,color:P.text,fontFamily:"'Syne',sans-serif",lineHeight:1,letterSpacing:-1}}>{kpiVal}</div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
        <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,padding:"3px 10px",borderRadius:20,background:P.emeraldG,color:P.emerald,border:`1px solid ${P.emerald}33`}}>
          <Icon name="kpi" size={11} color={P.emerald}/><span>+12.5% vs last 30d</span>
        </div>
        <div style={{fontSize:9,color:P.muted,textAlign:"center"}}>Last 30 days</div>
      </div>
    </div>
  );
  if (widget.type==="BAR") return <BarChart data={chartData} color={widget.chartColor} showLabel={widget.showDataLabel}/>;
  if (widget.type==="LINE") return <LineChart data={chartData} color={widget.chartColor||P.cyan} showLabel={widget.showDataLabel}/>;
  if (widget.type==="AREA") return <LineChart data={chartData} color={widget.chartColor||P.emerald} showLabel={widget.showDataLabel} filled/>;
  if (widget.type==="PIE") return <PieChart data={chartData} showLegend={widget.showLegend}/>;
  if (widget.type==="SCATTER") { const sd=orders.map(o=>({x:parseFloat(getFieldValue(o,widget.xAxis||"Quantity"))||0,y:parseFloat(getFieldValue(o,widget.yAxis||"Total amount"))||0})); return <ScatterChart data={sd} color={widget.chartColor||P.amber}/>; }
  if (widget.type==="TABLE") return <TableWidget widget={widget} orders={orders}/>;
  return null;
}

// ── SETTINGS PANEL ──────────────────────────────────────────────────────────
function SettingsPanel({ widget, onSave, onClose }) {
  const [cfg,setCfg]=useState({...widget});
  const u=(k,v)=>setCfg(p=>({...p,[k]:v}));
  const NUMERIC=["Quantity","Unit price","Total amount"];

  const inp={width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${P.border}`,borderRadius:8,padding:"9px 12px",color:P.text,fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"inherit"};
  const lbl={fontSize:10,color:P.muted,marginBottom:5,display:"block",textTransform:"uppercase",letterSpacing:1.2,fontWeight:600};
  const row={marginBottom:14};
  const sec=(label,color)=>(
    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
      <div style={{width:3,height:14,background:`linear-gradient(180deg,${color},${color}66)`,borderRadius:2}}/>
      <span style={{fontSize:10,color,fontWeight:800,textTransform:"uppercase",letterSpacing:1.5}}>{label}</span>
    </div>
  );

  return (
    <div style={{position:"fixed",top:0,right:0,height:"100%",width:340,background:P.surface,borderLeft:`1px solid ${P.border}`,zIndex:1000,display:"flex",flexDirection:"column",animation:"slideIn 0.3s cubic-bezier(.4,0,.2,1)",boxShadow:"-24px 0 60px rgba(0,0,0,0.6)"}}>
      <div style={{padding:"18px 20px",borderBottom:`1px solid ${P.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:`linear-gradient(135deg,${P.violetG},${P.cyanG})`}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#7c3aed,#06b6d4)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(124,58,237,0.4)"}}>
            <Icon name={WIDGET_ICONS_MAP[cfg.type]||"settings"} size={16} color="#fff"/>
          </div>
          <div><div style={{fontSize:14,fontWeight:700,color:P.text}}>Widget Settings</div><div style={{fontSize:11,color:P.muted}}>{WIDGET_TYPES[cfg.type]}</div></div>
        </div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:`1px solid ${P.border}`,color:P.muted,cursor:"pointer",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="x" size={14}/></button>
      </div>

      <div style={{flex:1,overflow:"auto",padding:20}}>
        <div style={row}><label style={lbl}>Widget Title</label><input style={inp} value={cfg.title} onChange={e=>u("title",e.target.value)}/></div>
        <div style={row}><label style={lbl}>Widget Type</label><input style={{...inp,opacity:0.4,cursor:"not-allowed"}} value={WIDGET_TYPES[cfg.type]} readOnly/></div>
        <div style={row}><label style={lbl}>Description</label><textarea style={{...inp,resize:"vertical",minHeight:56}} value={cfg.description||""} onChange={e=>u("description",e.target.value)}/></div>

        <div style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:14,marginBottom:14,border:`1px solid ${P.border}`}}>
          {sec("Widget Size",P.violet)}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><label style={lbl}>Width (Cols)</label><input type="number" min="1" style={inp} value={cfg.width} onChange={e=>u("width",Math.max(1,+e.target.value))}/></div>
            <div><label style={lbl}>Height (Rows)</label><input type="number" min="1" style={inp} value={cfg.height} onChange={e=>u("height",Math.max(1,+e.target.value))}/></div>
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:14,marginBottom:14,border:`1px solid ${P.border}`}}>
          {sec("Data Settings",P.cyan)}
          {cfg.type==="KPI"&&(<>
            <div style={row}><label style={lbl}>Select Metric</label><select style={inp} value={cfg.metric} onChange={e=>u("metric",e.target.value)}>{METRICS.map(m=><option key={m}>{m}</option>)}</select></div>
            <div style={row}><label style={lbl}>Aggregation</label><select style={{...inp,...(!NUMERIC.includes(cfg.metric)?{opacity:0.4,cursor:"not-allowed"}:{})}} disabled={!NUMERIC.includes(cfg.metric)} value={cfg.aggregation} onChange={e=>u("aggregation",e.target.value)}>{["Sum","Average","Count"].map(a=><option key={a}>{a}</option>)}</select></div>
            <div style={row}><label style={lbl}>Data Format</label><select style={inp} value={cfg.dataFormat} onChange={e=>u("dataFormat",e.target.value)}>{["Number","Currency"].map(f=><option key={f}>{f}</option>)}</select></div>
            <div style={row}><label style={lbl}>Decimal Precision</label><input type="number" min="0" style={inp} value={cfg.decimalPrecision} onChange={e=>u("decimalPrecision",Math.max(0,+e.target.value))}/></div>
          </>)}
          {["BAR","LINE","AREA","SCATTER"].includes(cfg.type)&&(<>
            <div style={row}><label style={lbl}>X-Axis Data</label><select style={inp} value={cfg.xAxis} onChange={e=>u("xAxis",e.target.value)}>{CHART_AXES.map(a=><option key={a}>{a}</option>)}</select></div>
            <div style={row}><label style={lbl}>Y-Axis Data</label><select style={inp} value={cfg.yAxis} onChange={e=>u("yAxis",e.target.value)}>{CHART_AXES.map(a=><option key={a}>{a}</option>)}</select></div>
          </>)}
          {cfg.type==="PIE"&&(<>
            <div style={row}><label style={lbl}>Chart Data</label><select style={inp} value={cfg.chartData} onChange={e=>u("chartData",e.target.value)}>{["Product","Quantity","Unit price","Total amount","Status","Created by"].map(a=><option key={a}>{a}</option>)}</select></div>
            <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",marginTop:6}}><input type="checkbox" checked={!!cfg.showLegend} onChange={e=>u("showLegend",e.target.checked)} style={{accentColor:P.violet,width:14,height:14}}/><span style={{fontSize:13,color:"#94a3b8"}}>Show Legend</span></label>
          </>)}
          {cfg.type==="TABLE"&&(<>
            <div style={row}><label style={lbl}>Columns</label>
              <div style={{background:"rgba(0,0,0,0.2)",borderRadius:8,padding:8,maxHeight:160,overflow:"auto",display:"flex",flexDirection:"column",gap:5}}>
                {TABLE_COLS.map(c=><label key={c} style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer"}}><input type="checkbox" checked={(cfg.columns||[]).includes(c)} onChange={e=>{const cl=cfg.columns||[];u("columns",e.target.checked?[...cl,c]:cl.filter(x=>x!==c));}} style={{accentColor:P.violet}}/><span style={{fontSize:12,color:"#94a3b8"}}>{c}</span></label>)}
              </div>
            </div>
            <div style={row}><label style={lbl}>Sort By</label><select style={inp} value={cfg.sortBy||"Order date"} onChange={e=>u("sortBy",e.target.value)}>{["Ascending","Descending","Order date"].map(s=><option key={s}>{s}</option>)}</select></div>
            <div style={row}><label style={lbl}>Rows per Page</label><select style={inp} value={cfg.pagination||10} onChange={e=>u("pagination",+e.target.value)}>{[5,10,15].map(n=><option key={n}>{n}</option>)}</select></div>
            <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",marginTop:10,padding:"10px 12px",background:"rgba(124,58,237,0.05)",border:`1px solid ${P.violet}33`,borderRadius:8}}><input type="checkbox" checked={!!cfg.applyFilter} onChange={e=>u("applyFilter",e.target.checked)} style={{accentColor:P.violet,width:16,height:16,flexShrink:0}}/><div><span style={{fontSize:13,color:P.violetL,fontWeight:600}}>Apply Filter</span><div style={{fontSize:10,color:P.muted,marginTop:2}}>Add custom filters to table data</div></div></label>
            {cfg.applyFilter&&(
              <div style={{marginTop:12,padding:12,background:"rgba(124,58,237,0.08)",border:`1px solid ${P.violet}33`,borderRadius:8}}>
                <div style={{fontSize:10,color:P.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:10}}>Filter Configuration</div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  <div><label style={lbl}>Filter Field</label><select style={inp} value={cfg.filterField||"Status"} onChange={e=>u("filterField",e.target.value)}>{TABLE_COLS.map(c=><option key={c}>{c}</option>)}</select></div>
                  <div><label style={lbl}>Filter Condition</label><select style={inp} value={cfg.filterCondition||"equals"} onChange={e=>u("filterCondition",e.target.value)}>{["equals","contains","notEquals"].map(c=><option key={c}>{c}</option>)}</select></div>
                  <div><label style={lbl}>Filter Value</label><input style={inp} value={cfg.filterValue||""} onChange={e=>u("filterValue",e.target.value)} placeholder="e.g., Pending, Active, etc."/></div>
                </div>
              </div>
            )}
          </>)}

        </div>

        {["BAR","LINE","AREA","SCATTER"].includes(cfg.type)&&(
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:14,marginBottom:14,border:`1px solid ${P.border}`}}>
            {sec("Styling",P.amber)}
            <div style={row}><label style={lbl}>Chart Color</label>
              <div style={{display:"flex",gap:8}}>
                <input type="color" value={cfg.chartColor||P.violet} onChange={e=>u("chartColor",e.target.value)} style={{width:42,height:38,borderRadius:8,border:`1px solid ${P.border}`,background:"transparent",cursor:"pointer",padding:2}}/>
                <input style={{...inp,flex:1}} value={cfg.chartColor||P.violet} onChange={e=>{if(/^#[0-9a-fA-F]{0,6}$/.test(e.target.value))u("chartColor",e.target.value)}}/>
              </div>
            </div>
            <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}}><input type="checkbox" checked={!!cfg.showDataLabel} onChange={e=>u("showDataLabel",e.target.checked)} style={{accentColor:P.violet,width:14,height:14}}/><span style={{fontSize:13,color:"#94a3b8"}}>Show Data Labels</span></label>
          </div>
        )}
        {cfg.type==="TABLE"&&(
          <div style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:14,marginBottom:14,border:`1px solid ${P.border}`}}>
            {sec("Styling",P.amber)}
            <div style={row}><label style={lbl}>Font Size (12–18)</label><input type="number" min="12" max="18" style={inp} value={cfg.fontSize||13} onChange={e=>u("fontSize",Math.min(18,Math.max(12,+e.target.value)))}/></div>
            <div style={row}><label style={lbl}>Header Color</label>
              <div style={{display:"flex",gap:8}}>
                <input type="color" value={cfg.headerBg||P.violet} onChange={e=>u("headerBg",e.target.value)} style={{width:42,height:38,borderRadius:8,border:`1px solid ${P.border}`,background:"transparent",cursor:"pointer",padding:2}}/>
                <input style={{...inp,flex:1}} value={cfg.headerBg||P.violet} onChange={e=>{if(/^#[0-9a-fA-F]{0,6}$/.test(e.target.value))u("headerBg",e.target.value)}}/>
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{padding:"14px 20px",borderTop:`1px solid ${P.border}`,display:"flex",gap:10}}>
        <button onClick={onClose} style={{flex:1,padding:"10px",background:"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:8,color:P.muted,cursor:"pointer",fontSize:13,fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><Icon name="x" size={13}/>Cancel</button>
        <button onClick={()=>onSave(cfg)} style={{flex:2,padding:"10px",background:"linear-gradient(135deg,#7c3aed,#06b6d4)",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit",boxShadow:"0 4px 16px rgba(124,58,237,0.4)",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><Icon name="save" size={13} color="#fff"/>Save Changes</button>
      </div>
    </div>
  );
}

// ── ORDER FORM ──────────────────────────────────────────────────────────────
function OrderForm({ initial, onSubmit, onClose }) {
  const [form,setForm]=useState(initial||{firstName:"",lastName:"",email:"",phone:"",street:"",city:"",state:"",postalCode:"",country:"United States",product:"Fiber Internet 300 Mbps",qty:1,unitPrice:49.99,status:"Pending",createdBy:"Mr. Michael Harris"});
  const [errors,setErrors]=useState({});
  const u=(k,v)=>setForm(p=>({...p,[k]:v}));
  const total=(form.qty||0)*(form.unitPrice||0);

  const validate=()=>{
    const e={};
    ["firstName","lastName","email","phone","street","city","state","postalCode"].forEach(f=>{if(!form[f]?.trim())e[f]="Please fill the field";});
    setErrors(e); return !Object.keys(e).length;
  };
  const submit=()=>{ if(!validate())return; onSubmit({...form,id:initial?.id||gid(),customerId:initial?.customerId||`C${String(Date.now()).slice(-4)}`,totalAmount:total,createdAt:initial?.createdAt||new Date().toISOString(),orderDate:initial?.orderDate||new Date().toISOString().split("T")[0]}); };

  const inp=(err)=>({width:"100%",background:"rgba(255,255,255,0.05)",border:`1px solid ${err?"#f43f5e":P.border}`,borderRadius:8,padding:"9px 12px",color:P.text,fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"inherit",transition:"border-color 0.2s"});
  const lbl={fontSize:10,color:P.muted,marginBottom:4,display:"block",textTransform:"uppercase",letterSpacing:1,fontWeight:600};
  const Err=({f})=>errors[f]?<div style={{fontSize:10,color:"#f43f5e",marginTop:3,display:"flex",alignItems:"center",gap:4}}><Icon name="warning" size={10} color="#f43f5e"/>{errors[f]}</div>:null;

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{background:P.surface,border:`1px solid ${P.border}`,borderRadius:18,width:"100%",maxWidth:700,maxHeight:"92vh",overflow:"hidden",display:"flex",flexDirection:"column",animation:"fadeScaleIn 0.3s cubic-bezier(.4,0,.2,1)",boxShadow:"0 40px 80px rgba(0,0,0,0.7)"}}>
        <div style={{padding:"20px 24px",borderBottom:`1px solid ${P.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:`linear-gradient(135deg,${P.violetG},${P.cyanG})`}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:42,height:42,borderRadius:12,background:"linear-gradient(135deg,#7c3aed,#06b6d4)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px rgba(124,58,237,0.4)"}}>
              <Icon name={initial?"edit":"plus"} size={18} color="#fff"/>
            </div>
            <div><div style={{fontSize:16,fontWeight:700,color:P.text}}>{initial?"Edit Order":"Create Order"}</div><div style={{fontSize:11,color:P.muted,marginTop:2}}>Fill in all required fields</div></div>
          </div>
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.06)",border:`1px solid ${P.border}`,color:P.muted,cursor:"pointer",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon name="x" size={14}/></button>
        </div>

        <div style={{flex:1,overflow:"auto",padding:24}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
            <div style={{width:3,height:16,background:"linear-gradient(180deg,#7c3aed,#06b6d4)",borderRadius:2}}/>
            <span style={{fontSize:11,fontWeight:700,color:P.violet,textTransform:"uppercase",letterSpacing:1.5}}>Customer Information</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
            <div><label style={lbl}>First Name *</label><input style={inp(errors.firstName)} value={form.firstName} onChange={e=>u("firstName",e.target.value)}/><Err f="firstName"/></div>
            <div><label style={lbl}>Last Name *</label><input style={inp(errors.lastName)} value={form.lastName} onChange={e=>u("lastName",e.target.value)}/><Err f="lastName"/></div>
            <div><label style={lbl}>Email ID *</label><input style={inp(errors.email)} value={form.email} onChange={e=>u("email",e.target.value)}/><Err f="email"/></div>
            <div><label style={lbl}>Phone Number *</label><input style={inp(errors.phone)} value={form.phone} onChange={e=>u("phone",e.target.value)}/><Err f="phone"/></div>
            <div style={{gridColumn:"1/-1"}}><label style={lbl}>Street Address *</label><input style={inp(errors.street)} value={form.street} onChange={e=>u("street",e.target.value)}/><Err f="street"/></div>
            <div><label style={lbl}>City *</label><input style={inp(errors.city)} value={form.city} onChange={e=>u("city",e.target.value)}/><Err f="city"/></div>
            <div><label style={lbl}>State / Province *</label><input style={inp(errors.state)} value={form.state} onChange={e=>u("state",e.target.value)}/><Err f="state"/></div>
            <div><label style={lbl}>Postal Code *</label><input style={inp(errors.postalCode)} value={form.postalCode} onChange={e=>u("postalCode",e.target.value)}/><Err f="postalCode"/></div>
            <div><label style={lbl}>Country *</label><select style={inp(false)} value={form.country} onChange={e=>u("country",e.target.value)}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></div>
          </div>

          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
            <div style={{width:3,height:16,background:"linear-gradient(180deg,#06b6d4,#10b981)",borderRadius:2}}/>
            <span style={{fontSize:11,fontWeight:700,color:P.cyan,textTransform:"uppercase",letterSpacing:1.5}}>Order Information</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div style={{gridColumn:"1/-1"}}><label style={lbl}>Choose Product *</label><select style={inp(false)} value={form.product} onChange={e=>{u("product",e.target.value);u("unitPrice",UNIT_PRICES[e.target.value]||0);}}>{PRODUCTS.map(p=><option key={p}>{p}</option>)}</select></div>
            <div><label style={lbl}>Quantity *</label><input type="number" min="1" style={inp(false)} value={form.qty} onChange={e=>u("qty",Math.max(1,+e.target.value))}/></div>
            <div><label style={lbl}>Unit Price *</label><div style={{position:"relative"}}><span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:P.muted,fontSize:13,pointerEvents:"none"}}>$</span><input type="number" min="0" step="0.01" style={{...inp(false),paddingLeft:24}} value={form.unitPrice} onChange={e=>u("unitPrice",+e.target.value)}/></div></div>
            <div><label style={lbl}>Total Amount</label><input style={{...inp(false),opacity:0.5,cursor:"not-allowed"}} value={`$${total.toFixed(2)}`} readOnly/></div>
            <div><label style={lbl}>Status *</label><select style={inp(false)} value={form.status} onChange={e=>u("status",e.target.value)}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></div>
            <div style={{gridColumn:"1/-1"}}><label style={lbl}>Created By *</label><select style={inp(false)} value={form.createdBy} onChange={e=>u("createdBy",e.target.value)}>{CREATORS.map(c=><option key={c}>{c}</option>)}</select></div>
          </div>
        </div>

        <div style={{padding:"16px 24px",borderTop:`1px solid ${P.border}`,display:"flex",gap:12,justifyContent:"flex-end",background:"rgba(0,0,0,0.2)"}}>
          <button onClick={onClose} style={{padding:"10px 22px",background:"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:8,color:P.muted,cursor:"pointer",fontSize:13,fontFamily:"inherit",display:"flex",alignItems:"center",gap:6}}><Icon name="x" size={13}/>Cancel</button>
          <button onClick={submit} style={{padding:"10px 26px",background:"linear-gradient(135deg,#7c3aed,#06b6d4)",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit",boxShadow:"0 4px 16px rgba(124,58,237,0.4)",display:"flex",alignItems:"center",gap:6}}><Icon name="check" size={13} color="#fff"/>Submit Order</button>
        </div>
      </div>
    </div>
  );
}

// ── CONFIRM ─────────────────────────────────────────────────────────────────
function ConfirmDialog({ title, desc, onConfirm, onClose }) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",zIndex:3000,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(8px)"}}>
      <div style={{background:P.surface,border:"1px solid rgba(244,63,94,0.25)",borderRadius:16,padding:28,width:340,textAlign:"center",animation:"fadeScaleIn 0.25s ease",boxShadow:"0 20px 60px rgba(244,63,94,0.15)"}}>
        <div style={{width:52,height:52,borderRadius:16,background:"rgba(244,63,94,0.1)",border:"1px solid rgba(244,63,94,0.25)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          <Icon name="warning" size={24} color="#f43f5e"/>
        </div>
        <div style={{fontSize:15,color:P.text,fontWeight:700,marginBottom:8}}>{title}</div>
        <div style={{fontSize:13,color:P.muted,marginBottom:22,lineHeight:1.6}}>{desc}</div>
        <div style={{display:"flex",gap:10}}>
          <button onClick={onClose} style={{flex:1,padding:"10px",background:"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:8,color:P.muted,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Cancel</button>
          <button onClick={onConfirm} style={{flex:1,padding:"10px",background:"linear-gradient(135deg,#f43f5e,#e11d48)",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><Icon name="trash" size={13} color="#fff"/>Delete</button>
        </div>
      </div>
    </div>
  );
}

// ── WIDGET CARD ─────────────────────────────────────────────────────────────
function WidgetCard({ widget, orders, colSize, onEdit, onDelete }) {
  const [hov,setHov]=useState(false);
  const ac = WIDGET_COLORS[widget.type]||P.violet;
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{gridColumn:`span ${Math.min(widget.width,colSize)}`,background:P.card,border:`1px solid ${hov?`${ac}55`:P.border}`,borderRadius:16,padding:16,display:"flex",flexDirection:"column",transition:"all 0.25s ease",position:"relative",overflow:"hidden",minHeight:widget.height*64,boxShadow:hov?`0 8px 32px ${ac}22,0 0 0 1px ${ac}22`:"0 2px 8px rgba(0,0,0,0.2)"}}>
      <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${ac}0a,transparent 60%)`,transition:"opacity 0.3s",opacity:hov?1:0.6,pointerEvents:"none"}}/>
      <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${ac},${ac}66,transparent)`,opacity:hov?1:0,transition:"opacity 0.3s",pointerEvents:"none"}}/>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,position:"relative",zIndex:1}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:32,height:32,borderRadius:9,background:`${ac}22`,border:`1px solid ${ac}44`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <Icon name={WIDGET_ICONS_MAP[widget.type]||"barChart"} size={15} color={ac}/>
          </div>
          <div><div style={{fontSize:13,fontWeight:600,color:P.text,lineHeight:1.2}}>{widget.title||"Untitled"}</div>
            {widget.description&&<div style={{fontSize:10,color:P.muted,marginTop:2}}>{widget.description}</div>}
          </div>
        </div>
        <div style={{display:"flex",gap:6,opacity:hov?1:0,transition:"opacity 0.2s"}}>
          <button onClick={()=>onEdit(widget)} style={{background:`${P.violet}18`,border:`1px solid ${P.violet}44`,color:P.violetL,cursor:"pointer",borderRadius:7,padding:"5px 10px",fontSize:11,display:"flex",alignItems:"center",gap:5,fontFamily:"inherit",transition:"all 0.15s"}}><Icon name="settings" size={12} color={P.violetL}/>Settings</button>
          <button onClick={()=>onDelete(widget.id)} style={{background:"rgba(244,63,94,0.1)",border:"1px solid rgba(244,63,94,0.3)",color:"#f43f5e",cursor:"pointer",borderRadius:7,padding:"5px 10px",fontSize:11,display:"flex",alignItems:"center",gap:5,fontFamily:"inherit"}}><Icon name="trash" size={12} color="#f43f5e"/>Delete</button>
        </div>
      </div>
      <div style={{flex:1,overflow:"hidden",position:"relative",zIndex:1}}><WidgetContent widget={widget} orders={orders}/></div>
      <div style={{position:"absolute",bottom:8,right:12,fontSize:9,color:`${ac}77`,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>{WIDGET_TYPES[widget.type]}</div>
    </div>
  );
}

// ── CONFIGURE CANVAS ─────────────────────────────────────────────────────────
function ConfigCanvas({ widgets, setWidgets, orders, onSave, onBack }) {
  const [draggingType,setDt]=useState(null);
  const [dragOverCanvas,setDragOverCanvas]=useState(false);
  const [editW,setEditW]=useState(null);
  const [confirmDel,setConfirmDel]=useState(null);
  const [selectedWidget,setSelectedWidget]=useState(null);
  const [history,setHistory]=useState([widgets]);
  const [historyIdx,setHistoryIdx]=useState(0);
  const [isSaving,setIsSaving]=useState(false);
  const [lastSaved,setLastSaved]=useState(new Date());
  const [layout, setLayout] = useState([]);

  // Initialize layout from widgets on mount and when widgets change
  useEffect(() => {
    const savedLayout = localStorage.getItem("dashboard_layout");
    if (savedLayout) {
      try {
        setLayout(JSON.parse(savedLayout));
      } catch (e) {
        // Invalid layout, use default
        setLayout(widgets.map((w,i) => ({ i: w.id, x: (i % 4) * 3, y: Math.floor(i / 4) * 4, w: 3, h: 4, static: false })));
      }
    } else {
      // Create default layout from widgets
      setLayout(widgets.map((w,i) => ({ i: w.id, x: (i % 4) * 3, y: Math.floor(i / 4) * 4, w: 3, h: 4, static: false })));
    }
  }, []);

  // Persist layout to localStorage whenever it changes
  useEffect(() => {
    if (layout.length > 0) {
      localStorage.setItem("dashboard_layout", JSON.stringify(layout));
    }
  }, [layout]);

  const updateWidgets=(newW)=>{
    setWidgets(newW);
    setHistory(h=>[...h.slice(0,historyIdx+1),newW]);
    setHistoryIdx(i=>i+1);
  };

  const undo=()=>{ if(historyIdx>0){setHistoryIdx(i=>i-1);setWidgets(history[historyIdx-1]);} };
  const redo=()=>{ if(historyIdx<history.length-1){setHistoryIdx(i=>i+1);setWidgets(history[historyIdx+1]);} };

  const handleSave=()=>{
    setIsSaving(true);
    setTimeout(()=>{
      onSave(widgets);
      setIsSaving(false);
      setLastSaved(new Date());
    },600);
  };

  const handleLayoutChange = (newLayout) => {
    setLayout(newLayout);
  };

  const addWidgetToCanvas = (type) => {
    const newWidget = defaultWidget(type);
    updateWidgets([...widgets, newWidget]);
    // Add to layout
    const newLayoutItem = {
      i: newWidget.id,
      x: (layout.length % 4) * 3,
      y: Math.floor(layout.length / 4) * 4,
      w: 3,
      h: 4,
      static: false
    };
    setLayout([...layout, newLayoutItem]);
    setDt(null);
  };

  const removeWidget = (id) => {
    updateWidgets(widgets.filter(w => w.id !== id));
    setLayout(layout.filter(l => l.i !== id));
    setConfirmDel(null);
  };

  const GROUPS=[
    {label:"Charts",color:P.violet,items:["BAR","LINE","PIE","AREA","SCATTER"]},
    {label:"Tables",color:P.cyan,items:["TABLE"]},
    {label:"KPIs",color:P.amber,items:["KPI"]}
  ];

  return (
    <div style={{display:"flex",height:"100%",overflow:"hidden"}}>
      {/* Sidebar */}
      <div style={{width:220,background:`${P.surface}`,borderRight:`1px solid ${P.border}`,padding:"16px 12px",overflow:"auto",flexShrink:0}}>
        <div style={{fontSize:9,color:P.muted,textTransform:"uppercase",letterSpacing:2,marginBottom:14,paddingLeft:6,fontWeight:700}}>Widget Library</div>
        {GROUPS.map(g=>(
          <div key={g.label} style={{marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",gap:5,padding:"3px 8px",marginBottom:6}}>
              <div style={{width:3,height:10,background:g.color,borderRadius:2}}/>
              <span style={{fontSize:10,color:g.color,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>{g.label}</span>
            </div>
            {g.items.map(type=>(
              <div key={type} draggable onDragStart={(e)=>{e.dataTransfer.effectAllowed='copy';e.dataTransfer.setData('widgetType',type);setDt(type);}} onDragEnd={()=>setDt(null)}
                onClick={() => addWidgetToCanvas(type)}
                style={{display:"flex",alignItems:"center",gap:9,padding:"9px 10px",borderRadius:9,cursor:"grab",marginBottom:3,background:draggingType===type?`${WIDGET_COLORS[type]}18`:"rgba(255,255,255,0.02)",border:`1px solid ${draggingType===type?`${WIDGET_COLORS[type]}55`:P.border}`,transition:"all 0.15s",userSelect:"none"}}>
                <div style={{width:27,height:27,borderRadius:8,background:`${WIDGET_COLORS[type]}18`,border:`1px solid ${WIDGET_COLORS[type]}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Icon name={WIDGET_ICONS_MAP[type]} size={13} color={WIDGET_COLORS[type]}/>
                </div>
                <span style={{fontSize:12,color:"#94a3b8",fontWeight:500}}>{WIDGET_TYPES[type]}</span>
                <div style={{marginLeft:"auto",opacity:0.35}}><Icon name="drag" size={12} color={P.muted}/></div>
              </div>
            ))}
          </div>
        ))}
        <div style={{marginTop:8,padding:"11px 12px",background:"rgba(124,58,237,0.07)",borderRadius:10,border:"1px solid rgba(124,58,237,0.15)"}}>
          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}><Icon name="tip" size={13} color={P.violet}/><span style={{fontSize:10,color:P.violet,fontWeight:700}}>Tip</span></div>
          <div style={{fontSize:10,color:P.muted,lineHeight:1.6}}>Drag widgets to canvas. Use <strong>Ctrl+Z</strong> to undo.</div>
        </div>
      </div>

      {/* Canvas */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"12px 20px",borderBottom:`1px solid ${P.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:"rgba(0,0,0,0.3)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <button onClick={onBack} style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:8,color:P.muted,cursor:"pointer",padding:"7px 14px",fontSize:12,display:"flex",alignItems:"center",gap:6,fontFamily:"inherit"}}><Icon name="arrowLeft" size={13}/>Back</button>
            <div style={{fontSize:12,color:P.muted}}>
              Canvas <span style={{color:P.violetL,fontWeight:700}}>{widgets.length}</span>
              {widgets.length!==1?" widgets":" widget"}
              <span style={{color:P.muted,fontWeight:400}}> • Last saved {Math.round((Date.now()-lastSaved)/1000)}s ago</span>
            </div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <button onClick={undo} disabled={historyIdx===0} style={{padding:"7px 12px",background:historyIdx===0?"rgba(255,255,255,0.02)":"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:8,color:historyIdx===0?P.muted:"#94a3b8",cursor:historyIdx===0?"not-allowed":"pointer",fontSize:11,display:"flex",alignItems:"center",gap:5,fontFamily:"inherit",transition:"all 0.2s"}} title="Undo (Ctrl+Z)"><Icon name="arrowLeft" size={12}/>Undo</button>
            <button onClick={redo} disabled={historyIdx===history.length-1} style={{padding:"7px 12px",background:historyIdx===history.length-1?"rgba(255,255,255,0.02)":"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:8,color:historyIdx===history.length-1?P.muted:"#94a3b8",cursor:historyIdx===history.length-1?"not-allowed":"pointer",fontSize:11,display:"flex",alignItems:"center",gap:5,fontFamily:"inherit",transition:"all 0.2s"}} title="Redo (Ctrl+Shift+Z)"><Icon name="arrowLeft" size={12} style={{transform:"scaleX(-1)"}}/> Redo</button>
            <button onClick={handleSave} disabled={isSaving} style={{padding:"8px 20px",background:isSaving?"linear-gradient(135deg,#7c3aed88,#06b6d488)":"linear-gradient(135deg,#7c3aed,#06b6d4)",border:"none",borderRadius:9,color:"#fff",cursor:isSaving?"wait":"pointer",fontWeight:700,fontSize:13,boxShadow:"0 4px 16px rgba(124,58,237,0.4)",display:"flex",alignItems:"center",gap:7,fontFamily:"inherit",transition:"all 0.2s"}}>
              <Icon name={isSaving?"clock":"save"} size={14} color="#fff"/>{isSaving?"Saving...":"Save Configuration"}
            </button>
          </div>
        </div>

        <div onDragOver={e=>{e.preventDefault();setDragOverCanvas(true);}} onDragLeave={()=>setDragOverCanvas(false)} onDrop={e=>{e.preventDefault();setDragOverCanvas(false);const type=e.dataTransfer.getData('widgetType');if(type&&Object.keys(WIDGET_TYPES).includes(type)){addWidgetToCanvas(type);}}}
          style={{flex:1,overflow:"auto",padding:20,background:dragOverCanvas?`radial-gradient(ellipse at 15% 15%,rgba(124,58,237,0.15) 0%,transparent 55%),radial-gradient(ellipse at 85% 85%,rgba(6,182,212,0.1) 0%,transparent 55%),repeating-linear-gradient(90deg,transparent,transparent 47px,rgba(255,255,255,0.02) 47px,rgba(255,255,255,0.02) 48px),repeating-linear-gradient(0deg,transparent,transparent 47px,rgba(255,255,255,0.02) 47px,rgba(255,255,255,0.02) 48px)`:`radial-gradient(ellipse at 15% 15%,rgba(124,58,237,0.06) 0%,transparent 55%),radial-gradient(ellipse at 85% 85%,rgba(6,182,212,0.04) 0%,transparent 55%),repeating-linear-gradient(90deg,transparent,transparent 47px,rgba(255,255,255,0.01) 47px,rgba(255,255,255,0.01) 48px),repeating-linear-gradient(0deg,transparent,transparent 47px,rgba(255,255,255,0.01) 47px,rgba(255,255,255,0.01) 48px)`,transition:"background 0.2s"}}>
          {widgets.length===0?(
            <div style={{height:"calc(100% - 10px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16,border:"2px dashed rgba(124,58,237,0.2)",borderRadius:16,background:"rgba(124,58,237,0.02)"}}>
              <div style={{width:68,height:68,borderRadius:18,background:"rgba(124,58,237,0.1)",border:"1px solid rgba(124,58,237,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name="gridAdd" size={30} color={P.violet}/>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:15,color:"#94a3b8",fontWeight:600,marginBottom:6}}>Canvas is empty</div>
                <div style={{fontSize:12,color:P.muted}}>Click widgets from the sidebar to build your dashboard</div>
              </div>
            </div>
          ):(
            <ResponsiveGridLayout
              className="layout"
              layouts={{ lg: layout }}
              onLayoutChange={handleLayoutChange}
              cols={{ lg: 12, md: 8, sm: 4, xs: 2, xxs: 1 }}
              rowHeight={60}
              width={1200}
              isDraggable={true}
              isResizable={true}
              preventCollision={false}
              compactType="vertical"
              containerPadding={[0, 0]}
              margin={[14, 14]}
              draggableHandle=".drag-handle"
              style={{background:"transparent"}}
            >
              {layout.map(item => {
                const widget = widgets.find(w => w.id === item.i);
                if (!widget) return null;
                return (
                  <div key={item.i} style={{background:P.card,border:`1px solid ${selectedWidget===item.i?`${WIDGET_COLORS[widget.type]}88`:P.border}`,borderRadius:13,padding:14,display:"flex",flexDirection:"column",boxShadow:selectedWidget===item.i?`0 0 16px ${WIDGET_COLORS[widget.type]}44,0 0 0 2px ${WIDGET_COLORS[widget.type]}22`:"0 2px 8px rgba(0,0,0,0.1)",transition:"all 0.2s",overflow:"hidden",position:"relative"}}>
                    {selectedWidget===item.i&&<div style={{position:"absolute",inset:0,borderRadius:13,background:"linear-gradient(135deg,rgba(124,58,237,0.05),rgba(6,182,212,0.03))",pointerEvents:"none"}}/>}
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,position:"relative",zIndex:1}}>
                      <div style={{display:"flex",alignItems:"center",gap:7}}>
                        <div className="drag-handle" style={{opacity:0.5,cursor:"grab",display:"flex",alignItems:"center"}}><Icon name="drag" size={14} color={P.muted}/></div>
                        <div style={{width:26,height:26,borderRadius:7,background:`${WIDGET_COLORS[widget.type]}18`,border:`1px solid ${WIDGET_COLORS[widget.type]}33`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                          <Icon name={WIDGET_ICONS_MAP[widget.type]} size={12} color={WIDGET_COLORS[widget.type]}/>
                        </div>
                        <div><div style={{fontSize:12,fontWeight:600,color:P.text}}>{widget.title||"Untitled"}</div><div style={{fontSize:9,color:P.muted}}>{WIDGET_TYPES[widget.type]}</div></div>
                      </div>
                      <div style={{display:"flex",gap:5}}>
                        <button onClick={()=>setEditW(widget)} style={{background:`rgba(124,58,237,0.12)`,border:"1px solid rgba(124,58,237,0.25)",color:P.violetL,cursor:"pointer",borderRadius:6,padding:"4px 8px",display:"flex",alignItems:"center",gap:4,fontSize:11,fontFamily:"inherit",minWidth:40}}><Icon name="settings" size={11} color={P.violetL}/>Config</button>
                        <button onClick={()=>setConfirmDel(item.i)} style={{background:"rgba(244,63,94,0.08)",border:"1px solid rgba(244,63,94,0.2)",color:"#f43f5e",cursor:"pointer",borderRadius:6,padding:"4px 7px",display:"flex",alignItems:"center",fontFamily:"inherit"}}><Icon name="trash" size={11} color="#f43f5e"/></button>
                      </div>
                    </div>
                    <div style={{flex:1,overflow:"hidden",position:"relative",zIndex:1}}><WidgetContent widget={widget} orders={orders}/></div>
                  </div>
                );
              })}
            </ResponsiveGridLayout>
          )}
        </div>
      </div>
      {editW&&<SettingsPanel widget={editW} onClose={()=>setEditW(null)} onSave={u=>{updateWidgets(widgets.map(w=>w.id===u.id?u:w));setLayout(layout.map(l=>l.i===u.id?{...l,w:Math.min(u.width||3,12),h:Math.max(u.height||4,2)}:l));setEditW(null);}}/>}
      {confirmDel&&<ConfirmDialog title="Delete Widget?" desc="This widget will be permanently removed from the canvas." onClose={()=>setConfirmDel(null)} onConfirm={()=>{updateWidgets(widgets.filter(w=>w.id!==confirmDel));setConfirmDel(null);}}/>}
    </div>
  );
}

// ── TOAST ────────────────────────────────────────────────────────────────────
function Toast({ msg, type="success" }) {
  const cfg={success:{bg:"rgba(16,185,129,0.12)",border:"rgba(16,185,129,0.25)",color:"#6ee7b7",icon:"check"},error:{bg:"rgba(244,63,94,0.12)",border:"rgba(244,63,94,0.25)",color:"#fb7185",icon:"warning"}};
  const c=cfg[type]||cfg.success;
  return <div style={{position:"fixed",top:68,right:20,padding:"11px 18px",borderRadius:10,background:c.bg,border:`1px solid ${c.border}`,color:c.color,fontSize:13,zIndex:9999,animation:"slideDown 0.3s ease",backdropFilter:"blur(12px)",display:"flex",alignItems:"center",gap:8,fontWeight:600,boxShadow:`0 8px 24px rgba(0,0,0,0.3)`}}><Icon name={c.icon} size={15} color={c.color}/>{msg}</div>;
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page,setPage]=useState("dashboard");
  const [orders,setOrders]=useState(()=>Array.from({length:12},(_,i)=>mkOrder(i)));
  const [savedWidgets,setSavedWidgets]=useState([]);
  const [canvasWidgets,setCanvasWidgets]=useState([]);
  const [dateFilter,setDateFilter]=useState("All time");
  const [showForm,setShowForm]=useState(false);
  const [editOrder,setEditOrder]=useState(null);
  const [confirmDelOrder,setConfirmDelOrder]=useState(null);
  const [search,setSearch]=useState("");
  const [toast,setToast]=useState(null);
  const [colSize,setColSize]=useState(12);

  const filteredOrders=useMemo(()=>filterDate(orders,dateFilter),[orders,dateFilter]);

  useEffect(()=>{ const fn=()=>setColSize(window.innerWidth<640?4:window.innerWidth<1024?8:12); fn(); window.addEventListener("resize",fn); return ()=>window.removeEventListener("resize",fn); },[]);

  const notify=(msg,type="success")=>{ setToast({msg,type}); setTimeout(()=>setToast(null),3200); };

  const navBtn=(pg,icon,label)=>{
    const active=page===pg;
    return <button onClick={()=>setPage(pg)} style={{padding:"7px 16px",borderRadius:9,cursor:"pointer",fontSize:13,fontWeight:600,border:`1px solid ${active?"rgba(124,58,237,0.45)":"transparent"}`,background:active?"rgba(124,58,237,0.15)":"transparent",color:active?P.violetL:P.muted,transition:"all 0.2s",display:"flex",alignItems:"center",gap:7,fontFamily:"inherit"}}><Icon name={icon} size={14} color={active?P.violetL:P.muted}/>{label}</button>;
  };

  const avatarColors=[[P.violet,P.indigo],[P.cyan,"#0891b2"],[P.rose,"#e11d48"],[P.emerald,"#059669"],[P.amber,"#d97706"]];

  return (
    <div style={{fontFamily:"'DM Sans',system-ui,sans-serif",background:P.bg,minHeight:"100vh",color:P.text,display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px;height:5px;}
        ::-webkit-scrollbar-track{background:rgba(255,255,255,0.02);}
        ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.09);border-radius:4px;}
        select option{background:#0c1220;color:#f1f5f9;}
        input[type=number]::-webkit-outer-spin-button,input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;}
        @keyframes fadeScaleIn{from{opacity:0;transform:scale(0.96) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes slideIn{from{transform:translateX(102%)}to{transform:translateX(0)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
      `}</style>

      {/* NAV */}
      <nav style={{height:56,background:"rgba(12,18,32,0.96)",backdropFilter:"blur(24px)",borderBottom:`1px solid ${P.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 22px",flexShrink:0,zIndex:100,position:"sticky",top:0}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:33,height:33,borderRadius:9,background:"linear-gradient(135deg,#7c3aed,#06b6d4)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(124,58,237,0.45)"}}>
            <Icon name="zap" size={16} color="#fff"/>
          </div>
          <span style={{fontSize:16,fontWeight:800,color:P.text,fontFamily:"'Syne',sans-serif",letterSpacing:-0.5}}>Dashboard</span>
        </div>
        <div style={{display:"flex",gap:3}}>{navBtn("dashboard","dashboard","Dashboard")}{navBtn("orders","orders","Customer Orders")}</div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{display:"flex",alignItems:"center",gap:6,padding:"5px 12px",borderRadius:20,background:"rgba(16,185,129,0.08)",border:"1px solid rgba(16,185,129,0.18)"}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:P.emerald,boxShadow:`0 0 6px ${P.emerald}`,animation:"pulse 2s infinite"}}/>
            <span style={{fontSize:11,color:P.emeraldL,fontWeight:600}}>{orders.length} Orders</span>
          </div>
        </div>
      </nav>

      {toast&&<Toast msg={toast.msg} type={toast.type}/>}

      <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"}}>

        {/* DASHBOARD PAGE */}
        {page==="dashboard"&&(
          <div style={{flex:1,overflow:"auto",padding:24}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24,flexWrap:"wrap",gap:14}}>
              <div>
                <h1 style={{fontSize:26,fontWeight:800,fontFamily:"'Syne',sans-serif",letterSpacing:-1,background:"linear-gradient(135deg,#f1f5f9 30%,#a78bfa)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Dashboard Overview</h1>
                <p style={{fontSize:12,color:P.muted,marginTop:5,display:"flex",alignItems:"center",gap:5}}><Icon name="calendar" size={12} color={P.muted}/>{new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}</p>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.03)",border:`1px solid ${P.border}`,borderRadius:9,padding:"7px 14px"}}>
                  <Icon name="filter" size={13} color={P.muted}/>
                  <span style={{fontSize:12,color:P.muted}}>Show data for</span>
                  <select value={dateFilter} onChange={e=>setDateFilter(e.target.value)} style={{background:"transparent",border:"none",color:P.text,fontSize:12,fontWeight:600,cursor:"pointer",outline:"none",fontFamily:"inherit"}}>
                    {DATE_FILTERS.map(f=><option key={f}>{f}</option>)}
                  </select>
                </div>
                <button onClick={()=>{setCanvasWidgets([...savedWidgets]);setPage("configure");}} style={{padding:"9px 20px",background:"linear-gradient(135deg,#7c3aed,#06b6d4)",border:"none",borderRadius:9,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13,boxShadow:"0 4px 20px rgba(124,58,237,0.45)",display:"flex",alignItems:"center",gap:7,fontFamily:"inherit"}}>
                  <Icon name="settings" size={14} color="#fff"/>Configure Dashboard
                </button>
              </div>
            </div>

            {savedWidgets.length===0?(
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"60vh",gap:20,textAlign:"center"}}>
                <div style={{position:"relative"}}>
                  <div style={{width:88,height:88,borderRadius:22,background:"linear-gradient(135deg,rgba(124,58,237,0.15),rgba(6,182,212,0.1))",border:"1px solid rgba(124,58,237,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <Icon name="gridAdd" size={36} color={P.violet}/>
                  </div>
                  <div style={{position:"absolute",inset:-10,borderRadius:28,border:"1px dashed rgba(124,58,237,0.18)",animation:"pulse 3s infinite",pointerEvents:"none"}}/>
                </div>
                <div>
                  <div style={{fontSize:20,fontWeight:700,color:P.text,fontFamily:"'Syne',sans-serif",marginBottom:8}}>No widgets configured</div>
                  <div style={{fontSize:14,color:P.muted,maxWidth:380,lineHeight:1.65}}>Click <strong style={{color:P.violetL}}>Configure Dashboard</strong> to add charts, tables, and KPIs connected to your order data.</div>
                </div>
                <button onClick={()=>{setCanvasWidgets([]);setPage("configure");}} style={{padding:"12px 30px",background:"linear-gradient(135deg,#7c3aed,#06b6d4)",border:"none",borderRadius:12,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:14,boxShadow:"0 6px 24px rgba(124,58,237,0.45)",display:"flex",alignItems:"center",gap:8,fontFamily:"inherit"}}>
                  <Icon name="plus" size={15} color="#fff"/>Get Started
                </button>
              </div>
            ):(
              <div style={{display:"grid",gridTemplateColumns:`repeat(${colSize},1fr)`,gap:16,alignItems:"start"}}>
                {savedWidgets.map(w=><WidgetCard key={w.id} widget={w} orders={filteredOrders} colSize={colSize} onEdit={()=>{setCanvasWidgets(savedWidgets);setPage("configure");}} onDelete={id=>{setSavedWidgets(p=>p.filter(w=>w.id!==id));notify("Widget removed.");}}/>)}
              </div>
            )}
          </div>
        )}

        {/* CONFIGURE PAGE */}
        {page==="configure"&&(
          <div style={{flex:1,overflow:"hidden"}}>
            <ConfigCanvas widgets={canvasWidgets} setWidgets={setCanvasWidgets} orders={filteredOrders}
              onSave={w=>{setSavedWidgets(w);setPage("dashboard");notify("Dashboard saved successfully!");}}
              onBack={()=>setPage("dashboard")}/>
          </div>
        )}

        {/* ORDERS PAGE */}
        {page==="orders"&&(
          <div style={{flex:1,overflow:"auto",padding:24}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20,flexWrap:"wrap",gap:14}}>
              <div>
                <h1 style={{fontSize:26,fontWeight:800,fontFamily:"'Syne',sans-serif",letterSpacing:-1,background:"linear-gradient(135deg,#f1f5f9 30%,#67e8f9)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Customer Orders</h1>
                <p style={{fontSize:12,color:P.muted,marginTop:5,display:"flex",alignItems:"center",gap:5}}><Icon name="package" size={12} color={P.muted}/>{orders.length} total records</p>
              </div>
              <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
                <div style={{position:"relative"}}>
                  <div style={{position:"absolute",left:11,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}><Icon name="search" size={14} color={P.muted}/></div>
                  <input placeholder="Search orders..." value={search} onChange={e=>setSearch(e.target.value)} style={{background:"rgba(255,255,255,0.04)",border:`1px solid ${P.border}`,borderRadius:9,padding:"9px 14px 9px 36px",color:P.text,fontSize:13,outline:"none",width:220,fontFamily:"inherit"}}/>
                </div>
                <button onClick={()=>{setEditOrder(null);setShowForm(true);}} style={{padding:"9px 20px",background:"linear-gradient(135deg,#7c3aed,#06b6d4)",border:"none",borderRadius:9,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13,boxShadow:"0 4px 16px rgba(124,58,237,0.4)",display:"flex",alignItems:"center",gap:7,fontFamily:"inherit"}}>
                  <Icon name="plus" size={14} color="#fff"/>Create Order
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(172px,1fr))",gap:12,marginBottom:20}}>
              {[
                {label:"Total Revenue",value:`$${orders.reduce((s,o)=>s+o.totalAmount,0).toLocaleString("en",{maximumFractionDigits:0})}`,icon:"money",color:P.emerald,bg:P.emeraldG,border:"rgba(16,185,129,0.2)"},
                {label:"Total Orders",value:orders.length,icon:"package",color:P.violet,bg:P.violetG,border:"rgba(124,58,237,0.2)"},
                {label:"Completed",value:orders.filter(o=>o.status==="Completed").length,icon:"check",color:P.cyan,bg:P.cyanG,border:"rgba(6,182,212,0.2)"},
                {label:"Pending",value:orders.filter(o=>o.status==="Pending").length,icon:"clock",color:P.amber,bg:P.amberG,border:"rgba(245,158,11,0.2)"},
              ].map(c=>(
                <div key={c.label} style={{background:P.card,border:`1px solid ${c.border}`,borderRadius:13,padding:"14px 16px",display:"flex",alignItems:"center",gap:13,position:"relative",overflow:"hidden",boxShadow:`0 4px 16px ${c.bg}`}}>
                  <div style={{position:"absolute",top:-10,right:-10,width:55,height:55,borderRadius:"50%",background:c.bg,opacity:0.5}}/>
                  <div style={{width:40,height:40,borderRadius:11,background:c.bg,border:`1px solid ${c.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:`0 4px 12px ${c.bg}`}}>
                    <Icon name={c.icon} size={18} color={c.color}/>
                  </div>
                  <div style={{zIndex:1}}>
                    <div style={{fontSize:10,color:P.muted,textTransform:"uppercase",letterSpacing:1,fontWeight:600,marginBottom:2}}>{c.label}</div>
                    <div style={{fontSize:22,fontWeight:800,color:c.color,fontFamily:"'Syne',sans-serif",letterSpacing:-0.5}}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div style={{background:P.card,border:`1px solid ${P.border}`,borderRadius:14,overflow:"hidden",boxShadow:"0 4px 20px rgba(0,0,0,0.2)"}}>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                  <thead>
                    <tr style={{background:"rgba(255,255,255,0.03)"}}>
                      {["ID","Customer","Email","Product","Qty","Unit Price","Total","Status","Created By","Date","Actions"].map(h=>(
                        <th key={h} style={{padding:"11px 14px",textAlign:"left",fontSize:9,color:P.muted,fontWeight:700,textTransform:"uppercase",letterSpacing:1,whiteSpace:"nowrap",borderBottom:`1px solid ${P.border}`}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.filter(o=>`${o.firstName} ${o.lastName} ${o.email} ${o.product} ${o.customerId}`.toLowerCase().includes(search.toLowerCase())).map((o,i)=>(
                      <tr key={o.id} style={{borderBottom:"1px solid rgba(255,255,255,0.03)",transition:"background 0.15s"}}
                        onMouseEnter={e=>e.currentTarget.style.background="rgba(124,58,237,0.04)"}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        <td style={{padding:"10px 14px",color:"#475569",fontFamily:"monospace",fontSize:10,fontWeight:600}}>{o.customerId}</td>
                        <td style={{padding:"10px 14px",whiteSpace:"nowrap"}}>
                          <div style={{display:"flex",alignItems:"center",gap:8}}>
                            <div style={{width:28,height:28,borderRadius:8,background:`linear-gradient(135deg,${avatarColors[i%5][0]},${avatarColors[i%5][1]})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#fff",fontWeight:700,flexShrink:0,boxShadow:`0 2px 8px ${avatarColors[i%5][0]}44`}}>{o.firstName[0]}</div>
                            <span style={{color:P.text,fontWeight:600,fontSize:13}}>{o.firstName} {o.lastName}</span>
                          </div>
                        </td>
                        <td style={{padding:"10px 14px",color:P.muted,maxWidth:150,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:12}}>{o.email}</td>
                        <td style={{padding:"10px 14px",color:"#94a3b8",whiteSpace:"nowrap",maxWidth:150,overflow:"hidden",textOverflow:"ellipsis",fontSize:12}}>{o.product}</td>
                        <td style={{padding:"10px 14px",color:"#94a3b8",textAlign:"center",fontWeight:600}}>{o.qty}</td>
                        <td style={{padding:"10px 14px",color:"#94a3b8"}}>${o.unitPrice.toFixed(2)}</td>
                        <td style={{padding:"10px 14px"}}>
                          <span style={{color:P.emerald,background:P.emeraldG,padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:700,border:`1px solid rgba(16,185,129,0.2)`}}>${o.totalAmount.toFixed(2)}</span>
                        </td>
                        <td style={{padding:"10px 14px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:5,padding:"4px 10px",borderRadius:20,background:STATUS_BG[o.status],border:`1px solid ${STATUS_C[o.status]}33`,width:"fit-content"}}>
                            <div style={{width:5,height:5,borderRadius:"50%",background:STATUS_C[o.status],boxShadow:`0 0 5px ${STATUS_C[o.status]}`}}/>
                            <span style={{fontSize:11,color:STATUS_C[o.status],fontWeight:700,whiteSpace:"nowrap"}}>{o.status}</span>
                          </div>
                        </td>
                        <td style={{padding:"10px 14px",color:P.muted,whiteSpace:"nowrap",fontSize:12}}>{o.createdBy.replace("Mr. ","").replace("Ms. "," ")}</td>
                        <td style={{padding:"10px 14px",color:P.muted,whiteSpace:"nowrap",fontSize:12}}>{o.orderDate}</td>
                        <td style={{padding:"10px 14px"}}>
                          <div style={{display:"flex",gap:6}}>
                            <button onClick={()=>{setEditOrder(o);setShowForm(true);}} style={{background:"rgba(124,58,237,0.1)",border:"1px solid rgba(124,58,237,0.2)",color:P.violetL,cursor:"pointer",borderRadius:7,padding:"5px 10px",fontSize:11,display:"flex",alignItems:"center",gap:4,fontFamily:"inherit"}}><Icon name="edit" size={12} color={P.violetL}/>Edit</button>
                            <button onClick={()=>setConfirmDelOrder(o.id)} style={{background:"rgba(244,63,94,0.08)",border:"1px solid rgba(244,63,94,0.2)",color:"#f43f5e",cursor:"pointer",borderRadius:7,padding:"5px 8px",display:"flex",alignItems:"center",fontFamily:"inherit"}}><Icon name="trash" size={12} color="#f43f5e"/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {orders.filter(o=>`${o.firstName} ${o.lastName} ${o.email} ${o.product} ${o.customerId}`.toLowerCase().includes(search.toLowerCase())).length===0&&(
                  <div style={{textAlign:"center",padding:48,color:P.muted,display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
                    <Icon name="search" size={30} color={P.muted}/><div style={{fontSize:14,fontWeight:600}}>No orders found</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {showForm&&<OrderForm initial={editOrder} onSubmit={o=>{if(editOrder){setOrders(p=>p.map(x=>x.id===o.id?o:x));notify("Order updated!");}else{setOrders(p=>[o,...p]);notify("Order created!");}setShowForm(false);setEditOrder(null);}} onClose={()=>{setShowForm(false);setEditOrder(null);}}/>}
      {confirmDelOrder&&<ConfirmDialog title="Delete Order?" desc="This order will be permanently removed and cannot be recovered." onClose={()=>setConfirmDelOrder(null)} onConfirm={()=>{setOrders(p=>p.filter(o=>o.id!==confirmDelOrder));setConfirmDelOrder(null);notify("Order deleted.");}}/>}
    </div>
  );
}