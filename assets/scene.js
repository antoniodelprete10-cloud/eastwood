/* Scene originali Radar: ambientazioni, non riproduzioni di fotogrammi. Tela 1600x900 */
(function(){
"use strict";
var WARM=["#0d0405","#2a080b","#5c1212","#a21014","#e0503f","#ff9f86","#ffe3d3"];
var COOL=["#04070f","#0b1836","#132f6e","#1c56cf","#3f8bed","#8cc3f8","#e2f2ff"];
var n=0;
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function R(x,y,w,h,f,e){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+(e||"")+'/>'}
function P(d,f,e){return '<path d="'+d+'" fill="'+f+'" '+(e||"")+'/>'}
function L(d,c,w,e){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(e||"")+'/>'}
function C(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e||"")+'/>'}
function G(depth,s){return '<g class="d'+depth+'">'+s+'</g>'}
function hills(y,a,seed,step){var r=rnd(seed),d="M-200,"+y,x=-200;while(x<1800){var nx=x+step*(.7+r()*.6),ny=y+(r()-.5)*a;d+=" S"+(x+(nx-x)*.5)+","+ny+" "+nx+","+(y+(r()-.5)*a*.4);x=nx}return d+"V1100H-200Z"}
function mesas(y,seed){var r=rnd(seed),d="M-200,"+y,x=-200;while(x<1750){var g=60+r()*190,w=110+r()*230,h=90+r()*190;d+="H"+(x+g)+"L"+(x+g+28)+","+(y-h)+"H"+(x+g+28+w)+"L"+(x+g+62+w)+","+(y-h*.35)+"L"+(x+g+100+w)+","+y;x+=g+100+w}return d+"H2000V1100H-200Z"}
var S={
tetti:function(p){
 function fila(y,h,f,s,w0){var r=rnd(s),o="",x=-80;while(x<1700){var w=w0+r()*w0,a=y-r()*h;o+=R(x.toFixed(0),a.toFixed(0),w.toFixed(0),900,f)+R((x-4).toFixed(0),(a-10).toFixed(0),(w+8).toFixed(0),12,f);for(var i=24;i<w-30;i+=52)if(r()>.45)o+=R((x+i).toFixed(0),(a+34).toFixed(0),18,28,r()>.8?p[6]:p[0],'opacity=".75"');if(r()>.55)o+=R((x+w*.55).toFixed(0),(a-44).toFixed(0),42,34,f)+L("M"+(x+w*.2).toFixed(0)+","+a.toFixed(0)+"v-70m-22,14h44",f,5);x+=w+4}return o}
 return G(1,C(1180,330,96,p[6])+C(1180,330,170,p[6],'opacity=".22" class="a-pulse"'))+G(2,fila(500,90,p[3],14,90))+'<g class="a-drift">'+[0,1].map(function(i){return '<ellipse cx="'+(300+i*800)+'" cy="'+(540+i*40)+'" rx="520" ry="40" fill="'+p[5]+'" opacity=".25"/>'}).join("")+'</g>'+G(3,fila(640,110,p[2],37,130))+G(4,fila(800,70,p[1],53,210))},
villaggio:function(p){
 function casa(x,y,w,h,f){return R(x,y,w,h,f)+R(x-8,y-14,w+16,16,p[5])+R(x+w*.4,y+h-100,w*.2,100,p[1])+R(x+w*.12,y+h*.34,34,44,p[1])+R(x+w*.76,y+h*.34,34,44,p[1])+[0,1,2,3].map(function(i){return R(x+20+i*w*.24,y+22,30,9,p[2])}).join("")}
 return G(1,C(1130,190,86,p[6])+C(1130,190,150,p[6],'opacity=".22" class="a-pulse"'))+
 G(2,P(hills(520,150,7,300),p[3],'opacity=".7"'))+
 G(3,casa(90,470,330,230,p[4])+casa(1130,440,380,260,p[4])+casa(470,540,190,160,p[3])+casa(900,530,210,170,p[3])+
  P("M690,700V400Q780,300 870,400V700Z",p[4])+P("M748,480V420Q780,376 812,420V480Z",p[1])+P("M762,462Q764,428 780,426Q796,428 798,462Z",p[6],'class="a-bell"')+P("M738,700V590Q780,536 822,590V700Z",p[1]))+
 G(4,R(-200,696,2000,500,p[4])+P("M-200,696H1800V730Q800,780 -200,730Z",p[3],'opacity=".5"')+P("M300,1000L700,700H860L1300,1000Z",p[5],'opacity=".55"'))+
 '<g class="a-drift">'+[0,1,2].map(function(i){return '<ellipse cx="'+(200+i*560)+'" cy="'+(770+i*24)+'" rx="330" ry="24" fill="'+p[6]+'" opacity=".22"/>'}).join("")+'</g>'},
deserto:function(p){
 function cactus(x,y,s){return L("M"+x+","+y+"V"+(y-230*s)+"M"+x+","+(y-90*s)+"H"+(x-62*s)+"V"+(y-165*s)+"M"+x+","+(y-120*s)+"H"+(x+58*s)+"V"+(y-200*s),p[0],34*s,'stroke-linejoin="round"')}
 return G(1,C(980,500,230,p[5])+C(980,500,310,p[5],'opacity=".25" class="a-pulse"')+[0,1,2,3].map(function(i){return R(600,430+i*42,760,5+i*4,p[4],'opacity=".8"')}).join(""))+
 G(2,P(mesas(630,11),p[3]))+G(3,P(mesas(710,29),p[2]))+
 G(4,P(hills(770,90,5,420),p[1])+cactus(330,820,1.25)+cactus(1390,800,.75))+
 '<g class="a-birds">'+[[500,220],[590,180],[660,250]].map(function(b){return L("M"+(b[0]-30)+","+b[1]+"q15,-18 30,0q15,-18 30,0",p[0],6)}).join("")+'</g>'},
metropoli:function(p){
 var r=rnd(42),a="",b="",x;
 for(x=-60;x<1700;x+=90+r()*50)a+=R(x,250+r()*230,84+r()*40,800,p[2]);
 for(x=-60;x<1700;){var w=120+r()*90,y=350+r()*230;b+=R(x,y,w,800,p[1]);for(var i=18;i<w-24;i+=30)for(var j=24;j<430;j+=40)if(r()>.56)b+=R((x+i).toFixed(0),(y+j).toFixed(0),13,19,r()>.7?p[6]:p[4],r()>.85?'class="a-blink" style="animation-delay:-'+(r()*5).toFixed(1)+'s"':"");x+=w+12}
 return G(1,C(1240,170,58,p[6],'opacity=".9"'))+G(2,a)+G(3,b)+
 '<g class="a-drift">'+[0,1,2].map(function(i){return '<ellipse cx="'+(120+i*640)+'" cy="'+(610+i*30)+'" rx="430" ry="46" fill="'+p[5]+'" opacity=".2"/>'}).join("")+'</g>'+
 G(4,P("M-200,900L560,690Q800,640 1040,690L1800,900V1100H-200Z",p[0])+P("M640,1000L770,668H830L960,1000Z",p[2])+[0,1,2,3].map(function(i){return R(796-i*2,700+i*56,8+i*4,28+i*6,p[5])}).join("")+[[600,722],[470,776],[1000,722],[1130,776]].map(function(l){return L("M"+l[0]+","+l[1]+"v-120",p[0],10)+C(l[0],l[1]-126,15,p[6])+C(l[0],l[1]-126,48,p[6],'opacity=".18"')}).join(""))},
isola:function(p){
 return G(1,C(330,190,64,p[6]))+
 '<g class="a-beam" style="transform-origin:1010px 318px"><path d="M1010,318L-500,120V420Z" fill="'+p[6]+'" opacity=".3"/></g>'+
 G(2,P("M560,640Q640,540 760,530L840,486H1180L1270,540Q1380,560 1450,640Z",p[1])+R(820,410,300,90,p[2])+[0,1,2,3,4,5,6].map(function(i){return R(842+i*39,436,14,24,i==4?p[6]:p[0])}).join("")+P("M990,430L998,330H1022L1030,430Z",p[4])+R(990,304,40,28,p[6])+P("M984,304L1010,276L1036,304Z",p[1]))+
 G(3,R(-200,636,2000,500,p[2]))+
 '<g class="a-sway">'+(function(){var r=rnd(9),s="";for(var i=0;i<54;i++){var y=650+i*4.6,w=30+r()*120+i;s+=R((r()*1800-100).toFixed(0),y.toFixed(0),w.toFixed(0),3+i*.08,r()>.5?p[4]:p[3],'opacity=".7"')}for(i=0;i<9;i++)s+=R(280+(r()*40-20),655+i*24,100-i*4,6,p[6],'opacity=".6"');return s})()+'</g>'+
 G(4,P("M-200,900Q-20,800 210,840Q330,856 420,1000H-200Z",p[0])+P("M1230,1000Q1400,830 1800,820V1000Z",p[0]))},
prateria:function(p){
 var r=rnd(77),rain="";for(var i=0;i<130;i++){var x=r()*1900-100,y=r()*1000-100;rain+="M"+x.toFixed(0)+","+y.toFixed(0)+"l-16,62"}
 var pale="";for(i=0;i<12;i++)pale+='<path d="M0,0L-15,-92L15,-92Z" fill="'+p[0]+'" transform="rotate('+i*30+')"/>';
 return G(1,P("M-200,-50H1800V260Q1500,340 1240,280T760,300T260,270T-200,320Z",p[1],'opacity=".85"')+L("M430,290l-46,96l44,-8l-60,130",p[6],9,'class="a-bolt" stroke-linejoin="round"'))+
 G(2,P(hills(610,90,13,380),p[3]))+G(3,P(hills(690,60,21,460),p[2])+
  L("M1090,720L1130,380M1190,720L1150,380M1102,620L1184,560M1178,620L1100,560",p[0],11)+'<g transform="translate(1140,366)"><g class="a-spin">'+pale+'</g></g>'+P("M1150,358L1250,336V396Z",p[0])+
  R(1250,640,150,90,p[0])+P("M1234,644L1325,580L1416,644Z",p[0])+R(1300,668,26,30,p[6]))+
 G(4,P(hills(790,50,31,500),p[0])+[0,1,2,3,4,5].map(function(i){return R(90+i*150,730+i*4,13,110,p[0])}).join("")+L("M60,762L890,782M60,796L890,814",p[0],7))+
 '<path class="a-rain" d="'+rain+'" stroke="'+p[6]+'" stroke-width="2.5" opacity=".45"/>'},
campagna:function(p){
 var r=rnd(5),f="",g="";
 for(var i=0;i<34;i++)f+=C((r()*1600).toFixed(0),(560+r()*300).toFixed(0),3+r()*4,p[6],'class="a-blink" style="animation-delay:-'+(r()*5).toFixed(1)+'s"');
 function mais(x,y,h){return L("M"+x+","+y+"v-"+h+"M"+x+","+(y-h*.35)+"q-34,-40 -46,-8M"+x+","+(y-h*.5)+"q34,-44 48,-8M"+x+","+(y-h*.72)+"q-26,-34 -36,-4",p[0],8)}
 for(i=0;i<9;i++){g+=mais(i*58-10,930-i*3,210-i*9);g+=mais(1610-i*58,930-i*3,210-i*9)}
 return G(1,C(800,470,120,p[6])+C(800,470,210,p[6],'opacity=".25" class="a-pulse"')+[0,1,2].map(function(i){return '<ellipse cx="'+(280+i*480)+'" cy="'+(190+i%2*90)+'" rx="260" ry="20" fill="'+p[5]+'" opacity=".5"/>'}).join(""))+
 G(2,P(hills(510,120,17,420),p[4]))+G(3,P(hills(610,70,23,520),p[3])+[250,330,1240,1340].map(function(x,i){return C(x,590-i%2*14,46,p[2])+R(x-5,600,10,60,p[1])}).join(""))+
 G(4,P(hills(700,40,37,600),p[2])+P("M560,1000Q790,850 720,770Q670,700 790,622H806Q730,700 800,765Q920,850 1060,1000Z",p[5])+g)+f},
palestra:function(p){
 return G(1,R(-200,-100,2000,800,p[2])+[0,1,2].map(function(i){return R(210+i*440,120,250,210,p[4])+L("M"+(335+i*440)+",120v210M"+(210+i*440)+",225h250",p[1],12)}).join("")+R(-200,420,2000,300,p[1],'opacity=".5"'))+
 P("M800,60L300,900H1300Z",p[6],'opacity=".16"')+
 G(3,P("M340,720H1260L1420,860H180Z",p[5])+R(180,860,1240,200,p[1])+R(350,480,22,250,p[0])+R(1228,480,22,250,p[0])+L("M361,520H1239M361,580H1239M361,640H1239",p[6],9)+R(168,560,34,310,p[0])+R(1398,560,34,310,p[0])+L("M185,610H1415M185,690H1415M185,770H1415",p[4],14))+
 G(2,L("M800,-100V44",p[0],8)+P("M730,84Q800,0 870,84Z",p[0])+C(800,86,24,p[6]))+
 '<g class="a-bag" style="transform-origin:1330px 0px">'+L("M1330,-60V190",p[0],9)+'<rect x="1268" y="186" width="124" height="330" rx="44" fill="'+p[3]+'"/>'+R(1268,246,124,16,p[0])+R(1268,440,124,16,p[0])+'</g>'+
 '<g transform="translate(560,790)">'+R(-34,-6,68,10,p[2])+L("M-26,4v40M26,4v40",p[2],8)+'</g>'},
quartiere:function(p){
 function casa(x,s,lit){return '<g transform="translate('+x+',690) scale('+s+')">'+R(0,-190,300,190,p[2])+P("M-26,-186L150,-320L326,-186Z",p[1])+R(212,-310,34,70,p[1])+R(-14,-116,328,12,p[1])+[0,100,200,290].map(function(i){return R(i,-108,10,108,p[1])}).join("")+R(38,-88,64,56,lit?p[6]:p[1],lit?'class="a-window"':"")+R(204,-88,64,56,p[lit>1?6:1])+R(134,-90,46,90,p[0])+R(122,-250,56,44,lit>1?p[6]:p[3])+'</g>'}
 var r=rnd(8),l="";for(var i=0;i<16;i++)l+='<path class="a-leaf" style="animation-delay:-'+(r()*9).toFixed(1)+'s" d="M'+(r()*1500).toFixed(0)+','+(180+r()*300).toFixed(0)+'q14,-16 28,0q-14,16 -28,0" fill="'+p[5]+'"/>';
 return G(1,C(300,240,54,p[6],'opacity=".85"')+[0,1,2,3].map(function(i){return '<ellipse cx="'+(200+i*430)+'" cy="'+(330+i%2*80)+'" rx="320" ry="18" fill="'+p[5]+'" opacity=".3"/>'}).join(""))+
 G(2,P(hills(610,80,3,160),p[3],'opacity=".6"'))+G(3,casa(70,1,0)+casa(500,1.25,2)+casa(1070,1,1)+casa(1450,1.05,0))+
 G(4,R(-200,688,2000,500,p[1])+R(-200,770,2000,80,p[3])+R(-200,860,2000,200,p[0])+L("M1000,900V640M1000,700Q940,660 930,560M1000,680Q1060,600 1050,520",p[0],24)+[[930,520,90],[1050,470,105],[985,430,90],[1110,560,64]].map(function(c){return C(c[0],c[1],c[2],p[0],'opacity=".94"')}).join("")+L("M400,800V470q0,-30 40,-30",p[0],11)+C(446,446,17,p[6])+P("M446,446L330,800H570Z",p[6],'opacity=".16"'))+l},
jazz:function(p){
 return G(1,R(-200,-100,2000,900,p[1])+[0,1,2,3,4,5,6,7,8].map(function(i){return P("M"+(-60+i*200)+",-50q60,420 0,760h130q-50,-380 10,-760Z",p[2],'opacity=".75"')}).join(""))+
 P("M820,-80L470,800H1170Z",p[6],'opacity=".22" class="a-pulse"')+
 G(3,'<ellipse cx="820" cy="800" rx="620" ry="76" fill="'+p[3]+'"/><ellipse cx="820" cy="796" rx="330" ry="38" fill="'+p[5]+'"/>'+
  L("M820,790V400",p[0],11)+L("M750,800L820,770L890,800",p[0],11)+'<rect x="786" y="290" width="68" height="124" rx="32" fill="'+p[6]+'"/>'+L("M790,322h60M790,346h60M790,370h60",p[2],7)+
  L("M1040,640L1010,810M1130,640L1160,810M1025,740H1146",p[0],10)+'<ellipse cx="1085" cy="636" rx="74" ry="18" fill="'+p[0]+'"/>'+
  P("M330,760V560Q240,540 250,440Q270,390 420,400L640,440V560Q600,600 590,760H560V600H370V760Z",p[0])+R(400,556,226,20,p[6]))+
 '<g class="a-drift">'+[0,1,2,3].map(function(i){return '<ellipse cx="'+(200+i*420)+'" cy="'+(280+i%2*130)+'" rx="280" ry="30" fill="'+p[6]+'" opacity=".1"/>'}).join("")+'</g>'+
 G(4,[120,520,1080,1500].map(function(x){return '<ellipse cx="'+x+'" cy="880" rx="150" ry="28" fill="'+p[0]+'"/>'+R(x-9,880,18,100,p[0])+R(x-12,838,24,34,p[5],'class="a-blink"')+C(x,846,54,p[5],'opacity=".16"')}).join(""))},
fiume:function(p){
 var r=rnd(19),a="",b="";for(var x=-60;x<1700;){var w=70+r()*110,h=70+r()*170;a+=R(x,500-h,w,h+20,p[2]);for(var i=14;i<w-16;i+=26)for(var j=18;j<h-10;j+=34)if(r()>.66)a+=R((x+i).toFixed(0),(500-h+j).toFixed(0),9,13,p[6]);x+=w+6}
 for(i=0;i<90;i++)b+=R((r()*1700-60).toFixed(0),(520+i*3.6).toFixed(0),(20+r()*90).toFixed(0),3,r()>.6?p[5]:p[3],'opacity=".6"');
 for(i=0;i<12;i++)b+=R(1100-(60-i*3)+r()*30,530+i*26,120-i*6,7,p[6],'opacity=".7"');
 var t="";for(i=0;i<16;i++)t+="M"+(i*110-60)+",430l55,-70l55,70";
 return G(1,C(1110,170,80,p[6])+C(1110,170,140,p[6],'opacity=".16" class="a-pulse"'))+G(2,a)+G(3,R(-200,500,2000,600,p[1]))+'<g class="a-sway">'+b+'</g>'+
 G(4,L("M-100,360H1700M-100,430H1700"+t,p[0],12)+[260,760,1290].map(function(x){return R(x,430,54,210,p[0])+R(x-18,620,90,28,p[0])}).join("")+P("M-200,900V800Q80,790 210,850Q300,880 420,1000H-200Z",p[0]))},
spiaggia:function(p){
 var r=rnd(4),l="";for(var i=0;i<7;i++)l+='<g class="a-letter" style="animation-delay:-'+(i*1.7)+'s"><g transform="translate('+(180+i*205)+','+(230+r()*330).toFixed(0)+') rotate('+(r()*50-25).toFixed(0)+')">'+R(-38,-25,76,50,p[6])+L("M-26,-10H22M-26,2H26M-26,14H8",p[3],3)+'</g></g>';
 return G(1,C(420,260,74,p[6],'opacity=".9"')+[0,1,2].map(function(i){return '<ellipse cx="'+(1050+i*90)+'" cy="'+(210-i*40)+'" rx="'+(150+i*60)+'" ry="22" fill="'+p[5]+'" opacity=".35"/>'}).join(""))+
 G(2,P("M620,570Q860,500 980,330Q1010,290 1050,306L1110,300Q1150,290 1180,340Q1300,510 1700,570Z",p[2])+P("M1050,306L1110,300Q1150,290 1180,340Q1300,510 1700,570H1180Q1100,430 1050,306Z",p[1]))+
 G(3,R(-200,566,2000,300,p[3])+'<g class="a-sway">'+[0,1,2,3,4,5].map(function(i){return L("M-200,"+(600+i*24)+"q70,-14 140,0"+Array(14).join("t140,0"),p[5],3,'opacity=".55"')}).join("")+'</g>')+
 G(4,P("M-200,770Q300,690 760,770T1800,740V1100H-200Z",p[6],'opacity=".7" class="a-sway"')+P("M-200,800Q300,722 760,800T1800,770V1100H-200Z",p[0]))+l},
tribunale:function(p){
 function sedia(x,y,on){return '<g transform="translate('+x+','+y+')"><rect x="-44" y="-120" width="88" height="112" rx="20" fill="'+(on?p[6]:p[2])+'"/>'+R(-52,-22,104,24,on?p[5]:p[1])+'</g>'}
 var s="";for(var j=0;j<2;j++)for(var i=0;i<6;i++)s+=sedia(420+i*152+(j?0:0),560+j*150,j===0&&i===1);
 function fila(y){return R(330,y,960,44,p[3])+R(330,y,960,8,p[5])}
 return G(1,R(-200,-100,2000,900,p[2])+[200,560,920,1280].map(function(x){return P("M"+x+",360V150Q"+(x+80)+",50 "+(x+160)+",150V360Z",p[5])+L("M"+(x+80)+",100V360M"+x+",240h160",p[1],10)}).join("")+R(-200,400,2000,400,p[1]))+
 [200,560,920].map(function(x,i){return P("M"+x+",150H"+(x+160)+"L"+(x+560)+",900H"+(x+180)+"Z",p[6],'opacity=".09" '+(i==1?'class="a-pulse"':""))}).join("")+
 G(3,(function(){var a=s.split('</g>');return a.slice(0,6).join('</g>')+'</g>'+fila(566)+a.slice(6).join('</g>')})())+
 G(4,fila(716)+R(300,760,1020,240,p[0])+[0,1,2,3,4,5].map(function(i){return '<rect x="'+(340+i*160)+'" y="790" width="130" height="140" fill="none" stroke="'+p[2]+'" stroke-width="5"/>'}).join(""))+
 '<g fill="'+p[6]+'">'+(function(){var r=rnd(66),s="";for(var i=0;i<26;i++)s+=C((300+r()*1000).toFixed(0),(200+r()*520).toFixed(0),2+r()*3,p[6],'class="a-blink" style="animation-delay:-'+(r()*5).toFixed(1)+'s"');return s})()+'</g>'}
};
var SKY={tetti:[3,5],villaggio:[4,6],deserto:[3,5],metropoli:[1,3],isola:[0,3],prateria:[2,4],campagna:[3,6],palestra:[1,2],quartiere:[2,5],jazz:[0,1],fiume:[1,3],spiaggia:[3,5],tribunale:[1,2]};
window.RadarScene=function(name,room){
 var p=room==="attore"?WARM:COOL,k=SKY[name],id="sk"+(++n);
 return '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+p[k[0]]+'"/><stop offset=".72" stop-color="'+p[k[1]]+'"/></linearGradient></defs>'+R(-200,-100,2000,1200,"url(#"+id+")")+S[name](p)+'</svg>'};
})();
