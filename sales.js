const DATA={2024:{s:2.7,a:2.1,r:.55},2025:{s:9.6,a:8.7,r:.6},2026:{s:13.6,a:15,r:3},2027:{s:16.2,a:20,r:4.23},2028:{s:19.3,a:25,r:5.97},2029:{s:22.9,a:30,r:8.43},2030:{s:27.3,a:35,r:12.2}};
const COLORS={s:"#20d9ff",a:"#c66cff",r:"#42f5a7"};
const MONTHS=["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];
let index=0,playing=false,clock=null;
const $=id=>document.getElementById(id);
function totalAt(i){const year=2024+Math.floor(i/12),month=i%12,tot={s:0,a:0,r:0};for(let y=2024;y<year;y++)Object.keys(tot).forEach(k=>tot[k]+=DATA[y][k]);Object.keys(tot).forEach(k=>tot[k]+=DATA[year][k]*(month+1)/12);return tot;}
function draw(){
 const node=$("salesChart");if(!node)return;
 const w=Math.max(320,node.clientWidth||720),h=Math.max(250,node.clientHeight||420);
 const year=2024+Math.floor(index/12),month=index%12;
 const vals=Object.keys(DATA).map(y=>{const yr=+y,progress=yr<year?1:yr===year?(month+1)/12:0;return {year:yr,s:DATA[yr].s*progress,a:DATA[yr].a*progress,r:DATA[yr].r*progress};});
 const max=Math.max(...Object.values(DATA).map(v=>v.s+v.a+v.r),1)*1.08,left=48,right=40,top=14,bottom=12,iw=w-left-right,ih=h-top-bottom;
 const row=ih/7,bh=Math.min(row*.58,28),scale=iw/max;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="presentation">';
 for(let t=0;t<=5;t++){const v=max*t/5,x=left+v*scale;svg+='<line x1="'+x+'" y1="'+top+'" x2="'+x+'" y2="'+(h-bottom)+'" stroke="#dce9ed" stroke-dasharray="3 4"/><text x="'+x+'" y="'+(h-1)+'" text-anchor="middle" font-size="10" fill="#6c858d">'+v.toFixed(0)+'M</text>';}
 vals.forEach((v,i)=>{const y=top+i*row+(row-bh)/2;svg+='<text x="'+(left-9)+'" y="'+(y+bh*.68)+'" text-anchor="end" font-size="11" font-weight="'+(v.year===year?700:400)+'" fill="'+(v.year===year?"#004f88":"#526c74")+'">'+v.year+'</text>';let x=left;["s","a","r"].forEach(k=>{const bw=v[k]*scale;svg+='<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,bw)+'" height="'+bh+'" rx="3" fill="'+COLORS[k]+'" opacity="'+(v.year===year?1:.78)+'"/>';x+=bw;});if(x>left+2)svg+='<text x="'+(x+6)+'" y="'+(y+bh*.68)+'" font-size="10" fill="#526c74">'+(v.s+v.a+v.r).toFixed(1)+'M</text>';});
 svg+='</svg>';node.innerHTML=svg;
 const totals=totalAt(index);$("chartDate").textContent=MONTHS[month]+" "+year;$("yearText").textContent=year;$("periodValue").textContent=MONTHS[month].slice(0,3)+" "+year;$("timeSlider").value=index;
 $("regionValue").textContent=(totals.s+totals.a+totals.r).toFixed(1)+"M";
 const rows=[["DISPLAY-LESS",totals.s,COLORS.s],["AI* / MODELLED",totals.a,COLORS.a],["OST / AR",totals.r,COLORS.r]],mx=Math.max(...rows.map(r=>r[1]),.01);
 $("regionBars").innerHTML=rows.map(r=>'<div class="bar-row"><span>'+r[0]+'</span><i><b style="width:'+Math.max(2,r[1]/mx*100)+'%;background:'+r[2]+'"></b></i><b>'+r[1].toFixed(1)+'M</b></div>').join("");
 $("insight").textContent="Cumulative modelled shipment volume through "+MONTHS[month].toLowerCase()+" "+year+". Forecast years between published benchmark points are interpolated; category definitions overlap and are not additive.";
}
function pause(){if(clock)clearInterval(clock);clock=null;playing=false;$("playChart").textContent="▶ Play";$("playChart").setAttribute("aria-label","Play chart animation");}
function play(){if(clock)clearInterval(clock);clock=setInterval(()=>{index=index>=83?0:index+1;draw();},180);playing=true;$("playChart").textContent="Ⅱ Pause";$("playChart").setAttribute("aria-label","Pause chart animation");}
$("playChart").addEventListener("click",()=>playing?pause():play());
$("timeSlider").addEventListener("input",e=>{index=Number(e.target.value);draw();});
window.addEventListener("resize",draw);draw();play();
