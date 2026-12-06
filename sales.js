import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7.9.0/+esm";

const GLOBAL={2024:{s:2.7,a:2.1,r:.55},2025:{s:9.6,a:8.7,r:.6},2026:{s:13.6,a:15,r:3.0},2027:{s:16.2,a:20,r:4.23},2028:{s:19.3,a:25,r:5.97},2029:{s:22.9,a:30,r:8.43},2030:{s:27.3,a:35,r:12.2}};
const COLORS={s:"#20d9ff",a:"#c66cff",r:"#42f5a7"};
const NAMES={s:"DISPLAY-LESS GLASSES",a:"AI GLASSES / MODELLED",r:"OST DISPLAY / AR"};
const months=["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
const $=s=>document.querySelector(s);
let monthIndex=0,timer=null,playing=true;
const fmt=v=>v.toFixed(1)+"M";
const annual=Object.keys(GLOBAL).map(Number);
const shipment=(year,key)=>GLOBAL[year][key];
function monthlyValue(year,key){
 const start=GLOBAL[year][key],end=GLOBAL[Math.min(2030,year+1)][key];
 return year===2030?start:start+(end-start)*((monthIndex%12)/11);
}
function totalsAt(index){
 let totals={s:0,a:0,r:0};
 const y=2024+Math.floor(index/12),m=index%12;
 for(let year=2024;year<y;year++)for(const k of Object.keys(totals))totals[k]+=GLOBAL[year][k];
 for(const k of Object.keys(totals))totals[k]+=GLOBAL[y][k]*(m+1)/12;
 return totals;
}
function draw(){
 const node=$("#salesChart"),w=node.clientWidth,h=node.clientHeight;
 if(!w||!h)return;
 const currentYear=2024+Math.floor(monthIndex/12),currentMonth=monthIndex%12;
 const allYears=annual.map(year=>{
  const completed=year<currentYear,active=year===currentYear;
  const factor=completed?1:active?(currentMonth+1)/12:0;
  return {year,s:GLOBAL[year].s*factor,a:GLOBAL[year].a*factor,r:GLOBAL[year].r*factor,shown:factor>0};
 });
 const max=d3.max(allYears,d=>d.s+d.a+d.r)||1;
 const margin={top:22,right:14,bottom:37,left:58};
 const iw=w-margin.left-margin.right,ih=h-margin.top-margin.bottom;
 const svg=d3.select(node).selectAll("svg").data([null]).join("svg").attr("viewBox",`0 0 ${w} ${h}`).attr("role","presentation");
 svg.selectAll("*").remove();
 const g=svg.append("g").attr("transform",`translate(${margin.left},${margin.top})`);
 const x=d3.scaleBand().domain(annual).range([0,iw]).padding(.24);
 const y=d3.scaleLinear().domain([0,max*1.08]).nice(5).range([ih,0]);
 g.append("g").attr("class","chart-grid").call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat(d=>d+"M"));
 g.append("g").attr("class","chart-yaxis").call(d3.axisLeft(y).ticks(5).tickFormat(d=>d+"M"));
 g.append("g").attr("class","chart-xaxis").attr("transform",`translate(0,${ih})`).call(d3.axisBottom(x).tickFormat(d=>d));
 const stack=d3.stack().keys(["s","a","r"])(allYears);
 g.selectAll(".series").data(stack).join("g").attr("class",d=>"series series-"+d.key).attr("fill",d=>COLORS[d.key])
  .selectAll("rect").data(d=>d.map((v,i)=>({...v,data:allYears[i]}))).join("rect")
  .attr("x",d=>x(d.data.year)).attr("width",x.bandwidth()).attr("y",d=>y(d[1])).attr("height",d=>Math.max(0,y(d[0])-y(d[1]))).attr("rx",2)
  .attr("opacity",d=>d.data.year===currentYear?1:.78);
 g.append("line").attr("class","current-line").attr("x1",x(currentYear)+x.bandwidth()/2).attr("x2",x(currentYear)+x.bandwidth()/2).attr("y1",0).attr("y2",ih);
 const total=totalsAt(monthIndex),yearTotal=total.s+total.a+total.r;
 $("#yearText").textContent=currentYear;$("#chartDate").textContent=months[currentMonth]+" "+currentYear;$("#periodValue").textContent=months[currentMonth].slice(0,3)+" "+currentYear;
 $("#regionValue").textContent=fmt(yearTotal);
 const rows=[["DISPLAY-LESS",total.s,COLORS.s],["AI* / MODELLED",total.a,COLORS.a],["OST / AR",total.r,COLORS.r]],mx=Math.max(...rows.map(r=>r[1]),.1);
 $("#regionBars").innerHTML=rows.map(r=>'<div class="bar-row"><span>'+r[0]+'</span><i><b style="width:'+Math.max(2,r[1]/mx*100)+'%;background:'+r[2]+'"></b></i><b>'+fmt(r[1])+'</b></div>').join("");
 $("#insight").textContent="Cumulative modelled shipment volume through "+months[currentMonth].toLowerCase()+" "+currentYear+". Annual totals are interpolated between benchmark years for the monthly animation.";
 $("#timeSlider").value=monthIndex;
}
function step(){if(monthIndex>=83){monthIndex=0;}else monthIndex++;draw();}
function play(){if(timer)clearInterval(timer);timer=setInterval(step,650);playing=true;$("#playChart").textContent="Ⅱ Pause";$("#playChart").setAttribute("aria-label","Pause chart animation");}
function pause(){if(timer)clearInterval(timer);timer=null;playing=false;$("#playChart").textContent="▶ Play";$("#playChart").setAttribute("aria-label","Play chart animation");}
$("#playChart").addEventListener("click",()=>playing?pause():play());
$("#timeSlider").addEventListener("input",e=>{monthIndex=+e.target.value;draw();});
window.addEventListener("resize",draw);
draw();play();
