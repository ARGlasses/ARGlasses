// Directional monthly timeline of annualised shipments for technology-equipped eyewear.
// Commercial see-through smart glasses were on sale by November 2011 (Epson Moverio BT-100).
// Historical values before 2024 are illustrative back-casts; 2024–2035 values are scenario anchors.
const ANCHORS=[
 {year:2011,values:[.002,.0,.01,.006,.01]},
 {year:2024,values:[.08,.15,.75,3.2,.30]},
 {year:2025,values:[.15,.35,1.0,6.7,.38]},
 {year:2026,values:[.35,.8,1.3,11.5,.5]},
 {year:2027,values:[.75,1.6,1.5,13.9,.7]},
 {year:2028,values:[1.5,3.0,1.7,14.8,.95]},
 {year:2029,values:[2.8,5.2,1.8,14.5,1.3]},
 {year:2030,values:[4.8,8.0,1.9,13.3,1.8]},
 {year:2031,values:[6.2,8.8,2.0,12.6,2.0]},
 {year:2032,values:[8.0,9.5,2.1,12.0,2.3]},
 {year:2033,values:[10.5,10.2,2.2,11.4,2.7]},
 {year:2034,values:[14.0,10.8,2.3,10.8,3.1]},
 {year:2035,values:[19.0,11.5,2.4,10.3,3.5]}
];
const TYPES=[
 {name:"AR Glasses",detail:"Spatial AR.",color:"#087f68"},
 {name:"AI Glasses with a Display",detail:"AI display.",color:"#a66bd1"},
 {name:"Personal Display Glasses",detail:"Virtual screens.",color:"#e0a34b"},
 {name:"AI Smart Glasses",detail:"Camera + voice AI.",color:"#7185d8"},
 {name:"Enterprise Glasses",detail:"Work assistance.",color:"#46a88a"}
];
const START_YEAR=2011,START_MONTH=10,END_YEAR=2035,END_MONTH=11;
const MONTHS=(END_YEAR-START_YEAR)*12+(END_MONTH-START_MONTH)+1;
let index=0,clock=null,sliderRevealTimer=null;
const $=id=>document.getElementById(id);
const barRows=new Map();
function createBarRows(){
 const node=$("salesChart");
 node.innerHTML="";
 TYPES.forEach(type=>{
  const row=document.createElement("div");
  row.className="tech-bar-row";
  row.setAttribute("role","listitem");
  row.style.setProperty("--bar-colour",type.color);
  const label=document.createElement("div");
  label.className="tech-bar-label";
  const name=document.createElement("b");
  name.textContent=type.name;
  const detail=document.createElement("small");
  detail.textContent=type.detail;
  label.append(name,detail);
  const track=document.createElement("div");
  track.className="tech-bar-track";
  const fill=document.createElement("i");
  track.append(fill);
  const value=document.createElement("strong");
  row.append(label,track,value);
  node.append(row);
  barRows.set(type.name,{row,fill,value});
 });
}
function monthFrame(i){
 const absolute=START_YEAR*12+START_MONTH+i,year=Math.floor(absolute/12),month=absolute%12;
 const point=year+month/12;
 const anchorPoint=a=>a.year+(a.year===START_YEAR?START_MONTH:11)/12;
 let left=ANCHORS[0],right=ANCHORS[ANCHORS.length-1];
 for(let n=0;n<ANCHORS.length-1;n++){if(point>=anchorPoint(ANCHORS[n])&&point<=anchorPoint(ANCHORS[n+1])){left=ANCHORS[n];right=ANCHORS[n+1];break;}}
 const t=(point-anchorPoint(left))/(anchorPoint(right)-anchorPoint(left)||1);
 return {year,month,values:left.values.map((v,k)=>v+(right.values[k]-v)*t)};
}
function draw(){
 const frame=monthFrame(index);
 const sorted=TYPES.map((type,i)=>({...type,value:frame.values[i]})).sort((a,b)=>b.value-a.value);
 const node=$("salesChart"),max=Math.max(...ANCHORS.flatMap(y=>y.values))*1.12;
 const rowHeight=Math.max(36,(node.clientHeight-40)/6);
 sorted.forEach((item,rank)=>{
  const parts=barRows.get(item.name);
  parts.row.style.height=rowHeight+"px";
  parts.row.style.transform="translate3d(0,"+(rank*(rowHeight+8))+"px,0)";
  parts.row.style.zIndex=String(TYPES.length-rank);
  parts.fill.style.width=(item.value/max*100)+"%";
  parts.value.textContent=item.value.toFixed(2)+"M";
 });
 const yearLabel=String(frame.year);
 $("chartDate").textContent="ANNUALISED SHIPMENTS · "+yearLabel;
 $("yearText").textContent=yearLabel;
 $("periodValue").textContent=yearLabel;
 $("timeSlider").value=index;
 if(index===MONTHS-1&&!sliderRevealTimer){sliderRevealTimer=setTimeout(()=>$("sliderControls").classList.add("is-ready"),1200);}

}
function startAnimation(){
 if(clock)clearInterval(clock);
 clock=setInterval(()=>{if(index>=MONTHS-1){clearInterval(clock);clock=null;return;}index++;draw();},190);
}
$("timeSlider").addEventListener("input",e=>{index=Number(e.target.value);draw();if(clock){clearInterval(clock);clock=null;startAnimation();}});
window.addEventListener("resize",draw);
createBarRows();draw();startAnimation();
