// Directional annual shipment scenario for technology-equipped eyewear only.
// Categories are grouped by primary product function to avoid double-counting.
const YEARS=[
 {year:2024,values:[2.1,1.1,.15,.75,.30,.08]},
 {year:2025,values:[4.4,2.3,.35,1.0,.38,.15]},
 {year:2026,values:[7.5,4.0,.8,1.3,.5,.35]},
 {year:2027,values:[8.8,5.1,1.6,1.5,.7,.75]},
 {year:2028,values:[9.0,5.8,3.0,1.7,.95,1.5]},
 {year:2029,values:[8.5,6.0,5.2,1.8,1.3,2.8]},
 {year:2030,values:[7.5,5.8,8.0,1.9,1.8,4.8]},
 {year:2031,values:[7.0,5.6,8.8,2.0,2.0,6.2]},
 {year:2032,values:[6.6,5.4,9.5,2.1,2.3,8.0]},
 {year:2033,values:[6.2,5.2,10.2,2.2,2.7,10.5]},
 {year:2034,values:[5.8,5.0,10.8,2.3,3.1,14.0]},
 {year:2035,values:[5.5,4.8,11.5,2.4,3.5,19.0]}
];
const TYPES=[
 {name:"Audio-first smart glasses",detail:"Speakers, microphones and phone-connected features; no display.",color:"#28b7d5"},
 {name:"Camera + AI smart glasses",detail:"Cameras, voice assistants and AI features; no display.",color:"#7185d8"},
 {name:"AI glasses with a display",detail:"In-lens or compact HUD information with AI assistance.",color:"#a66bd1"},
 {name:"Personal display glasses",detail:"Private virtual screens for media, gaming and work.",color:"#e0a34b"},
 {name:"Enterprise assisted-reality",detail:"Hands-free work instructions, remote support and industrial overlays.",color:"#46a88a"},
 {name:"AR glasses",detail:"True optical see-through AR with spatially anchored digital objects and interactive real-world overlays.",color:"#087f68"}
];
let index=0,clock=null;
const $=id=>document.getElementById(id);
function draw(){
 const frame=YEARS[index],total=frame.values.reduce((a,b)=>a+b,0);
 const sorted=TYPES.map((type,i)=>({...type,value:frame.values[i],i})).sort((a,b)=>b.value-a.value);
 const node=$("salesChart");
 const max=Math.max(...YEARS.flatMap(y=>y.values))*1.12;
 const rowHeight=Math.max(36,(node.clientHeight-40)/6);
 node.innerHTML=sorted.map((item,rank)=>'<div class="tech-bar-row" style="height:'+rowHeight+'px;transform:translateY('+(rank*(rowHeight+8))+'px);--bar-colour:'+item.color+'"><div class="tech-bar-label"><b>'+item.name+'</b><small>'+item.detail+'</small></div><div class="tech-bar-track"><i style="width:'+(item.value/max*100)+'%"></i></div><strong>'+item.value.toFixed(1)+'M</strong></div>').join("");
 $("chartDate").textContent="ANNUAL SHIPMENTS · "+frame.year;
 $("yearText").textContent=frame.year;
 $("periodValue").textContent=frame.year;
 $("timeSlider").value=index;
 $("regionValue").textContent=total.toFixed(1)+"M";
 const ar=frame.values[5],share=ar/total*100;
 $("regionBars").innerHTML='<div class="bar-row"><span>AR SHARE</span><i><b style="width:'+share+'%;background:#087f68"></b></i><b>'+share.toFixed(0)+'%</b></div><div class="bar-row"><span>AI + SMART</span><i><b style="width:'+((frame.values[0]+frame.values[1])/total*100)+'%;background:#7185d8"></b></i><b>'+((frame.values[0]+frame.values[1])/total*100).toFixed(0)+'%</b></div>';
 $("insight").textContent="AR glasses rise from "+YEARS[0].values[5].toFixed(1)+"M to "+ar.toFixed(1)+"M annual shipments in this scenario. "+(ar===Math.max(...frame.values)?"AR glasses are the top-selling category this year.":"Bars reorder by category sales each year.");
 $("regionName").textContent="GLOBAL TOTAL";
 $("regionLabel").textContent="MODELLED ANNUAL SHIPMENTS";
}
function startAnimation(){
 if(clock)clearInterval(clock);
 clock=setInterval(()=>{
  if(index>=YEARS.length-1){clearInterval(clock);clock=null;return;}
  index++;
  draw();
 },1400);
}
$("timeSlider").addEventListener("input",e=>{
 index=Number(e.target.value);
 draw();
 if(clock){clearInterval(clock);clock=null;startAnimation();}
});
window.addEventListener("resize",draw);
draw();
startAnimation();
