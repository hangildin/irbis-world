(()=>{'use strict';
if(typeof CanvasRenderingContext2D!=="undefined"&&!CanvasRenderingContext2D.prototype.roundRect){
CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
let k=Math.min(Math.abs(w)/2,Math.abs(h)/2,Math.max(0,+r||0));
this.moveTo(x+k,y);this.arcTo(x+w,y,x+w,y+h,k);this.arcTo(x+w,y+h,x,y+h,k);this.arcTo(x,y+h,x,y,k);this.arcTo(x,y,x+w,y,k);this.closePath()
}};
if(!Object.hasOwn)Object.hasOwn=(obj,k)=>Object.prototype.hasOwnProperty.call(obj,k);
function stationPaint(c,art,branch=null) {
const gas=branch&&isGas(branch);
c.save();
const pi=Math.PI,tau=pi*2,W=1560,H=820;
c.beginPath();c.rect(0,0,W,H);c.clip();
c.lineCap=c.lineJoin='round';
let z=571221;
const rnd=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rnd()*a.length)];
const grad=(x,y,u,v,...colors)=>{let g=c.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g};
const v=(y,h,...f)=>grad(0,y,0,y+h,...f),h=(x,w,...f)=>grad(x,0,x+w,0,...f);
const box=(x,y,w,t,f,r=0)=>{
c.fillStyle=f;if(!r){c.fillRect(x,y,w,t);return}
r=Math.min(w/2,t/2,r);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+t,r);c.arcTo(x+w,y+t,x,y+t,r);c.arcTo(x,y+t,x,y,r);c.arcTo(x,y,x+w,y,r);c.fill();
};
const oval=(x,y,w,t,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const poly=(a,f)=>{trace(a);c.closePath();c.fillStyle=f;c.fill()};
const line=(a,f,t=1)=>{trace(a);c.strokeStyle=f;c.lineWidth=t;c.stroke()};
const txt=(s,x,y,sz,f,b='bold')=>{c.font=b+' '+sz+'px "Ropa",Arial,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y)};
const glow=(x,y,w,t,f)=>{
c.save();c.translate(x,y);c.scale(w,t);
const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore();
};
const sparkle=(x,y,r,f,n=4,q=.24)=>{
let a=[];for(let i=0;i<2*n;i++){let d=i*pi/n,s=i%2?q*r:r;a.push(x+Math.sin(d)*s,y-Math.cos(d)*s)}poly(a,f)
};
const light=(x,y,r,f)=>{glow(x,y,r*6,r*6,f+'8c');oval(x,y,r,r,f);oval(x-r*.2,y-r*.2,r*.46,r*.46,'#fffbea')};
const logo=(x,y,r)=>{
oval(x,y+3,r+2,r+2,'#0e122d');oval(x,y,r+1,r+1,'#e61c3d');
if(art.irbis&&art.irbis.width)c.drawImage(art.irbis,0,0,art.irbis.naturalHeight||art.irbis.height,art.irbis.naturalHeight||art.irbis.height,x-r,y-r,r*2,r*2);
else txt('I',x,y,r*1.6,'white')
};
const wire=(x,y,w,sag,n,step=0)=>{
const cord=[],point=i=>[x+i*w/n,y+sag*4*i*(n-i)/(n*n)];for(let i=0;i<=n;i++)cord.push(...point(i));
line(cord,'#202338',1.8);
for(let i=1;i<n;i++){
let [u,b]=point(i),l=3+(i%3)*1.6+step*((i%5===0)?2:1);
line([u,b,u,b+l],'#282947',1.6);
light(u,b+l+1,2.4,i%6===0?'#ff6461':i%4===0?'#aaf4ff':'#ffdf86')
}
};
box(0,0,W,463,v(0,435,'#182958','#404986','#9279ad','#eb9d9c','#ffbe95'));
glow(922,337,706,262,'#ffb07d70');
for(let i=0;i<39;i++){
const x=rnd()*W,y=110+rnd()*204,w=55+rnd()*208;
oval(x,y,w,1.3+rnd()*6,choose(['#af9fdb17','#ffd3e626','#413b8027']));
oval(x+w*.35,y+7,w*.6,1+rnd()*2.5,'#ffcff31f')
}
for(let i=0;i<105;i++){
const x=rnd()*W,y=rnd()*245;
if(i%11===1){sparkle(x,y,3+rnd()*4,'#fff4cdce');glow(x,y,11,11,'#e4d4ff55')}
else oval(x,y,.5+rnd()*.85,1,'#fff4dfb8')
}
glow(941,158,124,124,'#ffdd9b47');
oval(941,158,35,35,v(128,70,'#fffde1','#ffdbb3'));
oval(923,155,4,4,'#ffcb9242');oval(951,171,8,7,'#ffc79446');oval(932,139,8,4,'#ffc7942e');
oval(932,183,59,2,'#ffe7ca68');
for(let k=0;k<2;k++){
for(let x=-15;x<W;){
const w=20+rnd()*50,y=272+k*45+rnd()*77;
const f=k?'#414575':'#71608d';
box(x,y,w,420-y,f);box(x+w*.26,y-6,w*.34,6,f);
if(rnd()<.18){line([x+w*.43,y,x+w*.43,y-22],f,1.4);oval(x+w*.43,y-22,1.4,1.4,'#ff9177')}
for(let p=6;p<w-4;p+=9)for(let b=y+7;b<410;b+=11)if(rnd()<.31)box(p+x,b,4,5,k?'#ffc49a8a':'#ffe6b587');
x+=w+1+rnd()*5
}
}
if(branch)forecourtArt(c,branch);
for(let x=-4;x<900;){
const y=431,w=rnd()*33+11,B=w*(2+rnd()*1.7);
for(let j=0;j<3;j++){
let t=y-B*(1-j*.23),u=w*(.5+j*.25),b=t+B*.53;
poly([x-u,b,x,t,x+u,b,x,b-u*.19],j?'#263861':'#293c65');
poly([x-u*.8,b-u*.23,x,t,x+u*.58,b-u*.6,x+u*.22,b-u*.79,x,b-u*.53,x-u*.3,b-u*.61],'#8794c0')
}x+=w*(.76+rnd()*.51)
}
box(0,421,W,45,v(422,37,'#a7b2d8','#6278a4','#394876'));
for(let i=0;i<48;i++)oval(rnd()*W,426+rnd()*19,6+rnd()*51,1.2+rnd()*2,'#c5cef233');
line([0,415,919,415],'#243252',6);
for(let i=16;i<798;i+=64){box(i,416,5,21,'#2f395c');box(i,412,5,4,'#ff9762')}
line([0,411,810,411],'#d2daff',2.5);
for(const x of [41,421,717,1550]){
const y=x===1550?238:318;
line([x,425,x,y+14,x-9,y,x-30,y],'#283456',4);line([x-33,y+2,x-21,y+2],'#fffab7',4);
glow(x-27,y+2,40,40,'#ffce658a');glow(x-27,y+2,16,8,'#fffacbba')
}
box(0,447,W,H-447,v(447,373,'#526891','#556887','#37496a','#202c4c','#18263e'));
glow(402,521,615,197,'#adbfc780');glow(1135,526,432,237,'#ff966997');
glow(824,541,174,116,'#ffa65159');
for(const [x,w,col] of [[74,74,'#b7eead'],[210,56,'#e1ebff'],[402,63,'#ffc497'],[602,39,'#efffff'],[718,65,'#c4f7bd'],[834,69,'#ffbb7a'],[968,60,'#ffaf67'],[1116,86,'#fff2ad'],[1295,88,'#ffb567'],[1439,62,'#ffc578']]){
glow(x,565,w,205,col+'41');
for(let i=0;i<55;i++){
const d=rnd(),t=489+262*d,u=x+(x-774)*d*.08+(rnd()-.5)*w*1.36;
box(u,t,(.15+rnd())*w*.54,.5+rnd()*2,col+choose(['1b','32','14','29']),1.1)
}
}
for(let i=0;i<1650;i++){
let y=456+rnd()*365;box(rnd()*W,y,rnd()*(y-414)*.079+.6,rnd()*1.3+.4,choose(['#0b153340','#e3e3f519','#d6e8ff30','#1013312a']))
}
for(const x of [71,330,450,720,956,1267,1463]){
let u=x+(x-780)*.37,b=x<780?535:570;
poly([x-2,b,x+2,b,u+5,820,u-5,820],'#e0ecf55b')
}
for(let j=0;j<2;j++){
const d=705+j*63;
for(let i=-1;i<12;i++){
let x=i*157+(j?33:0);line([x,d,x+100,d],'#07183623',10);
line([x,d+3,x+95,d+3],'#b0c7dc16',2)
}
}
function drift(x,y,w,t){
oval(x,y+4,w,t*.68,'#29365d70');
oval(x,y,w,t*.66,'#b1bee1');oval(x-w*.17,y-t*.36,w*.77,t*.75,'#d7e5ff');oval(x+w*.35,y-t*.2,w*.58,t*.53,'#e0ebff');
oval(x-w*.26,y-t*.53,w*.54,t*.33,'#f3fcff');
}
for(let j=0;j<27;j++)drift(-15+j*32,450+rnd()*7,25+rnd()*32,3+rnd()*9);
const ink='#19233c',graph='#202b45',lilac='#60739a';
for(const x of [210,596]){
box(x-41,233,82,253,'#17243a');box(x-37,241,61,243,h(x-39,64,'#697995','#a8b7ce','#76839e'));
box(x-36,243,2,236,'#c6daed');box(x+21,244,4,236,'#40516d');box(x+26,255,13,214,'#303a54');
for(let y=277;y<486;y+=36)line([x-36,y,x+22,y],'#29374c40',1);
box(x-42,255,84,38,v(255,38,'#11223e97','#13203800'));
}
poly([16,214,780,214,731,278,69,278],v(213,68,'#334463','#666984','#a1a1b7'));
for(let j=1;j<25;j++){let x=16+j*31;line([x,217,398+(x-398)*.866,276],'#1629426e',1)}
for(let j=0;j<4;j++)line([25+j*13,226+j*15,770-j*12,226+j*15],'#141f3d57',1);
line([68,278,731,278],ink,5);line([69,275,731,275],'#d7e4f7',2);
for(let x of [108,303,505,696]){
poly([x-19,242,x+17,242,x+14,248,x-15,248],'#e0ebf9');
box(x-13,243,25,4,'#ffffe9');glow(x,245,80,30,'#fffcdd93');
poly([x-14,249,x+14,249,x+116,526,x-98,526],v(247,277,'#fff9d941','#fffeca0a'));
glow(x,289,84,88,'#ffeac12b')
}
box(14,150,765,75,'#111a31',10);
box(12,146,768,74,v(148,72,'#3b4660','#19243e','#101c38'),11);
box(13,157,766,3,'#7f92b36a');box(16,217,758,2,'#7087b150');
for(let x=45;x<780;x+=64)box(x,156,1,60,'#0b183598');
const fascia=(x,y,w,t)=>{
box(x,y+4,w,t,'#111c33',2);box(x,y,w,t,v(y,t,'#e8ff87','#a7db24','#56ae16'),2);
box(x,y+2,w,2,'#dcff9d');box(x,y+t-3,w,3,'#35921c');
glow(x+w*.5,y+t,w*.64,t*1.42,'#55df2057')
};
fascia(12,180,244,23);fascia(541,180,239,23);
function roofSnow(x,y,w){
box(x,y-3,w,11,v(y-3,11,'#f5faff','#b5cbe6'),5);
for(let i=7;i<w-30;){let s=10+rnd()*35;
oval(x+i+s*.65,y+1,s*.63,3+rnd()*6,'#deeaff');
if(rnd()<.36)poly([x+i,y+4,x+i+5,y+4,x+i+2,y+9+rnd()*12],'#c1d5eb');
i+=s*.91
}
}
roofSnow(12,146,768);
glow(325,181,78,61,'#fe353463');logo(325,181,33);
glow(445,181,115,41,'#cad7ff33');
c.save();c.translate(442,183);c.scale(1.13,1);txt('IRBIS',0,2,47,'#041026','900');txt('IRBIS',0,-1,47,'#f3f9ff','900');c.restore();
for(let i=0;i<6;i++)wire(20+i*125,222,125,11,11);
function island(x,number){
const base=(a)=>a.map((v,i)=>i%2?v:x+v);
oval(x,522,156,15,'#15233d5c');
poly(base([-95,478,95,478,137,509,137,521,-137,521,-137,509]),'#25334a');
poly(base([-94,477,94,477,137,509,-137,509]),v(478,31,'#798aa2','#a5b2ca'));
box(x-137,509,274,4,'#dce7f1');
for(let i=-125;i<=125;i+=31)poly(base([i,513,i+15,513,i+10,521,i-5,521]),'#f4bb43');
box(x-27,279,54,51,'#1c2943',6);box(x-26,280,52,47,v(280,47,'#3a4b67','#202b40'),6);
box(x-25,322,50,5,'#b6f14a',1);
txt(number,x,302,33,'#f9ffff');
for(const s of [-1,1]){
let b=x+s*88;
box(b-5,452,11,49,h(b-5,11,'#895527','#fff6a4','#d79437'),4);
box(b-5,461,11,8,ink);box(b-5,477,11,8,ink);oval(b,501,9,3,graph);oval(b,453,5,2,'#fafffa')
}
box(x-61,487,122,24,ink,4);box(x-59,490,118,15,'#445069',3);
box(x-55,341,110,153,ink,7);
box(x-50,345,100,145,h(x-50,100,'#b7cde0','#f4f3ec','#bbcbdb'),4);
box(x-57,338,114,13,ink,4);box(x-55,341,110,5,'#a8dd38',2);
box(x-33,354,66,54,graph,3);box(x-29,358,58,18,'#b2d7d4',2);
txt('00.00',x-3,367,14,'#263849');txt('л',x+20,367,10,'#263849');
for(let j=0;j<3;j++)for(let k=0;k<2;k++)box(x-22+j*11,382+k*8,7,5,k?'#6c7f95':'#aec0d2',1);
box(x+13,381,12,17,'#485a75',2);box(x+15,383,8,5,'#baeff2');box(x+17,392,4,2,'#9bfe5f');
for(let i=0;i<3;i++){let u=x-23+i*23;box(u-11,413,22,17,['#659031','#205989','#354456'][i],2);txt((gas?['Г','А','З']:['92','95','ДТ'])[i],u,422,11,'white')}
box(x-32,435,64,47,'#f6fcfb',2);
if(art.irbis&&art.irbis.width)c.drawImage(art.irbis,x-28,449,56,18);
for(const s of [-1,1]){
let b=x+s*42;
box(b-7,357,14,106,ink,4);box(b-3,366,6,63,'#40536a',3);
line([x+s*48,402,x+s*47,426,x+s*39,433],'#182538',6);
line([x+s*48,410,x+s*46,424,x+s*41,428],s>0?'#f35240':'#7add33',6);
oval(x+s*38,433,4,4,graph)
}
drift(x-104,506,17,3);drift(x+104,505,19,4)
}
island(210,'1');island(596,'2');
if(gas){
box(925,334,387,155,graph,5);box(938,372,361,104,'#9cb9ca');
box(930,353,377,6,'#aeeb47');box(976,376,284,88,'#304467');
txt(branch.type+'   IRBIS',1118,421,38,'#fff');
wire(936,359,365,10,24);
}else{
poly([802,489,1524,489,1567,528,767,528],v(489,40,'#8a8ca5','#c6bdba'));
box(773,524,791,7,'#3f4b65');box(784,522,777,3,'#ecddcc');
box(801,262,717,239,'#14223b',4);
box(797,262,716,234,v(262,237,'#58617b','#3c4259','#25314b'),3);
for(let i=803;i<1510;i+=37)box(i,264,1,230,'#0e182d');
box(824,331,659,146,'#16263d');
box(835,337,636,133,v(337,133,'#6e3c36','#ffb467','#ffd88e','#e59353'));
poly([836,337,1475,337,1455,357,862,357],'#844934');
for(let i=839;i<1473;i+=18)line([i,337,i+4,357],'#321b328c',2);
for(let i=844;i<1460;i+=57){
box(i,338,2,23,'#402535');
poly([i-3,354,i+4,354,i+10,361,i-9,361],'#552f36');
oval(i,361,6,2,'#ffffb9');glow(i,364,31,34,'#fff686b5')
}
function rack(x,y,w,b){
box(x,y,w,b,'#823d2d',2);
for(let k=0;k<4;k++){
let t=y+3+k*b/4;
box(x+3,t,w-6,b/4-3,v(t,b/4,'#602733','#f3ab53'));
for(let p=x+4;p<x+w-7;p+=7){
const l=7+rnd()*6;
box(p,t+b/4-l-3,5,l,choose(['#fbe089','#942f3b','#f2ca5d','#b24a1f','#ffe5b6','#b7934e','#617f68']),1);
box(p,t+b/4-l+1,5,2,'#fff8cd87')
}
box(x+2,t+b/4-4,w-4,2,'#ffec9f')
}
}
rack(846,379,62,87);rack(912,379,77,87);rack(997,379,42,87);
rack(1202,383,51,82);rack(1405,378,54,85);
box(1252,379,145,67,'#784335');
for(let i=0;i<15;i++)box(1258+i*9,379,2,63,'#9b6036');
box(1260,386,76,44,'#522e2a',3);box(1264,390,68,35,v(390,35,'#9b5736','#d8874b'));
for(let j=0;j<2;j++){
const y=405+j*16;
for(let i=0;i<4;i++){let x=1273+i*16;oval(x,y-3,7,4,'#ea9331');oval(x,y-5,6,2,'#ffdc7f')}
box(1264,y,68,2,'#ffe9ae')
}
box(1343,393,40,36,'#663931',2);box(1347,400,32,22,'#251d2c');
for(let j=0;j<3;j++){box(1347+11*j,387,8,7,'#fff3c8');box(1349+10*j,415,7,7,'#ffead9')}
box(1249,426,149,43,v(426,44,'#73342a','#d68641','#8e4126'));box(1246,425,158,5,'#ffce87');
box(1270,361,57,16,'#422a2c',2);txt('КОФЕ',1299,370,11,'#ffebc1');
for(let x of [1264,1377]){
box(x-2,444,4,26,'#46252b');box(x-10,440,20,6,'#642f34',2);box(x-8,439,16,2,'#ffca73')
}
box(835,336,636,134,v(337,133,'#271d3e45','#ffda7a08','#fa925429','#5e355a87'));
for(const x of [894,921,1038,1285,1397,1463])poly([x,339,x+13,339,x-43,470,x-56,470],'#fff4cd20');
for(const x of [836,908,982,1050,1203,1257,1336,1400,1469]){
box(x-4,335,8,142,'#2d2534');box(x-3,337,1,135,'#ffcc7c86')
}
box(828,469,651,28,'#724337');
for(let i=0;i<3;i++)box(829,471+i*9,646,7,v(471+i*9,7,'#c4824e','#925232'));
box(1042,303,166,209,ink);
box(1050,326,150,185,v(326,188,'#302332','#f19648','#ffe1a0','#f4ac52','#c57740'));
glow(1125,420,104,121,'#fff3b997');
poly([1050,463,1200,463,1200,505,1050,505],v(463,42,'#e49845','#fee3b2'));
for(let i=1056;i<1200;i+=23)line([i,463,1125+(i-1125)*1.24,505],'#c17e4790',1);
for(let t=468;t<505;t+=12)box(1050,t,149,1,'#da9e5d');
for(let i=0;i<3;i++){
let x=1061+i*48;
box(x,351,26,4,'#ffffd3',1);glow(x+12,355,30,18,'#fff5b4c7')
}
rack(1060,388,36,72);rack(1151,389,39,70);
box(1099,382,50,79,v(382,77,'#8d4e35','#fdc560'));
box(1100,410,48,3,'#614033');box(1100,438,48,2,'#614033');
box(1104,386,14,24,'#dfa04a');box(1132,386,13,24,'#693339');
box(1050,340,150,162,v(342,166,'#6874a547','#ffcb6b32','#e9c2a277'));
for(let i of [1092,1167])poly([i,346,i+16,346,i-31,496,i-46,496],'#fffae639');
for(let x of [1049,1070,1125,1180,1200]){
box(x-3,338,6,171,'#2b2c3b');box(x-2,339,1,164,'#c4b099')
}
box(1047,367,151,5,'#28283c');box(1049,499,152,8,'#2d3042');
for(let x of [1116,1133]){
box(x-2,422,5,33,'#683b27',2);box(x-1,423,2,30,'#fffcdd');
oval(x+(x<1125?-13:13),410,5,5,'#ffda5c');oval(x+(x<1125?-13:13),410,2,2,'#fff')
}
for(const x of [1035,1201]){
box(x,324,15,194,h(x,15,'#252742','#617087','#212b47'));
box(x+1,347,2,151,'#91a7bc')
}
poly([1035,508,1216,508,1226,520,1024,520],'#bf986e');poly([1051,507,1199,507,1207,520,1041,520],'#4e4045');
for(let y=510;y<520;y+=3)line([1053,y,1196,y],'#916450');
poly([1076,524,1174,524,1281,685,994,685],v(524,162,'#ffb8543e','#ffca7200'));
glow(1125,529,120,56,'#ffbb6e8e');
box(789,253,735,69,'#131d33',6);
box(790,253,733,60,v(254,61,'#45516d','#23314a','#1a263e'),5);
for(let i=834;i<1520;i+=46)box(i,256,1,58,'#101d35');
fascia(786,311,739,17);
roofSnow(788,253,738);
glow(950,283,91,36,'#ffd57b30');
txt('маркет',939,286,38,'#0a1429');txt('маркет',938,284,38,'#f8f6e8');light(1004,278,6,'#fb363e');
glow(1356,284,112,37,'#ffe3bd3b');
txt('кофе',1358,286,38,'#111a31');txt('кофе',1357,284,38,'#fff5e3');
box(1268,276,24,16,'#fff5dc',4);box(1264,294,32,3,'#fff5dc',2);
line([1291,278,1298,278,1298,285,1291,288],'#fff5dc',3);
line([1276,273,1273,269,1275,265],'#fff5dc',2);line([1284,273,1282,269,1284,265],'#fff5dc',2);
box(1026,225,199,112,'#16203a',4);box(1028,225,195,103,v(225,103,'#485575','#1d2b48','#101f37'),4);
roofSnow(1024,225,202);
logo(1070,267,23);txt('IRBIS',1154,269,34,'#09162d','900');txt('IRBIS',1154,267,34,'#f1f8fe','900');
fascia(1020,310,211,17);
for(let i=0;i<6;i++)wire(800+i*120,328,120,8,12,2);
for(let i=0;i<21;i++){
const a=i/21*tau,x=1125+17*Math.cos(a),y=355+15*Math.sin(a);
oval(x,y,5,5,i%2?'#22563b':'#316048');if(i%3===0)light(x,y,1.9,'#ffca59')
}
poly([1112,334,1125,338,1138,334,1138,345,1125,341,1112,345],'#ee2639');
}
function fir(cx,floor,S){
c.save();c.translate(cx,floor);c.scale(S,S);
oval(0,0,96,13,'#19254398');box(-12,-55,24,53,'#432b36');
box(-26,-23,52,22,'#902337',5);box(-27,-24,54,5,'#fac06a');
const tier=(b,w,t,k)=>{
const branch=(l,fill,off)=>{
const a=[0,b-t+off,-w*l*.5,b-t*.3+off,-w*l,b+off];
for(let i=0;i<=10;i++){
let x=(-1+i*.2)*w*l,d=Math.abs(x/w);
a.push(x+w*.08,b+off+10*(1-d)-rnd()*6-4,x+w*.08,b+off+12*(1-d)+rnd()*6)
}
a.push(w*l,b+off,w*l*.5,b-t*.33+off);poly(a,fill)
};
branch(1,'#0b2d3e',0);
branch(.98,h(-w,w*2,'#123854','#114745','#176153','#0e3542'),-6);
branch(.86,v(b-t,t,'#c1deff','#739fc1','#d8e7ef'),-16);
branch(.68,'#255454',-30);
for(let i=-3;i<=3;i++){
let x=w*i*.24;
poly([x*.71,b-46,x-10,b-12,x+1,b-17,x+5,b-10,x+12,b-14],'#155445');
if(i%2!==0)line([x*.72,b-32,x-8,b-15,x+2,b-19],'#a2bdd6',2)
}
wire(-w*.86,b-23,w*1.72,21,Math.round(w*.16)+4);
for(let i=0;i<4;i++){
let x=w*(i*.4-.61)+(rnd()-.5)*8,y=b-21+rnd()*8;
oval(x,y+1,5.7,6,'#0d2f3d');oval(x,y,5,5,choose(['#f33443','#f2b93f','#ff6b46','#32acb0']));oval(x-1,y-2,1.7,1.7,'#fff6ca')
}
};
for(let k=0;k<5;k++)tier(-29-39*k,88-13*k,95-4*k,k);
poly([0,-292,-25,-210,0,-227,26,-210],'#16464a');
poly([0,-286,-20,-231,-1,-245,20,-229],'#e1f4fc');
wire(-17,-237,34,10,5);
glow(0,-288,57,57,'#ffce52a2');sparkle(0,-288,21,'#ff9b29',5,.5);sparkle(0,-290,18,'#ffe572',5,.46);sparkle(0,-290,10,'#fff6cb',5,.5);
glow(0,-103,102,158,'#ffbb3c20');
drift(-24,0,53,6);drift(43,3,44,6);
c.restore()
}
fir(814,531,1.05);fir(1511,530,.75);
for(let [x,y,w,b] of [[748,531,35,27],[777,534,25,40],[850,536,42,31],[878,539,24,22]]){
const red=x===748||x===850;
box(x,y-b,w,b,red?'#bd253e':'#c28642',2);
box(x-2,y-b,w+4,7,red?'#ec4256':'#ffb74c',1);
box(x+w/2-3,y-b,6,b,red?'#ffcd61':'#a32141');
line([x+w*.5,y-b,x+w*.25,y-b-6,x+w*.26,y-b-2,x+w*.5,y-b,x+w*.78,y-b-6,x+w*.73,y-b-2,x+w*.5,y-b],'#ffc452',2)
}
for(const x of [991,1258]){
box(x-6,476,13,53,h(x-6,13,'#25344a','#93a4b9','#263349'),3);
box(x-6,480,13,6,'#e7473d');box(x-6,490,13,4,'#f56c46');oval(x,529,12,3,ink);
oval(x,476,7,2,'#f6fcff')
}
for(const x of [18,699,937,1330,1431,1550])drift(x,532+rnd()*7,24+rnd()*36,5+rnd()*7);
for(let i=0;i<19;i++){let x=rnd()*W;drift(x,814+rnd()*31,37+rnd()*80,8+rnd()*21)}
for(let i=0;i<180;i++){
const x=rnd()*W,y=530+rnd()*281;
if(rnd()<.18)sparkle(x,y,1.1+rnd()*1.9,'#ffecc18c');
else line([x,y,x+rnd()*9,y],'#d9efff3d',1.25)
}
c.restore()
}
;
const drawPerson = (()=>{
const ink='#19253b',ivory='#fff9eb',red='#ed193f',gray='#727686';
const suits={
guest:['#ffbd27','#d0711a','#ffe16f','#304c70','#173052','#673c31','knit',0],
visitor:['#6556a0','#3e3977','#9189d3','#353849','#20273c','#392a34','cap',2],
woman:['#fa6878','#be385b','#ffac93','#614260','#372b49','#9b462e','pom',1],
pump:[red,'#ad143b','#ff6372','#747584','#4c5165','#5f352a','ear',0],
cashier:[red,'#a81238','#ff6f73','#454858','#222d43','#5c3531','bun',1],
baker:['#fffdf4','#bfd0d9','#ffffff','#c4d2d7','#879fae','#372b32','chef',1],
loader:['#8cc521','#578710','#b4e14b','#4872a0','#2c496d','#493132','lime',0],
oil:['#ff802a','#c13d1d','#ffb54a','#33516a','#23324f','#62352a','hard',0],
mechanic:['#37415a','#1d263c','#59627a','#3e485f','#232c3f','#65372c','dark',2],
clerk:['#c51e36','#811630','#f36063','#3c4254','#272d43','#282636','brim',1],
driver:['#294566','#14294b','#416482','#48617c','#23374b','#6f3a2b','blue',2]
};
const tones=[
['#ffbf86','#dc7751','#ffdab0','#ee825e'],
['#ffce99','#e38464','#ffe0b6','#f88a78'],
['#dc9060','#ad5240','#ffb682','#cf664c']
];
const memo=new Map(),paths=new Map();
function sprite(c,key,top,bottom,paint){
let pic=memo.get(key);
if(!pic){
const w=60*4,h=(bottom-top)*4;
if(typeof OffscreenCanvas==='function')pic=new OffscreenCanvas(w,h);
else if(typeof document!=='undefined'&&typeof document.createElement==='function'){
pic=document.createElement('canvas');pic.width=w;pic.height=h;
}
const g=pic&&pic.getContext&&pic.getContext('2d');
if(!g||typeof g.beginPath!=='function'){paint(c);return}
g.scale(4,4);g.translate(30,-top);g.lineJoin=g.lineCap='round';
paint(g);memo.set(key,pic);
}
c.drawImage(pic,-30,top,60,bottom-top);
}
function pen(c){
function mark(d,f,s,w=1){
let p=paths.get(d);
if(!p){p=new Path2D(d);paths.set(d,p)}
if(f){c.fillStyle=f;c.fill(p)}
if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
}
function dot(x,y,rx,ry,f,s,w=1){
c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
if(f){c.fillStyle=f;c.fill()}
if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
}
function line(x1,y1,x2,y2,f,w){
c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function at(x,y,angle,scale,fn){
c.save();c.translate(x,y);if(angle)c.rotate(angle);if(scale!==1)c.scale(scale,scale);fn();c.restore()
}
function fade(x1,y1,x2,y2,a,b,z){
const g=c.createLinearGradient(x1,y1,x2,y2);
g.addColorStop(0,a);if(z)g.addColorStop(.58,z);g.addColorStop(1,b);return g
}
return {mark,dot,line,box,at,fade}
}
function accents(c,art,dir,P){
const {mark,line,box,at}=P;
function logo(x,y,w,img=art.irbis,bg=true){
const ratio=img===art.chef ? .46 : .33,h=w*ratio;
at(x,y,0,1,()=>{
if(dir<0)c.scale(-1,1);
if(bg)line(-w*.5,0,w*.5,0,'#fffcf4',h+1.6);
if(img&&img.width&&img.complete!==false)c.drawImage(img,-w/2,-h/2,w,h)
})
}
function name(x,y,len,upright=false){
at(x,y,upright?-Math.PI/2:0,len/20,()=>{
if(dir<0)c.scale(upright?1:-1,upright?-1:1);
box(-10,-2.36,1.35,4.72,ivory);
mark('M-7.5 2.36V-2.36H-5.1Q-2.6-2.26-3.1-.1L-4 .58L-2.7 2.36H-4.4L-5.5 .75H-6.1V2.36ZM-6.1-.32H-5.1Q-4.1-.8-5.1-1.28H-6.1ZM-2.15-2.36H.45Q2.45-2.36 2.05-.72L1.56-.15Q2.45.25 2.15 1.24Q1.95 2.36.5 2.36H-2.15ZM-.75-1.33V-.5H.25Q1.25-.88.25-1.33ZM-.75.42V1.25H.4Q1.32.81.4.42Z',ivory);
box(3.1,-2.36,1.35,4.72,ivory);
mark('M9-1.65Q7.48-2.25 6.65-1.53Q5.65-.36 7.72.05Q9.85.54 8.7 1.53Q7.65 2.25 6.06 1.53',null,ivory,1.29)
})
}
return {logo,name}
}
function yoke(c,P){
const {mark,box,line}=P;
c.save();
c.clip(new Path2D('M-15-56L-17-66L-7-72H8L15-67L16-57Z'));
box(-17,-72,35,16,'#c7c1bc');
for(let i=0;i<6;i++){
let x=i*6-16;
for(let j=0;j<3;j++){
box(x+((i+j)%3)-1,-69+4*j,2.4,1.6,(i+j)%3===1?'#575a68':'#a3999c');
line(x-1,-65+j*4,x+2,-66+j*4,(i+j)%3?'#ece7d9':'#b95d64',.84)
}
}
mark('M-16-60Q0-58 17-61V-57Q0-54-16-57Z','#626474');
c.restore()
}
function torso(c,art,role,dir){
const P=pen(c),{mark,dot,line,box,at,fade}=P;
const {logo,name}=accents(c,art,dir,P);
const [base,dark,hi,pants,shade,hair,hat,t]=suits[role];
const pump=role==='pump',operator=role==='cashier',cook=role==='baker',packer=role==='loader',guest=role==='guest',scarf=guest||role==='woman',office=role==='clerk';
const thin=operator||cook||office;
const coat=thin?'M-12-66Q-8-72 0-72Q9-72 14-67L13-52L15-37Q1-33-14-36L-12-49Z':'M-14-67Q-11-71 0-72Q13-72 15-65L17-38Q16-33 10-33Q-1-31-15-34Q-18-35-16-40Z';
if(!thin&&hat!=='lime')mark('M-12-63Q-23-73-14-78Q-5-81 4-77L10-69Z',dark,ink,1.35);
mark(coat,fade(-15,-54,15,-58,dark,base,base),ink,1.36);
c.save(); c.clip(new Path2D(coat));
mark('M-13-68Q-13-50-8-41Q-5-36 17-40L18-30H-18V-70Z','#18244025');
mark('M-10-66Q-2-70 14-65L16-56Q7-64-10-66',hi);
if(guest||scarf||packer||hat==='cap'||office){
for(let i=0;i<4;i++){
at(0,-39-i*7.1,0,1,()=>{
mark('M-19-3Q-3 3 19-2',null,dark,1.05);
mark('M-11-1Q-7 .5-2 .68M6 .62L13-.25',null,hi,.72)
})
}
mark('M-14-40L-9-47M15-42L12-46',null,shade,1.85);
mark('M-13-40L-8-47',null,hi,.68)
}
if(pump||operator){
if(pump)yoke(c,P);
else mark('M-15-46V-68L-11-69L-12-34H-15Z','#98979d');
name(-6,-46,16.3,true);
logo(9.8,-54.4,6.35);
box(-8.8,-56.15,7.8,1.15,ivory);
box(-8.8,-54.36,6,.83,'#ffdfd3');
if(pump){
mark('M-19-37Q0-34 18-38',null,'#676b78',2.24);
line(12,-41,12,-47,dark,1.23)
}
}
if(cook){
mark('M-7-69L-2-59L-3-31',null,'#8eac96',.83);
for(let i=0;i<4;i++)dot(-6,-56+i*5.25,.84,.84,'#779252');
logo(7.7,-57,8.48,art.chef,false)
}else if(packer){
logo(9.7,-56,9.3,art.chef,false)
}else if(hat==='hard'){
box(-18,-53,37,8.5,shade);
box(-11,-71,4,36,ivory);box(8,-71,4,36,ivory);
box(-18,-51,37,3.8,'#e4f9e3');logo(-4,-59,7)
}else if(hat==='dark'||hat==='blue'){
box(-18,-65,36,7.4,hat==='dark'?red:'#365a78');
line(-9,-54,-2,-54,hi,1.4);
mark('M-9-52V-46L-6-44L-2-46V-52',null,shade,1);
logo(9,-57,8)
}else if(office)logo(8.5,-57,6.2);
if(!cook){
const stop=operator?-60:-34;
line(3,-70,3,stop,operator?dark:shade,pump?2.36:1.55);
line(4,-66,4,stop,hi,.62);
if(!operator)line(3,-62,3,-58,'#afc6ce',1.25)
}
c.restore();
mark('M-3-79H7V-69L3-65L-3-69Z',tones[t][1]);
if(operator||cook||office){
mark('M-9-70L-3-73L3-66L-4-62ZM7-73L13-69L9-63L3-66Z',cook?'#eff4ee':base,cook?'#9eb6b4':dark,1);
dot(3,-62,.8,.8,ivory)
}else if(scarf||role==='visitor'){
const f=guest?'#02878a':scarf?'#ffdeab':'#cf6155';
const q=guest?'#065673':scarf?'#bf6763':'#872e48';
const h=guest?'#63dfce':scarf?'#fff5cd':'#ffa880';
mark('M-7-66L-1-64Q-6-51-12-50L-16-56Q-10-57-7-66Z',f,q);
mark('M-12-58L-9-53M-10-60L-7-55',null,h,1.5);
mark('M-14-76Q-5-71 13-75Q18-73 14-68Q3-63-13-68Q-18-70-14-76Z',f,q,1.25);
mark('M-12-73Q-4-69 11-72',null,h,1.26)
}else{
mark('M-13-71L-10-75L3-69L12-74L15-69L5-64L-11-66Z',base,dark,1.4);
mark('M-11-71L1-66M8-68L12-70',null,hi,1)
}
}
function portrait(c,art,role,dir,blink,talking){
const [base,dark,hi,pants,shade,hair,hat,t]=suits[role];
const [skin,cheek,lit,blush]=tones[t],P=pen(c);
const {mark,line,box,dot,at,fade}=P,{logo,name}=accents(c,art,dir,P);
const lady=t===1,visual=hat==='knit'||hat==='pom',beard=['lime','blue','ear','hard'].includes(hat),braid=hat==='bun'||hat==='brim';
const lock=hat==='pom'?'#d47540':lady?'#99533d':'#935338';
if(lady&&hat!=='chef'){
dot(-13,-90,8,9,hair,ink);
mark('M-16-92Q-15-82-23-76Q-14-72-9-75L-2-88Z',hair,ink);
mark('M-15-89Q-13-81-18-78',null,lock,1.9)
}
if(braid){dot(-9,-107,8.4,8.7,hair,ink,1.2);mark('M-15-108Q-15-113-9-113',null,lock,1.85);line(-15,-102,-8,-101,red,2)}
dot(0,-91,17.45,lady?19.9:18,hair,ink,1.45);
mark('M-9-86Q-12-103-1-103L10-102Q16-101 16-92L17-88Q19-75 7-74Q-5-73-9-81Z',fade(-9,-96,17,-83,cheek,skin,lit),hair,1.1);
dot(-9.8,-86,4.35,4.9,skin,hair,.96);
mark('M-12-86Q-10-89-8-85L-9-84',null,cheek,1.6);
if(lady)dot(-10.2,-82.25,1.3,1.4,ivory,'#a95f35',.46);
mark('M-14-96Q-14-107 2-107Q14-107 17-97Q9-94 4-100Q0-95-5-95L-7-85L-10-90Z',hair);
mark('M-12-96Q-10-103-1-104M5-103Q10-98 14-99',null,lock,1.42);
if(hat==='bun'||hat==='brim'){
mark('M-13-96Q-8-111 9-104Q7-94-5-94L-8-86L-11-89Z',hair);
mark('M-11-98Q-7-104 1-104M-7-98Q-1-99 1-101',null,lock,1.45)
}
if(beard||hat==='dark'){
mark('M-7-90Q-6-82 1-82L5-83Q11-85 16-82L17-86Q20-76 9-73Q-4-72-7-80Z',hair);
mark('M-4-81L-1-78M-1-80L3-76',null,lock,1.03)
}
for(const [xx,yy,s] of [[1,-89,1],[12.5,-89,.83]]){
at(xx,yy,0,s,()=>{
dot(-.8,4.75,2.52,1.53,blush);
if(blink){
mark('M-2.55 .19Q.54 2.5 2.59 .19',null,hair,1.14);
}else{
dot(.22,.2,2.88,3.54,'#fff7e2');
dot(1.05,.05,2.16,3.13,'#212135');
dot(1.7,-1.34,.81,.9,'#fff');
}
mark('M-3.05-5.45Q-.56-7.15 2.92-5.84',null,hair,lady?1.26:1.75);
if(lady&&!blink)mark('M-4-2.85L-2.65-2.15Q-.32-4.25 2.53-2.31',null,hair,1.26)
})
}
mark('M7-89L9-85L6.5-84.75',null,cheek,1.36);
mark('M3-81Q8-79 13-81Q9-73.7 3-81Z',beard?'#5d332a':'#9a4040',beard?'#371e29':'#8c352d',.58);
mark('M4-81Q8-79.48 12-81Q8.5-77.7 4-81',ivory);
if(talking){
dot(8.7,-79.55,3.24,2.47,'#711f35');
dot(8.85,-78.18,1.95,.86,'#e8797a')
}
if(hat==='cap'||hat==='brim'){
mark('M-8-90H-3Q1-92 5-91L5-87Q1-82-3-87L-3-90M5-90H9Q13-92 16-90Q17-84 12-85Q9-85 9-90',null,ink,1.08)
}
if(visual||hat==='cap'){
const f=hat==='knit'?'#06b5ac':hat==='pom'?'#ffe9bd':'#4a4489',q=hat==='knit'?'#00627a':hat==='pom'?'#c87669':'#2e2f5c',h=hat==='knit'?'#80ecdf':hat==='pom'?'#fffbd9':'#9383d0';
if(hat!=='cap')dot(-4,-114,4.65,4.15,h,q,1.23);
mark('M-17-97Q-20-112-6-113Q11-116 16-100L15-96Z',fade(-18,-110,16,-100,q,f,f),ink,1.14);
mark('M-11-101Q-11-109-8-110M-6-100Q-6-110-4-111M0-102Q-.67-108-1-111M6-102L4-110',null,h,1.1);
mark('M-17-102Q-7-104 16-103L18-97Q-4-98-18-93Q-21-99-17-102Z',f,ink,1.35);
mark('M-16-96Q-8-99 16-99',null,h,1.36);
box(-8,-102,4.8,5.55,hat==='knit'?'#ffbf43':red);line(-7,-100,-4.5,-100,ivory,1)
}else if(hat==='chef'){
mark('M-15-95Q-22-93-21-102Q-22-113-12-112Q-4-122 5-114Q19-117 21-108Q22-101 16-99L16-96Z',fade(-17,-98,11,-112,'#bdcfda','#fff','#f8fbf8'),ink,1.1);
mark('M-16-102Q1-105 17-102L17-96Q1-99-16-95Z','#f4f9fa','#7e979d');
mark('M-10-101H3',null,'#b3c5ca',1)
}else if(hat==='hard'){
mark('M-18-97Q-20-111-6-114L-6-116L6-116V-114Q16-111 17-99L23-99L22-96Q0-98-19-93Z',fade(-16,-112,12,-99,'#fc9421','#ffbc29','#ffed95'),ink,1.36);
mark('M-17-98L15-101M-6-113L-5-102',null,'#e28b1c',1.45);
mark('M-2-113V-103',null,'#fff4c2',1.5)
}else if(hat!=='bun'){
const f=hat==='lime'?'#81bd15':hat==='ear'||hat==='brim'?red:base,h=hat==='lime'?'#d5e844':hi,q=hat==='lime'?'#315720':dark;
if(hat==='ear'){
mark('M-18-99H-8L-6-91L-8-80Q-14-77-17-83Z',f,ink);
mark('M-8-94L-8-79L-4-73',null,gray,2);
dot(-12,-88,2.65,2.65,ivory);dot(-11.5,-87.5,1.56,1.53,red)
}
mark('M-17-96Q-19-114-5-114Q14-117 17-100L16-97L-15-94Z',fade(-17,-110,16,-101,q,f,f),ink,1.29);
mark('M-2-113Q-7-111-7-98M-15-98L-9-99',null,h,1.16);
mark('M-6-98Q7-101 21-99Q27-96 20-95Q4-98-7-95Z',f,ink,1.07);
if(hat==='lime')logo(6,-105,12,art.chef,false);
else name(6,-105,hat==='ear'?15:12)
}
}
function drawPerson(c,art,role,x,y,dir,phase,pose='',amount=0){
if(!suits[role])role='visitor';
dir=dir<0?-1:1;
phase=phase||0;
art=art||{};
const [base,dark,hi,pants,shade,hair,hat,t]=suits[role],P=pen(c);
const {mark,dot,line,box,at}=P;
const walk=pose==='walk'||pose==='carryWalk',carry=pose==='carry'||pose==='carryWalk',wave=pose==='wave';
const step=Math.sin(phase),lift=Math.cos(phase),swing=walk?step:0;
const bob=walk?-Math.abs(lift)*2.12:.72*step,hip=walk?1.12*lift:0;
const pump=role==='pump',operator=role==='cashier',skin=tones[t][0];
const glove=role==='guest'?'#066a75':pump||role==='oil'||role==='mechanic'||role==='driver'||role==='woman'?'#2b3850':null;
const id=role+dir;
const passing=pose==='place'||pose==='give'||pose==='serve'||pose==='receive';
const motion=carry||passing;
const blink=Math.cos(.534*phase+role.length*1.35)>.9988;
const talking=(pose==='speak'||wave)&&Math.sin(phase*2.58)>.06;
c.save();c.translate(x,y);c.scale(dir,1);
c.lineJoin=c.lineCap='round';
function leg(side){
const far=side>0,plant=walk?Math.max(0,lift*side):0;
const hipX=7*side+hip,hipY=-37+bob;
const x1=8.1*side+side*swing*14,y1=-6-plant*6-(far?1.6:0);
const kx=(hipX+x1)/2+1.4+plant*5,ky=(hipY+y1)/2-plant*2;
function stroke(color,size){
c.strokeStyle=color;c.lineWidth=size;c.beginPath();c.moveTo(hipX,hipY);c.lineTo(kx,ky);c.lineTo(x1,y1);c.stroke()
}
stroke(ink,13);stroke(shade,11.06);
line(hipX+1.21,hipY,kx+1,ky,far?shade:pants,8.35);
line(kx+.85,ky,x1+1.18,y1,far?shade:pants,7.85);
if(pump&&!far){
line(hipX-3.85,hipY,kx-3.85,ky,red,.94);line(kx-3.85,ky,x1-3.85,y1,red,1.08);
at((kx+x1)*.5,(ky+y1)*.5,-Math.atan2(x1-kx,y1-ky),1,()=>accents(c,art,dir,P).name(0,0,10.75,true))
}
line(kx-2.85,ky+.12,kx+2.25,ky-.58,'#dae9fa55',.93);
at(x1,y1,.34*plant,1,()=>{
mark('M-6-4L4-4L6-2Q12-2 12 4Q6 6-6 5Z',hat==='knit'?'#784336':'#343543',ink,1.2);
mark('M-5 3.8L10 3.8',null,hat==='knit'||hat==='pom'?'#eaa866':'#75839a',1.8);
line(3,-2,6,-.5,'#dfbea2',.9)
})
}
function arm(side){
const far=side>0,A=14*side+hip,B=-63+bob;
let hx=19*side+swing*side*-14+hip+.87*side*step,hy=-37+Math.abs(swing)*4.8+bob;
let reach=0;
const feeding=pose==='eat'&&!far;
if(carry){hx=27+side*7;hy=-53;reach=1}
else if(pose==='place'&&far){
reach=1;hx=14+34*amount;hy=-49-11*amount-Math.sin(amount*Math.PI)*10
}else if(passing){
reach=Math.max(0,Math.min(1,amount));
const handoff=pose==='receive'||pose==='serve';
hx+=((far?49:25)-hx)*reach;
hy+=((handoff?(pose==='serve'?-43:-102):(far?-58:-56))-hy)*reach;
if(pose==='receive'&&amount>1){
hx+=(27+side*7-hx)*(amount-1);hy+=(-53-hy)*(amount-1)
}
}else if(pose==='fuel'){
hx=far?43:30;hy=far?-44:-47;reach=1
}else if(feeding){
hx=13;hy=-78;reach=1
}else if(wave&&far){
hx=30+Math.sin(phase*2.35)*5.5;hy=-91+bob+step;reach=1
}
const ex=wave&&far?26+step*1.6:feeding?-8:(A+hx)*.5+side*(4.3-reach*3.2)-3*reach;
const ey=wave&&far?-73+bob:feeding?-47:(B+hy)*.5+(reach*7.9);
const plain=hat==='lime'||hat==='brim';
const sleeve=plain?'#f4f3ec':base,under=plain?'#afc8cf':dark;
const radius=operator||hat==='brim'?8.1:10.4;
function sleevePath(f,width){
c.beginPath();c.lineWidth=width;c.strokeStyle=f;c.moveTo(A,B);c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke()
}
sleevePath(ink,radius+2.0);
sleevePath(under,radius);
if(!far||reach>.67){
line(A+.86,B,ex+.86,ey-.52,sleeve,radius-1.6);
line(ex+.86,ey-.52,hx+.86,hy-.5,sleeve,radius-1.6)
}
if(operator||pump){
const ux=A+(ex-A)*.5,uy=B+(ey-B)*.5;
line(A,B,ux,uy,'#afa8ab',radius-.94);
line(A-2,B-2,A,B-1,'#686979',1.8);
line(ux-2,uy,ux-.35,uy+1.1,'#eee4d9',2);
line(ux+.75,uy-3,ux+2.75,uy-1.8,'#a84554',1.04);
if(pump)line(ex,ey,hx*.22+ex*.78,hy*.22+ey*.78,'#696b79',radius-.36)
}
const dx=hx-ex,dy=hy-ey;
at(hx,hy,Math.atan2(dy,dx),1,()=>{
line(-5.4,-3.95,-5.4,3.95,pump?gray:under,2.95);
line(-4.3,-3,-4.3,3,pump?'#c1c6c3':plain?'#fff':hi,1.06);
const palm=glove||skin,stroke=glove?ink:'#ad5a43';
if(motion&&(carry||reach>.7)){
c.rotate(-Math.atan2(dy,dx));
mark('M-5-2Q-3-4 0-3L4-3Q7-3 6-.35Q6 2 0 3L-4 3Z',palm,stroke,.94);
line(-3,-.48,-1,-4.57,stroke,3.14);line(-3,-.48,-1,-4.47,palm,2.13);
line(5,.12,2,.61,stroke,.64);
return
}
if(wave&&far){
dot(0,0,5.63,4.23,palm,stroke,.92);
for(let i=0;i<3;i++){
const n=(i-1)*2.56;
line(.38,n,7-Math.abs(n)*.42,n*1.26,stroke,3.13);line(.12,n,6.52-Math.abs(n)*.48,n*1.26,palm,2.28)
}
}else{
mark('M-4.5-3.5Q-1.4-4.65 3-3.6Q5-3.4 4.77.1Q5 4 2.15 4L-4.5 3.5Z',palm,stroke,1);
if(!glove){line(4.5,1.3,2,1.3,stroke,.57);line(4.26,-.95,2,-.95,stroke,.57)}
}
line(-2,-2.36,.38,-4.6,stroke,3.89);line(-2,-2.24,.38,-4.45,palm,2.64);
line(-2.95,-1.92,-.22,-3.67,glove?'#d4f4ff65':'#ffe6c4',.9)
})
}
leg(1);leg(-1);
if(!motion&&pose!=='fuel')arm(1);
c.save();c.translate(hip,bob);sprite(c,id+'T',-83,-26,g=>torso(g,art,role,dir));c.restore();
if(motion||pose==='fuel')arm(1);
if(pose!=='eat'&&pose!=='receive')arm(-1);
c.save();
c.translate(hip+(walk ? .54*swing : .18*lift),-75+bob);
c.rotate(walk ? .024*swing : wave ? -.072+.036*lift : .024*lift);
c.translate(0,75);
sprite(c,id+'H'+Number(blink)+Number(talking),-121,-66,g=>portrait(g,art,role,dir,blink,talking));
c.restore();
if(pose==='eat'||pose==='receive')arm(-1);
c.restore()
}
return drawPerson;
})();
;
function cafePaint(c,art){
c.save(); c.lineJoin='round'; c.lineCap='round';
let seed=910257;
const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
const grad=(x,y,w,h,...a)=>{const g=c.createLinearGradient(x,y,x+w,y+h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const v=(y,h,...a)=>grad(0,y,0,h,...a),u=(x,w,...a)=>grad(x,0,w,0,...a);
const rect=(x,y,w,h,f,r=0)=>{c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const shape=(pts,f)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const line=(x,y,X,Y,f,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()};
const oval=(x,y,rx,ry,f)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill()};
const dot=(x,y,r,f)=>oval(x,y,r,r,f);
const text=(s,x,y,n,f,heavy=700)=>{c.font=heavy+' '+n+'px Ropa,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y)};
const glow=(x,y,rx,ry,f)=>{c.save();c.translate(x,y);c.scale(rx,ry);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,'#00000000');rect(-1,-1,2,2,g);c.restore()};
const ink='#222831', gold='#ffd797', light='#fff1cb',steel='#a5a9ac';
const bulb=(x,y,r=3.1)=>{glow(x,y,r*5,r*5,'#ffb637ad');dot(x,y,r+1,'#ffba49b8');dot(x,y,r*.84,'#fffada')};
const star=(x,y,r,col)=>{const q=[];for(let i=0;i<10;i++){let a=Math.PI*(i/5-.5),k=i%2?r*.48:r;q.push(x+k*Math.cos(a),y+k*Math.sin(a))}shape(q,col)};
const ribbon=(x,y,w,h,n)=>{let a=x,b=y;for(let i=1;i<=n;i++){let X=x+w*i/n,Y=y+h*Math.sin(Math.PI*i/n);line(a,b,X,Y,'#303039',2);line(X,Y,X,Y+6,'#37313a',2.4);bulb(X,Y+9,3.8);a=X;b=Y}};
function slats(x,y,w,h,step=12){
rect(x,y,w,h,'#50362f');
for(let a=x;a<x+w-2;a+=step){
let K=Math.min(step-2,x+w-a);rect(a,y,K,h,u(a,K,'#965833','#c8844d','#8a4b31'));rect(a+1,y,.8,h,'#ffcc7b90');
for(let j=0;j<3;j++)rect(a+2+(K-3)*rnd(),y+10+rnd()*h*.5,.8,rnd()*h*.4,'#602f2340');
}
rect(x,y,w,h,v(y,h,'#1913249c','#ffbc6005','#512d2399'))
}
function branch(x,y,sz){
c.save();c.translate(x,y);c.rotate((rnd()-.5)*.8);
for(let j=0;j<14;j++){let a=rnd()*Math.PI*2,r=sz*(.42+.59*rnd()),f=['#154339','#275b41','#396e46','#23573c','#739352'][j%5];shape([-3,1,2,-3,Math.cos(a)*r*1.35,Math.sin(a)*r],f)}
c.restore()
}
function bauble(x,y,r,j=0){
rect(x-r*.28,y-r-3,r*.56,5,'#d7aa4e',1);
const a=[['#ff7359','#db2630','#77142d'],['#ffeb9d','#ee9c36','#9f4f28'],['#abe8dd','#3c9997','#194654']][j%3];
dot(x,y,r,v(y-r,r*2,...a));oval(x-r*.34,y-r*.48,r*.23,r*.14,'#fff9e4c4');
if(r>8){line(x-r*.9,y+r*.25,x+r*.9,y+r*.25,'#fffac770',1.5);star(x,y,r*.35,'#fff3cd')}
}
function woodland(x,y,s){
rect(x-3*s,y-140*s,6*s,140*s,'#273d53');
for(let j=0;j<5;j++){
let K=(65-j*8)*s,Y=y-(j*26+14)*s;
shape([x-K,Y,x,Y-95*s,x+K,Y,x,Y+K*.11],'#173c52');
shape([x-K*.88,Y-8*s,x,Y-95*s,x+K*.8,Y-14*s,x+K*.4,Y-21*s,x,Y-14*s,x-K*.33,Y-26*s],'#88a8c7')
}
}
rect(0,0,1560,532,v(0,532,'#10203e','#345580','#cd8e9b','#658fbc'));
for(const x of [0,1310]){
c.save();c.translate(x,0);c.beginPath();c.rect(0,0,250,522);c.clip();
for(let i=0;i<55;i++)dot(250*rnd(),110+300*rnd(),.5+rnd(),'#fff5cfce');
for(let i=0;i<8;i++){let a=i*37-10,b=347-64*rnd();rect(a,b,37,143,'#355579');
for(let k=0;k<8;k++)for(let j=0;j<3;j++)rect(a+4+10*j,b+5+14*k,5,7,rnd()>.58?'#ffd391':'#2b415c')}
for(let k=0;k<7;k++)woodland(45*k,427,.4+rnd()*.3);
rect(0,417,255,110,v(417,110,'#cadaee','#54769f','#304f78'));
for(let y=422;y<518;y+=5)rect(rnd()*215,y,10+rnd()*83,rnd()*2,'#d4f4ff44');
rect(0,332,205,20,ink);rect(0,332,204,5,'#9bde40');rect(0,352,204,3,'#ecf8ff');
for(let k=0;k<2;k++){
let a=41+k*105;rect(a,354,8,64,'#243b4c');glow(a,354,52,66,'#fff1c284');rect(a-8,382,24,38,light,2);rect(a-5,386,18,11,ink,2);rect(a-8,403,24,17,'#75b93a');rect(a-13,419,34,4,'#486580');
glow(a,451,16,46,'#fff0aa6f');
}
woodland(x?215:6,452,.74);
for(let j=0;j<154;j++)dot(rnd()*258,186+315*rnd(),rnd()*1.5+.2,'#f3faffbd');
rect(0,140,261,380,v(140,365,'#0e1b31a4','#405c7e21','#378bb83b'));
for(let a=-40;a<=310;a+=153){
shape([a,170,a+38,170,a-70,504,a-113,504],'#fff4e317');
shape([a+44,170,a+50,170,a-55,504,a-64,504],'#fff4e31a')
}
for(const a of [2,236,119])rect(a,125,13,390,u(a,13,'#161c29','#454047','#141829'));
for(const b of [299,494])rect(0,b,250,12,ink);
rect(0,504,256,26,'#1b2431'); c.restore()
}
for(const x of [51,132,215]){rect(x,301,7,212,ink);rect(x+1,302,1.3,207,'#948081')}
rect(57,406,158,10,'#fff5d390');
for(const x of [116,151]){rect(x-3,395,9,47,'#181f2c',4);rect(x-2,395,5,45,'#d0bb96',2)}
rect(50,508,172,18,'#394657');rect(48,514,178,4,'#b3c2c7');rect(88,290,92,26,'#2c3435',5);
rect(91,293,86,20,'#137761',2);text('ВЫХОД',134,304,15,'#fff9df');glow(134,300,65,21,'#84ffe437');
rect(0,0,1560,148,v(0,148,'#111a2a','#352a31','#573728'));
for(let i=-21;i<=21;i++){
const a=780+i*41,b=780+i*32;
shape([a,0,a+16,0,b+12,141,b,141],v(0,142,'#2d2530','#6c4637','#926042'));line(a+17,0,b+13,141,'#201e2a',3)
}
rect(0,130,1560,21,v(130,20,'#1d2027','#30303a','#171d26'));
rect(0,150,1560,8,'#080e1a');
for(const X of [0,1310])ribbon(X,159,250,45,13);
for(let i=0;i<9;i++){
let a=90+175*i;oval(a,88,25,5,ink);oval(a,89,20,3,'#ffdf9a');glow(a,94,58,47,'#ffca6b7b')
}
slats(244,152,1072,360,14);
rect(242,151,1076,59,v(151,59,'#140c1ae0','#17142300'));
for(let X of [244,479,742,1030,1303]){rect(X,156,15,350,'#242633');rect(X+2,156,2,340,'#775849')}
rect(258,283,1046,227,v(283,230,'#54392e','#a66942','#5b382e'));
for(let y=288;y<=476;y+=22)for(let x=255+(y%44?0:30);x<1268;x+=60){
rect(x,y,58,20,['#432f3055','#dab07d29','#381e212e','#e7ba8b30'][Math.floor(rnd()*4)],2);rect(x+1,y,55,1,'#f2dfaf33')
}
rect(244,274,1072,12,ink);rect(244,286,1072,4,light);
rect(247,290,1058,102,v(290,102,'#ffc46093','#ffc46000'));
for(let i of [375,624,898,1160])glow(i,306,158,145,'#ffd57d7e');
rect(0,506,1560,314,v(506,314,'#674942','#b98661','#b08168','#77585a'));
const ys=[506,532,567,618,687,779,911],tx=(i,y)=>780+i*(y-254)*.355;
for(let j=0;j<ys.length-1;j++){
const a=ys[j],b=ys[j+1];
for(let i=-10;i<10;i++){shape([tx(i,a),a,tx(i+1,a),a,tx(i+1,b),b,tx(i,b),b],['#fbe2b32a','#f7a04a09','#6f464421','#5533491c'][Math.floor(rnd()*4)]);
line(tx(i,a),a,tx(i,b),b,'#3b292d59',1.6);line(tx(i,a)+2,a,tx(i,b)+2,b,'#f5dabd64',1)}
rect(0,b,1560,1.6,'#4e35395a');rect(0,b+1.6,1560,1.3,'#fbe3c14a')
}
for(let i=0;i<1650;i++){let x=rnd()*1560,y=507+rnd()*310;rect(x,y,rnd()*2.2+.65,rnd()*1.6+.5,rnd()>.49?'#3721341f':'#ffedc91c')}
for(const [x,r,col] of [[100,221,'#83bcff9b'],[370,165,'#ffbb6d7f'],[613,204,'#ffc44eb3'],[905,150,'#fde1a146'],[1140,119,'#ffa84778'],[1450,243,'#84b9ee8d']]){
glow(x,548,r,234,col);
for(let j=0;j<36;j++){let Y=539+170*rnd();rect(x-r*.5+rnd()*r,Y,5+37*rnd(),.6+rnd()*1.6,'#fff0c223')}
}
rect(0,506,1560,57,v(506,57,'#1a1725ad','#2e1d2000'));
for(const [x,w,h,top] of [[120,182,175,'#a4d5ff3e'],[606,213,122,'#ffb8583b'],[879,131,89,'#ffcc7b1e'],[1436,216,197,'#a7d6ff3d']]){
let dx=(x-780)*.18;
shape([x-w*.5,532,x+w*.5,532,x+w*.75+dx,532+h,x-w*.75+dx,532+h],v(532,h,top,'#ffffff00'));
for(let i=0;i<4;i++){let p=x-w*.51+i*w*.33;line(p,533,p+dx*.6,532+h*.6,'#ecfbff12',3)}
}
shape([42,522,223,522,183,566,0,566,0,558],ink);shape([48,526,212,526,181,560,5,560],'#485263');
for(let i=0;i<7;i++)line(50-5*i,528+4.4*i,205-4*i,528+4.4*i,'#252b37',1.5);
rect(749,187,426,98,'#1919217d',7);
for(let i=0;i<3;i++){
let x=750+i*140;rect(x,183,137,94,'#171520',5);
rect(x+4,187,129,86,grad(x,184,100,77,...[['#85383b','#3e1f31'],['#4a4433','#172d37'],['#233840','#1b202e']][i]),2);
text(['ХОТ-ДОГ','ВЫПЕЧКА','КОФЕ'][i],x+68,202,15,'#fff2d6');
glow(x+69,238,58,27,'#ffc96a4a');
drawSnack(c,['danish','pastry','coffee'][i],x+68,239,[89,83,49][i]);
for(let dx of [19,116])star(x+dx,231,3,gold);
shape([x+4,187,x+68,187,x+18,273,x+4,273],'#fff6d00c')
}
rect(264,202,205,65,ink,7);rect(266,204,201,60,'#fbedd5',5);
if(art.irbis)c.drawImage(art.irbis,293,209,148,49);
rect(502,181,218,101,'#492d28',9);rect(505,182,212,95,'#fff1d2',6);
if(art.chef)c.drawImage(art.chef,531,190,166,76);
for(let x=0;x<=1560;x+=8){let y=136+14*Math.sin(Math.PI*x/195);branch(x,y,18+rnd()*5)}
for(let i=0;i<=68;i++){let x=2+i*23,y=136+14*Math.sin(Math.PI*x/195);if(i%3===0)bauble(x,y+5,7+rnd()*4,i/3);else bulb(x,y+9,2+rnd()*2)}
for(const x of [66,185,476,740,1299,1430,1513]){
let s=19+rnd()*49;line(x,143,x,149+s,'#deae67',1.5);bauble(x,155+s,12,x%3);glow(x,151+s,28,30,'#ffbb5834')
}
for(let [x,y,z] of [[42,243,1],[224,223,.78],[486,245,.74],[1233,220,1.2],[1381,230,.7],[1472,256,1]]){
line(x,162,x,y-24,ink,3);rect(x-7,y-42*z,14,24*z,'#3b3440',4);rect(x-7,y-29*z,14,6,'#c3863f');
shape([x-9*z,y-24*z,x+9*z,y-24*z,x+27*z,y,x-27*z,y],u(x-26*z,52*z,'#181b24','#4f4747','#181b24'));
oval(x,y,27*z,5*z,'#ffd795');oval(x,y+1,20*z,3*z,'#fffcd7');
glow(x,y+11,58*z,76*z,'#ffc35384');
shape([x-19*z,y,x+19*z,y,x+83*z,y+139*z,x-83*z,y+139*z],v(y,140*z,'#fff0be2d','#ffe49200'))
}
function bottle(x,y,w,h,col,cap){
rect(x-w*.27,y-h+1,w*.54,h*.42,col,2);rect(x-w*.32,y-h,w*.64,h*.13,cap,1);
rect(x-w*.5,y-h*.73,w,h*.73,col,w*.26);rect(x-w*.5,y-h*.55,w,h*.31,cap);
rect(x-w*.28,y-h*.5,w*.56,h*.06,'#fffcd6a0');rect(x-w*.31,y-h*.68,w*.09,h*.55,'#ffffff6b');rect(x-w*.36,y-h*.07,w*.71,1,'#ffffff66')
}
function market(){
const back='#1a1a24',rim='#514345',cool='#c1f4ff';
glow(366,526,157,22,'#110e22cf');
rect(248,294,232,234,'#161824',5);
rect(251,297,226,224,u(251,226,'#41363b','#201e28','#141722'),3);
rect(253,320,78,194,v(320,194,'#213444','#326175','#162435'));
rect(339,320,133,194,v(320,194,'#3b2f2d','#211d25'));
rect(249,294,230,29,v(294,29,'#564134','#32272e'),4);
rect(252,295,224,1,'#ffe1b272');
for(const [title,x,w] of [['НАПИТКИ',292,79],['АВТОТОВАРЫ',404,123]]){
c.save();c.font='700 18px Ropa,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
c.fillStyle=back;c.fillText(title,x+1,310,w);
c.fillStyle='#fff5d7';c.fillText(title,x,308,w);c.restore();
}
function shelf(x,y,w,shade){
rect(x,y,w,7,back);
rect(x,y,w,1.5,shade);
rect(x+3,y+2,w-6,1.5,rim);
rect(x+2,y+7,w-4,6,v(y+7,6,'#090c19be','#15142400'));
for(let i=0;i<3;i++){
let xx=x+4+i*w/3;rect(xx,y+1.5,13,4.4,'#efe1b9',.6);rect(xx+2,y+3,5,1,'#6f5241')
}
}
function water(x,y,blue){
const cap=blue?'#0164bd':'#0b8978',base=blue?'#3eafee':'#4bd9ad';
rect(x-3.3,y-35,6.6,8,'#a2e2ed',1);
rect(x-4,y-37,8,5,cap,1);rect(x-3,y-36,4,1,'#c8fbffac');
oval(x,y-26,6.7,5,'#a1dcea');
rect(x-7,y-27,14,27,u(x-7,14,'#25718d','#baf4f6',base,'#217298'),3);
rect(x-7,y-22,14,13,'#e2fcfc',1);
shape([x-7,y-14,x-2,y-17,x+1,y-15,x+7,y-19,x+7,y-10,x-7,y-10],cap);
rect(x-5.5,y-26,1.6,22,'#ffffff87');
for(const v of [6.5,4,1.5])rect(x-5,y-v,10,1,'#f4ffff84');
}
for(let i=0;i<4;i++){
const Y=365+47*i;
rect(255,Y-39,74,39,v(Y-39,39,'#80e8ff80','#21558500'));
for(let k=0;k<4;k++){
const X=265+18*k;
if(i===0||i===2)water(X,Y,i===2||k<2);
else if(i===1){
let col=k<2?'#ef9b23':'#b42937';
rect(X-7,Y-30,14,30,u(X-7,14,'#763032',col,col,'#89382a'),3);
for(let off of [30,2])rect(X-6,Y-off,12,1.8,'#ffefc3',.9);
dot(X,Y-15,5,'#faf2bb');dot(X,Y-15,3.5,col);
line(X-4,Y-27,X-4,Y-6,'#fff7dd60',1.5)
}else bottle(X,Y,14,37,['#467543','#458546','#93452d','#63252a'][k],k<2?'#fff6c8':'#df4633')
}
shelf(254,Y,77,cool);
}
rect(254,322,76,3,cool,1);rect(253,325,2.3,185,'#b3edffd4');rect(330,325,1.5,185,'#b3edffd4');
shape([255,326,292,326,255,441],'#edffff2a');
shape([302,326,315,326,258,504,255,504,255,477],'#edffff18');
rect(327,388,8,49,'#161823',3);rect(327,389,3,45,'#807d79',1);
for(let j=0;j<4;j++){
let y=[365,413,463,507][j];rect(340,y-40,132,41,v(y-40,41,'#ffdc9670','#6d413700'));
shelf(339,y,134,'#edc690');
}
rect(340,322,132,3,'#fff3c8');
for(let i=0;i<7;i++){
let x=351+i*18.2;
const accent=i<3?'#ffbf45':i<5?'#b5dfea':'#dc4439';
rect(x-7,337,14,28,u(x-7,14,'#27232d','#656674','#222335'),3);
rect(x-6,331,12,8,accent,1);
rect(x-6,345,12,14,accent,1);
shape([x-6,354,x+6,348,x+6,354,x-6,359],ink);
rect(x-5,334,1.5,26,'#fffce477')
}
for(let i=0;i<4;i++){
const x=356+i*33;
rect(x-12,377,26,35,'#292027',2);
rect(x-13,376,26,35,v(376,35,'#fff8df','#e9c995'),2);
rect(x-13,376,26,6,i===3?'#be3646':'#23876c',2);
dot(x,378,1.8,'#c6a374');
for(let k=0;k<3;k++){
let y=382+k*5,r=5+k*2.8;
shape([x,y-1,x+r,y+11,x-r,y+11],i===3?'#ba3b32':'#097450');
shape([x,y,x-r+1,y+10,x,y+9],i===3?'#f05f38':'#1c9c61');
}
rect(x-2,402,4,5,'#623932')
}
for(let x of [362,441]){rect(x-3,433,6,11,'#1d1d2a',1);rect(x-3,433,5,6,'#c1ac9d',1)}
rect(346,433,118,9,'#161927',4);
rect(348,434,110,5,'#c4d1d9',2);rect(349,434,108,1,'#fff3be');
rect(349,431,44,11,v(431,11,'#ff9771','#ea3434','#9b1b2a'),4);
for(let x=354;x<391;x+=5)line(x,433,x-2,440,'#85212c99',1.6);
for(let i=0;i<20;i++){
let x=411+i*2.6;
line(x,440,x+(i-9)*.4,455+(i%3)*.8,i%2?'#43b4c6':'#b2f9f5',3)
}
rect(405,430,61,11,v(430,11,'#fe8863','#dc2533','#a61629'),3);
rect(410,431,50,2,'#ffbb86',1);
for(let i=0;i<4;i++){
let x=356+33*i,col=i<2?'#f5742d':'#6f808e';
rect(x-14,479,29,28,u(x-14,29,'#553333',col,col,'#452635'),3);
rect(x-11,472,13,9,ink,1);rect(x-11,473,11,2,'#53545d');
rect(x+2,473,12,11,col,3);rect(x+4,475,7,5,'#3a2c27',2);
rect(x-10,484,19,18,'#ede2be',2);rect(x-9,485,17,5,'#ae3433');
shape([x,490,x+4,496,x,499,x-4,496],'#2d5d6f');
line(x-12,482,x-12,502,'#ffd29476',1.5);
}
for(let k=0;k<16;k++)rect(262+k*4,516,2,6,'#060e1c');
rect(338,517,135,3,rim,1);
glow(295,535,78,15,'#81ebfc52')
}
market();
rect(712,347,562,12,'#2a2529');rect(714,346,562,3,gold);
for(let i=0;i<4;i++){const x=756+i*21;rect(x,313,19,33,i%2?'#e7bb72':'#9e5633',3);rect(x,312,19,5,ink);oval(x+9,326,7,7,'#fff0c1');dot(x+9,326,4,'#66352a')}
for(let x of [861,941])line(x,289,x,304,ink,1.8);
rect(846,304,110,33,'#211d26a6',6);rect(846,301,110,33,ink,6);rect(852,305,98,1,'#e1ba763d');
text('КАССА',901,319,17,light);dot(859,318,2,gold);dot(943,318,2,gold);
for(let i=0;i<8;i++)bottle(970+18*i,346,13,34+i%3*3,['#914632','#965225','#4e3229'][i%3],'#ffc989');
rect(725,354,525,59,v(354,59,'#773c319c','#47272621'));rect(727,398,536,58,'#533630');rect(724,394,552,8,ink,2);
rect(800,369,46,26,'#ded1b1',4);rect(804,372,38,3,'#574535');rect(806,376,34,17,'#978165');
for(const x of [915,939,963]){rect(x,367,21,27,'#b5aca2',3);rect(x-2,366,25,6,ink,1);rect(x+4,378,13,8,'#efe5c8')}
glow(909,526,566,35,'#100d1ed6');rect(495,454,804,77,ink,4);slats(497,457,796,64,16);
rect(491,444,808,15,v(444,15,'#696461','#252637','#151720'),3);rect(496,458,800,3,'#f4af45');
rect(496,461,800,27,v(461,27,'#ff9b4c80','#d37b3500'));
rect(488,342,266,185,'#27222b',6);rect(493,347,256,130,v(347,130,'#5e3931','#a96539','#49282a'),5);
for(let j=0;j<3;j++){
let Y=386+j*43;
rect(495,Y-38,252,4,'#fff4bd');rect(495,Y-34,252,32,v(Y-34,32,'#ffce658c','#ff9d1700'));
for(let i=0;i<5;i++){
const X=520+i*50;oval(X,Y-4,23,4,'#612611a6');
if(j===0){
if(i<2){
rect(X-21,Y-21,42,15,v(Y-21,15,'#fffde1','#ebc17d','#bb733b'),4);
rect(X-23,Y-23,46,4,'#fff3cf',2);
rect(X-8,Y-22,16,6,'#e7b31e',1)
}else{
shape([X-18,Y-7,X+14,Y-7,X+14,Y-36,X-13,Y-36],v(Y-36,29,'#fff2cf96','#fed4896e'));
for(let k=0;k<2;k++){
const x=X-17+7*k;
shape([x,Y-7,x+26,Y-7,x+26,Y-32],'#ffdf9a');
line(x+4,Y-9,x+24,Y-27,k?'#a94024':'#5e7a32',2);
line(x+8,Y-9,x+23,Y-23,'#fff9ce',2)
}
rect(X-15,Y-35,31,7,'#81b543',2);
rect(X-10,Y-33,14,2,'#fffedc');
}
}else if(j===1){
if(i<3)drawSnack(c,'pastry',X,Y-17,45);
else{
oval(X,Y-17,21,13,v(Y-30,26,'#ffdc8c','#d68132','#75371d'));
c.beginPath();
for(let k=0;k<=31;k++){const a=k*.4;c.lineTo(X+Math.cos(a)*k*.6,Y-18+Math.sin(a)*k*.32)}
c.strokeStyle=i===3?'#80401f':'#4d2b2a';c.lineWidth=2.1;c.stroke()
}
}else if(i<2){
oval(X,Y-17,19,12,v(Y-28,23,'#ffdd91','#efab49','#9c4d27'));
for(let k=0;k<7;k++){let a=k*Math.PI*2/7;line(X,Y-22,X+13*Math.cos(a),Y-22+6*Math.sin(a),'#bb722d',1.5)}
oval(X,Y-22,6,2.4,'#954121')
}else{
shape([X-21,Y-7,X-3,Y-30,X+21,Y-7],v(Y-28,22,'#ffdc8c','#f8aa45','#ba5716'));
line(X-14,Y-10,X-2,Y-24,'#ffe4a1',2.2);line(X-2,Y-24,X+11,Y-11,'#ae5919',2.2);
line(X-4,Y-25,X-5,Y-11,'#cd7527',1.7)
}
}
rect(491,Y-5,257,8,'#332831');rect(495,Y-5,253,2,'#da9a45');for(let x of [540,646]){rect(x,Y-5,29,6,'#fff3ca',1);rect(x+4,Y-3,17,1.4,'#9b745c')}
}
rect(494,347,255,128,grad(489,340,267,139,'#fff4d82a','#f9e3b600','#aeefff21'));
for(let x of [562,584,704])shape([x,346,x+13,346,x-41,476,x-56,476],'#fffbe721');
for(let x of [490,618,745])rect(x,345,4,132,'#413236');
rect(487,339,268,9,ink,3);rect(490,476,261,42,v(476,42,'#ead3ae','#fff0d4','#d4ac8b'),3);
for(let j=0;j<4;j++){
let X=526+j*58,Y=334;
oval(X,Y,27,5,'#4e302a50');rect(X-25,Y-16,50,17,'#e3ac68',2);
rect(X-25,Y-17,50,3,'#f9d694');rect(X-5,Y-16,10,17,'#74ad25');
rect(X-6,Y-3,12,3,light);rect(X+7,Y-14,14,9,'#fff3d4',1)
}
for(let j=0;j<3;j++)for(let i=0;i<23;i++)rect(554+i*6,491+j*5,4,2,'#956f5c',1);
glow(622,493,167,42,'#ffee9d43');
rect(773,439,45,11,ink,2);rect(790,409,12,35,'#292632');rect(763,388,67,44,ink,5);
rect(768,392,57,34,'#0f1d2a',2);if(art.irbis){rect(773,401,47,16,'#fff7e2',2);c.drawImage(art.irbis,776,402,41,14)}
rect(770,432,55,1.5,'#c6af8a');rect(958,432,27,19,ink,3);rect(961,435,21,8,'#63aaac',2);
for(let i=0;i<4;i++)rect(993+i*3,402+i*6,18,46-i*6,i%2?'#cc9459':'#efca8a',1);
rect(1031,368,124,78,ink,4);rect(1036,375,114,57,v(375,57,'#da6d2d','#65352d','#9e4d30'),2);
for(let i=0;i<6;i++)rect(1041+17*i,407,13,20,v(407,20,'#ffc57d','#b93721','#773221'),6);
for(let i=0;i<2;i++)drawSnack(c,i?'dog':'danish',1065+i*54,392,52);
rect(1037,375,111,3,'#ffc870');rect(1037,403,111,4,'#3c3133');
shape([1116,377,1134,377,1111,430,1091,430],'#fffbe71f');
for(const x of [1130,1141])dot(x,439,3,x===1130?'#ec4840':'#c3ef79');
rect(1030,364,126,13,'#993e34',3);text('ХОТ-ДОГ',1093,371,10,'#ffedd2');
for(const x of [1172,1228]){rect(x,299,48,38,'#29252b',4);rect(x+3,307,42,27,'#5d352a',4);
for(let j=0;j<33;j++)oval(x+5+37*rnd(),309+rnd()*19,3,2,rnd()>.4?'#935235':'#361f22');
rect(x+6,302,4,26,'#ffffff26');rect(x-2,295,52,6,ink,1)}
rect(1166,331,117,115,u(1166,117,'#7c7976','#dfd1c4','#786a66','#a49a87'),6);
rect(1173,333,103,103,'#262632',4);rect(1183,339,83,40,'#141926',3);
for(let i=0;i<3;i++){drawSnack(c,'coffee',1197+27*i,356,17);rect(1189+27*i,369,16,2,gold,1)}
rect(1183,387,84,45,'#100f1a',3);rect(1185,389,80,3,'#ffc866');glow(1224,408,51,31,'#ffcb6873');
for(let x of [1206,1242]){rect(x-6,388,12,12,steel,2);drawSnack(c,'coffee',x,417,23)}
rect(1171,431,108,8,steel,1);for(let i=0;i<16;i++)rect(1177+i*6,434,3,3,ink);
rect(1170,471,108,38,'#634335',4);
for(let i=0;i<3;i++){const x=1190+34*i;dot(x,488,14,ink);dot(x,489,12,'#aa2930');dot(x,490,10,light);dot(x,490,8,'#b99268')}
for(let x of [1350,1490]){glow(x,530,43,12,'#190f1ec9');rect(x-5,448,10,79,ink,3);rect(x-25,523,50,5,ink,2)}
shape([1333,436,1502,436,1527,448,1322,448],'#ecb469');rect(1321,448,207,10,'#8e4f31',3);rect(1325,449,199,2,'#ffd58f');
rect(1437,416,24,26,'#d0aa77',2);rect(1434,414,30,6,'#f5d399',2);
for(let i=0;i<11;i++)branch(1450+(rnd()-.5)*31,409-rnd()*14,14);
for(let x of [1438,1453,1461])dot(x,406+6*rnd(),3.4,'#df3633');
rect(1471,424,23,18,ink,2);rect(1474,419,17,8,light,1);
for(let x of [1344,1352,1360,1368]){
rect(x,420,9,21,'#e9c997',1);rect(x,420,9,2,light)
}
rect(1340,427,41,15,ink,2);rect(1347,432,27,3,gold,1);
for(let x of [1354,1499]){
glow(x,538,41,10,'#1b1323ab');for(let k of [-1,1])line(x+k*13,481,x+k*18,535,ink,5);
line(x-16,516,x+16,516,ink,3);oval(x,483,26,6,'#643730');rect(x-26,472,52,11,'#aa5735',5);oval(x,473,26,5,'#d28b52')
}
rect(0,0,1560,820,v(0,820,'#100f273d','#37121800','#34152600','#20132342'));
c.restore()
}
function cafeFront(c,art){
c.save();
const r=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const g=c.createLinearGradient(0,458,0,527);g.addColorStop(0,'#ffcd79');g.addColorStop(.21,'#bf8047');g.addColorStop(1,'#865039');
r(750,454,280,76,'#201d29');r(752,460,276,61,g);
for(let x=755;x<=1027;x+=11){r(x,461,2,60,'#562b2870');r(x+2,461,1,60,'#ffde8a88')}
r(750,450,280,10,'#222230');r(750,450,280,2,'#897a70');r(752,460,276,2,'#ffe89e');
c.fillStyle='#ffefd6';c.beginPath();c.roundRect(828,469,124,43,9);c.fill();
if(art.irbis)c.drawImage(art.irbis,838,473,104,34);
c.restore()
}
function drawSnack(c,product,x,y,w){
if(!(w>0))return;
c.save();c.translate(x,y);c.scale(w/100,w/100);c.lineJoin='round';c.lineCap='round';
const G=(x,y,a,b,...colors)=>{let g=c.createLinearGradient(x,y,a,b);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g};
const fill=(f,s,k=1)=>{c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=k;c.stroke()}};
const bean=(a,b,r,t,f,ang=0,s)=>{c.beginPath();c.ellipse(a,b,r,t,ang,0,Math.PI*2);fill(f,s)};
const P=(f,p,s,k)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)c.bezierCurveTo(...p.slice(i,i+6));c.closePath();fill(f,s,k)};
const stroke=(f,k,pts)=>{c.strokeStyle=f;c.lineWidth=k;c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()};
if(product==='dog'){
c.rotate(-.22);
P(G(-4,-21,-4,20,'#ffe290','#fdc461','#fff5a9','#b8571d'),[-28,-18,-9,-18,25,-20,42,-17,50,-15,51,13,44,17,28,21,-4,20,-28,18,-41,18,-43,-18,-28,-18],'#9c4815',1.7);
for(let i=0;i<4;i++){const y=-13+i*8;stroke('#c3792d',2.4,[-21,y,22,y-.4]);stroke('#ffa94c',.85,[-20,y-.9,22,y-1.6])}
bean(-26,0,12.5,18.3,'#ffecb6',.08,'#b67332');bean(-26,0,10,14.4,'#a8401b',.08);
bean(-29,0,9.3,12.3,'#ffc335',-.2);
P(G(-22,-10,-22,12,'#d76428','#fc9850','#c63819','#8d2c19'),[-42,-8,-49,-8,-56,8,-39,10,-33,10,-28,10,-25,10,-15,9,-18,-10,-25,-10,-34,-10,-38,-9,-42,-8],'#862710',1.3);
stroke('#ffcb74',1.8,[-45,-2,-42,-5,-34,-6]);
P(G(20,-17,20,20,'#fffce7','#f2e7c7','#cec5a9'),[8,-19,20,-22,38,-21,48,-18,51,-8,51,11,45,19,40,20,22,22,7,21,16,14,16,-14,8,-19],'#dbbb82',1.1);
for(let a=0;a<3;a++)for(let b=0;b<3;b++){let x=19+a*11,y=-12+12*b+4*(a%2);stroke('#b5bd80',1,[x-4,y,x,y-4,x+4,y,x,y+4,x-4,y])}
}else if(product==='danish'){
c.rotate(-.16);
const crust='#a04419';
const side=G(-39,-20,-39,0,'#ffdc89','#ea8436','#ac4a1a');
P(side,[-42,0,-43,-16,-37,-20,-29,-20,-14,-21,21,-22,34,-19,42,-18,42,-12,42,0,30,8,-33,9,-42,0],crust,1.4);
bean(0,-8,40,9,'#ffdd91');
P(G(-44,-13,-44,4,'#f99a54','#d75620','#a42e1c','#6b1a1d'),[-42,-12,-35,-13,33,-13,43,-12,52,-11,52,2,45,4,35,6,-29,6,-43,5,-52,5,-53,-11,-42,-12],'#841e14',1.35);
stroke('#ffba6d',1.7,[-45,-8,-42,-9,-37,-9]);
stroke('#ffcb8d',1.35,[37,-9,43,-9,45,-8]);
P(G(0,-2,0,20,'#fac057','#d56c20','#a6401a'),[-41,3,-31,-5,25,-7,40,1,42,14,38,18,30,19,16,22,-22,22,-32,20,-38,19,-41,15,-41,3],crust,1.4);
P('#ffdc8e',[-41,4,-27,-5,26,-6,40,0,38,2,33,4,28,4,4,4,-20,6,-41,4]);
stroke('#c92e19',4.4,[-37,-4,-28,-6,-20,-4,-9,-7,1,-7,10,-3,19,-6,27,-5,34,-7]);
stroke('#ffc42c',2.6,[-36,-5,-28,0,-18,-9,-7,-2,2,-8,9,-1,18,-8,29,-3,35,-5]);
for(const [i,x] of [-26,-9,8,25].entries()){
const y=i%2?-11:-9;
c.save();c.translate(x,y);c.rotate(i%2?.16:-.13);
bean(0,2,10.1,8.4,'#5b5118');
bean(0,0,10,8.3,G(0,-8,0,8,'#d8e574','#bfd255','#8ea629'),0,'#4e6a29');
for(let k=-2;k<=2;k++){
const a=k*3.2,b=6.5-k*k*.63;
stroke('#73882a',1.05,[a+1,-b,a-2,b]);
stroke('#f4f2a2',1.05,[a+2,-b,a-1,b])
}
c.restore()
}
for(let i=0;i<16;i++){
const a=-32+4.2*i,b=6+(i*7%8);
bean(a,b,1.53,.75,'#ffedac',i%2?.6:-.7)
}
P(G(-18,10,-18,23,'#fdf2cf','#fae5b7','#d4b385'),[-40,12,-18,16,18,16,40,10,40,14,36,22,34,22,13,26,-23,26,-34,24,-36,23,-40,16,-40,12],'#b48a54',.9);
for(let i=-3;i<=3;i++){
const a=i*9.7,b=20-.29*i*i;stroke('#9aa86c',.9,[a-3,b,a,b-2.7,a+3,b,a,b+2.7,a-3,b])
}
}else if(product==='pastry'){
const brown='#a2491e';
P(G(0,-7,0,29,'#fee386','#eda03a','#8e3915'),[-49,24,-51,-9,-28,-21,0,-22,27,-22,50,-10,49,24,32,20,19,13,0,13,-21,13,-30,20,-49,24],brown,1.65);
for(let d of [-1,1]){
c.save();c.scale(d,1);
P(G(16,-11,41,20,'#ffda6f','#ce5517','#ed8020','#ae4316'),[47,23,33,23,14,13,12,8,7,-9,18,-15,29,-10,42,-5,45,12,47,23],brown,1.1);
P(G(16,-9,39,13,'#fff0a3','#e67f23','#ffbd4e','#b75514'),[31,17,33,1,39,1,39,-4,36,-12,30,-15,23,-14,15,-11,12,6,14,10,19,15,23,17,31,17],brown,1.3);
P(G(5,2,28,8,'#ca5115','#f9a732','#ffe69a','#e27c16','#bd4814'),[10,19,19,22,25,18,26,13,25,3,33,-11,30,-14,24,-23,7,-23,4,-18,2,-9,6,12,10,19],brown,1.1);
for(let i=0;i<3;i++)stroke('#ffeaa279',.93,[[35,39,42][i],7+i*2,[37,41,43][i],2+i*2]);
c.restore()
}
P(G(-20,-8,19,-12,'#b63c0d','#f79821','#ffec93','#f4ac3c','#cd5b12','#97280c'),[-12,21,-21,14,-23,-12,-19,-19,-10,-28,11,-28,19,-19,23,-10,21,13,12,21,7,25,-5,25,-12,21],brown,1.2);
P(G(0,0,0,24,'#e56b0b00','#c6410e5c','#6a250ca6'),[-18,4,-4,10,11,7,18,4,19,10,17,17,12,21,4,26,-7,25,-12,21,-16,18,-17,13,-18,4]);
for(let [a,b,t] of [[-33,-5,1.0],[-26,-9,-.6],[-20,-1,.3],[-13,-11,1.1],[-5,1,-.8],[5,-7,.55],[4,-17,1.72],[13,1,-.8],[24,-9,.5],[28,-2,-.8],[36,4,1.12],[-4,-13,.25]]){
bean(a,b+1.6,5,2.25,'#91410d89',t);bean(a,b,5.23,2.35,'#fff0bf',t,'#da9a53')
}
}else if(product==='coffee'){
P(G(-47,0,47,0,'#890e1f','#cb1733','#e52630','#b80722','#790c1c'),[-45,-37,-41,2,-38,30,-33,47,-25,54,24,54,33,47,39,24,41,2,45,-37,24,-22,-24,-22,-45,-37],'#661420',1.2);
bean(0,-37,47.5,17,'#fff1d4');bean(0,-37,43.5,13.8,'#996032');bean(0,-36,41,12.5,G(0,-48,0,-24,'#d99b4c','#fcd996','#b75d1e'));
P('#fff7e2',[0,-39,-15,-48,-37,-37,0,-27,34,-36,19,-48,0,-39]);
stroke('#df1630',3.3,[-17,34,-17,-14]);
c.save();c.translate(0,10);c.rotate(-Math.PI*.5);c.fillStyle='#fff7e8';c.font='bold 23px Ropa,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('IRBIS',0,1,55);c.restore();
stroke('#ffd7b43e',2.4,[-34,-16,-28,39])
}
c.restore()
}
;
function resortPaint(c,art){irbisScenic(c,art,'lodge')}
function roomPaint(c,art){irbisScenic(c,art,'lobby')}
function portPaint(c,art){irbisScenic(c,art,'river')}
function irbisScenic(c,art,place){
c.save();
const pi=Math.PI,tau=pi*2,W=1560,H=820;
c.beginPath();c.rect(0,0,W,H);c.clip();
c.lineCap=c.lineJoin='round';
let z=571221;
const rnd=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rnd()*a.length)];
const grad=(x,y,u,v,...colors)=>{let g=c.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g};
const v=(y,h,...f)=>grad(0,y,0,y+h,...f),h=(x,w,...f)=>grad(x,0,x+w,0,...f);
const box=(x,y,w,t,f,r=0)=>{
c.fillStyle=f;if(!r){c.fillRect(x,y,w,t);return}
r=Math.min(w/2,t/2,r);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+t,r);c.arcTo(x+w,y+t,x,y+t,r);c.arcTo(x,y+t,x,y,r);c.arcTo(x,y,x+w,y,r);c.fill();
};
const oval=(x,y,w,t,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const poly=(a,f)=>{trace(a);c.closePath();c.fillStyle=f;c.fill()};
const line=(a,f,t=1)=>{trace(a);c.strokeStyle=f;c.lineWidth=t;c.stroke()};
const txt=(s,x,y,sz,f,b='bold')=>{c.font=b+' '+sz+'px "Ropa",Arial,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y)};
const glow=(x,y,w,t,f)=>{
c.save();c.translate(x,y);c.scale(w,t);
const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore();
};
const sparkle=(x,y,r,f,n=4,q=.24)=>{
let a=[];for(let i=0;i<2*n;i++){let d=i*pi/n,s=i%2?q*r:r;a.push(x+Math.sin(d)*s,y-Math.cos(d)*s)}poly(a,f)
};
const light=(x,y,r,f)=>{glow(x,y,r*6,r*6,f+'8c');oval(x,y,r,r,f);oval(x-r*.2,y-r*.2,r*.46,r*.46,'#fffbea')};
const logo=(x,y,r)=>{
oval(x,y+3,r+2,r+2,'#0e122d');oval(x,y,r+1,r+1,'#e61c3d');
if(art.irbis&&art.irbis.width)c.drawImage(art.irbis,0,0,art.irbis.naturalHeight||art.irbis.height,art.irbis.naturalHeight||art.irbis.height,x-r,y-r,r*2,r*2);
else txt('I',x,y,r*1.6,'white')
};
const wire=(x,y,w,sag,n,step=0)=>{
const cord=[],point=i=>[x+i*w/n,y+sag*4*i*(n-i)/(n*n)];for(let i=0;i<=n;i++)cord.push(...point(i));
line(cord,'#202338',1.8);
for(let i=1;i<n;i++){
let [u,b]=point(i),l=3+(i%3)*1.6+step*((i%5===0)?2:1);
line([u,b,u,b+l],'#282947',1.6);
light(u,b+l+1,2.4,i%6===0?'#ff6461':i%4===0?'#aaf4ff':'#ffdf86')
}
};
function drift(x,y,w,t){
oval(x,y+4,w,t*.68,'#29365d70');
oval(x,y,w,t*.66,'#b1bee1');oval(x-w*.17,y-t*.36,w*.77,t*.75,'#d7e5ff');oval(x+w*.35,y-t*.2,w*.58,t*.53,'#e0ebff');
oval(x-w*.26,y-t*.53,w*.54,t*.33,'#f3fcff');
}
function fir(cx,floor,S){
c.save();c.translate(cx,floor);c.scale(S,S);
oval(0,0,96,13,'#19254398');box(-12,-55,24,53,'#432b36');
box(-26,-23,52,22,'#902337',5);box(-27,-24,54,5,'#fac06a');
const tier=(b,w,t,k)=>{
const branch=(l,fill,off)=>{
const a=[0,b-t+off,-w*l*.5,b-t*.3+off,-w*l,b+off];
for(let i=0;i<=10;i++){
let x=(-1+i*.2)*w*l,d=Math.abs(x/w);
a.push(x+w*.08,b+off+10*(1-d)-rnd()*6-4,x+w*.08,b+off+12*(1-d)+rnd()*6)
}
a.push(w*l,b+off,w*l*.5,b-t*.33+off);poly(a,fill)
};
branch(1,'#0b2d3e',0);
branch(.98,h(-w,w*2,'#123854','#114745','#176153','#0e3542'),-6);
branch(.86,v(b-t,t,'#c1deff','#739fc1','#d8e7ef'),-16);
branch(.68,'#255454',-30);
for(let i=-3;i<=3;i++){
let x=w*i*.24;
poly([x*.71,b-46,x-10,b-12,x+1,b-17,x+5,b-10,x+12,b-14],'#155445');
if(i%2!==0)line([x*.72,b-32,x-8,b-15,x+2,b-19],'#a2bdd6',2)
}
wire(-w*.86,b-23,w*1.72,21,Math.round(w*.16)+4);
for(let i=0;i<4;i++){
let x=w*(i*.4-.61)+(rnd()-.5)*8,y=b-21+rnd()*8;
oval(x,y+1,5.7,6,'#0d2f3d');oval(x,y,5,5,choose(['#f33443','#f2b93f','#ff6b46','#32acb0']));oval(x-1,y-2,1.7,1.7,'#fff6ca')
}
};
for(let k=0;k<5;k++)tier(-29-39*k,88-13*k,95-4*k,k);
poly([0,-292,-25,-210,0,-227,26,-210],'#16464a');
poly([0,-286,-20,-231,-1,-245,20,-229],'#e1f4fc');
wire(-17,-237,34,10,5);
glow(0,-288,57,57,'#ffce52a2');sparkle(0,-288,21,'#ff9b29',5,.5);sparkle(0,-290,18,'#ffe572',5,.46);sparkle(0,-290,10,'#fff6cb',5,.5);
glow(0,-103,102,158,'#ffbb3c20');
drift(-24,0,53,6);drift(43,3,44,6);
c.restore()
}
function roofSnow(x,y,w){
box(x,y-3,w,11,v(y-3,11,'#f5faff','#b5cbe6'),5);
for(let i=7;i<w-30;){let s=10+rnd()*35;
oval(x+i+s*.65,y+1,s*.63,3+rnd()*6,'#deeaff');
if(rnd()<.36)poly([x+i,y+4,x+i+5,y+4,x+i+2,y+9+rnd()*12],'#c1d5eb');
i+=s*.91
}
}
const ink='#19263e',slate='#3c4c6a',snow='#e6f4ff',gold='#ffd77d',wood='#894834',cream='#fff0ce';
function evergreen(x,b,s,dark=false){
c.save();c.translate(x,b);c.scale(s,s);
box(-4,-63,8,64,'#452e42');oval(0,0,45,5,'#4e669973');
for(let i=0;i<5;i++){
const w=43-i*6,y=-9-i*19,t=y-45;
const limb=(j,k,col)=>poly([0,t-j,-k*.56,y-j-14,-k,y-j,-k*.62,y-j+4,-k*.64,y-j,-k*.38,y-j+5,-k*.27,y-j+3,-2,y-j+9,3,y-j+4,k*.42,y-j+7,k*.37,y-j+2,k*.74,y-j+4,k*.7,y-j,k,y-j+2,k*.6,y-j-11],col);
limb(0,w,dark?'#142e4a':'#385880');
limb(6,w*.91,dark?'#6085ab':'#9db8d9');
limb(9,w*.81,dark?'#94b7cc':'#d7e5f6');
poly([0,t-10,0,y+1,w*.54,y-13],'#27376249')
}
c.restore()
}
function park(){
box(0,0,W,H,v(0,470,'#1b2c5e','#3f5b97','#a68fca','#fac1b7','#b2dcfa'));
glow(368,247,420,210,'#ffb29984');
for(let j=0;j<105;j++){
let x=W*rnd(),y=280*rnd();
if(j%8)sparkle(x,y,1+rnd()*2,'#efeefdc4');else{glow(x,y,12,12,'#ffebc26b');sparkle(x,y,4,snow)}
}
glow(366,194,88,88,'#ffd9a364');oval(366,194,28,28,v(167,56,'#fffada','#ffddb5'));
for(let j=0;j<20;j++){let x=rnd()*W,y=110+rnd()*160;oval(x,y,rnd()*99+10,rnd()*3+1,'#ffeed438')}
box(0,401,W,419,v(401,422,'#bdcfeb','#869dc6','#5b78a5','#375482'));
for(let j=0;j<2;j++)for(let x=-30;x<1580;){
const b=407+32*j,s=(.43+rnd()*.81)*(j?1.13:1);
evergreen(x,b,s,j===1);
x+=s*choose([24,28,39,50])
}
for(let i=0;i<53;i++)drift(W*rnd(),434+rnd()*10,16+rnd()*41,4+rnd()*9);
for(let i=0;i<2;i++){
const x=i?65:190;
evergreen(x,508,2.1+i*.54,true);drift(x,507,55,11)
}
for(const x of [271,486,1540]){
box(x-3,350,6,140,ink);box(x-9,474,18,19,ink,3);box(x-7,356,14,7,ink);
poly([x,310,x-22,325,x-16,329,x-9,357,x+9,357,x+16,329,x+22,325],ink);
poly([x-13,328,x+13,328,x+8,353,x-8,353],v(328,26,'#ffbb57','#fffac8'));
line([x,328,x,354],ink,2);glow(x,344,79,80,'#ffd97475');glow(x,344,25,26,'#fff3ccaf');glow(x,490,88,44,'#ffd88788');
drift(x-3,493,23,5)
}
wire(271,325,215,34,21,3)
}
function paving(y,inner){
box(0,y,W,H-y,inner?v(y,340,'#8e6553','#b27d5c','#6e453e'):v(y,299,'#7385a9','#526690','#334b76'));
for(let x=-50;x<1650;x+=inner?68:98){
let u=x+(x-815)*.6;
line([x,y,u,H],'#22315348',2);line([x+2,y,u+2,H],inner?'#ffc88442':'#b0c9e938')
}
if(!inner)for(let y1=y+11;y1<820;y1+=18+(y1-y)*.17){
box(0,y1,1560,2,'#2c396245');box(0,y1+2,1560,1.4,'#e3f0ff28')
}
for(let i=0;i<480;i++){
const x=W*rnd(),b=y+rnd()*(H-y);
if(inner){let f=3+rnd()*21;line([x,b,x+f*(x-815)*.001,b+f],'#3e2e3b2e')}
else box(x,b,1+rnd()*39,1+rnd(),choose(['#29335630','#ffffff24','#ccdaff2f']))
}
}
function lodge(){
park();paving(531,false);
poly([399,434,417,434,396,462,456,494,421,525,525,675,653,820,343,820,323,615,349,529,405,493,362,463],v(434,390,'#fbebd9','#afc6ed','#8faacb','#466991'));
for(let y=458;y<800;y+=13){
let x=y<490?382: y<525?410:378+(y-521)*.23;
oval(x+(y%2?7:-7),y,3.8,2,'#647eaa79')
}
for(let j=0;j<34;j++){let x=j*10;drift(x,530+rnd()*24,17+rnd()*21,5+rnd()*7)}
function windowAt(x,y,w,b){
box(x-3,y-3,w+6,b+7,ink);
const bright=rnd()>.16;
box(x,y,w,b,bright?v(y,b,'#975537','#ffc267','#ffeabb','#dd974d'):v(y,b,'#2b416d','#6583b5'));
if(bright){box(x+6,y+6,w-12,3,cream);glow(x+w/2,y+7,w*.66,b*.68,'#ffec9d91')}
poly([x,y,x+w*.25,y,x+w*.1,y+b*.61,x+w*.18,y+b,x,y+b],'#6b44457a');
poly([x+w,y,x+w*.75,y,x+w*.9,y+b*.63,x+w*.81,y+b,x+w,y+b],'#55323760');
box(x+w/2-1.6,y,3,b,slate);box(x,y+b*.32,w,2,slate);box(x-5,y+b+4,w+10,3,snow);
poly([x,y+b,x+w*.65,y,x+w*.92,y,x+w*.22,y+b],'#fff4cf2e')
}
box(586,254,891,256,ink,5);box(588,260,882,228,v(257,241,'#8395ac','#ccd8de','#93a2bd'));
poly([575,267,660,164,1374,164,1494,267],v(164,111,'#34425a','#1a2e47','#335687'));
poly([580,258,661,165,1374,165,1488,258,1434,239,1321,239,1281,254,1137,222,886,253,719,243],v(163,110,'#dfecfa','#879fbd'));
for(let x=668;x<1380;x+=135){
poly([x,236,x+9,201,x+58,201,x+62,236],ink);
poly([x+5,232,x+13,206,x+54,206,x+58,232],'#819fca');
box(x+11,201,45,4,'#e3f4ff');line([x+33,206,x+33,231],ink,3)
}
roofSnow(576,257,917);
box(614,286,831,86,'#833932');
for(let y=294;y<372;y+=9)box(614,y,831,1,'#5a282b');
for(let x=638;x<1430;x+=110)windowAt(x,286,54,76);
box(601,397,843,94,v(398,93,'#5a3131','#f5a85c','#ffda7c','#854632'));
for(let x=621;x<1441;x+=74){
box(x-2,401,4,22,ink);poly([x,415,x-10,426,x+10,426],ink);glow(x,431,47,45,'#ffd49cad');oval(x,426,8,2,cream);
box(x+4,468,49,6,'#7c3e32');box(x+25,474,5,16,'#442d34');
for(let p=10;p<47;p+=14){box(x+p,454,4,13,'#fff4ca6b');oval(x+p,457,4,6,'#fff2c669')}
box(x+47,396,5,101,ink);
poly([x+2,406,x+16,406,x-22,488,x-36,488],'#fffbea22')
}
for(let [x,y,k] of [[679,452,1],[728,454,-1],[1193,456,1],[1234,458,-1],[1269,457,1],[1308,454,-1]]){
const f='#4a3144ac';
oval(x,y-8,6,8,f);oval(x+k*5,y-7,3,3,f);
poly([x-9,y+20,x-10,y+6,x-5,y-2,x+4,y-2,x+9,y+4,x+10,y+20],f);
line([x+k*6,y+5,x+k*10,y+12,x+k*19,y+10],f,4);
box(x-12,y+20,26,13,'#39243e88')
}
box(598,446,850,3,'#493843');box(592,488,878,12,ink);
for(let x of [1093,1164,1330,1385]){
oval(x,487,15,4,'#553b3b');box(x-11,465,22,22,'#774538');
for(let i=0;i<4;i++)oval(x+rnd()*12-6,456+i*3,11,6,'#4f5c40')
}
box(575,368,913,49,v(369,47,'#58637d','#293655'),4);
roofSnow(573,367,919);wire(601,418,157,12,15);wire(944,418,201,12,21);wire(1335,418,127,11,15);
txt('ЮМАРТ',1239,395,34,'#161b32');txt('ЮМАРТ',1239,393,34,cream);
oval(1149,392,17,17,gold);oval(1149,392,14,14,'#75462e');poly([1139,391,1159,391,1155,397,1144,397],cream);
line([1148,388,1151,385,1148,382],cream,1.4);
box(734,123,212,386,ink);box(743,129,196,379,h(745,188,'#b4c9e0','#f0f3f5','#9aafc7'));
box(723,120,230,11,slate);roofSnow(721,118,233);
for(let j=0;j<3;j++){
let y=148+j*68;
for(let k=0;k<8;k++){box(750+k*23,y-13,6,46+rnd()*22,k%2?'#2d8eab':'#39637e')}
windowAt(773,y,128,40);box(805,y,4,40,ink);box(868,y,4,40,ink)
}
box(746,352,186,159,ink);box(744,348,192,42,'#177c9f');
box(747,329,185,24,'#235266');txt('ПАРК-ОТЕЛЬ',840,341,16,'#fef5d8');txt('ИРБИС',840,371,32,'#f3ffff');
for(let i=0;i<4;i++)sparkle(808+i*21,107,9,gold,5,.46);
box(755,396,169,112,v(398,112,'#bd642f','#ffca73','#ffdd8f','#cf814e'));
for(let x of [760,789,841,890,916])box(x-2,394,5,116,ink);
box(757,416,164,5,ink);
for(let x of [829,849])box(x,452,4,27,'#6f4339');
for(let x of [760,790,842,895])poly([x,493,x+23,423,x+29,423,x+7,493],'#fff8df55');
for(let i=0;i<3;i++){box(750-16*i,506+8*i,181+32*i,9,slate);box(750-16*i,506+8*i,181+32*i,3,snow)}
for(const x of [695,841,1006,1165,1268,1381]){
glow(x,477,128,126,'#ffce7540');glow(x,543,139,92,'#ffaf545e');
for(let i=0;i<26;i++)box(x+(rnd()-.5)*53,532+rnd()*154,7+rnd()*41,2,'#ffc07926')
}
fir(561,532,1.08);fir(1446,532,.81);
drift(627,532,81,12);drift(986,531,71,7);drift(1488,532,78,11);
for(let i=0;i<24;i++)drift(rnd()*W,826+rnd()*24,50+rnd()*67,12+rnd()*20)
}
function river(){
box(0,0,W,332,v(0,332,'#385182','#6379ae','#d28eac','#ffc78e','#ffeaaa'));
glow(438,223,578,280,'#ffa14c99');
for(let i=0;i<36;i++){
let x=rnd()*W,y=rnd()*225+48,w=31+rnd()*145;
oval(x,y,w,3+rnd()*5,'#40296232');oval(x-19,y+6,w*.91,3,'#ffb88f8a');
if(i%4===0)for(let k=0;k<5;k++)oval(x+(rnd()-.5)*w,y-8,w*.3,6+rnd()*15,'#89517728')
}
glow(447,248,207,181,'#ffdc7dbd');oval(447,248,55,55,v(194,111,'#fffdd7','#ffefae'));
oval(490,272,81,3,'#ffc177a6');
for(let i=0;i<2;i++){
let y=310+i*16,a=[0,335];for(let x=0;x<1601;x+=8)a.push(x,y+Math.sin(x*.014+i*4)*6+Math.cos(x*.023)*3-rnd()*9);
poly([...a,1600,332],i?'#435067':'#895974')
}
for(let x=0;x<1590;x+=16){let y=318-rnd()*8;
if(x<245||x>1150){box(x,y-rnd()*26,14,24,'#46506a');box(x+1,y-3,3,4,'#ffc482')}
}
function crane(x,b,s,dir){
c.save();c.translate(x,b);c.scale(s*dir,s);
line([-19,0,-12,-81,7,-81,21,0],ink,5);box(-25,-89,43,14,ink);
box(-3,-111,17,25,ink);box(1,-108,10,7,'#f8be81');
line([-36,-85,17,-169,95,-196,3,-90],ink,4);
line([-20,-91,18,-152,82,-186,92,-193],slate,4);line([-26,-88,16,-184,95,-196,95,-103],slate,1.8);
line([18,-169,34,-163,33,-175,51,-170,52,-180,65,-176,68,-185,78,-182],ink,2);
line([95,-104,95,-98,91,-98],ink,3);light(16,-185,1.8,'#ff664a');
c.restore()
}
crane(70,332,.72,1);crane(1423,333,.9,-1);crane(1516,330,.68,-1);
box(0,330,W,223,v(331,223,'#fba976','#897698','#566e9f','#33547c','#243951'));
glow(447,358,201,187,'#fee188cd');
for(let i=0;i<850;i++){
let x=rnd()*W,y=334+rnd()*200,w=6+rnd()*(y-330)*.39;
oval(x,y,w,1.45*rnd()+.48,Math.abs(x-444)<65+rnd()*115?choose(['#ffdb807f','#fffad986','#f5a75199']):choose(['#f8bd915e','#2027476f','#a59bc980','#f4e3db5c']))
}
for(let [x,y,s] of [[333,159,1],[353,184,.66],[542,141,.8],[1003,221,.74],[1058,161,1],[1106,194,.86],[609,198,.6],[696,142,.76]]){
c.save();c.translate(x,y);c.scale(s,s);
c.beginPath();c.moveTo(-17,-6);c.quadraticCurveTo(-7,-8,0,1);c.quadraticCurveTo(8,-7,16,-6);c.lineTo(5,-1);c.lineTo(0,4);c.lineTo(-5,-1);c.closePath();c.fillStyle='#353456';c.fill();c.restore()
}
oval(1230,395,248,9,'#292b5477');
poly([1066,362,1130,362,1133,370,1395,370,1405,351,1467,348,1437,393,1096,394],'#293450');
poly([1082,381,1445,381,1437,393,1096,394],'#aa4434');
for(let i=0;i<5;i++)for(let j=0;j<2;j++){
let x=1163+i*45,y=327+j*21;
box(x,y,44,21,choose(['#96433c','#395f85','#c17b44','#5d6768']));
box(x,y,44,1,'#ffcb94');for(let k=1;k<11;k++)box(x+k*4,y+2,1.8,18,'#2d294559')
}
box(1088,308,63,53,'#d7c6ba');box(1082,296,73,20,'#fae2bd');
box(1084,301,69,11,slate);for(let i=0;i<7;i++)box(1086+i*10,301,2,11,cream);
box(1112,265,3,31,ink);box(1100,275,26,2,ink);box(1080,330,16,29,slate);box(1080,326,16,7,'#c05744');
oval(638,459,412,16,'#17243d8e');
poly([215,352,459,352,484,378,967,377,992,362,996,425,961,455,268,457,236,415],v(355,102,'#264579','#20375a','#132642'));
poly([215,353,270,457,298,456,259,350],h(215,88,'#ca8258','#974b3a','#203e62'));
poly([255,434,987,434,961,455,268,457],'#913837');
line([216,352,459,352,484,378,967,377,992,362],'#ecbe88',3);
line([237,413,432,406,473,391,995,390],'#111f38',5);
txt('ИРБИС-1',357,380,29,'#e1e6e8');
for(let i=0;i<7;i++){
let u=488+i*76;
oval(u+4,408,13,16,'#101c31');oval(u,405,13,16,'#162134');oval(u,405,7,9,'#345072');oval(u+1,405,5,7,'#0e2038');
line([u,390,u+3,377],'#7e8795',2)
}
for(let u of [237,283,390,428,606,663,953]){box(u,337+(u>459?26:0),6,16,ink);box(u-5,333+(u>459?26:0),16,5,slate)}
box(315,274,4,78,'#172b4c');box(292,274,49,4,'#c2bee0');box(300,277,4,16,ink);box(328,277,4,16,ink);
for(let x=481;x<715;x+=55){box(x,347,47,25,'#7390a0',2);box(x,347,47,5,'#f3d9b8')}
box(497,365,293,12,'#293b5c');box(712,314,154,62,'#8ba0b1');box(700,309,170,7,'#f9dfbe');
box(734,258,166,117,v(258,104,'#cfd7db','#ffecd3','#9cafc1'));box(865,258,35,111,'#7794af');
box(720,230,196,43,'#fff0d6');box(716,226,204,7,ink);
for(let i=0;i<8;i++){let x=730+22*i;box(x,237,17,25,v(237,25,'#12203a','#36567a'),2);poly([x,256,x+17,238,x+12,238,x,249],'#f6d69d4c')}
for(let j=0;j<2;j++)for(let i=0;i<5;i++){let x=744+23*i,y=287+42*j;box(x,y,14,17,slate,2);box(x+1,y+1,12,4,'#ffc875')}
box(916,300,42,73,slate,3);box(917,288,40,20,'#a3413d');box(917,280,40,10,ink);box(928,270,17,10,'#223954');
for(let x of [759,807,873]){box(x,187,4,40,slate);line([x-9,193,x+12,193],ink,3)}
box(811,115,4,116,ink);box(789,163,49,4,'#566780');box(802,139,23,4,'#5d677d');box(789,204,50,5,cream);
line([734,228,812,147,909,226],slate,1);line([766,224,812,166,875,225],slate,1);
light(813,115,3,'#ff6756');light(729,228,3,'#ffb258');light(914,228,3,'#99ffe4');
for(let [x,y,w] of [[342,350,112],[476,375,500],[694,310,209],[721,273,195]]){
line([x,y-25,x+w,y-25],cream,2);line([x,y-12,x+w,y-12],'#b1bcc8',1.8);
for(let j=0;j<=w;j+=22)box(x+j,y-26,2,26,'#d9d8d1')
}
for(let x of [762,854]){
oval(x,278,10,10,'#c24439');oval(x,278,6,6,'#fae5c4');box(x-1,268,3,5,'white');box(x-1,283,3,5,'white')
}
for(let i=0;i<38;i++){let x=267+rnd()*704;oval(x,455+rnd()*11,3+rnd()*21,1+rnd(),'#b17f8dad')}
box(0,508,W,312,v(508,312,'#dd9b79','#b87b6c','#865e69','#4b445e'));
glow(468,504,450,307,'#ffc6749b');
for(let y=512;y<820;y+=17+(y-512)*.076){box(0,y,W,2.4,'#4e425675');box(0,y+3,W,1.3,'#ffdeb96e')}
for(let i=0;i<570;i++)box(rnd()*W,514+rnd()*315,4+rnd()*71,rnd()*1.8,'#49264235');
box(0,501,W,12,ink);box(0,506,W,4,'#e5af88');
for(let x=30;x<1560;x+=155){
oval(x,531,32,6,'#2c274961');box(x-11,465,24,64,h(x-11,24,'#e5825c','#b1463f','#7d383b'));
oval(x,466,17,6,'#f99970');box(x-17,466,34,8,'#aa403a',3);oval(x,464,17,4,'#f6a878');
c.beginPath();c.moveTo(x,475);c.quadraticCurveTo(x+77,526,x+155,475);c.strokeStyle='#263045';c.lineWidth=4;c.stroke()
}
for(let [x,y,u] of [[247,351,185],[460,355,495],[974,376,960]]){
c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,443,u,475);c.strokeStyle='#8c5c42';c.lineWidth=5;c.stroke();c.strokeStyle='#ffcb95';c.lineWidth=2;c.stroke()
}
}
function lobby(){
park();paving(475,true);
box(0,0,689,474,h(0,689,'#463136','#a86947','#5e352d'));
for(let i=0;i<35;i++)box(i*20,94,3,382,'#301e2866');
box(660,114,900,20,ink);box(660,424,900,52,'#654437');box(660,418,900,13,ink);
for(let x=668;x<1565;x+=127){
box(x,117,6,304,ink);box(x,126,3,293,'#574743');
poly([x,401,x+87,129,x+103,129,x+22,401],'#fcffff20')
}
box(672,336,890,7,ink);
for(let x=682;x<1570;x+=210){
let g=h(x-48,96,'#775447','#b58e71','#754d3b','#c7ac87','#663d35');
poly([x-51,116,x+47,116,x+13,327,x+27,474,x-26,474,x-8,327],g);
box(x-14,324,29,9,gold,2);line([x-24,131,x-5,320,x-15,459],'#efcc935e',3)
}
box(0,0,1560,120,v(0,120,'#312631','#544043'));
for(let i=-100;i<1600;i+=30)line([i,0,800+(i-800)*.85,119],'#241f2a',3);
for(let j=1;j<10;j++)line([0,j*13,1560,j*13],'#291f26',3);
box(0,115,1560,25,v(115,22,'#74534b','#b88e64','#67463c'));box(0,133,1560,4,'#ffecb6');
for(let x of [381,935,1350]){
for(let j=0;j<3;j++)line([x,45,x-83+j*83,178],'#9c8369',1);
c.beginPath();c.ellipse(x,181,83,19,0,0,tau);c.lineWidth=14;c.strokeStyle='#c39865';c.stroke();c.lineWidth=8;c.strokeStyle='#ffeab4';c.stroke();
glow(x,186,153,87,'#ffcd7772');glow(x,242,196,189,'#fff0bb56')
}
box(240,219,347,145,'#4e3432',6);
box(244,223,339,137,v(222,141,'#5d3832','#9e5e3c','#643933'),4);
for(let i=0;i<4;i++)sparkle(379+i*23,250,6.6,gold,5,.46);
txt('ИРБИС',414,294,53,cream);txt('П А Р К - О Т Е Л Ь',414,334,14,gold);
for(let x of [187,618]){
box(x-29,259,59,114,'#513530',3);
for(let i=0;i<2;i++)for(let j=0;j<5;j++){
let u=x-25+i*26,b=263+j*21;
box(u,b,24,19,'#9b6343');box(u+8,b+7,9,4,'#dda867',1.7)
}
}
fir(99,500,1.05);drift(108,501,27,5);
oval(417,523,239,17,'#3722296e');
box(184,416,476,107,'#432f30',3);box(193,422,458,93,v(421,95,'#a25c3f','#673433'));
for(let i=0;i<34;i++)box(197+i*13.4,425,5,85,'#4f2e275e');
box(181,414,483,9,cream,2);box(173,403,499,14,v(403,15,'#f3d9b3','#9e7355'),5);
box(343,445,158,43,'#473030',3);txt('РЕСЕПШЕН',422,467,21,cream);
box(300,392,39,12,ink);box(280,354,81,44,ink,4);box(283,357,75,38,'#4b4d55',4);
box(578,392,52,10,'#7b472d',3);oval(604,392,20,5,gold);box(602,359,4,36,cream);
poly([587,328,621,328,633,361,575,361],v(329,32,'#d39053','#ffe49a'));
glow(603,354,98,95,'#ffd69690');oval(473,402,17,3,'#67352b');oval(473,397,11,6,gold);box(471,387,4,7,gold);
for(let x of [861,1306]){
oval(x,520,164,18,'#45273678');
for(let u of [x-112,x-47,x+52,x+108]){
box(u-23,387,46,89,'#8e694e',8);box(u-19,391,38,78,'#b5926d',8)
}
poly([x-135,420,x+135,420,x+155,459,x-155,459],v(420,40,'#d5bab1','#fffdf9'));
box(x-155,457,310,68,v(457,63,'#f4e3d3','#cab7ac'),4);
for(let j=0;j<6;j++){
let u=x-154+j*53;
poly([u,457,u+12,457,u+23,522,u+4,524],h(u,21,'#b4a1a074','#fffcf5bb','#b9988460'))
}
for(let u of [x-94,x,x+94]){
oval(u,446,34,7,'#c7a86a');oval(u,444,33,7,'#fffef9');oval(u,444,26,4,'#e1d9cb');oval(u,443,25,4,'#fff7e9');
line([u+35,440,u+40,451],'#81604f',2);line([u-35,440,u-40,451],'#977358',2);
for(let i=0;i<2;i++){
let q=u+9+i*15,b=430-i*3;
oval(q,b,7,1.5,'#fffefb');box(q-1,b-17,2,18,'#f5f8fff0');oval(q,b-22,6,10,'#ffffff82');
line([q-5,b-30,q-5,b-23,q-3,b-17,q,b-14,q+4,b-17,q+6,b-30],'#fff4d8',1.3)
}
}
glow(x,470,160,103,'#ffdb9135')
}
glow(449,528,219,90,'#ffcc6f52');glow(1087,567,349,223,'#e9c2a051')
}
if(place==='lodge')lodge();else if(place==='river')river();else lobby();
c.restore()
}
;
function workshopStudio(c,art,kind){
const bakery=kind==='bakery',truck=kind==='truck',pi=Math.PI,turn=pi*2;
c.save();c.lineJoin='round';c.lineCap='round';
let seed=381021;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function mix(x1,y1,x2,y2,colors){
const g=c.createLinearGradient(x1,y1,x2,y2);
colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
const H=(x,w,...cols)=>mix(x,0,x+w,0,cols),V=(y,h,...cols)=>mix(0,y,0,y+h,cols);
function draw(fill,stroke,size){
if(fill){c.fillStyle=fill;c.fill()}
if(stroke){c.lineWidth=size||1;c.strokeStyle=stroke;c.stroke()}
}
function box(x,y,w,h,f,r=0,s=null,l=1){
if(!r&&!s){c.fillStyle=f;c.fillRect(x,y,w,h);return}
c.beginPath();c.roundRect(x,y,w,h,r);draw(f,s,l)
}
function oval(x,y,w,h,f,s,l){c.beginPath();c.ellipse(x,y,w,h,0,0,turn);draw(f,s,l)}
function poly(a,f,s,l){
c.beginPath();c.moveTo(a[0],a[1]);
for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
c.closePath();draw(f,s,l)
}
function stroke(x,y,x1,y1,f,w=1){
c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);draw(null,f,w)
}
function curve(x,y,ax,ay,bx,by,X,Y,f,w=1){
c.beginPath();c.moveTo(x,y);c.bezierCurveTo(ax,ay,bx,by,X,Y);draw(null,f,w)
}
function local(x,y,a,s,fn){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1)c.scale(s,s);fn();c.restore()}
function text(str,x,y,size,color,align='center'){
c.font='bold '+size+'px Ropa, sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y)
}
function banner(pic,x,y,w,s){
if(pic&&pic.width)c.drawImage(pic,x,y,w,w*s)
}
function light(x,y,w,h,color){
local(x,y,0,1,()=>{
c.scale(w,h);
let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00');
box(-1,-1,2,2,g)
})
}
function winter(x,y,w,h,panes){
c.save();
c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
box(0,0,w,h,V(0,h,'#376093','#87b8d7','#fdd9b2','#fff6c8'));
light(w*.74,h*.54,w*.51,h*.79,'#fff7ccba');
for(let i=0;i<32;i++){
let x1=rand()*w,H=h*(.25+rand()*.36),W=w*(.04+rand()*.1);
box(x1,h-H,W,H,'#8ca8ba');
box(x1,h-H,W,3,'#fceddc');
for(let j=0;j<4;j++)for(let k=0;k<2;k++)box(x1+W*(k*.38+.15),h-H+j*11+6,W*.19,5,rand()<.2?'#ffeb99':'#778bab')
}
for(let i=0;i<18;i++){
let tx=w*rand(),ty=h*(.84+rand()*.14),th=h*(.26+rand()*.54);
let g=V(ty-th,th,'#799dab','#365c72');
for(let j=0;j<3;j++){
const ex=th*(.11+.029*j),top=ty-th+j*th*.2;
poly([tx,top,tx-ex,top+th*.43,tx+ex,top+th*.43],g);
poly([tx,top,tx-ex*.82,top+th*.33,tx-3,top+th*.25,tx+ex*.41,top+th*.27],'#e1e9e9')
}
}
box(0,h*.84,w,h*.2,V(h*.8,h*.2,'#d7eaf3','#fdf7e6','#bfd3e4'));
for(let i=0;i<62;i++)oval(rand()*w,rand()*h,rand()*1.8+.32,1,'#ffffffae');
for(let i=0;i<panes;i++){
const k=i*w/panes;
poly([k,0,k+19,0,k+82,h,k+54,h],'#f4fcff23');
box(k,0,6,h,bakery?'#fcfff5':'#253243');box(k+6,0,2,h,'#7995a6')
}
box(0,h*.26,w,bakery?7:4,bakery?'#fffef1':'#394454');
c.restore();
}
function floor(y){
const far=bakery?'#cfcdad':truck?'#858b92':'#5a6675';
const near=bakery?'#f5e5c4':truck?'#485965':'#233545';
box(0,y,1560,820-y,V(y,820-y,far,near));
for(let i=-6;i<=6;i++){
stroke(780+i*136,y,780+i*256,820,bakery?'#96795160':'#121f2b5a',1.25);
stroke(781+i*136,y,782+i*256,820,bakery?'#fff8df75':'#cfeeff20',1)
}
for(let j=0;j<5;j++){
let Y=y+30+j*51+j*j*9;
box(0,Y,1560,1.56,bakery?'#b6ad985c':'#19293e77');box(0,Y+2,1560,1,bakery?'#fff4d3':'#d0ecff2d')
}
if(!bakery){
const f=truck?'#fcc54c':'#ede7d4';
for(let side of [-1,1]){
let start=868+side*(truck?241:197);
poly([start,y,start+5,y,start+side*185+11,820,start+side*185,820],V(y,350,f+'5a',f+'a7'));
for(let i=0;i<5;i++){
const x=start+side*(16+i*13),Y=y+32+i*26;
poly([x,Y,x+side*15,Y,x+side*27,Y+12,x+side*8,Y+12],f+'9c')
}
}
for(let x of [251,1274]){
poly([x-33,509,x+3,509,x+109,820,x+25,820],'#aecfe520');
poly([x+16,509,x+36,509,x+135,820,x+125,820],'#f1f1ee15')
}
}else{
poly([91,y,443,y,704,820,85,820],'#fffbdd56');
for(let i=0;i<5;i++)poly([64+i*109,y,81+i*109,y,180+i*123,820,153+i*123,820],'#ae957930')
}
for(let i=0;i<810;i++){
const x=1560*rand(),Y=y+rand()*(820-y);
box(x,Y,.7+rand()*5.6,rand()*1.3,rand()>.54?'#18294416':'#ffffee1b')
}
box(0,y,1560,100,V(y,100,bakery?'#6249274c':'#10213b6e','#14233600'))
}
const steel=(x,w)=>H(x,w,'#465768','#b7c8ce','#f5faf7','#a2b3bb','#536374');
const copper=(x,w)=>H(x,w,'#925822','#f4bd69','#fff7cc','#cea156','#926234');
function rim(x,y,r,gold=false,tyre=true,n=5){
local(x,y,0,r/40,()=>{
if(tyre){
oval(0,0,41,41,V(-40,80,'#394353','#111b29','#121925'),'#09101a',1.2);
oval(0,0,36,36,null,'#4e5565',1);
for(let i=0;i<42;i++)local(0,0,turn*i/42,1,()=>stroke(-1,-40,1,-37,'#0e1624',1.8));
c.scale(.75,.75)
}
const metal=gold?copper:steel;
oval(0,0,40,40,metal(-38,75),'#0c1827',1.66);
oval(0,0,36,36,V(-34,65,'#08101b','#40404a'),'#a08b71',1.3);
oval(0,0,24,24,'#353a45','#606675',1);
for(let k=0;k<n;k++)local(0,0,turn*k/n,1,()=>{
poly([-5,-5,-3,-23,-10,-35,-6,-36,0,-28,6,-36,10,-35,3,-23,5,-5],metal(-8,16),'#232b39',.73);
oval(0,-11,2.1,2.1,'#111b29')
});
oval(0,0,7.3,7.3,metal(-7,14),'#242c37');
oval(0,0,4.6,4.6,'#2d3747')
})
}
function rack(x,y,w,h){
box(x-8,y+7,w+17,h,'#15213177',8);
box(x,y,w,h,V(y,h,'#111b28','#28303b'));
for(let i=0;i<w;i+=14)box(x+i,y,1,h,'#6573854a');
for(let i=0;i<h;i+=14)box(x,y+i,w,1,'#71829040');
for(let X of [x,x+w-6])box(X,y,6,h,steel(X,6));
const size=Math.min(w/3.3,h/2.26);
for(let row=0;row<2;row++){
box(x+3,y+row*h*.5,w-6,5,'#5e6572');box(x+7,y+row*h*.5+4,w-14,2,'#fff4c9');
for(let col=0;col<3;col++){
const X=x+(col+.5)*w/3,Y=y+(row+.5)*h/2;
oval(X+1,Y+4,size*.49,size*.47,'#04080d94');
rim(X,Y,size*.456,(col+row)%3===1,false,col+5);
}
}
}
function stack(x,y,n,r){
local(x,y,0,r/50,()=>{
oval(0,0,60,8,'#0d162582');
for(let i=0;i<n;i++){
const y=-22*(i+1);
box(-50,y,100,23,H(-50,100,'#111722','#293444','#0f1721','#1c2533','#0b121d'),5,'#161e2a');
for(let j=0;j<3;j++){
const Y=y+5+j*6;
stroke(-48,Y,48,Y,'#09121e',2);
for(let k=0;k<14;k++)stroke(-46+k*6.8,Y+1,-43+k*6.8,Y+5,'#050912',1.3)
}
if(i===n-1){oval(0,y+1,48,5,'#354152');oval(0,y,33,3.8,'#08131e');box(15,y+2,15,16,'#e4e6d9');box(15,y+5,15,4,'#e5443e')}
}
})
}
function cabinet(x,y,w,f){
oval(x+w*.5,y+2,w*.78,8,'#11203277');
for(let X of [x+9,x+w-10]){box(X-4,y-15,8,11,'#232a36');oval(X,y-4,5,5,'#0b1421','#627685',1.6)}
box(x,y-94,w,81,'#193043',4,'#07101f',2);
box(x+3,y-91,w-9,74,f,3);box(x+w-16,y-88,9,65,'#09253b52');
for(let i=0;i<5;i++){
const Y=y-86+i*14;
box(x+4,Y,w-21,2.4,'#102233c9');box(x+12,Y+2,w-36,2.4,'#ccd9dc')
}
box(x-4,y-100,w+8,9,V(y-100,9,'#94a9b5','#263344'),2);
for(let i=0;i<4;i++){const X=x+14+i*10,h=6+i%3*3;box(X,y-100-h,7,h,steel(X,7));oval(X+3.5,y-100-h,3,1,'#2c4157')}
box(x+w-34,y-111,26,10,'#112130',2);box(x+w-31,y-115,20,7,'#42657f',2)
}
function beam(x,y,w,h,lit){
box(x,y,w,h,'#222e41');box(x+2,y,w-6,h,lit?'#6c7377':'#4c5565');
box(x+4,y,3,h,'#9babb0');box(x+w-8,y,4,h,'#1c2b39');
for(let j=0;j<5;j++)box(x-3,y+j*h/5,w+5,5,'#273041')
}
function lamps(Y){
for(let i=0;i<5;i++){
const x=95+i*346,y=Y+((i%2)*18);
for(let xx of [x-46,x+46])stroke(xx,30,xx,y,'#1a2a3a',2);
box(x-65,y,130,11,'#1c2a3b',5);box(x-62,y+8,124,5,'#fffced',3);
light(x,y+13,129,67,'#fff2bb73');
poly([x-59,y+12,x+59,y+12,x+164,y+285,x-164,y+285],V(y,260,'#efffff2e','#fffdea00'))
}
}
function shell(){
box(0,0,1560,820,'#101d2e');
box(0,100,1560,364,V(90,360,...(truck?['#6f7a88','#c5c6c1','#a5b1b8']:['#1f2c3b','#364352','#26394c'])));
for(let y=108;y<453;y+=18){
box(0,y,1560,1.6,truck?'#35486133':'#10182752');box(0,y+2,1560,1,'#e8ebea1c')
}
box(0,390,1560,71,truck?'#617584':'#25303f');
box(0,380,1560,8,truck?'#f0aa3c':'#c5283c');
box(0,452,1560,9,'#1c2430');
box(0,0,1560,109,V(0,110,truck?'#839196':'#495463','#1c2a39'));
for(let i=-5;i<6;i++){
let x=756+i*155,dx=i*60;
poly([x+dx,0,x+dx+16,0,x+16,109,x,109],'#172338');
stroke(x+dx+2,0,x+2,109,'#6d7988',2);
for(let m=1;m<=7;m++)stroke(x+dx+m*22,0,x+m*22,108,'#15233366',1.46)
}
for(let y of [42,90,103]){
box(0,y,1560,8,'#172436');box(0,y,1560,1.64,'#82909a')
}
for(let x of [30,550,1144,1518])beam(x,107,21,353,truck);
box(0,121,1560,9,V(121,9,'#972e39','#df5f55','#852837'));
for(let x=15;x<1560;x+=110)box(x,118,6,14,'#5a6472');
floor(461);
}
function door(x,y,w,h){
box(x-13,y-12,w+26,h+11,'#142234',7);
box(x,y,w,h,V(y,h,'#7c909f','#c4d2d3','#778794'));
const d=h/8;
for(let i=0;i<8;i++){
const Y=y+i*d;
box(x,Y,w,2,'#516979');box(x,Y+3,w,2,'#ebeee485');
for(let X of [x+12,x+w*.25,x+w*.75,x+w-18])box(X,Y-2,7,9,'#5b7182',1)
}
for(let k=0;k<4;k++){
let a=x+w*k/4+9;
box(a-3,y+d+3,w/4-12,d-6,'#304050',6);
winter(a,y+d+6,w/4-18,d-12,1)
}
box(x-18,y-13,w+36,15,V(y-13,15,'#afbbbc','#677683','#263646'),3);
box(x,y+h-8,w,9,'#1b2b3a')
}
function signage(x,y,w,h,brand){
box(x+3,y+6,w,h,'#0f1a2da3',7);box(x,y,w,h,'#f7f8f3',6);
const a=Math.min(h*2.35,w*.52);
banner(art.irbis,x+14,y+(h-a*.33)/2,a,.33);
text(brand,x+(a+16+w)/2,y+h*.54,Math.min(w*.115,h*.53),'#263341')
}
function tyreShop(){
for(let x=52;x<542;x+=10){
box(x,138,8,308,V(139,309,'#875236','#d49554','#755039'));
box(x+1,138,2,308,'#ffdea041')
}
signage(164,163,268,62,'Tyres');
rack(74,241,245,162);
rack(1191,179,311,219);
door(681,186,372,272);
for(let x of [625,1078]){
box(x-9,488,70,12,'#273744',3);
box(x,216,36,278,H(x,36,'#811f39','#e9434e','#bf203b','#861731'),4);
box(x+6,220,4,264,'#fa7f75');
box(x-4,224,43,12,'#263341',2);
box(x+23,241,7,235,'#192634');
box(x+3,267,13,35,'#f6eed5',1);box(x+4,273,11,5,'#eeaa2d');
box(x-4,416,46,54,'#932438',5);
box(x+6,432,27,6,'#fcaf32');
let X=x>=800?x-55:x+30;
box(X,451,63,12,'#70263a');box(X,451,63,5,'#c73647')
}
box(615,197,509,22,V(197,22,'#f77458','#c72939','#8a283a'),3);
box(722,184,292,39,'#142334',4);
text('ШИНОМОНТАЖ',868,205,23,'#fff2ce');
for(let i=0;i<2;i++)oval(742+253*i,204,3.4,3.4,'#ffc450');
box(1055,384,23,41,'#152334',4);oval(1067,395,5,5,'#efe5c7');oval(1067,413,5,5,'#a8e294');
curve(1063,423,1020,499,1080,472,1081,455,'#182232',4);
box(334,256,181,125,'#243444',4,'#a4a499');
text('СЕРВИС',424,274,16,'#f4cd8e');
for(let i=0;i<4;i++){
text(['Подбор шин','Балансировка','Шиномонтаж','Автомойка'][i],358,298+i*20,13,'#fff9e6','left');
stroke(343,297+i*20,348,297+i*20,'#fb725f',3)
}
oval(369,497,150,13,'#0f1d2c75');
box(239,419,266,77,V(419,77,'#496075','#1b293b'),4,'#182338');
for(let x=248;x<505;x+=10)box(x,425,5,65,'#1f2c3d76');
box(230,410,284,12,'#101d2b',3);box(230,410,284,3,'#becccf');
box(240,424,265,3,'#ffe7a4');light(367,428,181,49,'#ffce7542');
banner(art.irbis,319,438,110,.33);
box(357,390,11,20,'#142537');box(340,406,46,4,'#283548');
box(322,365,79,41,'#192c3b',4,'#67737f',1.4);
oval(361,383,5,5,'#bccdd6');
box(420,397,27,13,'#192537',3);box(423,395,14,6,'#9ad2dd');
for(let i=0;i<5;i++){
box(262+i*10,393-(i%3)*3,9,17+(i%3)*3,['#fa503c','#4880a1','#dee6dd'][i%3],2);
box(264+i*10,389-(i%3)*3,5,5,'#142131')
}
stack(97,501,4,55);rim(177,450,49,true,true,6);stack(547,489,3,41);
box(1206,426,141,83,H(1206,141,'#7a2030','#e33a45','#9e1d30'),8,'#201e30',2);
box(1200,492,155,17,'#16263b');box(1239,461,68,17,'#222d38',3);
for(let i=0;i<6;i++)oval(1245+i*11,470,3,3,'#abbdc2');
box(1252,358,11,71,steel(1252,11));box(1218,325,81,48,'#182633',4,'#d7dbe0');
box(1223,330,71,36,'#306079',3);oval(1241,348,12,12,null,'#a6efaa',3);text('0 · 0',1274,348,16,'#efffee');
stroke(1341,449,1382,355,'#182636',11);stroke(1380,355,1451,355,'#222f3a',15);
box(1380,347,74,7,'#526678',3);box(1341,441,74,12,steel(1341,74));
rim(1389,444,47,false,true,5);stack(1495,498,4,44);
cabinet(1121,494,69,'#d22a40');
lamps(134);
}
function hangar(){
for(let x of [70,706,1194]){
const w=x===706?335:280;
box(x-7,146,w+14,105,'#33414b',4);winter(x,153,w,91,5);
box(x-12,248,w+24,6,steel(x-12,w+24))
}
door(365,168,173,290);
signage(709,264,314,54,'СТО');
for(let x of [596,1100]){
box(x+10,163,25,332,H(x+10,25,'#9b6122','#f4be25','#d99321','#835527'));
for(let j=0;j<2;j++){
const a=x-32+j*84;
stroke(a,493,x+20,361,'#694726',14);stroke(a,490,x+20,358,'#f1b71c',10);
oval(a,496,8.5,8.5,'#162a35');oval(a,496,4,4,'#adb9b3');
}
box(x-43,479,111,12,'#8e571a',3);box(x-45,477,116,7,'#ffca24',3);
}
box(583,145,566,33,V(145,33,'#f6d258','#d09012','#f4b51b','#976424'),3);
for(let i=0;i<6;i++)box(604+103*i,146,4,31,'#81511e');
box(929,138,84,38,'#1d3340',5);box(937,144,68,25,'#e1a91c');
for(let i=0;i<4;i++)oval(942+i*18,170,7,7,'#4c5653','#1c2528',2);
for(let x of [966,977])stroke(x,172,x,224,'#1a2636',2.2);
box(963,222,18,16,'#dd8225',4,'#704f25');
curve(972,238,989,249,959,258,965,244,'#263644',5);
curve(577,132,724,219,875,200,943,161,'#172435',3);
curve(577,132,760,221,863,177,943,161,'#455265',2);
oval(278,490,208,15,'#142d414d');
box(188,448,158,20,'#813326');box(159,467,215,10,'#b23731',3);
for(let x of [177,342]){
box(x,466,8,18,'#3d4c55');oval(x+7,484,9,9,'#162839');oval(x+7,484,5,5,'#758c93')
}
box(160,338,232,92,H(160,232,'#345056','#506d6e','#253e4a'),10,'#1f3747',4);
box(180,317,187,53,steel(180,187),8,'#2d4d57',2.7);
for(let i=0;i<6;i++){
let x=190+30*i;
box(x,309,26,22,V(309,22,'#697d7b','#283f46'),5);
box(x+5,302,16,6,'#253e4d');
curve(x+9,332,x+8,371,x+36,340,x+24,390,'#263642',15);
curve(x+9,331,x+8,370,x+36,339,x+24,389,'#9ca8a3',10);
curve(x+7,331,x+6,368,x+33,337,x+22,389,'#d3d5c6',3)
}
box(177,379,189,23,V(379,23,'#decb9f','#8e7d63','#503f31'),8);
for(let i=0;i<11;i++){let x=168+i*21;box(x,410,16,11,'#1a3039');oval(x+7,415,3,3,'#acc4bf')}
for(let j=0;j<2;j++){
let x=j?185:351,y=j?390:405,r=j?28:39;
oval(x,y,r+3,r+3,'#1c2a36');
oval(x,y,r,r,steel(x-r,r*2));
oval(x,y,r*.72,r*.72,'#203c45');
oval(x,y,r*.43,r*.43,steel(x-r/2,r));oval(x,y,r*.22,r*.22,'#233748');
for(let i=0;i<8;i++){const a=i*pi/4;oval(x+r*.86*Math.cos(a),y+r*.86*Math.sin(a),2.3,2.3,'#273b48')}
}
curve(249,317,248,273,392,270,391,384,'#88272b',8);
curve(249,315,248,271,392,268,391,382,'#fa8658',2);
cabinet(407,510,118,'#bb3430');stack(57,514,4,69);rim(119,453,61,false,true,8);
for(let x of [1245,1464])box(x,411,12,71,steel(x,12));
box(1228,407,276,12,'#2d4857',2);
box(1277,298,186,97,'#2c5064',6,'#18283a',3);
for(let y=304;y<392;y+=10)for(let x=1284;x<1455;x+=10)box(x,y,2,2,'#83a3a8');
for(let i=0;i<6;i++){
let x=1294+i*17,y=322;
oval(x,y,5,5,'#bbc7c0');oval(x,y,2.5,2.5,'#364c58');
stroke(x,y,x,y+34+i*4,'#c7c9bd',4.5);
box(x-3,y+22,6,16+i*4,i%2?'#a44038':'#dcab24',1.8)
}
box(1317,124,80,113,H(1317,80,'#364c50','#829298','#233a43'));
for(let j=0;j<6;j++)box(1316,130+j*17,82,2,'#304352');
poly([1315,210,1399,210,1504,287,1217,287],V(210,77,'#263c43','#384d53','#112939'));
box(1216,284,289,9,'#182435');box(1248,293,222,6,'#fef5d6');
light(1358,319,165,85,'#f6fbdd76');
cabinet(1213,513,128,'#346378');
for(let i=0;i<6;i++){
const k=i*3;
oval(1440+k,402+k,35,48,null,'#3c2528',5);
oval(1441+k,403+k,35,48,null,'#cd452b',3)
}
curve(1490,425,1514,567,1256,469,1192,516,'#182938',5);
stack(1493,510,3,51);rim(1400,465,52,true,true,6);
poly([733,465,1007,465,1044,537,691,537],'#343f46','#ad8c4d',2);
for(let i=0;i<12;i++){
let y=470+i*5.7;stroke(735-i*3.4,y,1006+i*3.4,y,'#607581',3)
}
lamps(88)
}
function bread(x,y,angle,s){
local(x,y,angle,s,()=>{
const brown='#a14c20',edge='#843b1c';
oval(0,6,23,4,'#6d311f38');
poly([-22,9,-20,1,-17,-4,-10,-9,4,-10,13,-8,20,-2,23,8,14,4,0,6,-13,4],V(-9,18,'#fcbf4a','#e48622','#984422'),edge,1);
for(let j=0;j<5;j++){
const m=j-2;
local(7*m,Math.abs(m)*2-2,m*.36,1-Math.abs(m)*.17,()=>{
box(-5.4,-7.2,10.8,14,V(-7,14,'#e79226','#fbc561','#dc7023','#ae4c1b'),3.2,brown,1);
stroke(-2,-5,.8,-5.7,'#fff3ba',1.7)
})
}
})
}
function pastryRack(x,y,n){
box(x-3,y+2,155,216,'#7556334d',7);
box(x+4,y,140,208,V(y,208,'#a9b5b4','#b9bec1','#7a959c'));
for(let X of [x,x+144]){
box(X,y,8,223,steel(X,8));oval(X+5,y+226,6,6,'#385562');oval(X+5,y+226,3,3,'#abb8be')
}
for(let j=0;j<8;j++){
const Y=y+j*26;
if(j<n){for(let k=0;k<4;k++)bread(x+25+34*k,Y+13,0,.67)}
box(x+6,Y+16,139,8,V(Y+16,8,'#eef5ee','#a1b1b8','#5f6e72'),1)
}
box(x-3,y-3,158,9,V(y-3,9,'#f3f5ec','#899b9d'),2)
}
function worktable(x,y,w,h){
oval(x+w/2,y+h-1,w*.62,8,'#87642a43');
for(let X of [x+9,x+w-23]){
box(X,y+8,13,h-8,steel(X,13));box(X-1,y+h-6,15,7,'#455962',2)
}
box(x+12,y+h-25,w-25,10,V(y+h-25,10,'#f5f6e4','#899e9e','#617377'));
box(x+15,y+9,w-30,h-34,V(y+9,h-34,'#869ba4','#cad7d9','#afc2c6'));
const mid=x+w/2;
stroke(mid,y+9,mid,y+h-25,'#688493',1.6);
for(let X of [mid-16,mid+14])stroke(X,y+23,X,y+h-33,'#485c6a',3);
box(x,y,w,13,V(y,13,'#fffef7','#bdc8c0','#889693'),2);
box(x,y,w,3,'#f7f5ea',1);
box(x,y+13,w,3,'#586e7b')
}
function shop(){
box(0,0,1560,820,V(50,414,'#96724e','#f6e6c6','#f3efd8','#b4c6a5'));
for(let y=116;y<459;y+=27){
box(0,y,1560,1.5,'#927d5942');box(0,y+2,1560,.75,'#fffbee94');
for(let x=0;x<1560;x+=64)box(x+(y%2?32:0),y,1,27,'#81745638')
}
box(0,353,1560,104,V(353,104,'#b2d26a','#759a40'));
box(0,348,1560,6,'#598031');box(0,361,1560,3,'#ffedab');box(0,450,1560,7,'#536e52');
box(0,0,1560,106,V(0,105,'#a49073','#eece98','#f7e5bf'));
for(let i=-6;i<=6;i++){
let x=779+i*154;
poly([x,109,x+18,109,x+18+i*52,0,x+i*52,0],'#805d42');stroke(x,106,x+i*52,0,'#ba9367',3)
}
box(0,96,1560,14,'#866340');box(0,96,1560,5,'#d8a76a');
for(let x of [33,304,904]){
const w=x===904?186:235;
box(x-10,149,w+21,194,'#9b896d',4);
box(x-7,146,w+14,194,'#fffef2',4);
winter(x,152,w,180,3);
box(x-16,335,w+32,9,'#fdf7e4');box(x-14,343,w+32,4,'#88765c')
}
box(1105,132,427,329,'#7d9389',7);box(1113,139,411,315,'#e7e4d1',4);
box(1125,149,389,305,'#485a60');
winter(1129,153,381,301,3);
box(1128,149,384,100,V(151,95,'#758f88','#b7c9bf','#ebeadb'));
for(let i=0;i<5;i++){
const y=151+i*19;
box(1128,y,384,2,'#809698');box(1128,y+2,384,1,'#e4f0e5')
}
box(1128,243,384,7,'#536e7c');
for(let x of [1123,1513]){box(x,149,8,308,steel(x,8));box(x-5,373,18,84,'#eeaa36');for(let i=0;i<4;i++)poly([x-5,380+i*21,x+13,391+i*21,x+13,400+i*21,x-5,389+i*21],'#334052')}
box(1148,163,335,48,'#396449',4);text('ОТГРУЗКА',1317,189,24,'#fcfff0');
box(567,152,308,145,'#76532f5c',8);
box(562,143,308,145,'#fffdf4',8,'#d8c7a2',2);
banner(art.chef,603,153,232,.458);
light(726,198,205,172,'#ffffea2b');
floor(457);
for(let i=0;i<4;i++)poly([38+i*118,343,133+i*118,343,401+i*118,649,249+i*118,649],V(343,308,'#fffbe159','#fffad500'));
pastryRack(39,263,7);pastryRack(540,269,6);
if(art.baker&&art.baker.width){
box(715,282,149,93,'#6e563f45',5);box(711,277,149,93,'#fefbe9',5,'#916438');
banner(art.baker,717,283,137,.59)
}
box(198,400,325,57,V(400,57,'#6f8387','#b2c2bf'));
box(193,394,336,9,'#e6e9db',2);
for(let i=0;i<4;i++){
const x=385+i*34,y=350+10*(i%2);
box(x,y,26,394-y,'#f5f4e3',4,'#b2ab9b');box(x-1,y-2,28,5,'#6d9557',1);box(x+2,y+9,22,10,'#dcab4c')
}
box(235,382,115,13,steel(235,115),4);
box(239,302,31,86,H(239,31,'#5e7d37','#a5c350','#657f30'),9);
box(239,289,101,34,V(289,34,'#dbe778','#afca45','#6f9634'),12,'#5e7134',1);
oval(257,307,8,8,'#435f30');oval(257,307,4,4,'#f7e8bb');
box(308,323,5,30,steel(308,5));
oval(312,350,32,4,'#808781');
c.beginPath();c.moveTo(278,348);c.lineTo(346,348);c.quadraticCurveTo(341,383,313,383);c.quadraticCurveTo(285,384,278,348);draw(steel(278,68));
worktable(213,429,321,78);
poly([214,429,242,400,509,400,533,429],'#dcad6d','#aa6e41',2);
oval(395,414,49,10,'#ffedc1','#edc586',1);
oval(390,412,35,6,'#f9dfae');
stroke(247,406,348,420,'#a47242',5);stroke(269,409,327,417,'#7f482d',14);stroke(269,408,327,416,'#d39351',12);stroke(269,405,327,413,'#e8b779',3);
for(let i=0;i<3;i++)bread(464+i*16,417-(i%2)*7,i*.4,.47);
for(let i=0;i<3;i++)box(698+i*21,377-i*3,76,8,steel(698+i*21,76),2);
box(694,384,360,46,V(384,46,'#738e98','#d0dfd6'));
box(693,381,363,9,'#d3d7c9',3);
for(let i=0;i<4;i++){
let x=871+i*47,y=338;
box(x,y,45,43,'#ca965a',1,'#976334',1);box(x+18,y,9,43,'#91b843');box(x+6,y+9,33,19,'#fffbe8',1);banner(art.chef,x+9,y+12,26,.46)
}
for(let x of [134,411,711,970,1298]){
let y=x===711?127:156;
stroke(x,30,x,y-19,'#536453',3);
box(x-10,y-27,20,19,'#527247',5);
c.beginPath();c.moveTo(x-43,y);c.quadraticCurveTo(x,y-48,x+43,y);draw(V(y-26,26,'#819d49','#345e44'));
oval(x,y,43,5,'#435a35');oval(x,y,38,3,'#fff7c0');
light(x,y+8,93,76,'#fffad1af');
poly([x-32,y,x+32,y,x+123,y+287,x-123,y+287],V(y,287,'#fff4bf3d','#fff4ba00'))
}
}
if(kind==='front')worktable(735,450,285,80);
else if(bakery)shop();
else{shell();if(truck)hangar();else tyreShop()}
c.restore()
}
function servicePaint(c,art,truck){workshopStudio(c,art,truck?'truck':'tyres')}
function factoryPaint(c,art){workshopStudio(c,art,'bakery')}
function factoryFront(c,art){workshopStudio(c,art,'front')}
;
function oilPaint(c,art){irbisIndustryScene(c,art,0)}
function warehousePaint(c,art,chelny=false){irbisIndustryScene(c,art,chelny?2:1)}
function irbisIndustryScene(c,art,kind){
c.save();c.lineJoin='round';c.lineCap='round';let seed=1825+kind;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
const grad=(x,y,w,h,...a)=>{const g=c.createLinearGradient(x,y,x+w,y+h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const v=(y,h,...a)=>grad(0,y,0,h,...a),u=(x,w,...a)=>grad(x,0,w,0,...a);
const B=(x,y,w,h,f,r=0)=>{c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const O=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()};
const T=(label,x,y,size,f)=>{c.fillStyle=f;c.font='bold '+size+'px Ropa,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x,y)};
const L=(x,y,X,Y,f,w=1)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
const P=(f,...a)=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const G=(x,y,w,h,f)=>{c.save();c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');B(-1,-1,2,2,g);c.restore()};
const ink='#17233a',dark='#233348',steel='#9caaba',amber='#ffbd45',cream='#ffefbf',white='#eaf4ff',red='#d81e36',blue='#36628a',ice='#bdd3ed';
const bulb=(x,y,s,col='#ffdc78')=>{G(x,y,s*5,s*5,col+'98');O(x,y,s,s,col);O(x,y,s*.6,s*.6,'#fff7dd')};
const logo=(x,y,w)=>{if(art.irbis)c.drawImage(art.irbis,x-w*.5,y-w/6,w,w/3);else T('IRBIS',x,y,w*.2,red)};
function bars(x,y,w,h,f){for(let i=0;i<=w;i+=16){B(x+i,y,1.3,h,f);B(x+i+2,y,1,h,'#ffffff2b')}}
function posts(x,y,n,dx){for(let i=0;i<n;i++){
let X=x+i*dx;O(X,y+1,19,4,'#0e1c32ae');B(X-6,y-54,12,53,u(X-6,12,'#d27a13','#ffdc5e','#ce7923'),3);
for(let j=0;j<2;j++)B(X-6,y-43+j*20,12,9,ink);
B(X-10,y-4,20,6,dark,2);B(X-6,y-55,12,3,cream,2)
}}
function winter(){
B(0,0,1560,515,v(0,480,'#0c1937','#334673','#a17aa2','#ffbc91'));
G(890,398,870,270,'#ffb47663');
for(let i=0;i<220;i++)O(rand()*1560,rand()*300,.5+rand(),.5+rand(),'#dae8ffe1');
O(150,129,24,24,'#fff0cc');G(150,129,97,96,'#ffefcc52');
for(let i=0;i<30;i++){
let x=i*55,y=277+rand()*85;B(x,y,55,209,'#45547b');
for(let a=0;a<5;a++)for(let b=0;b<10;b++)B(x+4+10*a,y+6+13*b,5,8,rand()>.63?'#ffe9ae':'#364970')
}
for(let x=0;x<1604;x+=18){
let H=35+rand()*68;P('#233952',x-24,445,x,430-H,x+25,445);P('#6986ad',x-17,413,x,429-H,x+12,410,x,403)
}
B(0,436,1560,116,v(436,116,ice,'#7796bc','#32476a'));
for(let j=0;j<40;j++)O(rand()*1560,441+rand()*36,rand()*77+30,rand()*12+3,j%3?'#98b1d0':'#b3c9e8')
}
function floor(indoor=false){
B(0,495,1560,325,indoor?v(495,325,'#354560','#8d99a5','#777c8a','#424c62'):v(495,325,'#324463','#607391','#424f6c','#1f2946'));
let F=indoor?'#ffffff30':'#a2b9ec30';
for(let i=-5;i<=5;i++)L(780+i*181,495,780+i*345,820,'#172a414a',1.8);
for(let j of [560,665,809]){L(0,j,1560,j,'#131d3e51',1.7);L(0,j+2,1560,j+2,F)}
for(let a of [200,555,992,1367]){
let d=(a-780)*.52;P(v(515,277,'#ffd261ba','#fbbc5a10'),a,515,a+8,515,a+d+15,808,a+d,808)
}
for(let i=0;i<1800;i++){
const x=rand()*1560,y=500+rand()*313;B(x,y,rand()*(indoor?3:12),rand()*1.8+.25,rand()>.45?'#0c163a2c':F)
}
for(let x of [198,416,780,1160,1420]){G(x,550,175,218,indoor?'#e4faff50':'#a9d8ff64');G(x,530,159,40,'#1c1c346e')}
B(0,496,1560,31,v(496,31,'#15193182','#15234000'));
if(!indoor){
for(let k=0;k<2;k++){
const a=764+k*45;L(-140,a,1730,a-44,'#14193e5d',17);L(-140,a,1730,a-44,'#8199ba4b',2);
for(let i=0;i<124;i++){let x=i*13,y=a-44*(140+x)/1870;L(x,y,x-5,y-7,'#10234454',2);L(x,y,x+7,y+6,'#12284f65',2)}
}
for(let j=0;j<85;j++){let x=rand()*1560;O(x,811+rand()*27,18+rand()*59,7+rand()*21,j%2?'#9eb7d5':'#7e99be')}
}
}
function beam(x,y,w,h){B(x,y,w,h,v(y,h,'#899ab0','#29364d','#14223b','#515b73'))}
function lamp(x,y,w){
B(x-w/2-5,y-5,w+10,11,ink,2);B(x-w/2,y,w,6,cream,2);G(x,y+3,w*.97,38,'#ffdb7765');
P(v(y,160,'#ffe79d3f','#ffd78b00'),x-w/2,y,x+w/2,y,x+w/2+57,y+170,x-w/2-57,y+170)
}
function tank(cx,bottom,w,H,id){
const x=cx-w*.5,y=bottom-H,k=w/230;
c.save();c.translate(x,y);c.scale(k,k);let h=H/k;
O(115,h,116,18,'#435572');B(0,0,230,h,u(0,230,'#677697','#a2bad6','#e0e6ea','#ffedd3','#bac4d1','#6982a5'));
for(let j=0;j<h-15;j+=29){O(115,j,115.5,8,'#35415f34');B(0,j,230,8,'#9babc50a');O(115,j,115.5,6.6,'#a2b7c439')}
B(0,8,230,8,'#acd237');B(0,h-51,230,11,'#99c034');B(0,h-40,230,3,white);
for(let a of [18,76,165,208])B(a,18,1,h-25,'#4e607a30');
O(115,0,116,15,'#778ea5');O(115,-3,115,13,white);
for(let j=-1;j<2;j++){L(6,-6+j*9,224,-6+j*9,'#89583e',1.8)}
for(let i=6;i<228;i+=18)L(i,-17,i,6,'#ba6934',2);
B(169,-30,4,30,dark);bulb(171,-31,2.1,'#ff3841');
const h0=Math.min(h*.45,65);
if(art.irbis){let k0=art.irbis.naturalHeight||art.irbis.height;c.drawImage(art.irbis,0,0,k0,k0,84,h0-29,61,61)}
T(id,115,h0+48,12,dark);
for(let j=0;j<h-14;j+=10)L(18,j,29,j,dark,1.8);L(18,-12,18,h,dark,2.5);L(29,-12,29,h,dark,2.5);L(20,-12,20,h,steel,1);
c.restore()
}
function sign(s,x,y,w,f=ink){
B(x-w*.5-2,y-19,w+4,41,'#0e112649',6);B(x-w*.5,y-21,w,39,f,4);
B(x-w*.5+4,y-20,w-8,1,'#ffffff60');T(s,x,y,18,white)
}
function oilHouse(x,y,w,h){
B(x,y,w,h,v(y,h,'#52668b','#d5d9de','#869cbc'));bars(x,y,w-9,h,'#344e753e');
B(x,y+h-21,w,20,'#25354b');B(x,y+14,w,10,'#aacb29');
beam(x-10,y-8,w+20,17);B(x-13,y-12,w+26,6,white,3);
for(let j=0;j<12;j++){let a=x+rand()*w;P('#bfd5e6',a,y-8,a+4,y+2+rand()*10,a+7,y-8)}
G(x+w/2,y+h,w*.76,20,'#08183388')
}
function pane(x,y,w,h){
B(x-6,y-6,w+12,h+12,'#edf5ff',2);B(x-3,y-3,w+6,h+6,ink);
B(x,y,w,h,v(y,h,'#d88748','#ffdf91','#fff0bc'));G(x+w/2,y+h*.6,w*.84,h,'#ffd26f75');
P('#ffffff3d',x+9,y,x+w*.4,y,x+19,y+h,x,y+h)
}
function oil(){
winter();
for(let [x,W,Y,id] of [[85,172,226,'РВС'],[294,224,190,'РВС'],[532,186,244,'РВС'],[809,244,183,'РВС'],[1064,195,225,'РВС'],[1333,246,188,'РВС'],[1533,131,256,'РВС']])tank(x,430,W,430-Y,id);
floor();
for(let x=0;x<=1560;x+=130){B(x,399,11,85,dark);B(x-7,470,26,10,steel)}
for(let y of [399,426,454]){
B(0,y,1560,16,v(y,16,'#627b95','#d4e4ec','#7a92a9','#354961'));
for(let x=37;x<=1560;x+=120)B(x,y-2,7,20,dark,2)
}
for(let x of [124,546,943,1507]){
B(x,205,5,294,ink);B(x-12,475,29,25,dark);B(x-25,207,54,10,dark);
for(let i=0;i<3;i++)bulb(x-13+i*15,213,5);G(x,259,92,157,'#ffcf6b45')
}
oilHouse(171,290,344,231);
sign('РАЗДЕВАЛКА',359,334,195);
B(302,362,113,154,ink,2);B(308,367,101,149,blue);B(311,370,95,144,grad(311,371,60,130,'#6184a0','#233d5b'));
pane(323,380,70,53);B(328,387,5,46,dark);B(383,387,5,46,dark);L(393,454,378,454,cream,4);B(288,513,142,8,dark);B(270,520,178,9,steel);
pane(193,382,82,73);B(230,381,5,75,ink);
for(let X of [212,249]){
L(X,385,X,397,ink,2);P('#3b5572',X-14,400,X-4,395,X+4,395,X+15,400,X+14,431,X+9,431,X+9,445,X-8,445,X-8,431,X-14,431);
B(X-8,416,17,5,amber);B(X-8,429,17,3,'#bcdde5')
}
B(431,402,52,54,white,2);O(457,429,22,22,blue);O(457,430,14,12,white);B(441,436,32,3,white);B(441,440,32,6,blue);
oilHouse(568,319,351,199);sign('ЛАБОРАТОРИЯ',750,354,215);
pane(601,393,277,82);B(602,455,276,19,'#9c6554');B(601,454,278,4,ink);B(600,415,277,4,'#9a583b');
for(let i=0;i<10;i++){let x=610+i*15;B(x,403+3*(i%2),10,12-3*(i%2),[blue,'#868985','#965629'][i%3],2);B(x+2,401+3*(i%2),6,4,dark)}
for(let i=0;i<5;i++){
let x=616+25*i;B(x,429,8,20,'#c7e9ef');P('#9ad1df',x,431,x+8,431,x+15,453,x-7,453);P(i%2?'#1f8eab':'#eba20f',x-3,444,x+10,444,x+13,452,x-5,452)
}
B(787,419,62,32,ink,2);B(791,423,54,24,'#447f99');L(795,440,805,432,white,2);L(805,432,817,441,white,2);L(817,441,834,427,white,2);B(815,451,6,4,ink);
B(741,388,8,93,dark);B(588,479,307,7,ink);lamp(357,299,82);lamp(767,328,90);
for(let x of [976,1434]){B(x,265,23,244,u(x,23,'#738eaa','#dfebf0','#536c82'));B(x-7,484,37,29,dark);for(let y of [413,438,463])B(x,y,22,10,amber)}
P('#3c465d',937,265,1491,265,1422,312,1002,312);beam(934,225,560,47);B(934,223,560,6,white);B(934,264,560,7,'#add433');
B(953,233,93,26,white,3);logo(999,246,71);T('НАЛИВНОЙ ПОСТ',1219,246,21,white);
for(let x of [1053,1210,1369])lamp(x,292,69);
B(995,318,413,8,amber);for(let x of [1068,1383]){B(x,326,8,71,steel);B(x-6,392,20,12,dark)}
for(let i=0;i<5;i++){B(1006+i*23,357,12,93,steel);B(1004+i*23,382,16,15,red)}
posts(948,531,2,78);posts(1413,531,2,70);
for(let x of [104,502,567,949,1468])for(let i=0;i<6;i++)O(x-26+rand()*51,515+rand()*9,12+rand()*20,4+10*rand(),i%2?ice:'#98afcb')
}
function pack(x,b,w,h,tape=true){
B(x+2,b-h,w,h,'#101f3299',1);B(x,b-h,w-1,h-1,v(b-h,h,'#e3b57c','#c68c57','#ac7243'),2);
B(x+1,b-h+1,w-3,2,'#efca93');if(tape)B(x+w*.39,b-h,w*.17,h,'#f3d9aa8f');
B(x+3,b-h+6,w*.34,h*.31,cream,1);B(x+5,b-h+8,w*.23,2,ink);
for(let i=0;i<5;i++)B(x+6+2*i,b-h+12,1,3,dark);
L(x+w-7,b-4,x+w-7,b-13,dark,1);L(x+w-11,b-4,x+w-11,b-13,dark,1)
}
function drum(x,b,w,h,black=false){
const col=black?['#121b27','#556274','#222b3a','#101d26']:['#7c1432','#ef3c41','#c71932','#73152a'];
O(x+w*.5,b-1,w*.5,4,ink);B(x,b-h,w,h,u(x,w,...col),3);O(x+w*.5,b-h,w*.5,3,col[1]);
B(x,b-h*.72,w,h*.36,u(x,w,'#a5a8b7','#fff6e2','#beccd2'));T('OIL',x+w*.5,b-h*.54,w*.27,black?dark:red);
for(let yy of [b-h*.76,b-h*.32,b-3]){B(x-1,yy,w+2,3,col[0],1);B(x-1,yy,w+2,1.3,'#f2ded676',1)}
}
function skid(x,y,w){
B(x,y,w,12,'#553834');B(x,y,w,4,'#e6b580');B(x,y+9,w,3,'#bc7a48');
for(let a of [x,x+w*.44,x+w-12])B(a,y+4,12,6,'#a56838')
}
function rack(x,w,levels){
let h=levels*108,y=510-h;
B(x,y,w,h,ink);B(x+4,y,w-8,h,v(y,h,'#27354c','#48536b','#1b2b3f'));
for(let i=0;i<levels;i++){
let Y=495-i*108;B(x+8,Y-85,w-16,81,v(Y-85,81,'#17243c99','#43547621'));let k=(w-27)/2;
for(let j=0;j<2;j++){
let X=x+11+j*(k+5);skid(X,Y-8,k);
if(rand()>.42){for(let z=0;z<3;z++)drum(X+2+z*k/3,Y-8,k/3-4,63,rand()>.77)}
else{
let m=rand()>.5?2:3,n=rand()>.55?3:2;
for(let q=0;q<m;q++)for(let r=0;r<n;r++)pack(X+2+r*k/n,Y-8-q*67/m,k/n-2,67/m,rand()>.1);
if(rand()>.46){B(X+1,Y-75,k-2,67,'#d7f0ff24');for(let z=0;z<5;z++)L(X+1,Y-14-12*z,X+k-2,Y-18-12*z,'#e4f7ff59',2)}
}
}
B(x,Y+3,w,13,v(Y+3,13,'#ea5c48','#cb2535','#821c31'));
for(let X of [x+22,x+w*.5+22]){B(X,Y+4,27,9,cream,1);B(X+2,Y+7,17,2,ink)}
}
for(let X of [x,x+w-9]){
B(X,y-5,10,h+14,u(X,10,'#8b96a2','#ced3d7','#465471'));for(let i=0;i<h;i+=14)B(X+3,y+i,3,6,'#253247',1)
}
G(x+w/2,519,w*.7,15,'#14223dad')
}
function booth(){
G(813,521,212,21,'#101a32b3');B(678,314,283,202,v(314,206,'#eae2d7','#819eb2'),3);bars(678,328,280,182,'#4e67734e');
B(673,307,292,16,blue,3);sign('ВЫДАЧА ЗАКАЗОВ',819,350,236);pane(701,385,237,85);B(705,418,230,4,dark);
for(let i=0;i<18;i++){let x=708+i*12,h=15+rand()*12;B(x,418-h,10,h,[blue,red,ink,'#a97246'][i%4]);B(x+2,421-h,6,6,white)}
B(690,460,256,57,blue);B(687,450,263,12,dark);B(687,450,263,3,ice);
for(let i=0;i<3;i++){B(714+i*2,444-i*3,40,4,white);B(724+i*2,444-i*3,13,1,steel)}
B(864,424,45,24,ink,2);B(867,427,39,14,'#939ba2');B(872,410,27,17,white);for(let i=0;i<4;i++)B(875,413+i*3,17,1,ink);
B(916,429,13,24,dark,2);L(921,435,915,417,red,2);L(922,435,926,414,blue,2);
lamp(820,322,83);if(kind===2)B(673,303,292,6,white,3)
}
function forklift(){
c.save();c.translate(361,509);G(0,6,124,14,'#0e122acc');
B(-107,-52,128,45,amber,9);B(-106,-17,130,16,dark,4);
B(-70,-114,7,67,dark);L(-64,-115,6,-115,dark,7);L(6,-115,20,-42,dark,7);
P('#abebf527',-62,-110,4,-110,15,-52,-62,-52);
B(-61,-80,10,28,ink,4);B(-60,-62,32,8,ink,3);L(-20,-52,-9,-76,dark,5);L(-20,-79,-2,-74,ink,5);
B(-106,-65,30,17,amber,4);B(-107,-39,18,4,ink);B(-106,-29,19,4,ink);B(-105,-58,7,8,red);
B(-69,-122,77,8,amber,3);bulb(-48,-127,4,'#ffb945');
for(let x of [-76,11]){O(x,-12,21,21,ink);O(x,-12,12,12,steel);O(x,-12,6,6,dark)}
B(30,-156,18,149,dark);B(35,-153,4,143,steel);B(43,-41,9,34,ink);B(43,-10,127,7,ink);
skid(53,-22,115);for(let i=0;i<2;i++)pack(57+i*54,-22,53,43);pack(79,-65,59,39);
c.restore()
}
function warehouse(){
if(kind===1){
B(0,0,1560,522,v(0,517,'#1d293b','#45617c','#b9d1da','#475e74'));
bars(0,23,1560,438,'#222d443f');
for(let i=-10;i<11;i++){let x=780+202*i;L(x,0,780+128*i,94,'#708298',12);L(x,0,780+128*i,94,dark,5)}
beam(0,72,1560,10);beam(0,119,1560,10);
for(let i=0;i<24;i++)L(i*68,i%2?75:124,(i+1)*68,i%2?124:75,'#18273c',5);
for(let i=0;i<16;i++){B(i*108,147,98,93,v(147,93,'#c7eaf3','#91adc4'));B(i*108,188,98,5,dark);B(i*108+48,147,5,92,dark)}
beam(0,243,1560,13);floor(true);
for(let x of [0,326,983,1274])rack(x,x<900?326:295,3);
B(659,169,318,129,ink,5);B(664,174,308,119,'#f3f5ef',3);T('ТРАНЗИТ-ОЙЛ',817,219,38,blue);B(694,246,247,4,red);T('КАЗАНЬ',817,270,18,ink);
for(let x of [150,484,814,1132,1430]){lamp(x,122,109);G(x,223,150,224,'#fff6b557')}
sign('ОТБОР ЗАКАЗА',418,252,205);skid(366,501,113);for(let i=0;i<2;i++)pack(368+i*56,501,54,39);pack(389,462,64,40);
posts(621,518,1,0);posts(1002,518,1,0)
}else{
winter();floor();
B(40,143,1403,363,v(143,355,'#5f86ae','#c8d2da','#7f95ad'));bars(40,153,1390,329,'#63768670');B(40,403,1404,92,blue);
B(32,136,1423,23,dark);B(30,133,1426,6,'#d7f3ff',2);B(43,165,1400,6,blue);
for(let i=0;i<20;i++){let x=56+i*69;B(x,190,63,53,dark);B(x+3,193,58,47,rndWindow());B(x+30,192,3,50,dark)}
function rndWindow(){return rand()>.5?v(193,47,'#ffa958','#ffebbb'):v(193,47,'#304d75','#627b9a')}
for(let [x,n] of [[99,'01'],[1023,'02']]){
B(x,274,364,230,ink);B(x+9,280,346,221,steel);
for(let i=0;i<12;i++)B(x+9,279+i*19,346,17,v(279+i*19,17,'#d0dadf','#899db0','#536c82'));
for(let y of [326,375])for(let i=0;i<5;i++){B(x+26+i*65,y,51,13,dark,3);B(x+28+i*65,y+2,47,9,'#49647e',2)}
B(x+20,287,47,30,blue,4);T(n,x+44,302,22,white);lamp(x+184,268,105);posts(x-8,512,2,380)
}
B(561,185,405,109,white,3);T('ТРАНЗИТ-ОЙЛ',763,222,38,blue);B(608,246,310,4,red);T('НАБЕРЕЖНЫЕ ЧЕЛНЫ',763,270,19,ink);
skid(508,486,132);for(let j=0;j<3;j++)drum(511+j*42,486,39,64);sign('ОТБОР ЗАКАЗА',449,312,198);
forklift()
}
booth()
}
kind===0?oil():warehouse();
B(0,0,1560,820,v(0,820,'#07122166','#40274700','#20244a00','#15182859'));
c.restore()
}
;
function autoPaint(c,art,branch=null){
c.save();
const pi=Math.PI,tau=pi*2,W=1560,H=820;
c.beginPath();c.rect(0,0,W,H);c.clip();
c.lineCap=c.lineJoin='round';
let z=84712;
const rnd=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296),choose=a=>a[Math.floor(rnd()*a.length)];
const grad=(x,y,u,v,...colors)=>{let g=c.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>g.addColorStop(i/(colors.length-1),f));return g};
const v=(y,h,...f)=>grad(0,y,0,y+h,...f),h=(x,w,...f)=>grad(x,0,x+w,0,...f);
const box=(x,y,w,t,f,r=0)=>{
c.fillStyle=f;if(!r){c.fillRect(x,y,w,t);return}
r=Math.min(w/2,t/2,r);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+t,r);c.arcTo(x+w,y+t,x,y+t,r);c.arcTo(x,y+t,x,y,r);c.arcTo(x,y,x+w,y,r);c.fill();
};
const oval=(x,y,w,t,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const poly=(a,f)=>{trace(a);c.closePath();c.fillStyle=f;c.fill()};
const line=(a,f,t=1)=>{trace(a);c.strokeStyle=f;c.lineWidth=t;c.stroke()};
const txt=(s,x,y,sz,f,b='bold')=>{c.font=b+' '+sz+'px "Ropa",Arial,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y)};
const glow=(x,y,w,t,f)=>{
c.save();c.translate(x,y);c.scale(w,t);
const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore();
};
const sparkle=(x,y,r,f,n=4,q=.24)=>{
let a=[];for(let i=0;i<2*n;i++){let d=i*pi/n,s=i%2?q*r:r;a.push(x+Math.sin(d)*s,y-Math.cos(d)*s)}poly(a,f)
};
const light=(x,y,r,f)=>{glow(x,y,r*6,r*6,f+'8c');oval(x,y,r,r,f);oval(x-r*.2,y-r*.2,r*.46,r*.46,'#fffbea')};
const logo=(x,y,r)=>{
oval(x,y+3,r+2,r+2,'#0e122d');oval(x,y,r+1,r+1,'#e61c3d');
if(art.irbis&&art.irbis.width)c.drawImage(art.irbis,0,0,art.irbis.naturalHeight||art.irbis.height,art.irbis.naturalHeight||art.irbis.height,x-r,y-r,r*2,r*2);
else txt('I',x,y,r*1.6,'white')
};
function roofSnow(x,y,w){
box(x,y-3,w,11,v(y-3,11,'#f5faff','#b5cbe6'),5);
for(let i=7;i<w-30;){let s=10+rnd()*35;
oval(x+i+s*.65,y+1,s*.63,3+rnd()*6,'#deeaff');
if(rnd()<.36)poly([x+i,y+4,x+i+5,y+4,x+i+2,y+9+rnd()*12],'#c1d5eb');
i+=s*.91
}
}
function evergreen(x,b,s,dark=false){
c.save();c.translate(x,b);c.scale(s,s);
box(-4,-63,8,64,'#452e42');oval(0,0,45,5,'#4e669973');
for(let i=0;i<5;i++){
const w=43-i*6,y=-9-i*19,t=y-45;
const limb=(j,k,col)=>poly([0,t-j,-k*.56,y-j-14,-k,y-j,-k*.62,y-j+4,-k*.64,y-j,-k*.38,y-j+5,-k*.27,y-j+3,-2,y-j+9,3,y-j+4,k*.42,y-j+7,k*.37,y-j+2,k*.74,y-j+4,k*.7,y-j,k,y-j+2,k*.6,y-j-11],col);
limb(0,w,dark?'#142e4a':'#385880');
limb(6,w*.91,dark?'#6085ab':'#9db8d9');
limb(9,w*.81,dark?'#94b7cc':'#d7e5f6');
poly([0,t-10,0,y+1,w*.54,y-13],'#27376249')
}
c.restore()
}
const ink='#0e1e32',green='#bded31',slate='#445573',cream='#fff0cc';
box(0,0,W,450,v(0,445,'#0c1e39','#103563','#276286','#9da7cb','#efb499'));
glow(384,373,719,327,'#ffb19a57');
for(let i=0;i<142;i++){
const x=rnd()*W,y=rnd()*300;
if(i%11===1){sparkle(x,y,3+rnd()*3,'#ecfaffc9');glow(x,y,11,11,'#ccfaff55')}
else oval(x,y,.4+rnd()*.8,1,'#e2fcffbf')
}
glow(1051,190,103,103,'#ffebb457');
oval(1051,190,27,27,v(164,55,'#fffad9','#ffd89e'));
oval(1043,182,2,2,'#ffc7944f');oval(1060,197,6,6,'#ffc79439');
for(let i=0;i<22;i++)oval(W*rnd(),190+rnd()*167,42+rnd()*149,1+rnd()*5,choose(['#c48ec831','#f3e1ff1f','#ffcaaf35']));
for(let j=0;j<2;j++){
const a=[0,440];for(let x=0;x<=W;x+=10)a.push(x,345+j*39+Math.cos(x*.015)*15+Math.sin(j*4+x*.009)*23);
poly([...a,W,441],j?'#44629a':'#8098bf')
}
if(branch)forecourtArt(c,branch);
box(0,408,W,47,v(408,40,'#b4cbe9','#6e91bc'));
for(let x=-15;x<1570;){let s=.21+rnd()*.67;evergreen(x,406,s,true);x+=s*53}
for(let i=0;i<8;i++){
let x=28+i*211,y=365+rnd()*14;
box(x,y,94,44,'#4d4761');box(x,y,37,44,'#393c59');
poly([x-9,y,x+12,y-27,x+84,y-27,x+109,y],'#68779f');
poly([x-9,y-4,x+14,y-29,x+84,y-29,x+108,y-4],'#dae6ff');
box(x+63,y-42,8,19,'#464666');
for(let u of [10,43,65]){box(x+u,y+15,13,16,'#ffc679');box(x+u+6,y+15,2,16,slate);glow(x+u+6,y+21,21,21,'#ffb2578c')}
}
for(let x of [-4,47,151,916,1014,1329,1490,1548])evergreen(x,432,1+rnd()*.53,true);
for(let x of [70,995,1455]){
box(x,263,5,177,ink);line([x+2,272,x+13,261,x+26,261],ink,4);
box(x+12,260,18,4,cream,2);glow(x+20,262,52,48,'#ffda789c');glow(x+20,262,25,11,'#fff6b8bf')
}
box(0,415,W,8,slate);box(0,412,W,4,'#deefff');
for(let x=21;x<W;x+=51)box(x,419,5,24,slate);
box(0,447,W,H-447,v(447,373,'#526891','#556887','#37496a','#202c4c','#18263e'));
glow(706,526,315,197,'#ecffa680');glow(1180,526,232,237,'#ff976e85');
glow(640,581,174,116,'#99db6459');
for(const [x,w,col] of [[74,74,'#b7eead'],[170,56,'#e1ebff'],[348,63,'#ff4759'],[602,39,'#efffff'],[718,65,'#c4f77d'],[834,69,'#d4ffa9'],[968,60,'#a4d5fb'],[1172,86,'#ffb67d'],[1295,88,'#efd2c7'],[1439,62,'#ffc578']]){
glow(x,565,w,205,col+'41');
for(let i=0;i<55;i++){
const d=rnd(),t=489+262*d,u=x+(x-774)*d*.08+(rnd()-.5)*w*1.36;
box(u,t,(.15+rnd())*w*.54,.5+rnd()*2,col+choose(['1b','32','14','29']),1.1)
}
}
for(let i=0;i<1650;i++){
let y=456+rnd()*365;box(rnd()*W,y,rnd()*(y-414)*.079+.6,rnd()*1.3+.4,choose(['#0b153340','#e3e3f519','#d6e8ff30','#1013312a']))
}
for(const x of [40,367,511,916,1070,1325,1486]){
let u=x+(x-780)*.37,b=x<780?535:570;
poly([x-2,b,x+2,b,u+5,820,u-5,820],'#e0ecf55b')
}
for(let j=0;j<2;j++){
const d=705+j*63;
for(let i=-1;i<12;i++){
let x=i*157+(j?33:0);line([x,d,x+100,d],'#07183623',10);
line([x,d+3,x+95,d+3],'#b0c7dc16',2)
}
}
function drift(x,y,w,t){
oval(x,y+4,w,t*.68,'#29365d70');
oval(x,y,w,t*.66,'#b1bee1');oval(x-w*.17,y-t*.36,w*.77,t*.75,'#d7e5ff');oval(x+w*.35,y-t*.2,w*.58,t*.53,'#e0ebff');
oval(x-w*.26,y-t*.53,w*.54,t*.33,'#f3fcff');
}
for(let j=0;j<27;j++)drift(-15+j*32,450+rnd()*7,25+rnd()*32,3+rnd()*9);
poly([110,471,885,471,1007,513,1007,525,59,525,59,514],ink);
poly([110,471,885,471,1007,513,59,514],v(471,42,'#45577a','#8498bb'));
box(59,513,948,3,'#c5d5ef');
glow(640,495,313,125,'#d9f36a66');
box(183,276,691,212,'#0b1729');
poly([113,281,183,276,183,488,113,479],h(114,68,'#112035','#2b3345'));
box(185,277,402,210,v(277,210,'#413b3b','#1d2027','#111b28'));
for(let x=191;x<588;x+=31){box(x,278,1,206,'#0e122571');box(x+1,275,1,210,'#fff6e311')}
box(566,296,297,190,'#132035');
box(570,303,255,177,v(303,177,'#c2e826','#859f21','#3f6219'));
for(let i=0;i<23;i++)box(570,306+i*7.5,255,1.4,'#2c530434');
poly([823,305,860,290,860,489,823,480],h(822,38,'#5d7919','#c8eb33'));
poly([570,303,820,303,862,288,566,288],v(288,15,'#636d1f','#e3fc81'));
box(571,300,257,5,'#fffecc');glow(694,303,211,45,'#fcffaa90');
box(556,291,10,193,ink);box(857,278,17,210,'#1d3344');box(857,292,6,196,green);
box(563,283,310,8,green);box(121,276,755,6,'#202d4b');
roofSnow(114,274,766);
line([113,286,875,286],'#f4fcff',1.8);
glow(331,391,166,150,'#ec16293b');
c.save();c.beginPath();c.rect(180,285,381,189);c.clip();logo(287,368,93);c.restore();
function logoText(cx,y,w){
c.save();c.translate(cx,y);c.scale(w/180,w/180);
txt('IRBIS',-48,0,33,'#f8faff','900');txt('XPRESS',42,0,31,'#ccf43c','bold');c.restore()
}
logoText(469,373,149);glow(454,374,103,32,'#fff5b92b');
box(598,483,207,15,ink,4);
box(614,351,55,137,h(614,55,'#394355','#172132','#252e3d'),4);
box(603,354,74,68,'#071526',6);
box(607,358,66,59,'#3f525e',3);box(611,362,58,50,ink,1);
box(614,365,52,44,v(365,44,'#326480','#11243c'),1.8);
if(art.irbis&&art.irbis.width)logo(641,378,8);
for(let i=0;i<3;i++){box(618+16*i,393,13,10,i===1?'#8abe14':'#587892',2)}
glow(640,387,44,43,'#38d0fe3b');
box(620,423,42,37,ink,3);box(623,427,21,9,slate);
for(let i=0;i<3;i++)for(let j=0;j<3;j++)box(624+i*6,439+j*6,4,4,'#bfc9d3');
box(647,427,12,24,'#536075',1.7);box(647,429,11,3,green);
box(625,465,30,6,'#050a14',2);box(624,468,32,1,'#f9ea9b');
box(688,320,115,168,'#152333',5);box(694,325,104,161,h(694,104,'#0f1822','#293c4c','#101927'),3);
box(698,331,96,23,'#0b1421',2);box(701,334,90,16,'#293b4b',2);
for(let i=0;i<3;i++){
let x=701+i*31,f=['#e54441','#8cca39','#5780b3'][i];
box(x,356,28,110,ink,2);box(x,357,28,21,f,2);txt(['95','92','ДТ'][i],x+14,369,15,'#ffffff');
box(x+7,382,13,54,'#040f1b',3);
line([x+11,391,x+18,394,x+18,405,x+12,408,x+10,418],f,5);
line([x+11,383,x+11,391],cream,2.4);
c.beginPath();c.moveTo(x+10,417);c.bezierCurveTo(x-3,492,x+30,512,x+23,426);c.strokeStyle='#050e1d';c.lineWidth=5;c.stroke();c.strokeStyle='#59667a';c.lineWidth=1;c.stroke()
}
txt('00.00',746,342,13,'#ecffbd');
for(const x of [575,845]){
box(x-6,456,13,44,ink,4);box(x-6,464,13,5,cream);glow(x,467,24,16,'#fffcc87a')
}
oval(1182,523,116,9,'#06122a6a');box(1100,512,164,10,ink,2);
poly([1123,123,1136,114,1136,509,1123,512],h(1123,13,'#344451','#152338'));
box(1134,114,97,399,'#171c28');box(1136,115,93,167,'#0f1525');
c.save();c.beginPath();c.rect(1136,116,93,112);c.clip();logo(1181,162,55);c.restore();
glow(1183,160,79,80,'#eb133a26');
txt('IRBIS',1182,240,28,'#ffffff','900');txt('XPRESS',1182,262,18,green);
box(1135,279,95,232,v(279,232,'#8eb021','#ccf131','#496713'));
for(let i=0;i<3;i++){
let y=287+i*25;
box(1140,y,85,23,ink,2);txt(['95','92','ДТ'][i],1160,y+12,15,cream);
box(1183,y+10,31,3,['#e54441','#8cca39','#5780b3'][i])
}
roofSnow(1123,113,108);
box(1140,378,112,128,'#0c192a',2);
box(1146,384,100,115,grad(1146,384,1246,499,'#ff941b','#864216','#472820','#150f23'));
line([1160,385,1234,496],'#f18f26',8);line([1160,385,1234,496],'#ffe88b',2.2);
line([1212,385,1147,458],'#ffaa1e',8);line([1212,385,1147,458],'#ffed87',2.2);
glow(1181,417,60,55,'#ffd05592');
c.save();c.translate(1198,430);c.transform(1,0,-.18,1,0,0);txt('XTRim',0,0,25,'#ffffff','900');c.restore();
box(1183,445,56,4,'#ffe267',1.4);
for(const x of [102,924,1064,1310]){
box(x-10,486,20,37,h(x-10,20,'#25384f','#131d2b','#071328'),3);
box(x-10,492,20,5,cream);glow(x,495,28,18,'#fff2bd69');oval(x,485,10,3,'#edf6ff')
}
for(const x of [41,139,446,891,1106,1276,1370,1512])drift(x,520+rnd()*12,24+rnd()*36,4+rnd()*6);
for(let i=0;i<20;i++)drift(rnd()*W,815+rnd()*31,37+rnd()*80,8+rnd()*21);
c.restore()
}
;
function roadPaint(c){irbisRoadscape(c,false)}
function roadLayer(c){irbisRoadscape(c,true)}
function irbisRoadscape(c,layer){
const W=1560,pi=Math.PI;
let seed=101103;
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const oval=(x,y,w,h,f)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,pi*2);c.fillStyle=f;c.fill()};
const grad=(y,h,...a)=>{let g=c.createLinearGradient(0,y,0,y+h);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g};
const p=(f,...a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const halo=(x,y,w,h,f)=>{
c.save();c.translate(x,y);c.scale(w,h);
const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore()
};
function wave(base,amp,cycle,offset,f,end){
const track=[0,end];
for(let i=0;i<=195;i++){
const a=i*2*pi/195;
track.push(i*8,base+amp*(.72*Math.sin(a*cycle+offset)+.3*Math.cos(a*7)+.12*Math.sin(a*9+1)))
}
p(f,...track,W,end)
}
function fir(x,y,h,far){
c.save();c.translate(x,y);c.scale(h/100,h/100);
box(-1.7,-28,3.4,29,'#293650');
for(let n=0;n<6;n++){
const w=27-n*3.9,b=-7-n*13,t=-41-n*12;
function limb(i,s,f){
let a=w*s;
p(f,0,t-i,-.58*a,b-8-i,-a,b-i,-.52*a,b+1-i,-.57*a,b-i-2,-.22*a,b+3-i,0,b-i, .46*a,b+4-i,.43*a,b-i,.8*a,b+2-i,.72*a,b-i,a,b-i,.64*a,b-i-6)
}
limb(0,1,far?'#436185':'#122c4b');
limb(4,.95,far?'#7f97bd':'#50749e');limb(7,.81,far?'#a1b8dc':'#b6d3ed');
p('#f5faffb3',0,t-7,-.4*w,b-14,-.81*w,b-7,-.32*w,b-9)
}
c.restore()
}
function sky(){
box(0,0,W,337,grad(0,338,'#081432','#172f59','#35557f','#976791','#f29889','#ffce95'));
halo(465,273,378,196,'#ffb8825e');halo(1375,274,432,183,'#ff795566');
for(let k=0;k<2;k++){
const y=x=>111+k*38+34*Math.sin(.0052*x+1.5*k)+17*Math.sin(.009*x+1.3+k)+8*Math.cos(.014*x);
for(let i=-8;i<W+8;i+=4){
const base=y(i),size=130+22*Math.cos(i*.07)+10*r();
const c0=k?'#6efff1':'#87ffdd';
const a=(.5+.4*Math.sin(i*.019+k)+r()*.21)*(.55+.37*Math.cos(i*.008));
c.globalAlpha=(k?.31:.42)*a;
p(grad(base-size,size,c0+'00',c0+'28',c0+'82',c0+'f0'),i,base,i+4.4,y(i+4),i+size*.29+5,base-size,i+size*.29,base-size)
}
c.globalAlpha=1;
}
for(let i=0;i<258;i++){
const x=W*r(),y=218*r();oval(x,y,.33+r()*.86,.4+r()*.7,'#f6ffffc2');
if(i%25===0){halo(x,y,11,11,'#d8fffd6c');p('#f8fff9',x,y-5,x+.9,y-.8,x+4,y,x+.9,y+.8,x,y+5,x-.9,y+.8,x-4,y,x-.9,y-.8)}
}
halo(349,150,166,149,'#ffdee55f');halo(349,150,70,69,'#fff3b24d');
oval(349,150,29,29,grad(121,58,'#fffdec','#ffceab'));
for(let i=0;i<45;i++){
const x=W*r(),y=150+108*r();
oval(x,y,28+114*r(),.4+r()*2.9,['#ffd1bb54','#ffaeb449','#e698bd35'][i%3])
}
wave(272,17,3,1,'#86628a',337);wave(291,14,4,2,'#605479',337);
box(0,333,W,122,grad(333,105,'#ec947e','#ac7f91','#637da2','#3d6095','#8ea6ca'));
halo(349,343,122,62,'#ffd99280');
for(let i=0;i<475;i++)box(W*r(),339+r()*78,3+r()*46,.6+r()*.8,i%3?'#c2e6ff38':'#ffdbb043');
box(0,451,W,369,grad(451,369,'#344667','#536583','#31445e','#273a58','#405370','#263a58','#162749','#172845'));
for(const y of [490,528,587,647])box(0,y-13,W,28,grad(y-13,28,'#091a3200','#08193246','#091a3200'));
box(0,470,W,3,'#d5e7f5ac');box(0,704,W,6,'#c1d7e8bc');
halo(359,545,269,151,'#ffa58219');
for(let i=0;i<695;i++){
const x=r()*W,y=453+r()*285;
box(x,y,2+r()*39,.5+r(),i%3?'#7694b425':'#091f3a34')
}
}
function city(){
for(let j=0;j<2;j++)for(let x=0;x<W;){
const w=Math.min(12+r()*27,W-x),top=106+r()*59+j*22+Math.sin(x*.018)*14;
const f=j?'#324665':'#685677';
box(x,top,w,217-top,f);
if(w>18){
box(x+5,top-4,w*.45,5,f);box(x,top,w,2,'#e6cce5b4');
if(r()>.82){box(x+7,top-20,1,18,f);box(x+6,top-21,3,2,'#ff8867')}
}
for(let k=3;k<w-3;k+=5)for(let y=top+7;y<211;y+=7)if(r()<.51)box(x+k,y,2.4,3.8,['#ffd789','#efbf88b0','#ffc493','#7ea6d5b5'][k%4]);
x+=w+1
}
box(0,209,W,9,'#2a3850');box(0,208,W,2,'#f6e3db');
for(let x=30;x<W;x+=60){
box(x,199,1.4,10,'#303b55');halo(x,198,17,14,'#ffb94cba');oval(x,198,1.9,2,'#fff7c5');
for(let i=0;i<18;i++)box(x-10+r()*16,219+r()*39,1+r()*8,1,'#ffd29376')
}
}
function bank(){
wave(336,7,5,2,'#718eb6',360);wave(341,6,3,4,'#bdd5f2',360);
for(let i=0;i<67;i++){
const x=26+r()*(W-52),h=18+r()*47;
if(Math.sin(x*.015)>-.28)fir(x,352+r()*3,h,true)
}
wave(351,4,2,2,'#ecf4ff',360)
}
function rail(){
box(0,475,W,45,grad(475,45,'#dfeaff','#7c9bc3','#435982'));
for(let i=0;i<46;i++){
const x=61+r()*(W-122),y=479+r()*7;
oval(x,y,30+r()*28,5+r()*8,'#b2c7e7');oval(x-7,y-4,32+r()*18,5+r()*6,'#e1edff')
}
for(const [x,h] of [[78,78],[120,94],[162,54],[595,55],[644,68],[696,46],[1248,81],[1287,63]])fir(x,481,h,false);
for(let x=26;x<W;x+=104){box(x-3,481,6,36,'#273651');box(x-2,484,3,32,'#6181a6')}
box(0,476,W,12,grad(476,12,'#afc8e7','#475f82','#344a6d','#1e2e4f'));
box(0,475,W,2,'#deecff');
for(let x=26;x<W;x+=104){box(x-5,478,10,6,'#21335b');box(x-3,479,6,4,'#fd9556')}
for(const x of [360,1040]){
box(x,403,4,112,'#233250');box(x+2,403,2,107,'#7594b3');box(x-1,501,7,14,'#1e304e');
p('#172745',x,410,x-6,405,x-30,402,x-29,397,x-4,400,x+4,406);
p(grad(402,115,'#ffcb7537','#ffbf7410'),x-34,403,x-14,403,x+30,517,x-90,517);
halo(x-25,403,38,36,'#ffb656cc');halo(x-25,403,18,16,'#ffe2abdb');box(x-35,401,23,3,'#ffffea');
halo(x-29,528,132,37,'#ffb7636b');
for(let j=0;j<26;j++)box(x-90+105*r(),523+60*r(),6+r()*28,1.3,'#ffe0945f')
}
}
function roadside(){
wave(746,7,6,3,'#839ab6',820);
wave(751,7,6,3,'#cedff2',820);
for(let i=0;i<65;i++){
const x=58+r()*(W-116),y=760+r()*12;
oval(x,y,22+31*r(),10+r()*11,'#c7dbf1');oval(x+3,y-5,23+r()*25,7+r()*5,'#e5f0fe')
}
wave(772,6,4,1,'#9cb9d8',820);wave(790,5,6,1,'#54759e',820);
for(let x=114;x<W;x+=520){
p('#162743',x-9,790,x-7,730,x+8,722,x+11,791);
p('#deebfa',x-9,751,x-7,723,x+7,716,x+8,748);box(x-6,754,13,9,'#ff7548');
halo(x,758,21,19,'#ff450f42')
}
for(let i=0;i<72;i++)box(50+r()*1450,782+r()*36,8+r()*38,1,'#dff8ff47')
}
c.save();
if(layer){
city();bank();rail();roadside();
halo(470,651,190,21,'#ffe7aa68');halo(81,650,65,20,'#ff423952');
p(grad(609,49,'#ffedbb0a','#ffedbb2e','#ffedbb05'),347,610,354,609,652,653,441,654);
for(let i=0;i<53;i++)oval(26+r()*120,642+r()*14,r()*5+.5,.4+r(),'#cae6fd77')
}else sky();
c.restore()
}
function winterDrive(c,trip,art){
const distance=st.still?0:trip.x,progress=trip.progress,strip=trip.layer,view=w/scale,center=(w/2-ox)/scale;
const track=(from,y,height,speed)=>{
const x=-(distance*speed%1560);
c.drawImage(strip,0,from,1560,height,x,y,1560+1/scale,height);
if(x<0)c.drawImage(strip,0,from,1560,height,x+1560,y,1560,height)
};
c.save();
const port=view<640;
const n=trip.views.length,q=progress*n-.5;
const position=st.still?Math.min(n-1,Math.floor(progress*n)):n===1?q*.37:q<0?q/(1-6*q):q>n-1?n-1+(q-n+1)/(1+6*(q-n+1)):q;
const horizon=333;
const z=clamp(Math.min(view/336,(horizon-(h<500?52:w<=670?108:75)/scale+oy/scale)/200),.62,1.24);
const gap=clamp(view*.62,326*z,464*z);
const rural=['rt','m7','other'].includes(trip.city);
if(!rural)track(0,116,264,.115);
else{
c.fillStyle='#e0eaff';c.fillRect(0,329,1560,7);
track(267,245,93,.106)
}
for(let j=0;j<n;j++){
const x=center+(j-position)*gap;
if(Math.abs(x-center)>view/2+165*z)continue;
const key=trip.views[j],img=sprite(key);
c.save();c.translate(x,horizon);c.scale(z,z);c.globalAlpha=1-.17*Math.min(1,Math.abs(j-position));
c.drawImage(img,-160,-200,320,200);
c.translate(0,4);c.scale(1,-.2);c.globalAlpha=.23;c.drawImage(img,-160,-200,320,200);c.restore()
}
track(268,337,92,.25);
track(360,291,225,.68);
c.fillStyle='#dae0eeae';
for(let i=0;i<=10;i++)c.fillRect(i*190-distance%190,551,102,5);
const mx=1760-(distance*1.74)%1980;
if(Math.abs(mx-center)<view/2+230){
c.save();c.translate(mx,0);c.scale(-1,1);
c.drawImage(strip,0,600,660,82,-180,481,394,49);
carPaint(c,art,'other',0,525,201,distance/18.09);c.restore()
}
const width=Math.min((trip.kind==='car'?336:391),view*.83),x=st.still?center:port?center-view*.035:Math.max(center-view*.18,523+158*progress);
const radius=width*(trip.kind==='car'?.09:trip.kind==='tank'?.061:.08),y=651+.6*Math.sin(distance*.023)+.21*Math.sin(distance*.107);
c.drawImage(strip,0,600,660,82,x-width*.58,y-width*.147,width*1.94,width*.241);
carPaint(c,art,trip.kind,x,y,width,distance/radius);
track(694,694,126,1.29);
if(!st.low){
c.fillStyle='#f8fcffb0';c.beginPath();
for(let i=1;i<=78;i++){
const a=(i%11+2)*.071;
const sx=((i*199-distance*a)%1560+1560)%1560,sy=(i*i*37+distance*.157*a)%820,r=.48+a*1.54;
c.moveTo(sx+r,sy);c.arc(sx,sy,r,0,Math.PI*2)
}
c.fill()
}
c.restore()
}
;
const irbisRides=(()=>{
const cache=new Map();
function sprite(c,key,x,y,w,h,paint,art){
let s=cache.get(key);
if(!s||s.ref!==art){
let canvas;
try{
if(typeof OffscreenCanvas==='function')canvas=new OffscreenCanvas(w,h);
else if(typeof document!=='undefined'&&document.createElement){canvas=document.createElement('canvas');canvas.width=w;canvas.height=h}
const ctx=canvas&&canvas.getContext('2d');
if(ctx&&ctx!==c&&typeof ctx.drawImage==='function'&&typeof ctx.createLinearGradient==='function'){
ctx.translate(-x,-y);paint(ctx);s={canvas,ref:art};cache.set(key,s)
}
}catch(_){s=null}
}
if(s)c.drawImage(s.canvas,x,y,w,h);
else{c.save();paint(c);c.restore()}
}
function kit(c){
c.lineCap=c.lineJoin='round';
const G=(x,y,w,h,...a)=>{const g=c.createLinearGradient(x,y,x+w,y+h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const H=(x,w,...a)=>G(x,0,w,0,...a),V=(y,h,...a)=>G(0,y,0,h,...a);
const B=(x,y,w,h,f,r=0)=>{c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const O=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()};
const D=(x,y,r,f)=>O(x,y,r,r,f);
const L=(f,w,...p)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const P=(f,...a)=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const glow=(x,y,w,h,f)=>{c.save();c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');B(-1,-1,2,2,g);c.restore()};
const text=(s,x,y,sz,f)=>{c.font='bold '+sz+'px Ropa,Arial,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=f;c.fillText(s,x,y)};
return {G,H,V,B,O,D,L,P,glow,text}
}
const black='#0d1421',dark='#1a2435',steel='#aebed0',white='#eaf3ff',gold='#ffd77d',red='#cc1736';
function tire(c){
const {G,H,V,B,O,D,L,P}=kit(c);
D(0,0,100,black);D(0,0,96,G(-40,-83,85,167,'#455163','#1e2635','#111827'));
for(let i=0;i<34;i++){c.rotate(Math.PI/17);L('#0a101d',2.4,-5,-99,-2,-91,3,-90)}
D(0,0,87,V(-87,174,'#141a29','#20283a','#323c49'));D(0,0,81,'#171e2b');
D(0,0,70,V(-70,140,'#06101c','#101725','#414c58'));
D(0,0,65,G(-40,-64,74,129,'#eef5ff','#758594','#5f6b83','#e5ebf5'));
D(0,0,56,black);D(0,0,49,V(-49,98,'#475066','#564844','#292e3d'));
for(let i=0;i<6;i++){
c.rotate(Math.PI/3);
D(0,-37,11,black);
P(H(-11,29,'#53677a','#ced7e1','#8193a6','#eff8ff'),-9,-17,-10,-41,-21,-58,-4,-57,8,-24,14,-57,23,-53,8,-13);
L('#eff7ff',1,-5,-49,5,-18)
}
D(0,0,25,V(-25,50,white,'#8997a9'));D(0,0,22,'#70859d');
for(let i=0;i<6;i++){c.rotate(Math.PI/3);D(0,-17.5,3.8,black);D(1,-18,2,steel)}
D(0,0,10,black);D(0,0,7,steel)
}
function wheel(c,x,y,r,spin){
if(!(r>0))return;
c.save();c.translate(x,y);c.rotate(spin);c.scale(r/100,r/100);sprite(c,'wheel',-101,-101,202,202,tire);c.restore()
}
const axles={
car:[90,193,810],other:[90,193,810],truck:[90,127,330,810],
tank:[61,108,243,493,810],van:[80,167,810],rc:[80,167,810]
};
function paint(c,art,kind){
const {G,H,V,B,O,D,L,P,glow,text}=kit(c);
const [radius,...centers]=axles[kind],Y=600-radius;
const metal=V(431,103,'#566780','#e3edf8','#879baa','#434a5d','#273447');
const glass=V(135,300,'#acc4d8','#477895','#182f4b','#192435');
const isVan=kind==='van'||kind==='rc',isCar=kind==='car'||kind==='other',isTank=kind==='tank';
function arch(x,y,r){
c.beginPath();c.arc(x,y,r*1.12,-Math.PI,0);c.lineTo(x+r*1.12,y+5);c.lineTo(x-r*1.12,y+5);c.closePath();c.fillStyle='#060b16';c.fill();c.strokeStyle=dark;c.lineWidth=r*.11;c.stroke();
c.beginPath();c.arc(x,y,r*1.21,-Math.PI,-Math.PI*.16);c.strokeStyle='#dbeaff38';c.lineWidth=3;c.stroke()
}
function light(x,y,w,h,rear=false){
let color=rear?'#fc2836':'#ffe6a3';
B(x,y,w,h,black,4);B(x+2,y+2,w-4,h-4,rear?'#f6293d':'#fff6d8',3);B(x+4,y+3,w*.73,2,'#fffff8');
glow(x+w*.5,y+h*.5,w*1.8,h*3.1,color+'97')
}
function logo(x,y,w){
if(art.irbis)c.drawImage(art.irbis,x,y,w,w/3);
else text('IRBIS',x+w*.5,y+w*.16,w*.24,'#cb1736')
}
function hatch(x,y,w,h){
B(x-w/2,y-h/2,w,h,'#14283d90',5);B(x-w/2+3,y-h/2+3,w-6,h-6,'#adcae834',4);B(x-w/2+4,y-h/2+3,w-8,2,'#fef5d052',2)
}
glow(484,588,502,31,'#07101bf2');O(480,591,435,14,'#030e207b');
for(let x of centers)O(x,595,radius*1.05,9,'#061224af');
glow(1044,574,173,27,'#fddc8755');glow(12,565,71,22,'#ff334127');
if(isCar){
let teal=kind==='car',a=teal?'#48f2e7':'#ffc5b0',b=teal?'#26b8bd':'#e43f47',m=teal?'#118894':'#af2032',d=teal?'#074357':'#581934';
B(46,437,899,91,black,30);
if(teal){
B(216,210,103,23,dark,7);B(456,210,86,20,dark,7);B(201,210,349,9,'#b4d2e1',4);
B(79,237,145,10,dark,5)
}
c.beginPath();c.moveTo(20,394);c.quadraticCurveTo(25,356,64,333);
c.lineTo(teal?109:172,teal?245:312);c.quadraticCurveTo(170,teal?223:218,306,teal?221:215);c.lineTo(481,teal?221:211);
c.bezierCurveTo(570,215,612,256,727,322);
c.quadraticCurveTo(886,335,957,367);c.lineTo(989,404);c.lineTo(997,477);c.lineTo(977,515);
c.lineTo(911,520);c.lineTo(60,519);c.lineTo(4,475);c.lineTo(7,428);c.closePath();
c.fillStyle=V(214,307,a,b,m,a,b,m,d,b,d);c.fill();c.lineWidth=5;c.strokeStyle=d;c.stroke();
P(black,80,329,teal?132:224,teal?248:251,teal?210:301,231,476,228,531,235,588,258,714,323,641,342,112,335);
P(glass,teal?104:157,320,teal?151:243,253,teal?204:302,243,252,242,225,323);
P(glass,246,323,273,241,436,240,429,329);
P(glass,466,329,468,242,508,244,572,263,666,325);
P('#accddd42',teal?150:237,256,259,245,206,282,123,307);
P('#cce8f13a',274,245,398,243,284,321,247,321);P('#e3faff30',480,247,531,251,477,311);
P('#152c44',457,326,471,278,500,276,518,288,525,326);
P('#102639',270,323,287,278,308,278,321,300,326,323);
O(601,323,16,6,'#182636');B(596,312,7,16,'#152334',2);
L('#d4ecfa',4,101,331,459,340,667,337);
L('#def1ff95',3,35,362,239,351,917,365);L('#f0fffc85',3,743,330,876,348,915,357);
P('#15284138',265,370,780,365,664,461,315,463);P('#c8feff26',301,482,648,436,709,411,670,478);
L('#15304492',3,246,341,264,390,310,485,670,485,687,356,667,332);
L('#172e4283',3,448,342,451,421,459,486);
for(let x of [295,497]){B(x,357,43,11,d,5);B(x+1,357,41,5,steel,4)}
B(613,327,39,14,dark,6);B(599,307,54,24,dark,8);B(601,305,50,17,b,8);B(602,314,42,4,white,2);
if(teal){
B(83,234,130,10,m,5);B(81,239,78,6,dark,4);P(dark,101,333,73,321,112,248,140,246);
}
P(dark,3,452,70,467,129,494,879,495,997,457,997,490,979,518,65,521,10,504);
L('#a6b9c9',6,299,511,705,511);L('#899aa6',5,23,493,69,506,102,506);
P(black,923,382,976,389,993,414,995,473,956,477,927,449);
for(let i=0;i<4;i++)L('#64768a',4,950+i,421+i*11,992,422+i*11);
B(970,447,23,12,white,1);
P(dark,836,368,956,376,980,391,932,403,873,393);
L('#fff2c4',8,859,375,956,383,940,394);
light(914,380,43,13);light(942,481,34,11);light(19,351,70,25,true);
P('#ef2036',46,374,117,356,106,368,60,388);
hatch(95,416,46,34);
D(705,438,5,gold)
}else{
B(13,491,957,39,black,8);B(21,479,874,18,dark,5);
if(isTank){
B(42,458,659,37,'#313e50',5);
B(9,256,643,198,V(256,198,'#6e859e','#c3ceda','#eef6ff','#faffff','#e1e9ee','#acbac9','#5a7088'),52);
O(55,355,49,98,H(9,96,'#667d98','#d0dbe4','#8295ab'));O(57,356,40,89,H(17,79,'#abc3d4','#6c8199'));
B(101,395,532,24,V(395,24,'#b6d733','#92c516','#7da519'));
for(let x of [104,210,507,609]){B(x,263,7,184,'#8195a84f');B(x+2,264,2,181,'#eff9ff89')}
B(159,278,411,10,'#ffffff8c',5);logo(231,302,228);
for(let x of [170,310,501]){B(x-34,245,68,16,'#7b8fa6',4);B(x-27,235,54,12,steel,4);B(x-20,232,40,5,dark,1)}
for(let x=112;x<=621;x+=82)B(x,225,5,34,'#5e7287');B(104,225,596,4,steel,2);B(111,234,522,3,steel,1);
for(let a of [22,49])B(a,252,5,210,steel,2);for(let y=268;y<=453;y+=19)B(23,y,30,4,dark,1);
B(23,446,601,12,V(446,12,steel,dark));B(4,458,40,76,dark,4);light(3,468,19,21,true);
B(315,472,106,62,metal,4);B(319,477,98,4,white);B(357,490,20,7,dark,2);
B(316,515,102,6,red)
}else if(isVan){
B(4,111,622,340,dark,12);B(10,114,608,327,V(114,327,'#f9fcff','#f0f3f5','#d8e6e9','#bdcfdf'),6);
B(20,129,585,6,'#fff');B(19,399,589,21,kind==='van'?'#86b731':'#be2344');
if(kind==='van'&&art.chef)c.drawImage(art.chef,79,157,460,211);
else{
B(89,210,439,101,'#215890',7);text('ТРАНЗИТ-ОЙЛ',306,264,59,'#fff');B(89,326,439,10,red)
}
B(8,108,612,8,white,3);
for(let X of [14,594]){B(X,119,15,316,H(X,15,'#566778',white,steel));for(let Y of [151,265,366])B(X-3,Y,23,13,dark,1)}
B(10,451,612,21,metal);B(4,428,39,83,dark,4);light(4,459,26,16,true);
B(583,469,119,50,dark);B(305,482,273,44,metal,3);B(319,487,255,23,steel,2);B(346,502,205,5,dark,2);
}else{
B(6,425,443,55,'#1c2431',5);B(29,407,402,26,'#2b3747',9);
B(156,393,129,17,steel,5);B(446,176,25,220,metal,5);B(438,156,40,47,steel,3);
for(let i=0;i<6;i++)B(449,203+i*31,19,3,dark);
B(8,485,34,56,dark,4);light(8,479,21,16,true);
B(414,429,277,101,metal,16);B(418,460,257,8,'#e1eefa63');
for(let a of [463,634])B(a,431,17,97,dark,3);
B(38,390,65,12,steel,2)
}
const x0=isVan?632:isTank?672:480, L0=1000-x0, y0=isVan?171:isTank?225:30;
c.save();c.translate(x0,y0);c.scale(L0/500,(Y-y0)/500);
const main=isVan?'#e1ecf6':isTank?'#f9f8ef':'#e61c3d',tone=isVan?'#9babbc':isTank?'#aabace':'#8f122f',shine=isVan||isTank?'#ffffff':'#ff8294';
P(V(0,470,shine,main,tone,main,main,tone),0,465,0,53,24,17,76,0,302,0,349,24,397,85,477,243,492,300,496,467,424,492,8,480);
B(16,54,317,15,'#ffffff56',4);B(27,22,259,11,'#ffffff70',4);
B(12,92,42,190,tone,4);L('#131a2d4d',5,121,63,121,322,145,394,319,396,337,257,325,93);
P(black,132,81,315,81,350,240,135,216);P(glass,144,92,305,92,335,226,144,206);
P('#9ad9ef4f',155,99,252,99,161,182,150,175);P('#1d2b40',147,161,181,161,204,212,147,208);
P(black,329,82,389,83,476,251,365,242);P(glass,339,94,384,94,454,235,373,228);
P('#bbdbea60',343,95,381,95,387,109,365,173);
L('#fff5ccaf',3,150,107,148,192,314,220);
B(126,242,44,14,black,4);B(142,244,25,5,steel,2);
if(!isVan&&!isTank){B(138,268,146,52,white,3);logo(150,274,121)}
else logo(129,266,155);
B(337,245,27,51,dark,4);B(350,110,27,102,dark,7);B(354,115,8,90,steel,4);B(339,130,30,7,dark);
P(dark,371,254,480,263,493,305,494,393,391,393);
for(let i=0;i<6;i++)L(steel,5,388+i*2,277+i*20,485,281+i*20);
B(1,418,126,64,dark,4);B(375,397,123,93,tone,5);B(412,436,87,26,dark,3);
light(378,398,72,29);B(448,403,31,16,'#ffa837',2);B(452,441,40,12,white,2);
B(23,4,43,10,'#ffbb53',5);B(279,4,38,10,'#ffbb53',4);
c.restore();B(408,442,90,18,dark,4);D(450,450,8,steel);
for(let x of [32,304,619])B(x,466,19,7,gold,2)
}
for(const X of centers)arch(X,Y,radius)
}
function car(c,art,kind,x,y,width,spin,missing){
if(!(width>0))return;
art=art||{};
if(!axles[kind])kind='car';
const [r,...xs]=axles[kind];
c.save();c.translate(x-width*.5,y-width*.6);c.scale(width/1000,width/1000);
const top=(kind==='car'||kind==='other')?194:(kind==='tank')?217:(kind==='rc'||kind==='van')?101:22;
sprite(c,kind,-64,top,1260,626-top,z=>paint(z,art,kind),kind==='van'?art.chef:art.irbis);
for(let X of xs){
if(missing&&X===810){
const {D,L}=kit(c),Y=600-r;
L('#91a6b3',r*.18,X,Y-r*.85,X,Y);D(X,Y,r*.55,dark);D(X,Y,r*.46,'#738398');D(X,Y,r*.31,'#39485c');
for(let i=0;i<6;i++){let a=Math.PI*i/3;D(X+r*.21*Math.cos(a),Y+r*.21*Math.sin(a),r*.048,steel)}
D(X,Y,r*.095,black)
}else wheel(c,X,600-r,r,spin)
}
c.restore()
}
return {car,wheel}
})();
function carPaint(c,art,kind,x,y,width,spin=0,missing=false){irbisRides.car(c,art,kind,x,y,width,spin,missing)}
function tirePaint(c,x,y,r,spin=0){irbisRides.wheel(c,x,y,r,spin)}
;
function mealPaint(c,order,x,y,w){plateIcon(c,order,x,y,w)}
function plateIcon(c,order,x,y,w){
if(!(w>0)||!order)return;
if(order==='danish'||order==='dog'||order==='pastry'||order==='coffee'){
drawSnack(c,order,x,y,w*(order==='coffee' ? .57 : .94));return
}
const list=['snail','fill','three','classic','pancake','sweet','porridge','cheese'];
const set=/^set[0-7]$/.test(order),both=(set&&order!=="set2"&&order!=="set3")||order==="combo"||order==="ham";
const food=set?list[+order[3]]:order;
c.save();c.translate(x,y);c.scale(w/100,w/100);c.lineJoin='round';c.lineCap='round';
const draw=(f,s,k=1.5)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=k;c.stroke()}};
const disk=(X,Y,a,b,f,s,k)=>{c.beginPath();c.ellipse(X,Y,a,b,0,0,Math.PI*2);draw(f,s,k)};
const box=(X,Y,a,b,r,f,s,k)=>{c.beginPath();c.roundRect(X,Y,a,b,r);draw(f,s,k)};
const path=(p,f,s,k)=>{c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);draw(f,s,k)};
const grad=(Y,h,...a)=>{const g=c.createLinearGradient(0,Y,0,Y+h);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const dark='#8c401c',cream='#fff9dc',jam='#c41442',honey='#e8912b',toast='#ae551f';
const ink='#57281d',milk='#fff9e6',red='#da262a',leaf='#86bd33';
const side=(x,w,...a)=>{const g=c.createLinearGradient(x,0,x+w,0);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const brush=(fill,edge,size,points)=>{c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))p.length===2?c.lineTo(...p):c.bezierCurveTo(...p);draw(fill,edge,size)};
const glaze=(a,b,d,e,s)=>path([a,b,d,e],null,s||'#fff1b8',1.7);
const shade=(a,b,r)=>disk(a,b,r,4,'#4b150c39');
const bun=(a,y,w,h)=>{
brush(grad(y-h,h,'#ffdb89','#ed8a29','#ba4413','#f9b552'),ink,1.3,[[a-w,y],[a-w,y-h*1.37,a+w,y-h*1.31,a+w,y],[a+w*.7,y+5,a-w*.7,y+5,a-w,y]]);
for(let i=-3;i<=3;i++){let u=a+i*w*.22,v=y-h*.64+Math.pow(i,2)*.56;box(u-1,v-i%2*2,3,1.4,1,cream)}
brush(null,'#ffe3a9',1.5,[[a-w*.76,y-h*.45],[a-w*.6,y-h*.78,a-w*.34,y-h*.79,a-w*.23,y-h*.79]])
};
const citrus=(x,y,r)=>{
disk(x,y,r,r,'#ff860b',cream,1.1);
for(let k=0;k<8;k++)glaze(x,y,x+(r-.5)*Math.cos(k*Math.PI/4),y+(r-.5)*Math.sin(k*Math.PI/4),'#fff4b1bc')
};
if(['glint','cocoa','tea','juice','latteRuby'].includes(order)){
const cold=order==='juice'||order==='tea',mulled=order==='glint',orange=order==='cocoa',pink=order==='latteRuby';
const cup=cold?(order==='tea'?['#752911','#eda84d','#954115']:['#ee6810','#ffcf37','#ff951a']):orange?['#d54211','#ff9421','#c84912']:pink?['#221822','#4e3332','#21171d']:['#931127','#f43139','#ad0f21'];
const foam=mulled?'#8c122c':cold?'#ffb345':pink?'#fb9d9b':'#9c4527';
shade(0,29,24);
brush(side(-22,44,...cup),cold?'#f6efe6':ink,1.1,[[-22,-14],[-17,25],[-16,31,16,31,17,25],[22,-14],[-22,-14]]);
disk(0,-14,22,7,foam,'#fff7de',2.1);
if(cold){
path([6,-14,10,-28,20,-31],null,'#da2841',3);
for(let i=0;i<5;i++)box(-16+(i*7)%28,-16+(i*13)%8,8,6,2,'#fffbd977','#fff5ceb0',1);
citrus(-13,-18,10)
}else if(mulled){
citrus(-10,-21,10);disk(-7,-14,12,2,foam);
path([7,-14,14,-30],null,'#71391b',5);glaze(7,-15,14,-30,'#db8b3e');
for(let k=0;k<4;k++){const a=k*Math.PI/4,u=6*Math.cos(a),v=4*Math.sin(a);path([u,v-13,-u,-13-v],null,'#6e2617',2.5)}
disk(0,-13,2,1,honey)
}else{
disk(0,-14,18,4,pink?'#ffcec6':'#cb8050');
for(let i=0;i<14;i++){let x=-13+i*2,y=-16+i*17%5;disk(x,y,1.3,.8,i%3?ink:cream)}
if(pink)for(let i=-1;i<=1;i++)box(-9+7*i,-20,5,5,1.5,'#e63458')
}
c.save();c.fillStyle=pink?'#ffd69b':milk;c.font='bold 10px Ropa,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText('IRBIS',0,8,31);c.restore();
glaze(-17,-5,-14,18,'#ffffff54');
c.restore();return
}
if(order==='burger'||order==='sandwich'||order==='wrapChicken'||order==='pizzaSlice'||order==='pie'||order==='triangle'){
shade(0,24,39);
if(order==='burger'){
box(-34,7,68,18,9,grad(8,17,'#ab4315','#ffc559','#c37028'),ink,1.4);
for(let i=0;i<10;i++)disk(i*7-32,12+(i%3),6,4,i%2?leaf:'#75a927','#52832a',.9);
box(-35,-4,70,15,7,grad(-4,15,'#71391b','#9b5121','#442319'),ink,1.4);
for(let i=0;i<25;i++)disk(i*17%64-31,i*13%7+1,1.4,1,i%3?'#502317':'#d89754');
path([-35,-4,-24,2,-11,0,9,9,18,1,32,3,36,-7,-35,-4],grad(-4,13,'#fff582','#f7970f'),'#d7710d',1);
box(-34,-13,68,10,5,grad(-11,9,'#ff762c','#a6110b'),'#93191a',1.2);
path([-31,-10,-20,-8,-14,-4,2,-9,20,-8,31,-6],null,'#ffb572',2.2);
bun(0,-12,35,18)
}else if(order==='sandwich'){
c.rotate(-.13);box(-38,4,76,17,8,grad(4,17,'#ffe4a1','#bc6121'),ink);
for(let i=0;i<11;i++)disk(-35+i*7,7+i%3,5,3,i%2?leaf:'#349249');
for(let i=0;i<18;i++)box(-37+i*4,(i*17)%5-5,7,9,3,grad(-4,11,'#b8703d','#49201d'));
path([-36,0,-28,-2,-18,2,-7,-4,8,0,22,-4,34,0],null,'#f381ae',3.5);
for(let i=0;i<3;i++)disk(i*25-24,-4,14,5,red);
bun(0,-9,40,15);for(let i=0;i<7;i++)glaze(-28+i*9,-18,-26+i*9,-13,'#935022')
}else if(order==='wrapChicken'){
c.rotate(-.26);
box(-38,-16,80,34,12,grad(-15,34,'#eaa045','#ffe19b','#fff6c7','#d0812a'),dark,1.6);
for(let i=-1;i<=1;i++){
glaze(-18,-1+i*8,32,-1+i*8,'#a44d20');
for(let j=0;j<6;j++)disk(-18+j*10+i,3+i*9,1.5,.8,'#c17b2c')
}
disk(-30,0,13,17,'#84411e',cream,2.2);
for(let i=0;i<14;i++)disk(-30+8*Math.cos(i*2.3),11*Math.sin(i*2.3),4,4,[red,leaf,'#ec8836',cream][i%4]);
box(-37,-6,9,10,2,honey,toast,1);path([-38,2,-31,-1,-24,6],null,cream,2.7)
}else if(order==='pizzaSlice'){
path([-40,21,18,-29,36,-17,43,-6,44,14,-39,26,-40,21],grad(-28,50,'#ffc564','#a34e2d'),ink,1.5);
path([-40,21,17,-28,34,-14,41,11,-40,21],grad(-21,40,'#ee6612','#ffed8c','#eb8721'),'#aa3d14',1.7);
path([-27,21,-17,20,-17,28,-13,21,1,18,6,29,9,17,15,15],honey);
for(let [a,b] of [[22,2],[-9,9],[7,-6]]){disk(a,b,8,6,'#c02d14','#a1170b',1.2);disk(a-3,b,2.4,1.8,'#fc7b38');disk(a+3,b-2,1.5,1,'#ffd876')}
for(let [a,b] of [[10,10],[20,-11],[-21,15]])disk(a,b,4,2.2,'#54872b');
brush(grad(-20,34,'#ffd979','#c06524'),dark,1.5,[[14,-25],[15,-36,42,-23,45,7],[47,16,39,20,37,10],[34,-6,27,-16,14,-25]])
}else{
const pie=order==='pie';
if(pie){
disk(0,3,42,23,grad(-15,42,'#fcaf36','#c45b10','#6c2911'),ink,1.6);
disk(0,-3,42,23,grad(-24,42,'#ffd17a','#ec8714','#ac4012'),toast,1.5);
for(let i=0;i<34;i++){let r=i*Math.PI/17;disk(39*Math.cos(r),20*Math.sin(r)-3,3.5,2.6,honey,toast,.7)}
for(let i=0;i<7;i++)disk(10*Math.cos(i*.9),7*Math.sin(i*.9)-3,5,4,'#ffcd62',toast,.8);
disk(0,-3,5,4,'#a6461c')
}else{
brush(grad(-26,53,'#fb9d20','#ffcc5d','#dd6f18','#9d340e'),ink,1.5,[[-40,13],[-34,3,-11,-20,-2,-25],[6,-28,42,10,39,17],[33,30,-43,31,-40,13]]);
for(let i=0;i<14;i++){let a=i*2.35;for(let j of [-1,1])disk(j*a,-21+a*1.2,3,2.1,'#ffd46a',toast,.8)}
for(let i=0;i<7;i++)disk(0,-20+i*6,3,3,honey,toast,1);
disk(0,7,6,4,'#6d2717');disk(-1,6,3,2,cream)
}
}
c.restore();return
}
if(['borsch','wok','salad','fries','nuggets','eggs'].includes(order)){
const soup=order==='borsch',fries=order==='fries',wok=order==='wok';
shade(0,25,30);
if(order==='eggs'){
disk(0,9,43,19,grad(-7,35,milk,'#ceb385'),ink,1.1);
disk(0,4,43,18,'#fff6cb','#d6ac7c',1.1);
for(let i=0;i<2;i++){
c.save();c.translate(i?8:-12,-9);c.rotate(i?.25:-.36);
path([-21,10,0,-21,23,13,-21,10],grad(-21,34,'#ffe2a0','#e49532'),dark,3);
for(let j=0;j<3;j++)glaze(-9+j*9,7,j*5-6,-2,'#b76627');
c.restore()
}
for(let [a,b] of [[-10,3],[13,9]]){disk(a,b,19,10,'#fffef4','#e7a54c',1.3);disk(a,b-1,9,7,'#ec8510');disk(a,b-3,8,5,'#ffbb22');disk(a-2,b-5,3,1.5,milk)}
for(let [a,b] of [[-25,11],[29,1],[-13,13]]){disk(a,b,6,4,red);disk(a+3,b-4,4,2,leaf)}
}else if(fries||order==='nuggets'){
disk(0,-1,34,10,'#7d3e14',honey);
if(fries){
for(let i=-5;i<=5;i++){
c.save();c.translate(i*4.7,4);c.rotate(i*.09);
let y=-26-((i+7)*7%11);box(-4,y,8,37,1,side(-4,8,honey,'#ffdd5d','#ffca30'),'#a85919',.85);
glaze(-2,y+2,-2,y+14);c.restore()
}
}else{
for(let i=0;i<6;i++){
c.save();c.translate(-19+i%3*19+(i>2?-3:3),i>2?-6:-18);c.rotate(i%2?.23:-.35);
box(-12,-9,24,19,8,grad(-9,18,'#ffd378','#ed8a0d','#9e350b'),dark,1.4);
for(let k=0;k<14;k++)disk(-9+k*7%18,-6+k*17%12,1.6,1,k%3?'#b1581f':'#ffd771');
c.restore()
}
}
brush(side(-32,64,'#be7b48','#ffdd9b','#c78342'),dark,1.5,[[-33,-5],[-13,4,12,4,33,-5],[26,22],[20,28,-20,28,-26,22],[-33,-5]]);
c.fillStyle='#af1727';c.font='bold 13px Ropa,sans-serif';c.textAlign='center';c.fillText('IRBIS',0,17,38)
}else{
if(wok){path([-33,-5,-39,-24,22,-27,32,-11,36,-16,45,-3,26,8,-33,-5],cream,dark,1)}
brush(side(-35,70,'#a96334','#fac68b','#cf823d'),dark,1.3,[[-37,-7],[-32,13,-30,24,-17,25],[9,30,24,27,28,19],[35,12,35,-3,37,-7]]);
disk(0,-7,37,15,soup?'#b71e19':wok?'#953a12':'#285c21',cream,2);
if(soup){
for(let i=0;i<25;i++){let X=i*17%55-27,Y=i*7%13-11;glaze(X,Y,X+3,Y-3,i%2?'#ec5424':'#ec952d')}
disk(-2,-8,13,6,cream);disk(-5,-12,7,4,milk);
for(let i=0;i<8;i++)disk(i*13%17-8,i*3%7-14,2,1,leaf)
}else if(wok){
for(let i=0;i<7;i++){let a=i*3-17;brush(null,i%2?'#ffaf49':'#ffe289',2.8,[[-26,a],[0,a-5,8,a+8,27,a]])}
for(let i=0;i<12;i++){let a=i*17%47-23,b=i*13%18-17;box(a,b,6,4,1,i%3?leaf:red)}
for(let i=0;i<2;i++)path([4,-8,24+i*12,-30+i*6],null,'#a9471a',2.9)
}else{
for(let i=0;i<24;i++){let a=i*17%54-26,b=i*13%17-15;disk(a,b,7,5,[leaf,'#58922e','#b2db55','#3c7334'][i%4])}
for(let i=-2;i<=2;i++){let X=i*12,Y=i%2?-13: -4;disk(X,Y,6,5,red);disk(X-2,Y-1,2,1.5,'#ff9d79');box(X-5,Y+(Y<-9?5:-11),8,7,1,milk);disk(X+5,Y+4,3,2.5,'#301a1a')}
}
glaze(-21,14,-3,17,'#ffdea7')
}
c.restore();return
}
if(order==='goods'){
box(-13,-29,26,27,11,null,'#66472d',4);
box(-25,-14,50,43,3,'#f1bd76','#8b492c',2);
path([14,-13,23,-14,24,28,14,28,18,14,14,-13],'#b87943');
path([-22,-10,11,-10],null,cream,2);
box(-27,-17,54,9,2,'#ffdea2','#915528',1.5);
box(-22,-2,37,18,4,cream);
c.fillStyle='#c71838';c.textAlign='center';c.textBaseline='middle';c.font='bold 14px Ropa,Arial,sans-serif';c.fillText('IRBIS',-4,7,32);
path([-22,23,11,23],null,'#ce1938',4);c.restore();return
}
disk(0,13,48,14,'#5e3b2b','#643421',2);
disk(0,9,49,14,grad(-4,28,'#ffefcc','#efd7a7','#bc8951'),'#976541',1.5);
disk(-1,9,43,9,'#fff7dd');
if(both){
disk(29,9,16,5,'#8e623f8c');
drawSnack(c,'coffee',30,-9,36);
c.translate(-16,1)
}else c.scale(1.34,1.34);
if(food==='ham'){
box(-26,0,52,12,4,grad(0,12,'#ffc046','#ba5110'),dark);
path([-26,2,-20,6,-8,3,10,5,23,2],null,'#f99483',6);
for(let a of [-16,3,16])disk(a,0,9,3,leaf);
path([-26,-4,-16,0,6,-3,18,3,26,-4],null,'#ffc925',3);
bun(0,-6,26,14);for(let i=-2;i<=2;i++)glaze(i*7,-6,i*9,-14,'#984016')
}
if(food==='combo')drawSnack(c,'pastry',0,-2,57);
if(food==="snail"||food==="snailRaisin"){
disk(0,1,25,15,grad(-8,24,'#fead35','#ffd873','#9b390b'),dark,2);
disk(0,-4,24,14,'#f4af40','#b64d16',2);
const a=[];
for(let i=0;i<37;i++){const r=.57*i+1.6;a.push(r*Math.cos(i*.38),-4+.55*r*Math.sin(i*.38))}
path(a,null,dark,3.8);path(a,null,'#bd531b',1.6);
for(const [a,b] of [[-13,-8],[9,-7],[-7,1],[9,4]])disk(a,b,2.4,1.95,'#582612');
path([-19,-10,-13,-14,-8,-15],null,cream,2)
}
if(food==='fill'||food==='classic'||food==='three'){
const roll=(u,v,z,f,angle)=>{
c.save();c.translate(u,v);c.rotate(angle);c.scale(z,z);
path([-29,10,-22,-3,-12,-9,0,-12,13,-10,23,-3,29,10,14,7,0,11,-12,7,-29,10],grad(-12,23,'#f29420','#ffe38c','#ce5316'),dark,1.7);
for(let j=-1;j<2;j++){
c.save();c.translate(j*11,j?1:-1);c.rotate(-j*.32);
box(-6,-10,12,19,4,grad(-11,20,'#df6b14','#ffdd67','#e57919'),toast);
path([-4,-4,-1,-7,4,-6],null,f||'#fff5b1',f?4:1.75);c.restore()
}
if(food==='fill'){disk(17,8,7.9,4.1,jam);disk(23,11,5.1,2.1,jam);disk(17,7,2,1.1,'#ff8891')}
c.restore()
};
if(food==='fill')roll(0,-1,.98,null,-.12);
else{
const mix=food==='three';
roll(0,-13,.69,mix?jam:null,-.05);
roll(-13,2,.61,mix?'#582511':null,-.21);
if(mix)drawSnack(c,'pastry',13,2,34);else roll(13,2,.61,null,-.21)
}
}
if(food==='pancake'||food==='sweet'){
const sweet=food==='sweet';
for(let j=0;j<2;j++){
c.save();c.translate(j?2:-2,j?2:-9);c.rotate(-.16);
box(-22,-8,44,16,6,grad(-8,16,'#ffe899','#ffc458','#c7712e'),dark,1.8);
for(let i=0;i<4;i++)disk(-6+i*7,(i%2)*4-4,2,1.35,'#c5732a');
disk(-17,0,8.5,8,cream,toast,1.7);
disk(-17,0,5.8,5.3,sweet?'#dd7121':'#ed7070');
path([-21,2,-18,-2,-12,1],null,sweet?cream:'#ffd875',2.4);
if(sweet)path([-12,-8,-6,-2,-4,6,1,-7,9,-3,13,6,18,-6],null,cream,3.2);
c.restore()
}
}
if(food==="porridge"||food==="rice"){
path([-27,-8,-23,4,-15,11,-8,14,9,14,17,11,24,3,27,-8],grad(-8,21,'#c94329','#921834','#3b2932'),'#652230',2);
disk(0,-8,27,11,'#ffdea0',cream,2.4);
for(let i=0;i<32;i++)disk(Math.cos(i*2.4)*Math.sqrt(i)*3.95,-8+Math.sin(i*2.4)*Math.sqrt(i)*1.34,2,1.4,i%5?cream:'#eeac54');
path([-9,-12,-3,-8,3,-15,5,-11,-4,-5,-9,-12],cream,'#d0954f',1.2);
path([4,-8,9,-4,15,-9],null,'#c77d32',2.25)
}
if(food==='cheese'){
for(let [a,b] of [[1,-8],[-13,3],[13,4]]){
box(a-14,b-6,28,15,6,grad(b-6,16,'#da8422','#ffe598','#ce782f'),dark,1.6);
disk(a,b-5,13.4,7,'#ffc460',toast);
disk(a-1,b-5,9,4.5,'#d67c24');
path([a-8,b-8,a+4,b-4,a-3,b,a+2,b+6],null,cream,3.84)
}
}
c.restore()
}
;
function drawCapital(c,key) {
c.save();
c.beginPath();c.rect(-160,-200,320,200);c.clip();
c.lineCap=c.lineJoin='round';
const tau=Math.PI*2, snow='#f4fbff', ink='#373554', lamp='#ffda8c', gold='#ffc058', blue='#12578a';
const gradient=(x,y,X,Y,...shades)=>{
const g=c.createLinearGradient(x,y,X,Y);
shades.forEach((s,i)=>g.addColorStop(i/(shades.length-1),s));
return g;
};
const h=(x,w,...s)=>gradient(x,0,x+w,0,...s), v=(y,b,...s)=>gradient(0,y,0,b,...s);
const marble=(x,w)=>h(x,w,'#a6b4d2',snow,'#ffedca','#b19cb2','#81779b');
const brass=(x,w)=>h(x,w,'#b25334','#ffbb4e','#fff4b1','#ffb041','#b05c43','#7d4252');
const aqua=(x,w)=>h(x,w,'#19719b','#45d6ec','#188bc3','#126ab0','#224978');
const box=(x,y,w,t,f)=>{c.fillStyle=f;c.fillRect(x,y,w,t)};
const oval=(x,y,w,t,f)=>{c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fillStyle=f;c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const fill=f=>{c.closePath();c.fillStyle=f;c.fill()};
const poly=(a,f)=>{trace(a);fill(f)};
const stroke=(s,t=1)=>{c.strokeStyle=s;c.lineWidth=t;c.stroke()};
const line=(a,s,t=1)=>{trace(a);stroke(s,t)};
const at=(x,y,k,fn)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()};
const pair=fn=>{c.save();fn();c.scale(-1,1);fn();c.restore()};
const glow=(x,y,r,color='#ffca5e')=>{
const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'a8');g.addColorStop(1,color+'00');
box(x-r,y-r,2*r,2*r,g);
};
const light=(x,y,r=1)=>{glow(x,y,6*r);oval(x,y,r,r,'#fff9c6')};
const arc=(x,y,r,t,f,point=false)=>{
c.beginPath();c.moveTo(x-r,y+t);c.lineTo(x-r,y+r);
if(point){c.quadraticCurveTo(x-r,y+.38*r,x,y);c.quadraticCurveTo(x+r,y+.38*r,x+r,y+r)}
else c.arc(x,y+r,r,Math.PI,tau);
c.lineTo(x+r,y+t);fill(f);
};
const cross=(x,y)=>{line([x,y,x,y-9],lamp,1.55);line([x-3,y-5.7,x+3,y-5.7],lamp,1.4);light(x,y-9,.7)};
const finial=(x,y)=>{line([x,y,x,y-11],gold,.95);oval(x,y-4,1.55,1.9,gold);light(x,y-11,1.1)};
const step=(w,y,t=4)=>{box(-w,y,2*w,t,v(y,y+t,snow,'#c3d6e7','#75658a'))};
const dome=(w,t,f)=>{
c.beginPath();c.moveTo(-w,0);c.bezierCurveTo(-w-1,-t*.6,-w*.56,-t*.77,0,-t);
c.bezierCurveTo(w*.56,-t*.77,w+1,-t*.6,w,0);fill(f);
for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,-t);c.quadraticCurveTo(i*w*.39,-t*.71,i*w*.37,0);stroke('#fff9dd70',.95)}
};
if(key==='kul'){
const minaret=()=>{
box(-5,-114,10,114,marble(-5,10));
for(let y of [-113,-139]){
box(-5,y-16,10,17,marble(-5,10));
for(let x of [-3.6,0,3.6])arc(x,y-12.6,1.15,11,ink,true);
box(-6,y-2,12,2,gold);poly([-8,y,8,y,5,y+6,-5,y+6],blue);
box(-8,y-1.2,16,1.8,snow);line([-4,y+6,4,y+6],gold,1.6);
}
poly([-7,-154,0,-183,7,-154],aqua(-7,14));line([-7,-154,7,-154],blue,2);
line([-6,-156,0,-182],'#b4f8ff',1);finial(0,-182);
for(let y=-94;y<-61;y+=12)arc(0,y,1.55,6.5,blue,true);
box(-5,-70,10,2,gold);
};
pair(()=>{at(108,-4,.84,minaret);at(55,-1,1,minaret);at(82,-8,.62,minaret)});
at(0,-83,1,()=>dome(45,49,aqua(-45,90)));finial(0,-132);
pair(()=>{
at(76,-67,1,()=>dome(18,21,aqua(-18,36)));finial(76,-88);
box(58,-67,36,55,marble(58,36));
for(let x=63;x<94;x+=8)arc(x,-64,2.2,11,blue,true);
box(58,-51,36,3,blue);
});
box(-56,-88,112,83,marble(-56,112));
for(const x of [-44,-21,0,21,44]){
let y=x===0?-103:-100+Math.abs(x)*.18;
poly([x-13,-85,x-9,y+4,x,y-6,x+9,y+4,x+13,-85],marble(x-13,26));
arc(x,y,8,21,blue,true);arc(x,y+3,5.9,18,'#76d9e2',true);arc(x,y+5,3,17,'#395885',true);
light(x,y-6,.8);
}
box(-95,-49,190,30,marble(-95,190));
for(const x of [-77,-45,0,45,77]){
const w=!x?23:Math.abs(x)===45?16:10, y=!x?-88:Math.abs(x)===45?-78:-58;
arc(x,y,w+5,-y-21,marble(x-w-5,2*w+10),true);
arc(x,y+4,w+1,-y-25,blue,true);
arc(x,y+6,w,-y-27,snow,true);
arc(x,y+9,w-3,-y-31,v(y+9,-22,'#1c3a6a','#578aab',lamp),true);
line([x,y+12,x,-22],ink,1.45);
line([x-w+4,-35,x+w-4,-35],ink,1.4);
if(!x){for(let i of [-11,11])line([i,-63,i,-22],ink,1.5)}
}
box(-116,-23,232,23,marble(-116,232));step(119,-25);
for(let x=-108;x<=108;x+=12){arc(x,-18,3,14,blue);arc(x,-17,2,12,lamp)}
step(121,-4);
}
if(key==='bowl'){
box(-61,-71,122,70,h(-61,122,ink,'#9d6867','#8c5254',ink));
for(let x=-52;x<=52;x+=13)arc(x,-53,5,52,v(-53,-1,'#e67840','#ffecad','#ffa745'),true);
pair(()=>{
for(let x of [18,54]){
poly([x-11,-64,x+6,-64,x+15,-1,x+5,-1,x,-29,x-7,-36,x-13,-1,x-19,-1],marble(x-19,34));
line([x-6,-61,x-11,-39,x-14,-5],'#fff4da',2);
}
});
c.beginPath();c.moveTo(-109,-134);c.bezierCurveTo(-103,-70,-61,-58,0,-57);
c.bezierCurveTo(61,-58,103,-70,109,-134);
fill(h(-109,218,'#6e3f4d','#d98542','#ffe08c','#ed9742','#ba6043','#6f4359'));
const band=(y,d,w,col,t)=>{c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+d,w,y);stroke(col,t)};
band(-87,15,90,'#743945',4);band(-86,15,89,'#ffcc74',1.2);
band(-116,12,105,'#713445',6);band(-114,12,105,'#ffc66c',2);
for(let i=-8;i<=8;i++){
let x=i*12,y=-107-6*(x*x/10000);
poly([x-5.8,y,x,y+14,x+5.8,y],i%2?'#95453e':'#ae5143');
poly([x-3.7,y,x,y+8,x+3.7,y],lamp);
oval(x,y-10,2.8,3,'#904240');oval(x,y-10,1.8,1.8,'#ffd886');
}
oval(0,-134,110,7,'#ffefaf');oval(0,-135,106,5,'#653449');band(-131,12,108,'#fff7d0',2);
band(-128,12,108,'#a85036',2);band(-78,14,81,'#ffca64',2);
for(let x of [-97,-63,-30,8,44,85])light(x,-111-6*(x*x/10000),1);
step(81,-6,6);
pair(()=>at(104,0,1,()=>{
let f=h(-26,60,'#263454','#39516b','#828795','#404866');
poly([-31,0,-26,-21,26,-21,31,0],marble(-31,62));step(28,-22,3);
c.beginPath();c.moveTo(14,-32);c.bezierCurveTo(29,-36,25,-14,37,-25);stroke('#505576',3);
oval(2,-35,18,8,f);
poly([-19,-35,-20,-52,-7,-48,-3,-30,-12,-22,-17,-22,-11,-33],f);
oval(-17,-51,8.5,6.6,f);oval(-24,-49,4.2,3.4,f);poly([-17,-55,-11,-61,-11,-52],f);
for(let x of [-8,8,16])poly([x-4,-34,x+3,-34,x+1,-24,x+2,-22,x-5,-22],f);
c.beginPath();c.moveTo(-8,-38);c.quadraticCurveTo(-5,-54,10,-55);
c.quadraticCurveTo(22,-56,29,-67);c.quadraticCurveTo(25,-38,3,-38);fill(f);
for(let i=0;i<4;i++)line([-5+i*4,-41,4+i*4,-52,15+i*3,-55],'#a5b4c4',.95);
line([-25,-54,-19,-57,-15,-56],'#bed6e6',1.4);light(-21,-52,.65);
}));
}
if(key==='millennium'){
pair(()=>{
box(115,-26,12,26,marble(115,12));
for(let i=0;i<8;i++){
let y=-161+i*8;
line([63+i*2.35,y,157-7.5*i,-27],i%2?'#e0daef':'#ffe4af',1.4);
line([46-i*2.85,y,47-5.1*i,-28],'#fae8ca',1.1);
}
poly([-5,-24,50,-177,60,-177,104,-24,88,-24,54,-143,11,-24],marble(-5,109));
poly([54,-174,54,-143,11,-24,-3,-24],v(-174,-24,'#f2f5ff','#acbdda','#6985af'));
poly([54,-174,60,-177,104,-24,95,-24],v(-174,-24,'#fff4ca','#db966e','#915a66'));
line([1,-29,53,-173],'#ffdd91',2);line([58,-173,99,-30],'#ffdd91',1.5);
line([50,-177,60,-177],snow,2);light(55,-179,1.6);
for(let i=0;i<13;i++)light(54-i*4.12,-170+i*11.3,.65);
});
box(-159,-28,318,11,v(-28,-17,'#cfe9ff','#7186b0','#344667'));box(-159,-26,318,1.8,lamp);
for(let x=-150;x<=150;x+=25){
line([x,-28,x,-41,x+3,-44,x+7,-44],ink,1.4);light(x+6,-43.5,1.6);
}
box(-24,-17,48,17,marble(-24,48));step(27,-17,4);
}
if(key==='palace'){
const roof=(x,y,k)=>at(x,y,k,()=>{
dome(24,26,h(-24,48,ink,'#76879a','#292c47','#444459'));
box(-6,-32,12,8,ink);box(-4,-31,8,5,lamp);oval(0,-33,7,3,ink);finial(0,-36);
});
pair(()=>{
box(21,-69,119,69,v(-69,0,'#a8ade2','#f0d6bc','#e39a61'));
for(let x=40;x<=106;x+=11){
arc(x,-57,3.7,33,'#544e68');arc(x,-56,2.3,30,v(-56,-26,'#8f7b78',lamp,'#faba68'));
box(x-1,-51,2,23,'#a5756e');
box(x-3,-16,6,10,ink);box(x-2,-15,4,8,lamp);
box(x+3.5,-59,4.6,38,marble(x+3.5,4.6));box(x+3,-61,5.5,3,snow);
}
box(36,-22,94,4,snow);box(27,-67,100,5,snow);box(27,-71,100,2,'#fff7dd');
roof(124,-78,.76);
box(104,-78,40,78,marble(104,40));box(101,-80,46,5,snow);
arc(124,-64,10,47,ink);arc(124,-62,8,45,v(-62,-17,'#496995','#ffdea6'));
line([124,-60,124,-17],ink,2);for(let i=-47;i<-17;i+=9)line([116,i,132,i],ink,1.4);
box(100,-17,48,4,'#e1d9df');box(108,-11,32,11,'#70485b');
for(let x of [106,137]){box(x,-68,5,55,marble(x,5));box(x-1,-69,7,4,snow)}
poly([99,-69,124,-78,149,-69],snow);poly([104,-70,124,-76,144,-70],'#8d7b90');
for(let x=104;x<=144;x+=10)light(x,-73,1);
});
roof(0,-101,1.22);
box(-35,-97,70,96,marble(-35,70));step(39,-98,6);
poly([-42,-96,-26,-104,0,-110,26,-104,42,-96],snow);
poly([-33,-97,0,-107,33,-97],'#aa93a2');light(0,-102,2);
arc(0,-89,28,85,'#8b6270');arc(0,-86,26,84,snow);arc(0,-83,24,82,v(-83,0,ink,'#648484','#fff19b'));
const branch=(x,y,d,l,r,n)=>{
let X=x+Math.sin(d)*l,Y=y-Math.cos(d)*l;line([x,y,X,Y],'#57354a',r);
if(n>0){
branch(X,Y,d*.72-.54,l*.75,r*.67,n-1);
branch(X,Y,d*.72+.54,l*.72,r*.69,n-1);
if(n===3)branch(X,Y,d*.55,l*.8,r*.59,n-1);
}else oval(X,Y,.83,.83,'#ffca71');
};
branch(0,-4,.04,23,7,4);branch(0,-22,-.03,18,4,4);
poly([-12,-4,-4,-18,0,-36,4,-14,11,-4],'#57354a');
pair(()=>{box(28,-81,7,81,marble(28,7));box(26,-82,11,5,snow);box(27,-17,9,17,'#b68e83');light(32,-21,1.6)});
step(151,-5,5);
}
if(key==='redcat'){
const crimson='#bd2d40',scarlet='#eb4140', shadow='#7c2341';
const red=(x,w)=>h(x,w,shadow,scarlet,crimson,shadow);
function onion(x,y,k,f){
at(x,y,k,()=>{
box(-14,-19,28,20,marble(-14,28));
for(let i=-10;i<=10;i+=10){arc(i,-17,2.6,16,shadow);arc(i,-15,1.55,13,lamp)}
box(-16,-21,32,3,gold);box(-15,-23,30,2,snow);
c.beginPath();c.moveTo(-13,-23);c.bezierCurveTo(-28,-43,-5,-44,0,-55);
c.bezierCurveTo(5,-44,28,-43,13,-23);fill(f||brass(-18,36));
line([-12,-31,-10,-37,-4,-42],'#fff5c2',2);oval(0,-54,2,3,gold);cross(0,-55);
});
}
function gable(x,y,w,t){
arc(x,y,w,t,snow,true);arc(x,y+3,w-2.3,t-3,crimson,true);
arc(x,y+7,w-5.3,t-8,'#ffafa3',true);arc(x,y+10,w-7.5,t-10,shadow,true);
arc(x,y+12,w-9,t-12,v(y+12,y+t,'#8e2843','#d73741'),true);
arc(x,y+17,5,t-17,snow,true);arc(x,y+20,3,t-20,ink,true);
line([x,y+26,x,y+t-2],lamp,1.3);
}
onion(65,-80,.66);onion(-20,-78,.7,h(-16,32,blue,'#55bbc1',blue));onion(21,-110,1.14);
box(-31,-92,103,51,red(-31,103));
for(let x of [-12,54])gable(x,-108,19,61);
gable(21,-119,21,69);
for(let x of [-33,-29,0,4,38,42,73,77])box(x,-88,3,32,snow);
at(-89,0,1,()=>{
box(-26,-86,52,86,red(-26,52));step(28,-89);
box(-21,-110,42,22,marble(-21,42));
for(let x=-15;x<=15;x+=15){arc(x,-109,6,19,shadow);arc(x,-105,4.5,14,ink);oval(x,-96,3.4,4,'#bd7d5c')}
step(24,-113);
poly([-21,-113,0,-157,21,-113],h(-21,42,'#145263','#20a178','#164b57'));
for(let i=-2;i<=2;i++){line([0,-156,i*10,-113],lamp,.95);arc(i*9,-123,3.6,10,snow,true);arc(i*9,-120,2,7,crimson,true)}
onion(0,-154,.52);
for(let x of [-18,-13,10,15])box(x,-84,3,32,snow);
arc(0,-81,10,26,snow,true);arc(0,-77,7,22,shadow,true);arc(0,-74,5,19,lamp,true);
});
box(-119,-54,251,54,v(-54,0,scarlet,crimson,shadow));
box(-121,-58,255,5,'#334963');box(-122,-59,257,2.8,snow);
box(-118,-20,250,14,'#efafa4');box(-118,-22,250,4,snow);
for(let x of [-89,-49,-14,21,56,91,119]){
let r=x===119?10:16;
if(x===21||x===-89){
arc(x,-65,23,65,snow,true);arc(x,-61,20,61,crimson,true);arc(x,-49,16,49,shadow);
arc(x,-46,14,46,v(-46,0,ink,'#984446'));line([x,-34,x,0],gold,1.3);
light(x,-50,1.6);
}else{
arc(x,-51,r,32,snow);arc(x,-49,r-2,30,shadow);arc(x,-46,r-4,26,v(-46,-20,'#604461',lamp));
for(let u=-1;u<=1;u++)line([x+u*(r-4)*.53,-41,x+u*(r-4)*.53,-20],shadow,1.6);
line([x-r+4,-32,x+r-4,-32],shadow,1.6);
box(x-r+4,-16,r*2-8,7,crimson);
}
}
step(136,-5,5);
}
if(key==='spassky'){
const brick=h(-40,80,'#8f2b40','#e2503d','#ba3139','#842741');
const jade=h(-24,48,'#143c59','#26907b','#126368','#182e49');
pair(()=>{
box(31,-36,115,36,v(-36,0,'#bc4547','#852b45'));
for(let x=36;x<146;x+=11){
poly([x,-36,x,-45,x+3,-45,x+4,-42,x+6,-45,x+9,-45,x+9,-36],brick);
line([x,-45,x+3,-45,x+4,-43,x+6,-45,x+9,-45],snow,1.2);
arc(x+4,-28,1.45,8,ink);
}
box(30,-36,116,2.3,'#ffb497');
});
box(-38,-68,76,68,brick);step(41,-70);step(41,-63);
arc(0,-39,17,39,'#ffd9a8',true);arc(0,-35,14,35,v(-35,0,'#6d2340','#252442'),true);
arc(0,-61,8,18,snow,true);arc(0,-58,6,14,brass(-6,12),true);oval(0,-52,3,3,'#70243b');
for(let x of [-32,-24,24,32]){arc(x,-55,2.1,11,ink);arc(x,-28,2.2,9,lamp);light(x,-28,1)}
box(-28,-115,56,46,brick);
for(let x=-26;x<=27;x+=9){arc(x,-119,4.3,9,snow,true);arc(x,-116,2,6,ink,true)}
box(-21,-136,42,20,marble(-21,42));step(25,-138);
for(let x=-16;x<=16;x+=8){arc(x,-134,3,15,ink,true);arc(x,-131,1.7,11,lamp,true)}
pair(()=>{
for(let x of [24,34]){
let y=x===24?-110:-70;
box(x-3,y-9,6,10,snow);poly([x-5,y-9,x,y-26,x+5,y-9],jade);light(x,y-26,.7);
}
box(24,-109,3,38,'#ffead5');box(18,-110,3,39,'#ffecce');
});
poly([-22,-137,0,-183,22,-137],jade);
for(let x of [-21,-12,0,12,21])line([x,-137,0,-183],lamp,.9);
for(let x of [-12,0,12]){arc(x,-148,4.4,10,snow,true);arc(x,-145,2.5,7,ink,true)}
line([0,-180,0,-190],gold,1.75);
let star=[];for(let i=0;i<10;i++){let a=tau*i/10,r=i%2?3.9:8.3;star.push(Math.sin(a)*r,-190-Math.cos(a)*r)}
glow(0,-190,10,'#ff3521');poly(star,'#ff2d3c');stroke('#ffb458',.9);
oval(0,-92,19.5,19.5,'#712441');oval(0,-92,18.3,18.3,gold);oval(0,-92,16.5,16.5,'#19223f');
for(let i=0;i<12;i++){let a=tau*i/12,X=Math.sin(a),Y=Math.cos(a);line([X*12.6,-92+Y*12.6,X*15,-92+Y*15],lamp,1.6)}
line([-7.8,-98,0,-92,10,-101],lamp,1.9);oval(0,-92,1.6,1.6,gold);
}
if(key==='moscity'){
const tower=(x,w,t,d,bronze=false)=>{
c.save();poly([x,0,x,-t,x+w,-t+d,x+w,0],bronze?h(x,w,'#774254','#ffa459','#d5714f','#884859'):h(x,w,'#476ba2','#96d0ea','#5260a0','#273465'));
c.clip();
for(let y=-5;y>-t;y-=5){
box(x,y,w,1.6,'#283559a8');
for(let i=1;i<w-4;i+=5){
let seed=Math.sin(x*12+i+y*8)*85;
if(seed>40)box(x+i,y-1,3.8,2.2,seed>75?lamp:'#c1ecff');
}
}
box(x+w*.67,-t,w*.33,t,'#19285373');
box(x+1,-t,1.3,t,snow);box(x+w*.66,-t,1.4,t,'#b7f1fe');c.restore();
line([x,-t,x+w,-t+d],snow,1.5);light(x,-t,1.3);
};
tower(-136,25,74,4);tower(-115,38,124,10);tower(-86,28,98,0,true);
tower(-50,30,148,0);tower(-48,32,119,0);tower(-46,33,83,0);
tower(59,44,132,8,true);tower(54,44,111,8,true);tower(60,49,84,7,true);
tower(99,33,89,0);tower(125,22,47,0);
tower(7,43,191,16);tower(-11,40,150,24);tower(-16,40,76,2);
tower(40,25,50,0);
at(-72,0,1,()=>{
const point=(j,t)=>[20*Math.sin(t*4.6+j*.55)-7+j*14,-107*t];
for(let y=0;y<23;y++){
let a=y/23,b=(y+1)/23;
for(let j=-1;j<2;j++){
poly([...point(j,a),...point(j+1,a),...point(j+1,b),...point(j,b)],j===0?'#69c7da':'#285885');
line([...point(j,a),...point(j+1,a)],y%4===1?lamp:'#9ce9fa',1.1);
line([...point(j,a),...point(j,b)],j===-1?snow:'#c0eff7',2);
}
}
line([...point(-1,1),...point(2,1)],snow,2);
});
}
c.restore();
}
;
function drawRegion(c,key){
c.save();
c.beginPath(); c.rect(-160,-200,320,200); c.clip();
c.lineJoin=c.lineCap='round';
const tau=Math.PI*2, white='#f7fcff', snow='#d6e4ff', brass='#ffcf73';
const grad=(x,y,u,v,colors)=>{
const g=c.createLinearGradient(x,y,u,v);
colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
};
const H=(x,w,...cols)=>grad(x,0,x+w,0,cols);
const V=(y,h,...cols)=>grad(0,y,0,y+h,cols);
const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const oval=(x,y,w,h,col)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=col;c.fill()};
const path=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const line=(a,col,w=1)=>{path(a);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const poly=(a,col)=>{path(a);c.closePath();c.fillStyle=col;c.fill()};
const at=(x,y,s,t,fn)=>{c.save();c.translate(x,y);c.scale(s,t);fn();c.restore()};
const halo=(x,y,w,h,col)=>at(x,y,w,h,()=>{
const g=c.createRadialGradient(0,0,0,0,0,1);
g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');box(-1,-1,2,2,g);
});
const bulb=(x,y,r=1,col=brass)=>{
halo(x,y,r*8,r*8,col+'b5');oval(x,y,r,r,col);oval(x,y,r*.58,r*.58,white);
};
const flare=(x,y,r,col)=>{bulb(x,y,r*.28,col);poly([x,y-r,x+r*.17,y-r*.16,x+r*.77,y,x+r*.17,y+r*.16,x,y+r,x-r*.17,y+r*.16,x-r*.77,y,x-r*.17,y-r*.16],white)};
const cap=(x,y,w)=>{box(x,y,w,2.4,snow);box(x,y,w,1,white)};
const steps=(w,n,x=0)=>{
for(let i=0;i<n;i++){
const y=(i-n)*2.5,a=w/2+3*i;
box(x-a,y,a*2,2.6,'#59668a');box(x-a,y,a*2,1.15,i%2?snow:white);
}
};
const glass=V(-80,70,'#182951','#31517c','#e18653','#ffdf91');
const ivory=V(-85,80,'#fff8de','#ffda96','#fff1c2','#c48364');
const crescent=(x,y)=>{
line([x,y+7,x,y-1],'#e5ab55',1.3);
c.beginPath();c.arc(x,y-2,3.3,-.16,4.4);c.bezierCurveTo(x-2,y+1,x+2,y+1,x+3.25,y-2.5);c.fillStyle='#ffed98';c.fill();
};
if(key==='lala'){
box(-91,-24,182,22,ivory);
poly([-99,-24,-82,-34,84,-34,99,-24],'#a6324d');cap(-97,-24,194);
for(let j=-8;j<=8;j++){
let x=j*10.5;
box(x-3,-16,6,10,glass);oval(x,-16,3,3,'#62364b');line([x,-17,x,-7],'#ffc765',1);
}
poly([-71,-79,71,-79,40,-15,-39,-15],H(-71,142,'#8f263c','#f86650','#c02c49','#751f41'));
for(let j=-4;j<=4;j++)line([j*14,-77,j*8,-18],'#73254155');
cap(-71,-81,142);
line([0,-99,0,-88],'#ad824b');crescent(0,-100);
for(let i=0;i<2;i++){
let x=48-i*17, y=-94+i*31;
poly([-x-6,-5,0,y,x+6,-5],H(-x,2*x,'#f96853','#b12440','#791f42'));
poly([-x+2,-5,0,y+8,x-2,-5],glass);
line([-x,-7,0,y+4,x,-7],'#fff3da',6);
line([-x-4,-8,0,y-1,x+4,-8],snow,1.5);
line([-x+6,-6,0,y+18,x-6,-6],'#eca64c',1.8);
}
for(let j=-2;j<=2;j++)line([j*4,-10,j*4,-42+Math.abs(j)*7],'#ffda81',1.3);
line([-13,-24,13,-24],'#ffe7bb',1.8);
steps(40,4);halo(0,-13,36,26,'#ffb441b3');
for(const x of [-46,46])at(x,0,1,1,()=>{
const stone=H(-11,22,'#9888a0','#fff7dd','#ffdb95','#a77672','#605470');
poly([-15,-3,-10,-40,-8,-133,-11,-145,11,-145,8,-133,10,-40,15,-3],stone);
for(let j=-1;j<=1;j++)line([j*5,-136,j*6,-37],'#fff6d994',1.3);
for(let j=0;j<8;j++)line([-8,-125+j*12,8,-125+j*12],'#ac755a60',.7);
for(let j=0;j<4;j++)box(-1,-118+j*19,2,5,'#79525b');
poly([-15,-2,-10,-35,10,-35,15,-2],H(-16,32,'#564258','#efb87c','#785f69','#363655'));
for(let u of [-6,6])poly([u-4,-3,u-2,-29,u+2,-29,u+4,-3],'#31273f');
cap(-10,-36,20);box(-16,-5,32,4,'#484062');cap(-16,-6,32);
crescent(0,-193);
poly([-11,-151,0,-189,11,-151,0,-141],H(-11,22,'#8b153c','#ee4243','#971a34','#531633'));
poly([-10,-151,0,-189,-2,-146],'#ff8a60a8');
poly([-16,-158,-7,-153,0,-160,7,-153,16,-158,8,-134,-8,-134],'#762748');
for(let i=-1;i<=1;i++){
const u=i*9;
poly([u-5,-149,u+i*5,-160,u+5,-149,u*.8,-134],H(u-4,9,'#fffbe9','#fff3b0','#b98776'));
}
poly([-9,-134,-5,-145,0,-136,5,-145,9,-134,7,-130,-7,-130],stone);
halo(0,-141,24,19,'#ffc76c82');bulb(-3,-138,1.2);
halo(0,-8,22,38,'#ffd56d91');bulb(0,-6,1.2);
});
}
if(key==='friend'){
const shaft=H(-23,46,'#8b4b57','#ee9276','#ffc799','#ed8d62','#87394b','#572d43');
poly([-23,-57,-10,-193,10,-193,23,-57],shaft);
for(let j=0;j<10;j++){
let y=-186+j*13,d=10+(y+193)*.096;line([-d,y,d,y],'#8546494d',.75);
}
line([-1,-191,-1,-57],'#6e3e4b',1.6);line([-2,-191,-2,-57],'#ffd4a6',.85);cap(-10,-194,20);
for(const [w,y,h] of [[15,-156,6],[18,-126,8],[24,-83,15]]){
box(-w,y,w*2,h,H(-w,w*2,'#634457','#a86a59','#ba7f6e','#63374c','#38304c'));
box(-w,y+h-1,2*w,2,'#512b42');cap(-w,y-1,2*w);
if(h>10)for(let i=-8;i<=8;i++)line([i*2.4,y+5,i*2.4,y+9],'#e2ab7d',.8);
}
const base=H(-100,200,'#333451','#987775','#6e5970','#a6847a','#423b59');
poly([-106,-2,-101,-23,-95,-39,-51,-39,-51,-56,-36,-56,-36,-61,36,-61,36,-56,51,-56,51,-39,95,-39,101,-23,106,-2],base);
for(let x of [-96,52])cap(x,-40,44);
cap(-51,-57,102);cap(-36,-62,72);
for(let j=0;j<3;j++)line([-51,-46+j*10,51,-46+j*10],'#43375699');
box(-26,-48,52,30,'#4e4251');oval(0,-33,19,14,'#302942');
for(let i=-1;i<=1;i++){
oval(i*8,-38+Math.abs(i)*3,3,4,'#bd8f68');
poly([i*8-5,-25,i*8-3,-34,i*8+3,-34,i*8+5,-25],'#996c55');
}
for(let side of [-1,1])at(side*70,-40,side,1,()=>{
const bronze=H(-22,42,'#73504c','#ce9967','#584052','#252540','#8d6154');
poly([-25,0,-19,-22,-10,-23,-7,-38,1,-44,6,-40,11,-18,16,-3,10,0],bronze);
for(let i=0;i<4;i++)line([i*4-22,0,i*4-16,-16,i*3-5,-18],'#d99f6b',.85);
oval(0,-48,5.3,6.8,bronze);poly([-4,-51,-7,-47,-3,-46],'#c6916a');
poly([-4,-52,2,-56,7,-51,8,-39,0,-43,1,-49],'#393149');
line([-4,-39,-10,-33,-24,-48,-29,-48],'#45344a',5);
line([-5,-41,-10,-35,-24,-50,-29,-50],'#d7a16b',1.5);
line([-26,-49,-30,-56,-30,-66],'#79524b',1.5);
for(let i=0;i<4;i++){
let y=-52-i*3;poly([-30,y,-34,y-4,-30,y-2,-27,y-6],i%2?'#e2a767':'#64424a');
}
line([6,-36,12,-24,6,-23],'#4c3846',4);
line([-6,-33,4,-31,9,-33],'#ddae77',1.4);
halo(0,0,38,43,'#ffbd6082');bulb(-19,-2,1.05);
});
steps(61,7);halo(0,-54,43,61,'#ffb24c79');bulb(-25,-60,1.1);bulb(25,-60,1.1);
}
if(key==='organ'){
const panes=V(-74,65,'#1d2746','#355384','#f69955','#fbd895');
poly([-140,-130,48,-154,141,-111,141,-16,47,-5,-140,-8],V(-150,134,'#ffdf9d','#ba7450','#ffdaad'));
poly([48,-154,141,-111,141,-16,48,-8],V(-150,135,'#ce9a74','#89768b','#f0b783'));
poly([48,-143,131,-106,131,-20,48,-9],V(-148,125,'#392645','#95685c','#40718b'));
poly([-140,-130,13,-150,-28,-85,-140,-78],V(-150,75,'#713244','#b75643','#d9784b'));
for(let i=1;i<9;i++)line([-139,-129+i*5.6,12-4*i,-149+i*7],'#e49c6b6e',.65);
for(let i=0;i<4;i++)line([12-i*9,-148+i*14,48,-152+i*15],'#765362',2.7);
for(let i=0;i<12;i++){
let x=51+i*6.1,y=-133+i*2.55;
poly([x,y,x+3.6,y+1.7,x+3.6,-61+i*.68,x,-61+i*.68],H(x,4,'#ffce7c','#ffedbe','#ac7a6e'));
bulb(x+1,y+3,.9);
}
line([-141,-130,48,-155,142,-112],snow,4);
line([-141,-132,48,-157,142,-114],white,1.8);
line([49,-145,130,-108],'#ffdf86',2);
poly([-136,-70,48,-85,98,-67,98,-16,48,-12,-136,-17],panes);
poly([48,-85,98,-67,98,-16,48,-12],'#253c66a3');
for(let i=0;i<19;i++){
let x=-136+i*10;
line([x,-68-i*.81,x,-15],'#45324b',1.6);
if(i%2===0)line([x+3,-59,x+3,-31],'#9dbad5ab',.8);
}
for(let i=0;i<6;i++)line([48+i*10,-80+i*3.1,48+i*10,-16],'#313551',1.7);
line([-138,-41,48,-45,98,-40],'#72434b',2);
for(let j=0;j<6;j++){
let x=-134+j*35,y=-70-j*2.8;
box(x,y,5,58,H(x,5,'#c7926b','#ffffd2','#cd7d49'));
bulb(x+2.5,y+5,1.7);
halo(x+3,-21,15,29,'#ffbe587d');
}
poly([-149,-76,47,-90,102,-70,102,-59,47,-75,-149,-64],'#273951');
line([-149,-76,47,-90,102,-70],snow,4);
line([-148,-66,47,-79,100,-62],brass,1.6);
poly([-150,-17,46,-18,139,-22,150,-2,-150,-2],'#655069');
cap(-149,-18,195);line([46,-17,139,-21],snow,2.3);
steps(135,7,-42);
for(let x of [-101,-43,18]){
line([x,-18,x-17,-5],'#473f59',2);line([x,-20,x-17,-7],snow,1);
}
for(let j=-4;j<=4;j++){
let x=-84+j*5,h=26-Math.abs(j)*4,y=-94-j*.6;
box(x,y-h,3,h,H(x,3,'#e99141','#fff6af','#d6975d'));bulb(x+1,y-h,1);
}
line([-109,-90,-60,-96],brass,1.5);
}
if(key==='business'){
line([-12,-156,-12,-195],'#384361',1.5);line([-13,-185,-9,-185],snow);bulb(-12,-194,1,'#ff4668');
const alu=H(-28,56,'#566783','#b6c8e7','#f6fcff','#ffdcaa','#8891ac','#4f4c73');
const pane=H(-32,64,'#181c3c','#355888','#4899c0','#364b7a','#1b2a4f');
oval(-12,-175,24,4,alu);box(-36,-175,48,22,alu);
for(let y of [-172,-164])box(-36,y,48,4,pane);
line([-35,-177,-22,-178,2,-178,11,-176],white,1.8);
box(-46,-156,68,126,pane);
const edges=[-46,-42,-35,-26,-16,-5,6,14,20,22];
for(let j=0;j<edges.length-1;j++){
let x=edges[j],d=edges[j+1]-x,w=d*.45;
for(let k=0;k<18;k++){
let y=-153+k*6.7;
let tone=(k*17+j*37+j*k*3)%23;
if(tone<9)box(x+w,y,d-w-1,4.5,tone<4?'#ffda8c':'#80cfe1');
line([x,y+5,edges[j+1],y+5],'#222442af',.8);
}
if(j!==2){
box(x,-157,w,126,alu);line([x,-157,x,-33],'#e3e3efab',.6);
}else{
box(x,-152,d,118,'#191f3e');
for(let y=-149;y<-35;y+=6.7)line([x,y,x+d,y],'#97a1b6',1.5);
}
}
poly([-46,-156,-34,-158,9,-158,22,-156,22,-154,-46,-154],alu);line([-46,-156,-34,-158,9,-158,22,-156],snow,1.4);
const edge=H(-87,176,'#474868','#b0b4bf','#fff4c2','#ffc978','#886479','#42374e');
box(-85,-33,171,30,H(-85,171,'#203155','#345e80','#bf815b','#29385d'));
for(let j=0;j<23;j++){
let u=-85+j*7.4;
box(u,-29,1.7,26,'#333857');
if(j%5===0)bulb(u+3,-27,1.1);
}
for(let y of [-36,-13,-4]){
box(-87,y,176,4,edge);cap(-87,y,176);
}
box(-22,-25,38,23,'#172b50');
for(let x=-19;x<15;x+=8)box(x,-21,6,16,V(-21,16,'#875660','#ffda86'));
cap(-25,-26,44);steps(49,3,-3);
halo(-4,-10,45,35,'#ffba587c');
}
if(key==='nmosque'){
const tower=(x,y,k)=>at(x,y,k,k,()=>{
const stone=H(-12,24,'#aa8f89','#fff0cd','#ffd58b','#bd8a78','#806072');
poly([-13,0,-8,-126,-9,-142,9,-142,8,-126,13,0],stone);
box(-9,-142,18,13,stone);
line([-4,-117,-5,-24],'#fff4dd',1.6);line([5,-116,6,-26],'#a67258',1.4);
for(let j=0;j<8;j++)line([-8,-109+j*11,8,-109+j*11],'#92595930',.75);
box(-4,-141,8,11,'#244e58');oval(0,-141,4,5,'#194457');
for(let d of [-1,1])line([d*3,-131,d*3,-141,0,-146],'#78ffe7',1.4);
halo(0,-135,14,16,'#64ffba78');
box(-10,-129,20,2,'#886c61');cap(-10,-130,20);
oval(0,-120,5.5,5.5,'#59504f');oval(0,-120,4.6,4.6,'#ffea9a');
line([-2,-122,0,-120,2,-123],'#313550',1.2);
poly([-10,-146,0,-177,10,-146],H(-10,20,'#173446','#1a887c','#135564','#142c46'));
line([-9,-146,0,-177],'#9ce2dc',1.1);cap(-10,-148,20);
crescent(0,-182);
box(-14,-23,28,23,stone);cap(-14,-23,28);box(-15,-5,30,5,'#836872');
halo(0,-22,22,50,'#ffdb8373');bulb(-5,-6,1.4);bulb(7,-6,1.2);
});
tower(-45,-28,.84);tower(88,-16,.9);
poly([-89,-64,-36,-89,34,-106,83,-71,35,-53],V(-107,63,'#106b63','#064458'));
poly([-89,-64,-40,-87,32,-103,-11,-69],'#35847f');
poly([-90,-65,34,-107,84,-70,84,-6,-90,-6],V(-103,95,'#fffbe4','#ffe5a8','#ffc980','#fee5b3'));
poly([34,-107,84,-70,84,-6,34,-6],V(-105,99,'#bb8274','#e3ae77','#9b736f'));
line([-91,-65,34,-107,85,-70],'#2f4a5d',4);
line([-91,-67,34,-109,85,-72],snow,2.6);
for(let i=0;i<7;i++){
let x=-69+i*14,y=-53-i*4.8;
box(x-4.3,y,8.6,-28-y,glass);oval(x,y,4.3,6,'#315577');
line([x-5,-28,x-5,y,x,y-7,x+5,y,x+5,-28],'#ffedc3',1.6);
line([x,-31,x,y-3],'#e7b16d',1.1);
box(x-3,-21,6,10,'#744153');oval(x,-21,3,3,'#9e5d45');
}
for(let x=54;x<=75;x+=9)box(x,-61,5,35,glass);
cap(-92,-28,127);
tower(-91,-3,.88);tower(38,0,1.035);
poly([47,-2,47,-27,69,-36,92,-24,92,-3],ivory);
line([45,-26,68,-36,94,-24],snow,3);
for(let x of [55,68,81]){box(x-4,-19,8,14,glass);oval(x,-19,4,6,'#644054')}
steps(48,3,68);halo(68,-10,33,25,'#ffbf4487');
}
if(key==='fountain'){
oval(0,-8,141,8,'#53517c');oval(0,-10,142,7.5,snow);
oval(0,-10,131,4.8,H(-131,262,'#6476b2','#73d9fa','#b64178','#ee7698','#77c4f0','#7283ca'));
const frame=(a,col)=>{
line(a,'#252744',10);line(a,'#687398',8);line(a,col,5);
line(a,white,1.45);
for(let j=0;j<6;j+=2){
for(let i=0;i<=11;i++){
const x=a[j]+(a[j+2]-a[j])*i/11,y=a[j+1]+(a[j+3]-a[j+1])*i/11;
bulb(x,y,1.15,col);
}
}
};
frame([-68,-12,-103,-132,74,-177,109,-11],'#71eaf7');
frame([-58,-12,-91,-121,64,-171,99,-11],'#ff88cd');
halo(4,-55,98,82,'#ff506992');
oval(3,-112,10,11,'#926045');oval(3,-112,7,8,'#50384f');
line([-6,-114,0,-122,8,-120,13,-114],'#ffdc75',2.4);
box(-7,-108,21,12,H(-7,21,'#954243','#fff293','#cc7343'));
const g=c.createRadialGradient(-15,-78,1,4,-52,51);
g.addColorStop(0,'#ff8864');g.addColorStop(.53,'#ed334d');g.addColorStop(1,'#8a1646');
oval(4,-51,51,51,g);
for(let j=0;j<8;j++){
let pts=[],a=j*Math.PI/4;
for(let i=0;i<=20;i++){
let b=i*Math.PI/20;
pts.push(4+Math.cos(a)*Math.sin(b)*50,-51-50*Math.cos(b));
}
line(pts,'#fff39967',.9);
}
for(let i=0;i<92;i++){
const a=i*tau/92;oval(4+50*Math.cos(a),-51+50*Math.sin(a),.82,.82,'#ffe9af');
}
for(const [u,v,r] of [[-24,-73,8],[4,-84,5],[28,-66,9],[-33,-43,5],[9,-59,7],[41,-39,4],[-13,-51,4],[33,-26,6],[-23,-24,4]])flare(u,v,r,'#ffde72');
oval(5,-10,20,21,'#721f53');oval(5,-10,16,17,'#4a3a66');
let gate=[];for(let i=0;i<=32;i++)gate.push(5+19*Math.cos(i*Math.PI/32),-9-20*Math.sin(i*Math.PI/32));
line(gate,brass,2.2);
for(let i=0;i<gate.length;i+=6)bulb(gate[i],gate[i+1],1.2);
frame([-77,-9,-117,-146,78,-188,114,-9],'#7cafff');
line([-121,-149,79,-192],snow,3.5);
for(const x of [-73,110]){
box(x-13,-12,25,5,'#485079');cap(x-13,-13,25);halo(x,-13,39,24,'#75f2f4af');flare(x,-13,7,'#7ef8ff');
}
flare(77,-188,9,'#fff79a');flare(-117,-145,9,'#92ffff');
}
c.restore();
}
;
function drawVolga(c,key) {
c.save();
c.beginPath();c.rect(-160,-200,320,200);c.clip();
c.lineCap=c.lineJoin='round';
const tau=Math.PI*2, snow='#f4fbff', ink='#373554', lamp='#ffda8c', gold='#ffc058';
const gradient=(x,y,X,Y,...shades)=>{
const g=c.createLinearGradient(x,y,X,Y);
shades.forEach((s,i)=>g.addColorStop(i/(shades.length-1),s));
return g;
};
const h=(x,w,...s)=>gradient(x,0,x+w,0,...s), v=(y,b,...s)=>gradient(0,y,0,b,...s);
const marble=(x,w)=>h(x,w,'#a6b4d2',snow,'#ffedca','#b19cb2','#81779b');
const brass=(x,w)=>h(x,w,'#b25334','#ffbb4e','#fff4b1','#ffb041','#b05c43','#7d4252');
const box=(x,y,w,t,f)=>{c.fillStyle=f;c.fillRect(x,y,w,t)};
const oval=(x,y,w,t,f)=>{c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fillStyle=f;c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const fill=f=>{c.closePath();c.fillStyle=f;c.fill()};
const poly=(a,f)=>{trace(a);fill(f)};
const stroke=(s,t=1)=>{c.strokeStyle=s;c.lineWidth=t;c.stroke()};
const line=(a,s,t=1)=>{trace(a);stroke(s,t)};
const at=(x,y,k,fn)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()};
const pair=fn=>{c.save();fn();c.scale(-1,1);fn();c.restore()};
const glow=(x,y,r,color='#ffca5e')=>{
const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'a8');g.addColorStop(1,color+'00');
box(x-r,y-r,2*r,2*r,g);
};
const light=(x,y,r=1)=>{glow(x,y,6*r);oval(x,y,r,r,'#fff9c6')};
const arc=(x,y,r,t,f,point=false)=>{
c.beginPath();c.moveTo(x-r,y+t);c.lineTo(x-r,y+r);
if(point){c.quadraticCurveTo(x-r,y+.38*r,x,y);c.quadraticCurveTo(x+r,y+.38*r,x+r,y+r)}
else c.arc(x,y+r,r,Math.PI,tau);
c.lineTo(x+r,y+t);fill(f);
};
const cross=(x,y)=>{line([x,y,x,y-9],lamp,1.55);line([x-3,y-5.7,x+3,y-5.7],lamp,1.4);light(x,y-9,.7)};
const finial=(x,y)=>{line([x,y,x,y-11],gold,.95);oval(x,y-4,1.55,1.9,gold);light(x,y-11,1.1)};
const step=(w,y,t=4)=>{box(-w,y,2*w,t,v(y,y+t,snow,'#c3d6e7','#75658a'))};
const pane=(x,y,r,t)=>{
arc(x,y,r+2,t,snow);arc(x,y+2,r,t-2,ink);arc(x,y+3,r-1.3,t-4,v(y+3,y+t,'#5c4a6a','#eba769','#ffedb7'));
line([x,y+4,x,y+t],ink,1.2);line([x-r,y+r+2,x+r,y+r+2],ink,1.2);
};
const pine=(x,y,k)=>at(x,y,k,()=>{
for(let j=0;j<3;j++){
let w=12-j*2.3,b=-j*8;
poly([-w,b,0,b-22,w,b,0,b-2],j?'#324464':'#212c4c');
poly([-w,b-4,0,b-23,w,b-4,w*.46,b-7,w*.15,b-5,-3,b-9],key==='zhig'?(j===2?'#b8cddd':'#7d95b5'):(j===2?snow:'#a7c4e1'));
}
});
if(key==='sam'){
const titanium=(x,w)=>h(x,w,'#557096','#b2cfed',snow,'#fff0d0','#8190a7');
const orange=(x,w)=>h(x,w,'#bd4b2d','#ff7b24','#ffad46','#cc4332');
line([-33,-170,-33,-30],ink,3);
line([-33,-138,65,-66],snow,1.1);line([-33,-115,25,-71],snow);
poly([31,-75,63,-75,134,-12,134,0,26,0],v(-75,0,'#597895','#294875','#544468'));
for(let i=0;i<6;i++){
let x=60+i*13.5;line([x,-69+12*i,x,-9],'#82a5bc',1.1);
if(i<4)box(x+2,-20,10,8,i%2?lamp:'#fec074');
}
for(let i=0;i<4;i++)line([45,-23-i*12,119-i*13.6,-23-i*12],'#8cabc4',1.5);
line([55,-76,64,-76,135,-12],snow,2.4);
box(-75,-49,147,49,v(-49,0,ink,'#213256','#9c6d66'));box(-80,-10,213,10,ink);
poly([-42,-83,46,-83,72,-10,-6,-10],v(-83,-10,snow,'#abc1dc','#e7be97'));
line([-42,-83,46,-83,72,-10],snow,2);
poly([19,-55,28,-55,46,-14,34,-14],ink);
for(let x of [1,29]){box(x,-69,22,8,ink);box(x+1,-68,19,5,'#466389');line([x+11,-68,x+11,-62],lamp)}
box(-71,-18,66,18,ink);box(-70,-17,63,3,snow);
for(let x=-66;x<=-16;x+=10)box(x,-13,7,12,lamp);
at(-53,0,1,()=>{
box(-5,-37,10,19,titanium(-5,10));
poly([-7,-41,-6,-169,-2,-180,2,-180,6,-169,7,-41],titanium(-7,14));
for(let y of [-170,-146,-125,-102,-54])box(-6,y,12,y===-146?10:4,orange(-6,12));
for(let y=-163;y<-150;y+=6)oval(-2,y,1.55,1.55,ink);
poly([-5,-180,-1,-189,1,-189,5,-180],orange(-4,8));line([0,-188,0,-195],ink,1.6);light(0,-195,1);
pair(()=>{
poly([3,-42,5,-120,11,-108,24,-43],titanium(3,21));
poly([3,-44,4,-57,22,-57,24,-44],orange(3,20));
line([6,-120,23,-45],snow,1.5);line([14,-71,18,-71],'#55769b',2);
poly([4,-44,22,-44,24,-40,1,-40],ink);
for(let x=6;x<23;x+=6){poly([x-2,-41,x+2,-41,x+3,-35,x-3,-35],titanium(x-3,6));oval(x,-35,3,1.2,ink)}
});
poly([-7,-43,0,-114,7,-43],titanium(-7,14));box(-6,-56,12,12,orange(-6,12));box(-7,-44,14,4,ink);
light(-19,-42,1.5);light(19,-42,1.5);
});
pine(-106,0,1.26);pine(-84,0,.77);pine(118,0,.77);pine(137,0,1.26);
}
if(key==='tol'){
const cupola=(x,y,k)=>at(x,y,k,()=>{
box(-19,-28,38,34,marble(-19,38));
for(let u of [-13,0,13]){arc(u,-24,4,23,'#988397');arc(u,-22,2.7,20,ink);arc(u,-21,1.2,19,lamp)}
step(21,-31);box(-18,-35,36,4,brass(-18,36));
c.beginPath();c.moveTo(-17,-34);c.bezierCurveTo(-29,-53,-9,-53,0,-64);c.bezierCurveTo(9,-53,29,-53,17,-34);fill(brass(-20,40));
line([-14,-42,-12,-47,-5,-52],'#fff6cf',2.2);
line([-18,-36,18,-36],lamp,1.2);oval(0,-64,2.4,2.4,gold);cross(0,-66);
});
pair(()=>cupola(25,-102,.95));cupola(0,-105,1.17);
pair(()=>cupola(51,-83,.93));
box(-72,-83,144,81,marble(-72,144));
const vault=(x,y,r)=>{
arc(x,y,r,42,'#635572');arc(x,y+2,r-1,40,snow);arc(x,y+6,r-3,36,'#d2a583');arc(x,y+8,r-4,35,marble(x-r,2*r));
};
for(let x of [-52,-27,27,52])vault(x,-94,20);
vault(0,-114,27);
for(let x of [-60,-30,30,60]){
vault(x,-75,18);pane(x,-62,5.5,24);
box(x-14,-56,4,20,marble(x-14,4));
}
step(80,-38);box(-79,-34,158,33,v(-34,0,'#a99db9','#ffe8c3'));
for(let x of [-67,-52,-37,37,52,67])pane(x,-26,4,18);
vault(0,-88,24);box(-27,-47,54,44,marble(-27,54));step(28,-46);
arc(0,-78,16,31,'#8b726d',true);arc(0,-74,13,25,'#474565',true);
oval(0,-61,6,6,brass(-6,12));light(0,-61,2);
for(let x of [-15,0,15])pane(x,-33,5.6,32);
step(84,-5,5);pine(-95,0,.61);pine(97,0,.77);
}
if(key==='syz'){
const wall=(w,y,b)=>box(-w,y,2*w,b-y,h(-w,w*2,'#a6adce','#e1eaff','#fff9e4','#f4d6af','#9994b5'));
wall(46,-66,0);step(49,-67,6);step(48,-45);
wall(39,-92,-66);step(41,-92,5);
arc(0,-28,17,28,'#cb9f89');arc(0,-26,15,26,ink);arc(0,-21,12,21,'#704a47');
for(let x=-9;x<=9;x+=3)line([x,-16,x,0],ink,1.15);
for(let y of [-14,-4])line([-13,y,13,y],gold,1.2);
pair(()=>{box(37,-40,6,39,marble(37,6));arc(22,-82,1.9,12,ink);light(22,-29,1.3)});
oval(0,-77,10,10,brass(-10,20));oval(0,-77,8,8,ink);line([-5,-80,0,-77,4,-83],lamp,1.6);
wall(31,-121,-92);
for(let x of [-22,0,22]){
const r=x?6:9;arc(x,-120,r+2,27,snow);arc(x,-117,r,21,v(-117,-96,ink,'#e5ac74'));
line([x,-115,x,-109],ink,1.6);arc(x,-111,3.6,9,brass(x-4,8));line([x-4,-102,x+4,-102],ink,2);light(x,-100,1);
}
step(33,-125,4);
poly([-34,-124,0,-182,34,-124],marble(-34,68));
for(let i=-2;i<=2;i++)line([0,-182,i*16,-124],snow,1.45);
for(let y of [-163,-149,-135]){
const d=(y+182)*.35;for(let x of [-d,0,d])arc(x,-1+y,1.3,3.8,ink);
}
oval(0,-182,3,3.8,brass(-3,6));cross(0,-185);
pine(-69,0,1.15);pine(81,0,1.4);pine(52,0,.73);
}
if(key==='zhig'){
const peak=(x,m,w,s)=>m*Math.exp(-x*x/w/w)*(1+.08*Math.sin(x*.105+s));
const ridge=(x,i)=>-peak(x+68,111-i*24,57,i)-peak(x-66,132-i*29,58,i+1);
for(let i=0;i<4;i++){
let top=[];
for(let x=-159;x<=159;x+=3)top.push(x,ridge(x,i)+Math.sin(x*.88)*2);
poly([...top,159,0,-159,0],v(-132+i*29,0,['#aabbd6','#7286a9','#52638e','#25385e'][i],i<2?'#62628a':'#243053'));
line(top,i?'#a3b7d3':snow,i?1.2:3);
if(i===0){
for(let x=25;x<95;x+=3){
let y=ridge(x,i)+5,d=8+18*(.5+.5*Math.sin(x*3.06));
poly([x,y,x+4,y-1,x+4,y+d,x-1,y+d*1.22],v(y,y+d,'#ffefd3','#928a9e'));
}
}
for(let x=-155;x<156;x+=i===3?7:3){
let y=ridge(x,i),s=(i+1)*(.03+.1*(1+Math.sin(x*9.74))*.5);
if(i===0&&x>25&&x<95)continue;
pine(x,Math.min(0,y+19*s),s);
}
}
for(let x=-153;x<154;x+=8)pine(x,0,.21+.53*(1+Math.sin(x*5.7))*.5);
}
if(key==='kin'){
const brick=v(-99,0,'#d77b56','#ae5045','#79344a');
const pediment=(x,y,k)=>at(x,y,k,()=>{
box(-39,0,78,77,brick);
for(let u of [-23,0,23])pane(u,17,9.8,59);
for(let u of [-36,-12,12,36]){
box(u-2,39,4,37,marble(u-2,4));box(u-3,35,6,5,snow);
}
box(-40,-4,80,21,marble(-40,80));step(42,13);
poly([-42,-4,0,-27,42,-4],ink);poly([-40,-4,0,-23,40,-4],snow);poly([-36,-5,0,-20,36,-5],brick);
oval(0,-12,5,5,snow);oval(0,-12,3.4,3.4,ink);
finial(0,-26);
});
box(-145,-66,290,66,brick);box(-145,-75,290,11,'#536882');step(146,-74,4);
for(let x=-136;x<=136;x+=17){
pane(x,-53,7.2,44);box(x-7,-7,14,3,snow);box(x-7,-62,14,4,'#e0d9dc');
}
pair(()=>pediment(121,-62,.8));pediment(0,-85,1.1);
box(-37,-89,74,18,snow);
c.font='bold 12px sans-serif';c.textAlign='center';c.fillStyle='#1f485e';c.fillText('КИНЕЛЬ',0,-76,67);
for(let x of [-147,-95,-44,44,95,147])light(x,-29,1.45);
step(154,-4);
}
if(key==='kir'){
pair(()=>{pine(120,0,1.9);pine(93,0,1.4);pine(142,0,.82)});
box(-78,-34,156,34,marble(-78,156));
pair(()=>{
for(let i=0;i<8;i++){
let x=74+i*6,y=-34+i*4;
box(x,y,12,-y,'#8f8aa8');box(x,y,12,2,snow);box(x+3,y-18,4,18,marble(x+3,4));
}
line([77,-53,123,-21],snow,4.5);box(118,-27,9,27,marble(118,9));
});
step(82,-35,6);
for(let x=-75;x<=75;x+=6){box(x-1.6,-51,3.2,16,marble(x-1.6,3.2));oval(x,-42,2,4,snow)}
step(80,-54,5);
for(let x of [-60,-43,-18,18,43,60]){
box(x-4.7,-117,9.4,81,marble(x-4.7,9.4));
box(x-6,-117,12,6,snow);box(x-6,-44,12,8,marble(x-6,12));
light(x,-111,1.3);
}
step(70,-121,9);
box(-68,-133,136,12,marble(-68,136));
line([-68,-127,68,-127],'#c78b60',2.6);
c.beginPath();c.moveTo(-68,-132);c.bezierCurveTo(-44,-181,44,-181,68,-132);fill(h(-68,136,'#614859','#b97954','#77485a','#46354f'));
for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,-168);c.quadraticCurveTo(i*20,-163,i*28,-133);stroke('#ffdcaf',1.1)}
c.beginPath();c.moveTo(-53,-150);c.bezierCurveTo(-20,-179,24,-174,52,-150);c.quadraticCurveTo(2,-164,-53,-150);fill(snow);
step(73,-136,5);step(84,-5,5);
}
if(key==='dim'){
const stone=h(-110,220,'#4d4965','#796979','#a48279','#5d5368','#534767');
box(-138,-71,276,71,stone);step(140,-72,4);
for(let x=-129;x<=129;x+=18)pane(x,-54,6.5,45);
box(-108,-110,216,110,stone);step(110,-111,5);
for(let x=-105;x<=105;x+=7)box(x,-104,4,6,snow);
for(let x of [-88,-68,-17,0,17,68,88])pane(x,-91,7,33);
box(-112,-52,224,5,snow);
for(let x of [-88,-68,68,88])pane(x,-42,7,36);
for(let x of [-17,0,17]){box(x-7,-35,14,35,ink);box(x-5,-32,10,30,lamp);box(x-1,-32,2,30,'#984b3f');box(x-6,-24,12,3,ink)}
box(-28,-46,56,10,'#59415c');box(-27,-46,54,2,lamp);box(-29,-36,58,4,snow);
pair(()=>{
for(let x of [104,27,57]){
box(x-2,-117,4,117,marble(x-2,4));box(x-4,-118,8,7,snow);
poly([x-4,-118,x,-132,x+4,-118],ink);light(x,-131,.8);
}
at(42,0,1,()=>{
box(-15,-111,30,111,stone);
box(-11,-137,22,26,marble(-11,22));box(-8,-134,16,23,ink);
oval(0,-122,6,6,snow);oval(0,-122,4,4,ink);light(0,-122,1);
step(12,-139,4);step(16,-111,5);
for(let x of [-10,10]){box(x-1.5,-142,3,32,snow);poly([x-3,-142,x,-152,x+3,-142],ink);light(x,-151,.8)}
for(let x of [-6,6])pane(x,-82,5,56);
arc(0,-99,12,18,snow,true);arc(0,-96,9,15,ink,true);arc(0,-92,6,11,lamp,true);
step(11,-27);for(let x of [-8,8]){box(x-2,-24,4,10,snow);light(x,-16,1.3)}
});
});
step(139,-4);
}
if(key==='kras'){
const brick=(x,w)=>h(x,w,'#842a3f','#eb7745','#bf4231','#78243a');
const portal=(x,y,k)=>at(x,y,k,()=>{
c.beginPath();c.moveTo(-46,0);c.lineTo(-46,-98);c.lineTo(46,-98);c.lineTo(46,0);
c.lineTo(31,0);c.lineTo(31,-39);c.arc(0,-39,31,0,-Math.PI,true);c.lineTo(-31,0);fill(brick(-46,92));
for(let r of [33,37,40]){c.beginPath();c.arc(0,-39,r,Math.PI,tau);stroke(r===37?'#ffae65':'#8a2d36',2.6)}
box(-46,-96,92,4,'#fcac63');box(-46,-99,92,3,snow);
pair(()=>{box(31,-39,14,39,brick(31,14));box(28,-42,17,6,'#bc5135');box(28,-43,17,2.2,'#ffbe77')});
});
pair(()=>{
portal(84,0,.7);
poly([51,-69,67,-94,100,-94,117,-69],v(-94,-69,'#6a849c',ink));
line([51,-69,67,-94,100,-94,117,-69],snow,1.7);
box(103,-81,15,81,brick(103,12));light(109,-82,1.2);
});
portal(0,0,1.21);
poly([-55,-119,-29,-163,29,-163,55,-119],h(-55,110,'#272841','#607691','#3d435e'));
for(let i=-3;i<=3;i++)line([i*9,-162,i*16,-119],'#98b3c3',.9);
line([-55,-119,-29,-163,29,-163,55,-119],snow,2.2);
arc(0,-144,21,26,snow,true);arc(0,-141,19,25,brick(-19,38),true);arc(0,-135,11,20,ink,true);
oval(0,-125,5,5,gold);arc(0,-124,5,8,'#b6413a');light(0,-126,1.5);
box(-12,-106,24,10,'#ffe5b8');
pair(()=>{
box(42,-128,25,128,brick(42,25));
for(let y=-115;y<-21;y+=12)box(44,y,21,1.2,'#f18b51');
for(let y of [-129,-113,-78,-29]){
box(39,y,31,5,'#a93c34');box(39,y,31,1.7,'#ffbd76');
}
poly([40,-129,46,-144,54,-150,62,-144,68,-129],brick(40,28));
poly([46,-144,54,-171,62,-144],h(46,16,ink,'#91a5aa',ink));
finial(54,-171);
box(37,-23,34,23,brick(37,34));box(37,-24,34,3,snow);
arc(54,-106,5,25,'#8c2c3c',true);arc(54,-102,2.5,17,'#e97b3d',true);
for(let y of [-131,-47])light(54,y,1.6);
});
}
c.restore();
}
;
function drawTown(c,key) {
c.save();
c.lineCap=c.lineJoin='round';
const tau=2*Math.PI, snow='#f5fbff', cream='#ffe9bc', lamp='#ffd363', dark='#343454', warm='#b86c52', teal='#225979';
const gradient=(x,y,X,Y,...a)=>{const g=c.createLinearGradient(x,y,X,Y);a.forEach((col,i)=>g.addColorStop(i/(a.length-1),col));return g};
const h=(x,w,...a)=>gradient(x,0,x+w,0,...a),v=(y,b,...a)=>gradient(0,y,0,b,...a);
const marble=(x,w)=>h(x,w,'#a7a9c6','#fff7e4','#ffdeaa','#bf99a0','#7b7596');
const metal=(x,w)=>h(x,w,'#36506f','#67c9dc','#def8ff','#7da2bf','#526082','#887b99','#ffda9d');
const gold=(x,w)=>h(x,w,'#9e543e','#ffac43','#fffbc1','#ffc844','#de7738','#833a4a');
const b=(x,y,w,t,f)=>{c.fillStyle=f;c.fillRect(x,y,w,t)};
const o=(x,y,w,t,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const p=(a,f)=>{trace(a);c.closePath();c.fillStyle=f;c.fill()};
const l=(a,f,t=1)=>{trace(a);c.strokeStyle=f;c.lineWidth=t;c.stroke()};
const arc=(x,y,w,t,f,d,s=Math.PI,e=tau)=>{c.beginPath();c.ellipse(x,y,w,t,0,s,e);c.strokeStyle=f;c.lineWidth=d;c.stroke()};
const light=(x,y,r,col='#ffbd495e')=>{const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col);f.addColorStop(1,col.slice(0,7)+'00');o(x,y,r,r,f)};
const sides=fn=>{for(let d of [-1,1]){c.save();c.scale(d,1);fn(d);c.restore()}};
const arch=(x,y,w,t,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w,y-t+w);c.arc(x,y-t+w,w,Math.PI,tau);c.lineTo(x+w,y);c.fill()};
const edge=(x,y,w,t=4,f='#b99098')=>{b(x,y,w,t,f);b(x,y,w,Math.min(2,t*.43),snow)};
const win=(x,y,w,t,lit=true)=>{
arch(x,y,w+1.7,t+1.7,cream);arch(x,y,w,t,dark);
if(lit){arch(x,y-.6,w*.76,t-1.9,v(y-t,y,'#fffcd1','#ffae43'));light(x,y-t*.6,w*2)}
if(w>4){b(x-.6,y-t+1,1.2,t-1,dark);b(x-w,y-t+w,2*w,1.3,dark)}
};
const cross=(x,y,s)=>{l([x,y,x,y-9*s],lamp,1.3*s);l([x-2.8*s,y-5*s,x+2.8*s,y-5*s],lamp,1.3*s);o(x,y,1.6*s,1.6*s,lamp);light(x,y-4*s,5*s)};
const bulb=(x,y,r,blue=false)=>{
const f=blue?h(x-r,r*2,'#134b8b','#34b6e7','#2781c8','#153b76'):gold(x-r,r*2);
c.beginPath();c.moveTo(x-r*.77,y);
c.bezierCurveTo(x-r*1.55,y-r*1.16,x-r*.25,y-r*1.06,x,y-r*1.82);
c.bezierCurveTo(x+r*.25,y-r*1.06,x+r*1.55,y-r*1.16,x+r*.77,y);
c.fillStyle=f;c.fill();
edge(x-r*.84,y-1,1.68*r,2.4,lamp);
cross(x,y-r*1.82,Math.max(.65,r*.064));
};
switch(key){
case 'zelen': { // Culture centre • glass foyer and projecting curved entrance
b(-145,-88,290,80,v(-88,0,'#a6b6ce','#fff5dc','#efa37f'));
for(let i=-5;i<6;i++)b(i*25,-81,1,61,'#96839d66');
edge(-147,-95,294,10,'#288375');
for(let i=-145;i<145;i+=4)b(i,-92,1,7,'#89d8a6');
for(let i=-7;i<=7;i++)win(i*19,-8,5,14);
b(-78,-98,156,93,'#233953');
for(let i=0;i<11;i++)for(let j=0;j<5;j++){
const x=-75+i*13.8,y=-95+j*17;
b(x,y,12.6,15.8,j>2?v(y,y+16,'#805c66','#ffb961','#fff1c2'):v(y,y+16,'#314665','#4e7996'));
if((i+j)%3===0)p([x,y,x+8,y,x,y+10],'#d7faff30');
}
for(let d of [-1,1]){b(d*79-3,-99,6,89,marble(d*79-3,6));light(d*106,-31,27)}
edge(-83,-102,166,7,'#358876');
b(-24,-101,48,6,'#2f5068');
arch(0,-95,24,30,'#274766');
arc(0,-96,24,29,cream,5);arc(0,-97,26,30,snow,2);
for(let i=0;i<=10;i++){
const a=i*Math.PI/10;
l([0,-96,21*Math.cos(a),-96-25*Math.sin(a)],'#aedaea');
l([28*Math.cos(a),-96-33*Math.sin(a),36*Math.cos(a),-96-42*Math.sin(a)],lamp,1.6);
}
o(0,-126,4,4,lamp);light(0,-126,14);
b(-144,-31,288,5,'#2a756a');edge(-145,-33,290);
for(let x=-61;x<65;x+=12){b(x,-30,2,23,cream);light(x+5,-28,10);o(x+5,-28,1.3,1.3,lamp)}
for(let i=0;i<4;i++)edge(-71-i*4,-12+i*3,142+i*8,3,'#847695');
arch(0,-11,43,44,'#314768');
for(let x=-37;x<=37;x+=11)b(x,-31,9,20,v(-31,-11,lamp,warm));
for(let i=0;i<=10;i++){const a=i*Math.PI/10;l([0,-32,34*Math.cos(a),-32-Math.sin(a)*20],'#6895a4',1.5)}
arc(0,-10,47,47,'#164a65',8);arc(0,-10,47,52,cream,5);arc(0,-10,48,55,snow,3);
for(let x of [-113,113]){b(x-14,-63,28,2,teal);b(x-10,-58,20,1.6,teal);o(x,-70,4,4,'#338a7c')}
break;
}
case 'yosh': { // Annunciation clock tower
const brick=v(-143,0,'#93455a','#ce604b','#fc9660');
b(-50,-72,100,68,brick);b(-35,-108,70,39,brick);
b(-19,-140,38,35,brick);
for(let i=-2;i<=2;i++)win(i*7.3,-112,2.25,21,i!==0);
edge(-22,-141,44,6,warm);
p([-23,-141,0,-187,23,-141],h(-23,46,'#1d5262','#35a688','#17576d'));
l([-22,-141,0,-187,20,-141],snow,1.3);l([-9,-141,0,-187,8,-141],'#95dba9');
l([0,-185,0,-196],lamp,1.4);o(0,-195,2,2,lamp);light(0,-194,5);
edge(-37,-108,74,5);
sides(()=>{
for(let x of [32,49]){
const y=x===32?-112:-75;
b(x-4,y,8,66,marble(x-4,8));edge(x-6,y,12,4,warm);
p([x-7,y,x,y-18,x+7,y],'#267068');l([x-7,y,x,y-18],snow);
o(x,y-18,1.5,1.5,lamp);
}
for(let i=0;i<4;i++){let x=i*15+7;b(x-3,-16,6,12,cream)}
});
edge(-51,-55,102,7);
for(let i=-1;i<2;i++)win(i*32,-17,11,31,i!==0);
edge(-54,-17,108,5);
for(let y of [-101,-55])for(let i=-3;i<=3;i++)b(i*8-1,y,2,4,cream);
for(let i=0;i<3;i++)o(0,-81,24-i*2,24-i*2,[cream,warm,dark][i]);
for(let i=0;i<12;i++){const a=i*tau/12,x=Math.cos(a),y=Math.sin(a);l([x*15,-81+y*15,x*18,-81+y*18],lamp,1.5)}
l([-11,-87,0,-81,9,-93],snow,2);o(0,-81,2,2,lamp);light(0,-81,17);
edge(-54,-5,108,5);
break;
}
case 'novo': { // Cathedral with separate blue and gold domes
const brick=v(-88,-3,'#944656','#d77554','#ed9966');
b(-104,-51,211,47,brick);
p([-114,-52,-88,-72,88,-72,110,-52],metal(-114,224));edge(-110,-54,216,4);
for(let x=-88;x<95;x+=15)win(x,-19,4,22);
for(let j=0;j<3;j++){
const x=-74,y=-9-37*j,w=24-5*j;
arch(x,y,w,50,brick);arc(x,y-50+w,w,w,cream,2.8);for(let d of [-1,1])b(x+d*w-1,y-50+w,2,50-w,cream);
for(let i=-1;i<=1;i++)win(x+i*w*.68,y-4,w*.18,21,j!==2||i===0);
edge(x-w-4,y,2*w+8,5);
}
b(-83,-140,18,23,brick);win(-74,-122,4.5,16);bulb(-74,-139,10);
b(23,-107,46,43,brick);
for(let x=30;x<69;x+=11)win(x,-79,3.2,24);
bulb(46,-107,28,true);
for(let x of [4,88]){b(x-8,-91,16,26,brick);win(x,-70,3,18);bulb(x,-91,9)}
for(let i=-1;i<=1;i++){
const x=46+i*36,w=i?18:21,t=i?78:91;
arch(x,-6,w,t,brick);
arc(x,-6-t+w,w,w,cream,3);
b(x-w-1,-7-t+w,3,t-w,cream);
b(x+w-2,-7-t+w,3,t-w,cream);
if(i)win(x,-20,6,42);
else {for(let a=-1;a<=1;a++)win(x+a*10,-53,3,23);win(x,-5,12,37,false);win(x,-5,8,30)}
o(x,-t+5,2.5,2.5,cream);
}
edge(-108,-8,218,8);
break;
}
case 'cheb': { // Copper figure on a faceted stone column above the bay
const robe=h(-15,30,'#c49468','#594768','#33334e','#74475b','#ffbb77');
for(let i=0;i<4;i++)edge(-51+7*i,-4*(1+i),102-14*i,4,'#817593');
p([-24,-16,-16,-108,16,-108,24,-16],marble(-24,48));
b(-3,-94,6,77,'#a5796899');b(-6,-54,12,7,'#a17564');
p([-19,-93,-17,-129,17,-129,19,-93,0,-86],marble(-19,38));
for(let i=-3;i<=3;i++)l([i*5,-120,i*5,-99+Math.cos(i)*4],'#fff0c477',2);
edge(-18,-130,36,3,cream);
p([-14,-130,-10,-151,-11,-168,-5,-171,5,-171,11,-168,10,-151,14,-130],robe);
sides(()=>{
p([4,-171,15,-168,33,-173,47,-180,51,-176,36,-166,22,-161,11,-157,6,-151],h(4,46,'#764859','#553654','#453755','#9a624e'));
p([46,-179,55,-184,54,-180,49,-176],'#705169');
l([7,-171,16,-168,32,-173,47,-180],'#edbe8f',1.4);
l([7,-149,9,-133],'#ce8b66',1.3);
o(29,-17,2,1.5,lamp);light(29,-17,11);
});
b(-4,-175,8,6,robe);o(0,-179,6,8,h(-6,12,'#735565','#eda975','#6b4150'));
arc(0,-179,6,8,robe,2.4);arc(0,-185,4,1,cream,1);
l([-8,-168,0,-161,8,-168],'#c99864',1.7);o(0,-160,1.6,1.6,lamp);
edge(-8,-149,16,2,'#953d53');
break;
}
case 'koz': { // Blue wooden museum house, white timber trim and a small porch
const wood=v(-104,0,'#264668','#387a96','#298699','#275974');
b(-100,-82,200,76,wood);b(-83,-117,98,46,wood);
for(let y=-81;y<-7;y+=4)b(-100,y,200,.8,'#12345558');
p([-110,-82,-80,-116,66,-116,110,-82],v(-116,-82,snow,'#a9c4e7'));
for(let i=0;i<6;i++)l([68-i*20,-114,104-i*23,-83],'#809cc6',1.2);
edge(-111,-84,223,5,teal);
p([-86,-76,-86,-111,-35,-143,17,-111,17,-76],wood);
for(let i=0;i<3;i++)edge(-95+i*2,-111+i*2,117-i*3,2,teal);
l([-94,-107,-35,-145,24,-107],snow,6);
l([-91,-105,-35,-140,20,-105],'#659fb6',2);
o(-35,-125,5,5,cream);o(-35,-125,3.6,3.6,dark);
for(let x of [-97,-83,12,96])b(x-3,-79,6,72,marble(x-3,6));
for(let i=0;i<2;i++){
const y=i?-81:-26;
for(let x of [-65,-35,-5]){
b(x-9,y-28,18,30,snow);b(x-7,y-26,14,26,v(y-26,y,'#ffeec0','#ffb653'));
b(x-7,y-19,14,2,teal);b(x-.7,y-26,1.4,26,teal);
edge(x-11,y-30,22,3,'#6197ac');edge(x-11,y,22,4,'#8eb2cc');light(x,y-13,16);
}
}
edge(-89,-78,108,6,'#699db0');
b(34,-61,42,48,dark);b(36,-57,38,44,warm);b(39,-54,32,20,lamp);b(54,-54,2,40,cream);
for(let x of [23,87]){b(x-3,-59,6,48,marble(x-3,6));edge(x-5,-16,10,6);edge(x-5,-60,10,6)}
p([10,-60,55,-84,100,-60],teal);l([10,-60,55,-84,100,-60],snow,5);
edge(10,-61,89,4,teal);o(55,-69,4,3,lamp);light(55,-65,13);
edge(-105,-12,210,12,'#756f81');
for(let i=0;i<4;i++)edge(24-i*3,-12+i*3,62+6*i,3);
break;
}
case 'alm': { // Faceted nested jets, viewed along the axis of the monument
for(let i=0;i<4;i++)edge(-81+11*i,-5*(i+1),162-22*i,5,'#8c6970');
b(-38,-31,76,12,h(-38,76,dark,'#95777b','#52395b'));edge(-40,-32,80,3);
for(let i=5;i>=0;i--){
const w=13+i*5.8,y=-79-i*11,t=18+i*7.8;
for(let d of [-1,1]){
const x=d*w;
p([x-3,-32,x-3,y,x+3,y,x+4,-32],metal(x-3,6));
b(x-.8,y,1.3,-32-y,i%2?'#eac795':'#bff2ff');
}
arc(0,y,w,t,metal(-w,w*2),6.5);
arc(0,y,w+2,t+2,snow,1.45);
arc(0,y,w-2,t-2,'#4a4f72',1.5);
}
for(let x of [-38,-22,22,38]){o(x,-33,2,1.6,lamp);light(x,-34,16)}
break;
}
case 'len': { // Steel oil fountain surrounded by a bronze relief frieze
for(let i=0;i<3;i++)edge(-76+8*i,-(i+1)*4,152-i*16,4,'#665568');
for(let i=-3;i<=3;i++)b(i*12-4,-40,8,28,metal(i*12-4,8));
for(let i=-3;i<=3;i++){
const x=i*3.2,y=-190+Math.abs(i)*2;
c.beginPath();c.moveTo(x,-46);c.bezierCurveTo(x,-142,x,-152,i*12,y);
c.strokeStyle=metal(-25,55);c.lineWidth=5;c.stroke();
c.strokeStyle=i%2?'#daeafa':'#576889';c.lineWidth=1.3;c.stroke();
l([i*12-2,y,i*12+2,y-.5],snow,1.8);
}
o(0,-53,61,4,snow);
b(-61,-53,122,27,h(-61,122,'#5e384d','#b85b38','#854335','#77394a','#4f3650'));
for(let i=-5;i<=5;i++){
const x=i*10,y=-42+Math.sin(i*7)*2;
o(x,y-4,2.5,3.2,'#d58a54');p([x-4,-28,x-3,y,x+2,y-1,x+4,-28],h(x-4,8,'#703745','#ed994e','#824040'));
l([x-3,y+4,x+2,y,x+6,y-4],'#f0a85a',1.6);
}
b(-61,-28,122,2,'#e2975d');
for(let x of [-44,-20,20,44]){light(x,-16,14);o(x,-14,2,1,lamp)}
break;
}
case 'nn': { // Dmitrievskaya tower and crenellated red brick curtain walls
const brick=v(-121,-2,'#a44b50','#cb5e46','#f49b5e');
b(-151,-56,302,56,brick);edge(-151,-58,302,4,warm);
for(let i=-10;i<=10;i++){
const x=i*14;
p([x-5,-57,x-5,-72,x,-67,x+5,-72,x+5,-57],brick);
l([x-5,-72,x,-67,x+5,-72],snow,2);
if(i%2===0){arch(x,-19,7,28,'#844352');arch(x,-33,2.2,10,lamp);light(x,-38,14)}
}
p([-77,0,-64,-100,64,-100,77,0],h(-70,140,'#9b4151','#ffad6d','#e58058','#974350'));
b(-68,-134,136,48,brick);
p([-46,-134,0,-183,46,-134],h(-46,92,'#0c435c','#297262','#397c67','#124765'));
for(let i=0;i<8;i++){const x=i*5.7;l([-x,-182+i*6,x,-182+i*6],'#d0e6e5',1.2)}
l([-45,-134,0,-183,44,-134],snow,2.2);l([0,-182,0,-193],lamp,1.5);
p([-9,-193,0,-190,9,-193,5,-187,0,-186,-5,-187],lamp);
b(-10,-151,20,16,'#d79069');win(0,-136,5,13,false);
for(let i=-5;i<=5;i++){
const x=i*12;
b(x-5,-143,10,16,brick);edge(x-6,-145,12,3,warm);
arch(x,-126,1.7,7,dark);
}
edge(-71,-122,142,4,warm);edge(-69,-90,138,5,warm);
for(let x=-48;x<=48;x+=16)win(x,-94,4,19,x%32===0);
for(let i=0;i<8;i++)for(let j=0;j<10;j++)b(-63+13*j+(i%2)*6,-82+i*10,7,1.3,'#99444b55');
win(0,-46,11,28);win(-38,-49,4,15,false);win(38,-49,4,15,false);
edge(-71,-42,142,3,warm);
arch(0,0,23,37,cream);arch(0,0,19,33,'#a14e4e');arch(0,0,15,29,dark);
for(let d of [-1,1]){b(d*40-6,-31,12,7,dark);light(d*22,-17,15);o(d*22,-17,2,2,lamp)}
break;
}
case 'arz': { // Resurrection cathedral • symmetrical classical portico
const roof=h(-120,240,'#153d5a','#366878','#195463','#313b5c');
const dome=(x,y,w)=>{
b(x-w,y,2*w,37,marble(x-w,2*w));
for(let i=-2;i<=2;i++)win(x+i*w*.37,y+w*.77,w*.099,w*.65,i!==2);
arc(x,y,w,w,roof,w*.12);
arch(x,y,w,w,h(x-w,2*w,'#21314e','#57637a','#373955','#753f51'));
for(let d of [1,.64,.32])arc(x,y,w*d,w,'#b8c5ce',.9);
edge(x-w-2,y-1,2*w+4,4,'#616383');
b(x-3,y-w-8,6,9,dark);bulb(x,y-w-6,4.6);
};
dome(-53,-117,18);dome(53,-117,18);dome(0,-134,29);
b(-131,-87,262,81,v(-87,-6,'#857d98','#fbe1bf','#efab6d'));
p([-140,-90,-110,-106,110,-106,140,-90],roof);edge(-138,-92,276,7);
for(let i=-6;i<=6;i++)win(i*20,-28,5,34,i%2===0);
const column=(x,y,t,w)=>{
b(x-w/2,y,w,t,marble(x-w/2,w));
for(let Y of [y,y+t-4])edge(x-w*.73,Y,w*1.46,4,'#c2958c');
};
for(let x of [-127,-114,-88,88,114,127])column(x,-76,59,9);
edge(-134,-82,268,6);
b(-77,-93,154,75,v(-93,-18,'#645a7c','#bd8b7c','#f9b578'));
for(let x=-60;x<=60;x+=20)win(x,-24,6,40,x!==0);
win(0,-17,8.5,51,false);
for(let i=-3.5;i<=3.5;i++)column(i*20,-89,74,11);
edge(-81,-97,162,10,'#d8a888');
p([-88,-98,0,-129,88,-98],cream);
p([-68,-101,0,-124,68,-101],'#c39273');
l([-88,-97,0,-130,88,-97],snow,3.5);
for(let i=-6;i<=6;i++)l([i*9,-104,i*8,-118+2.3*Math.abs(i)],'#ffd788',2.4);
edge(-134,-17,268,17,'#a18895');
for(let i=0;i<5;i++)edge(-78-4*i,-17+3.4*i,156+8*i,3.4,'#b38b88');
break;
}
case 'dz': { // Successive ruled hyperboloids of the lattice tower on the Oka
const sections=[[0,50],[-48,34],[-91,23],[-128,16],[-159,11],[-186,8]];
for(let i=0;i<sections.length-1;i++){
const [Y,A]=sections[i],[y,a]=sections[i+1];
const color=i===0?'#fc5c4b':i===1?'#8d7dff':i===2?'#5abbff':'#cbf6ff';
for(let j=0;j<24;j++){
const an=tau*j/24;
for(let d of [-1,1]){
const x=A*Math.cos(an),xx=a*Math.cos(an+1.67*d);
l([x,Y-2,xx,y-1],Math.sin(an+.8*d)>0?color:'#41426f',i<2?1.15:.85);
}
}
for(let t of [.33,.67]){
const r=Math.hypot((1-t)*A+t*a*Math.cos(1.67),t*a*Math.sin(1.67));
b(-r,Y-2+(y-Y)*t,2*r,1.4,color);
}
b(-a-2,y-3,2*a+4,3,dark);b(-a-2,y-3,2*a+4,1.6,snow);
light(0,y-6,a,color+'55');
}
l([0,-186,0,-196],'#fdf8fb',1.8);o(0,-196,2,2,'#ff5138');light(0,-196,3,'#ff4642cf');
b(-54,-4,108,4,dark);
for(let i=-3;i<=3;i++){light(i*15,-12,10,'#ff9b4666');o(i*15,-5,2,1.5,lamp)}
break;
}
}
c.restore();
}
;
function drawRoadStop(c,art,type) {
c.save();
c.beginPath();c.rect(-160,-200,320,200);c.clip();
c.lineCap=c.lineJoin='round';
const tau=Math.PI*2, snow='#f4fbff', ink='#151d30', lamp='#ffda8c', gold='#ffc058';
const gradient=(x,y,X,Y,...shades)=>{
const g=c.createLinearGradient(x,y,X,Y);
shades.forEach((s,i)=>g.addColorStop(i/(shades.length-1),s));
return g;
};
const h=(x,w,...s)=>gradient(x,0,x+w,0,...s), v=(y,b,...s)=>gradient(0,y,0,b,...s);
const box=(x,y,w,t,f)=>{c.fillStyle=f;c.fillRect(x,y,w,t)};
const oval=(x,y,w,t,f)=>{c.beginPath();c.ellipse(x,y,w,t,0,0,tau);c.fillStyle=f;c.fill()};
const trace=a=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])};
const fill=f=>{c.closePath();c.fillStyle=f;c.fill()};
const poly=(a,f)=>{trace(a);fill(f)};
const stroke=(s,t=1)=>{c.strokeStyle=s;c.lineWidth=t;c.stroke()};
const line=(a,s,t=1)=>{trace(a);stroke(s,t)};
const at=(x,y,k,fn)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()};
const glow=(x,y,r,color='#ffca5e')=>{
const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'a8');g.addColorStop(1,color+'00');
box(x-r,y-r,2*r,2*r,g);
};
const light=(x,y,r=1)=>{glow(x,y,6*r);oval(x,y,r,r,'#fff9c6')};
const shop=!type||type==='АЗС'||type==='АЗК', gas=type==='АГЗС'||type==='АГНКС';
const dark='#0d1423',green='#92f02d',metal=(x,w)=>h(x,w,'#253550','#8eabc3','#ffdf9d','#3a414d');
const text=(s,x,y,size,color,w)=>{
c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px Arial,"DejaVu Sans",sans-serif';
c.fillText(s,x,y,w);
};
const logo=(x,y,r)=>{
const img=art&&art.irbis;
glow(x,y,r*1.65,'#ec2847');
if(img&&img.width){
const d=img.naturalHeight||img.height;
c.drawImage(img,0,0,d,d,x-r,y-r,2*r,2*r);
}else{oval(x,y,r,r,'#d91a36');text('I',x,y,r*1.5,snow,r)}
};
const downlight=(x,y,r)=>{
poly([x-r,y,x+r,y,x+r*9,-7,x-r*9,-7],v(y,-7,'#ffdb8455','#ffbf5606','#ffc56045'));
glow(x,y,r*5);oval(x,y,r*1.3,r*.36,'#fffce1');oval(x,-8,r*7,2,'#ffbc6c6b');
};
const vehicle=(x,y,k,paint,base)=>at(x,y,k,()=>{
oval(0,0,35,3,'#16203fba');
poly([-32,-5,-32,-11,-18,-14,-7,-22,13,-22,23,-15,31,-13,33,-5,28,-3,-29,-3],v(-22,-2,paint,base,'#1e2334'));
poly([-15,-14,-6,-21,3,-21,2,-14],v(-21,-14,'#638da2','#1d2d45'));
poly([5,-21,12,-21,20,-14,5,-14],ink);
line([-30,-11,-18,-13,21,-13],paint,1.3);line([-6,-22,13,-22],'#ffdfa9',1.5);
line([30,-11,33,-10],'#ff2347',2.5);glow(33,-10,7,'#ff1938');
for(let w of [-19,20]){oval(w,-5,6,6,dark);oval(w,-5,3.6,3.6,metal(w-4,8));oval(w,-5,1.7,1.7,ink)}
poly([-32,-10,-32,-7,-57,0,-64,-1],'#ffed9f48');light(-31,-9,1.65);
});
poly([-157,0,-141,-22,129,-22,150,0],v(-22,0,'#67516b','#827d9c','#536083'));
for(let x=-140;x<111;x+=47)line([x,-19,x+13,-5],'#ffdc8d67',1.2);
if(shop){
box(-150,-68,115,50,ink);
box(-146,-55,103,35,v(-55,-20,'#eaa475','#ffcf7e','#f19056','#985f59'));
for(let i=0;i<22;i++){
let x=-144+i*4.5;
for(let y of [-31,-24])box(x,y-2-(i%4),3,2+(i%4),['#f44344','#8a4236','#2f5273','#b8d35a','#ffefd8'][i%5]);
}
for(let y of [-31,-24])box(-146,y,103,1.4,'#674458');
for(let x=-146;x<-42;x+=13){box(x,-55,2,36,ink);box(x+3,-52,1.5,23,'#ffedb781')}
box(-146,-48,103,1.6,ink);box(-126,-42,13,23,ink);box(-124,-41,9,21,'#cda167');box(-120,-41,1,21,ink);
box(-152,-72,119,18,v(-72,-54,'#273650',dark));
box(-152,-56,119,2.3,green);box(-151,-74,117,2.4,snow);
text('market',-114,-63,13,snow,57);light(-87,-66,1.75);
for(let x of [-136,-106,-75])downlight(x,-52,1.6);
}else{
for(let x=-145;x<-45;x+=17){
const s=.65+.38*Math.sin(x*71);
at(x,-19,s,()=>{
for(let i=0;i<4;i++){
let w=15-i*2.5,b=-9*i;
poly([-w,b,0,b-20,w,b,0,b-2],'#1e3652');
poly([-w,b-5,0,b-22,w,b-5,4,b-9,1,b-7,-4,b-10],i===3?snow:'#a3bcd6');
}
});
}
if(gas){
box(-131,-47,70,29,v(-47,-18,'#8293b2','#e8e9ed','#899db2'));
for(let x=-126;x<-63;x+=7)box(x,-45,1,26,'#6f7a97');
box(-133,-49,74,3,snow);box(-132,-37,72,9,ink);text(type,-100,-32,7.5,snow,47);
}
}
poly([-139,-87,-24,-120,105,-112,105,-94,38,-74,-139,-75],v(-106,-74,dark,'#383240','#141d2c'));
for(let x of [-78,-36,6,48,90])line([x,-94,x-58,-75],'#4f4350',1.2);
for(let x of [-93,-55,-16,27,69])downlight(x,-83,2.7);
for(let x of [-24,66]){
box(x-6,-89,12,78,metal(x-6,12));box(x+1,-86,2,66,ink);box(x-7,-85,14,12,ink);
box(x-7,-86,14,2,green);text(x<0?'1':'2',x,-79,8,snow,10);
}
poly([-139,-91,-24,-121,105,-115,105,-93,-24,-98,-139,-75],v(-121,-76,'#343748','#111723','#222235'));
poly([-137,-89,-64,-108,-64,-93,-137,-78],v(-106,-76,'#4dba24','#96f82e','#369926'));
poly([48,-114,103,-112,103,-96,48,-98],v(-114,-96,'#bcff4a','#69d711','#31902a'));
line([-139,-91,-24,-121,104,-115],snow,2.4);line([-137,-89,-65,-107],'#ccff7b',1.2);
line([48,-114,103,-112],'#d5ff76',1.2);
logo(-31,-111,13.5);
text('IRBIS',13,-108,18,snow,55);
for(let x of [-16,32,86])downlight(x,-95+x*.045,3.35);
const dispenser=x=>at(x,-7,1,()=>{
box(-22,-4,44,4,metal(-22,44));box(-22,-5,44,2,snow);
for(let d of [-1,1]){
c.beginPath();c.moveTo(8*d,-40);c.bezierCurveTo(18*d,-52,17*d,-3,12*d,-12);c.lineTo(10*d,-26);stroke(ink,2.2);
box(d*19-1.4,-16,2.8,11,'#f33935');box(d*19-1.4,-14,2.8,2.6,snow);
}
box(-10,-43,20,38,metal(-10,20));box(-9,-42,18,23,ink);box(-10,-43,20,3,green);
box(-6,-36,12,7,'#b6ebe6');box(-4,-34,8,1.7,'#518a91');
for(let i=0;i<3;i++)box(-6+i*4.5,-26,3,5,[green,gold,'#ef4723'][i]);
box(-10,-17,20,12,dark);logo(0,-11,4.6);
});
dispenser(-24);dispenser(66);
vehicle(-86,-12,.83,'#e3ecff','#48768b');vehicle(20,-6,1,'#ef5943','#a2233b');
at(130,0,1,()=>{
box(-13,-58,26,55,metal(-13,26));box(-19,-7,38,7,ink);
poly([-21,-162,-16,-170,17,-170,22,-162,22,-30,-21,-30],h(-21,43,'#0a1121','#323647','#101c2c'));
box(-21,-123,3.4,93,green);box(19,-123,2,93,'#398d3c');
box(-20,-169,40,3,snow);logo(1,-149,14.6);
text('IRBIS',1,-127,12,snow,36);
box(-18,-117,37,15,green);text(type||'АЗС',1,-109,10,dark,35);
for(let y of [-99,-79,-59,-38])box(-14,y,29,1,'#768aa0');
for(let i=0;i<3;i++){
const s=gas?['ГАЗ','• • •','→'][i]:shop?['кафе','• • •','→'][i]:['АВТО','• • •','→'][i];
text(s,1,-89+20*i,11,i===0?green:snow,28);
}
light(-19,-33,1.35);
});
for(let x of [-137,-109,84,106,139])oval(x,0,20,x===106?3.8:2.9,snow);
c.restore();
}
;
const NETWORK = [
{"id":"2","city":"kzn","name":"Дубравная, 8А","type":"АЗС"},
{"id":"3","city":"kzn","name":"Академика Глушко, 8А","type":"АЗС"},
{"id":"4","city":"kzn","name":"Космонавтов, 65, корп. 1","type":"АЗС"},
{"id":"5","city":"kzn","name":"Сибирский тракт, 40А","type":"АЗС"},
{"id":"6","city":"kzn","name":"Сибирский тракт, 50А","type":"АЗС"},
{"id":"7","city":"kzn","name":"Техническая, 27","type":"АЗС"},
{"id":"8","city":"kzn","name":"Адоратского, 50В","type":"АЗС"},
{"id":"9","city":"kzn","name":"Аделя Кутуя, 160Б","type":"АГЗС"},
{"id":"10","city":"kzn","name":"Маршала Чуйкова, 6В","type":"АГЗС"},
{"id":"11","city":"kzn","name":"Михаила Миля, 1Б","type":"АЗС"},
{"id":"12","city":"kzn","name":"Декабристов, 81А, корп. 1","type":"АЗС"},
{"id":"13","city":"kzn","name":"Тэцевская, 223","type":"АЗС"},
{"id":"14","city":"kzn","name":"Тихорецкая, 19/2","type":"АЗС"},
{"id":"15","city":"kzn","name":"Проспект Победы, 194А","type":"АЗС"},
{"id":"x9","city":"kzn","name":"Аделя Кутуя, 160Б","type":"XPRESS"},
{"id":"kMay","city":"kzn","name":"1 Мая, 57, корп. 1","type":"АЗС"},
{"id":"61","city":"ufa","name":"Михайловка, Стройучасток, 32/2","type":"АЗС"},
{"id":"60","city":"ufa","name":"Зубово, Электрозаводская, 6/4","type":"АЗС"},
{"id":"26","city":"chelny","name":"Казанский проспект, 145","type":"АЗС"},
{"id":"27","city":"chelny","name":"Раскольникова, 7","type":"АЗС"},
{"id":"28","city":"chelny","name":"Промышленная, 135А","type":"АЗС"},
{"id":"29","city":"chelny","name":"Промышленная, 134","type":"АЗС"},
{"id":"30","city":"chelny","name":"Набережная Тукая, 2/1","type":"АЗС"},
{"id":"31","city":"chelny","name":"Автозаводский проспект, 61","type":"АЗС"},
{"id":"32","city":"chelny","name":"Альметьевский тракт","type":"АЗС"},
{"id":"33","city":"chelny","name":"Машиностроительная, 92","type":"АГЗС"},
{"id":"34","city":"chelny","name":"Металлургическая, Стройбаза","type":"АЗС"},
{"id":"35","city":"chelny","name":"Казанский проспект, 261","type":"АЗС"},
{"id":"36","city":"chelny","name":"Казанский проспект, 108","type":"АЗС"},
{"id":"73","city":"chelny","name":"Мелиораторная, 1/7","type":"АЗС"},
{"id":"75","city":"chelny","name":"Ахметшина, 132","type":"АЗС"},
{"id":"62","city":"mos","name":"Пятницкое шоссе, 2","type":"АЗС"},
{"id":"38","city":"nk","name":"Трасса на Набережные Челны, 5-й км","type":"АЗС"},
{"id":"22","city":"zelen","name":"Столичная, 34","type":"АЗС"},
{"id":"23","city":"zelen","name":"Гоголя, 7","type":"АЗС"},
{"id":"39","city":"yosh","name":"Сернурский тракт, 23","type":"АЗС"},
{"id":"40","city":"yosh","name":"Прохорова, 33","type":"АЗС"},
{"id":"42","city":"novo","name":"Семенова, 10","type":"АЗС"},
{"id":"43","city":"cheb","name":"Марпосадское шоссе, 30Б","type":"АЗС"},
{"id":"44","city":"koz","name":"Лобачевского, 34","type":"АЗС"},
{"id":"71","city":"alm","name":"Советская, 182Г","type":"АЗС"},
{"id":"72","city":"alm","name":"Объездной тракт, 45А","type":"АЗС"},
{"id":"78","city":"len","name":"Чайковского, 19И","type":"АЗС"},
{"id":"79","city":"nn","name":"Ларина, 26А","type":"АЗС"},
{"id":"80","city":"arz","name":"Ленина, 103В","type":"АЗС"},
{"id":"81","city":"arz","name":"Ленина, 111В","type":"АЗС"},
{"id":"82","city":"arz","name":"Лесная, 10Б","type":"АЗС"},
{"id":"83","city":"arz","name":"Красный Путь, 54","type":"АЗС"},
{"id":"84","city":"dz","name":"Автозаводское шоссе, 5Б","type":"АЗС"},
{"id":"85","city":"sam","name":"Проспект Кирова, 435, корп. 1","type":"АЗС"},
{"id":"87","city":"sam","name":"Физкультурная, 101А","type":"АЗС"},
{"id":"88","city":"sam","name":"Дзержинского, 29А","type":"АЗС"},
{"id":"89","city":"sam","name":"Аэродромная, 72Б","type":"АЗС"},
{"id":"90","city":"sam","name":"Белорусская, 136, стр. 2","type":"АЗС"},
{"id":"91","city":"sam","name":"Московское ш., 19-й км, д. 2","type":"АЗС"},
{"id":"92","city":"sam","name":"Владимирская, 29Б","type":"АЗС"},
{"id":"86","city":"dim","name":"Юнг Северного Флота, 1А","type":"АЗС"},
{"id":"93","city":"tol","name":"Посёлок Приморский, Строителей, 2","type":"АЗС"},
{"id":"94","city":"tol","name":"Заставная, 37","type":"АЗС"},
{"id":"95","city":"tol","name":"40 лет Победы, 37","type":"АЗС"},
{"id":"96","city":"tol","name":"Юбилейная, 67Б","type":"АЗС"},
{"id":"97","city":"tol","name":"Маршала Жукова, 1А","type":"АЗС"},
{"id":"98","city":"tol","name":"Приморский бульвар, 45В","type":"АЗС"},
{"id":"99","city":"tol","name":"Борковская, 69","type":"АЗС"},
{"id":"100","city":"tol","name":"Громовой, 88","type":"АЗС"},
{"id":"101","city":"tol","name":"Баныкина, 3В","type":"АЗС"},
{"id":"p90","city":"tol","name":"Новозаводская, 45А","type":"АЗС"},
{"id":"p91","city":"tol","name":"Обводное шоссе, 121","type":"АЗС"},
{"id":"p92","city":"tol","name":"Ботаническая, 7","type":"АЗС"},
{"id":"106","city":"syz","name":"Перекопская, 16, стр. 1","type":"АЗС"},
{"id":"107","city":"syz","name":"Выборгская, 1Б","type":"АЗС"},
{"id":"108","city":"zhig","name":"Молодёжный проспект, 61","type":"АЗС"},
{"id":"109","city":"kin","name":"Светлая, 110","type":"АЗС"},
{"id":"110","city":"kir","name":"Воровского, 107А","type":"АЗС"},
{"id":"kLug","city":"kir","name":"Луганская, 53/3","type":"АЗС"},
{"id":"p110","city":"kras","name":"Степана Разина, 57","type":"АЗС"},
{"id":"16","city":"rt","name":"Кощаково, Комсомольская, 1Л","type":"АЗС"},
{"id":"20","city":"rt","name":"Сокуры, Казань — Оренбург, 29-й км","type":"АЗК"},
{"id":"21","city":"rt","name":"Новая Тура","type":"АЗС"},
{"id":"24","city":"rt","name":"Верхнеуслонский район, Р-241, 7-й км","type":"АЗС"},
{"id":"25","city":"rt","name":"Шали — Сорочьи Горы, 22-й км","type":"АЗС"},
{"id":"37","city":"ela","name":"Поспелово, Елабужский район","type":"АЗС"},
{"id":"63","city":"rt","name":"Столбище, Советская, 2В","type":"КАЗС"},
{"id":"64","city":"rt","name":"Алексеевское","type":"КАЗС"},
{"id":"65","city":"rt","name":"Кузембетьево, 1082-й км, сторона А","type":"АЗС"},
{"id":"66","city":"rt","name":"Кузембетьево, 1082-й км, сторона Б","type":"АЗС"},
{"id":"67","city":"rt","name":"Каймары, Придорожная, 5А","type":"КАЗС","express":true},
{"id":"76","city":"rt","name":"Большая Шильна, Животноводов, 25","type":"АЗС"},
{"id":"77","city":"nur","name":"Нурлат — Кошки, 7-й км","type":"АЗС"},
{"id":"p29","city":"rt","name":"Суровка, Светлая, 56","type":"АЗС"},
{"id":"p108","city":"rt","name":"Именьково","type":"КАЗС"},
{"id":"p109","city":"rt","name":"Мелекесское, Альметьевский тракт","type":"КАЗС"},
{"id":"58","city":"sob","name":"М-7, 147-й км","type":"АЗС"},
{"id":"57","city":"sob","name":"М-7, 148-й км","type":"АЗС"},
{"id":"55","city":"kov","name":"М-7, 233-й км, справа","type":"АЗС"},
{"id":"56","city":"kov","name":"М-7, 233-й км, слева","type":"АЗС"},
{"id":"52","city":"m7","name":"М-7, 350-й км","type":"АЗС"},
{"id":"53","city":"m7","name":"М-7, 377-й км","type":"АЗС"},
{"id":"54","city":"m7","name":"М-7, 454-й км","type":"АЗС"},
{"id":"46","city":"m7","name":"М-7, 611-й км, справа","type":"АЗК"},
{"id":"47","city":"m7","name":"М-7, 611-й км, слева","type":"АЗК"},
{"id":"48","city":"m7","name":"М-7, 710-й км","type":"АЗК"},
{"id":"49","city":"m7","name":"М-7, 734-й км","type":"АЗС"},
{"id":"17","city":"m7","name":"М-7, 810-й км","type":"АЗС"},
{"id":"18","city":"m7","name":"М-7, 843-й км","type":"АЗК"},
{"id":"19","city":"m7","name":"М-7, 847-й км","type":"АЗК"},
{"id":"p18","city":"m7","name":"М-7, 847-й км","type":"АГНКС"},
{"id":"41","city":"other","name":"Красногорский, Йошкар-Ола — Казань, 65-й км","type":"АЗК"},
{"id":"45","city":"other","name":"Чувашия, трасса «Вятка», 12-й км","type":"АЗС"},
{"id":"50","city":"kst","name":"Афонино, Магистральная, 136Б","type":"АЗС"},
{"id":"51","city":"kst","name":"Большая Ельня, Магистральная","type":"АЗС"},
{"id":"59","city":"other","name":"М-5 «Урал», 768-й км","type":"АЗС"},
{"id":"105","city":"other","name":"Самарская область, Санчелеевское шоссе, 3","type":"АЗС"},
{"id":"111","city":"other","name":"Комсомольское, Шоссейная, 5","type":"АЗС"}
];
;
'use strict';
const ROUTES={
kzn:['Казань','kul','millennium','palace','bowl'],ufa:['Уфа','lala','friend'],
chelny:['Набережные Челны','business','organ'],mos:['Москва','spassky','redcat','moscity'],
nk:['Нижнекамск','nmosque','fountain'],zelen:['Зеленодольск','zelen'],alm:['Альметьевск','alm'],
len:['Лениногорск','len'],yosh:['Йошкар-Ола','yosh'],cheb:['Чебоксары','cheb'],novo:['Новочебоксарск','novo'],
koz:['Козловка','koz'],nn:['Нижний Новгород','nn'],dz:['Дзержинск','dz'],arz:['Арзамас','arz'],
sam:['Самара','sam'],tol:['Тольятти','tol'],syz:['Сызрань','syz'],zhig:['Жигулёвск','zhig'],kin:['Кинель','kin'],
dim:['Димитровград','dim'],kir:['Киров','kir'],kras:['Краснодар','kras'],
ela:['Елабуга','ela'],nur:['Нурлат','nur'],kst:['Кстово','kst'],kov:['Ковров','kov'],sob:['Собинка','sob'],
rt:['Посёлки Татарстана','cabin'],m7:['На трассе','pine'],other:['Другие направления','hills']
};
const POINTS={
kul:['Мечеть Кул-Шариф','За стенами Казанского кремля поднимаются четыре высоких минарета. В центре между ними виден бирюзовый купол.'],
millennium:['Мост «Миллениум»','Две опоры образуют букву «М». Внизу между ними проходит дорога над Казанкой.'],
palace:['Дворец земледельцев','В центральной арке фасада раскинуло ветви бронзовое дерево.'],
bowl:['Центр семьи «Казан»','На берегу Казанки стоит огромная чаша. Наверху есть смотровая площадка.'],
lala:['Мечеть «Ляля-Тюльпан»','Верхушки двух минаретов напоминают красные бутоны тюльпана.'],
friend:['Монумент Дружбы','Лестница ведёт на Троицкий холм. У подножия обелиска сидят две бронзовые фигуры.'],
business:['Бизнес-центр «2.18»','За круглую верхушку башня получила прозвище «Тюбетейка». Сверху можно взглянуть на город со смотровой площадки.'],
organ:['Органный зал','За освещёнными окнами концертного зала звучит орган. На открытке его золотые трубы видны с дороги.'],
spassky:['Спасская башня','На Красную площадь выходят знаменитые часы Московского Кремля. На вершине башни горит звезда.'],
redcat:['Казанский собор','У входа на Красную площадь в Москве стоит собор Казанской иконы Божией Матери. Его легко узнать по красно-белой галерее.'],
moscity:['Москва-Сити','Вдоль Москвы-реки сияют стеклянные башни делового центра. Попробуй найти среди них закрученную спираль.'],
nmosque:['Центральная соборная мечеть','Над светлым фасадом нижнекамской мечети видны четыре минарета с зелёными шпилями.'],
fountain:['Сквер Николая Лемаева','Наклонные рамы фонтана образуют световой коридор. На зимней открытке в нём сверкает красный шар.'],
zelen:['Центр культуры им. Горького','Вечерние огни преломляются в стеклянном фасаде городского центра культуры.'],
yosh:['Благовещенская башня','Над площадью в центре города возвышается башня с часами.'],
novo:['Собор святого князя Владимира','В лучах заката видны купола собора и колокольня на Соборной площади.'],
cheb:['Мать-Покровительница','Фигура с распростёртыми руками встречает гостей у Чебоксарского залива.'],
koz:['Дом-музей Н. И. Лобачевского','В этом деревянном доме в Козловке открыт музей, посвящённый математику Николаю Лобачевскому.'],
alm:['Памятник «Нефти»','В центре композиции взмывает вверх стилизованный нефтяной фонтан.'],
len:['Монумент первооткрывателям нефти','Памятник напоминает о людях, которые открывали нефтяные месторождения Татарстана.'],
nn:['Дмитриевская башня','Эта башня Нижегородского кремля выходит на площадь Минина и Пожарского.'],
arz:['Воскресенский собор','Купола и белые колонны собора возвышаются над Соборной площадью Арзамаса.'],
dz:['Шуховская башня на Оке','В окрестностях Дзержинска на берегу Оки сохранилась ажурная стальная башня инженера Владимира Шухова.'],
sam:['Музей «Самара Космическая»','У фасада музея вертикально установлена ракета-носитель «Союз».'],
tol:['Спасо-Преображенский собор','Крупные золотые купола собора видны над Автозаводским районом Тольятти.'],
syz:['Спасская башня Сызрани','Каменная башня сохранилась от Сызранского кремля. Над воротами возвышается шатровая звонница.'],
zhig:['Горы Отважная и Шишка','Заснеженные склоны Жигулей поднимаются у города над Волгой.'],
kin:['Вокзал станции Кинель','Мимо исторического вокзала проходят поезда крупного железнодорожного узла.'],
kir:['Ротонда Александровского сада','Круглая белая ротонда на высоком берегу Вятки обрамляет вид на реку.'],
dim:['Народный дом','В историческом здании Народного дома сегодня играет Димитровградский драматический театр.'],
kras:['Александровская арка','Триумфальную арку из красного кирпича в Краснодаре также называют Царскими воротами.'],
ela:['Башня Елабужского городища','На высоком берегу Камы видна круглая каменная башня. Попробуй поймать в кадре узкие бойницы.'],
nur:['Нурлы ат','На постаменте в Нурлате застыл бронзовый конь. На зимней открытке он будто мчится прямо навстречу ветру.'],
kst:['Заводские огни','На горизонте зажигаются огни. Найди самую высокую колонну на панораме нефтеперерабатывающего завода.'],
kov:['Поезд у платформы','Зимний этюд. На пути к Коврову поезд догоняет нашу машину. Сколько вагонов попадёт в кадр?'],
sob:['Собинская мануфактура','В Собинке сохранились кирпичные корпуса старой текстильной фабрики. За окнами нашей зимней открытки ещё горит свет.'],
cabin:['Огни посёлка','Зимний этюд. За поворотом показался дом с гирляндой над заснеженным крыльцом.'],
pine:['Зимняя трасса','Зимний этюд. Вдоль дороги тянется полоса заснеженных елей.'],
hills:['Дальняя дорога','Зимний этюд. За холмами зажигаются огни, впереди остановка у зелёного навеса.']
};
const BRANCH=new Map(NETWORK.map(s=>[s.id,s]));
const byCity=Object.fromEntries(Object.keys(ROUTES).map(k=>[k,NETWORK.filter(s=>s.city===k)]));
const cityOf=key=>Object.keys(ROUTES).find(k=>ROUTES[k].slice(1).includes(key));
const localName=k=>ROUTES[k][0];
const allCards=Object.keys(POINTS);
const cardCount=()=>allCards.filter(k=>st.postcards[k]).length;
const visitedCount=()=>NETWORK.filter(s=>st.toured[s.id]).length;
const isGas=s=>['АГНКС','АГЗС'].includes(s?.type);
const isSelf=s=>['КАЗС','XPRESS'].includes(s?.type);
function currentStation(){
const s=BRANCH.get(st.station);
return s&&(place==='auto'?isSelf(s):['station','cafe'].includes(place)&&!isSelf(s))?s:null
}
function scenery(c,key){
c.save();
if(key[0]==='@')drawRoadStop(c,art,key.slice(1));
else if(['kul','millennium','palace','bowl','redcat','moscity','spassky'].includes(key))drawCapital(c,key);
else if(['lala','friend','organ','business','nmosque','fountain'].includes(key))drawRegion(c,key);
else if(['zelen','yosh','novo','cheb','koz','alm','len','nn','arz','dz'].includes(key))drawTown(c,key);
else if(['pine','cabin','hills'].includes(key))winterScene(c,key);
else if(Object.hasOwn(outerStops,key))winterRoutes44(c,key);
else drawVolga(c,key);
c.restore()
}
function winterScene(c,key){
const poly=(f,...a)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fill()};
if(key==='hills'){
for(let i=0;i<3;i++){
let x=[0,-64,66][i],y=[-156,-98,-77][i],a=i?87:136;
poly(['#73749b','#475987','#455474'][i],x-a,0,x,y,x+a,0);
poly('#efecff',x-a*.56,y*.44,x,y,x+a*.44,y*.56,x+7,y*.64,x-11,y*.5,x-23,y*.59)
}
}
function fir(x,u){
c.save();c.translate(x,0);c.scale(u,u);
for(let i=0;i<4;i++){
let y=-68-28*i,r=46-i*9;
poly('#103454',-r,y+67,0,y,r,y+67,0,y+53);
poly('#d7eeff',-r,y+57,0,y,r,y+57,r*.42,y+44,0,y+52,-r*.3,y+43);
poly('#91b3d2',0,y,0,y+52,r*.42,y+44,r,y+57)
}c.restore()
}
fir(97,.89);fir(-110,.7);
if(key==='pine'){fir(-53,1.2);fir(27,.93);fir(68,.58)}
if(key==='cabin'){
c.fillStyle='#844540';c.fillRect(-76,-79,152,79);c.fillRect(41,-133,18,72);
poly('#442943',-94,-73,0,-151,94,-73);poly('#deefff',-93,-85,0,-159,93,-85,93,-73,0,-142,-93,-73);
c.fillStyle='#ffda83';for(let x of [-55,-9,38]){c.fillRect(x,-52,11,33);c.fillRect(x+13,-52,11,33)}
for(let i=-6;i<=6;i++){c.fillStyle=['#ffe49a','#ff888b','#8af6e9'][i%3+1]||'#fff';c.beginPath();c.arc(i*12,-66-Math.abs(i)*1.3,3,0,7);c.fill()}
}
fir(128,.37);fir(-80,.42)
}
const panels=new Map();
function sprite(key){
if(!panels.has(key)){
const a=document.createElement('canvas');a.width=640;a.height=400;
const c=a.getContext('2d');c.translate(320,400);c.scale(2,2);scenery(c,key);
if(panels.size>=12)panels.delete(panels.keys().next().value);
panels.set(key,a)
}
return panels.get(key)
}
function postcard(c,key){
const ww=c.canvas.width,hh=c.canvas.height;
c.save();c.scale(ww/480,hh/268);
let g=c.createLinearGradient(0,0,0,268);
const color=atlasChapters[cityOf(key)]?.tint||['#283e78','#1c5466','#573f72','#274767','#343d74'][Object.keys(ROUTES).indexOf(cityOf(key))%5]||'#34486f';
g.addColorStop(0,color);g.addColorStop(.52,'#d08594');g.addColorStop(.88,'#ffcf8d');g.addColorStop(1,'#738cc9');
c.fillStyle=g;c.fillRect(0,0,480,268);
c.fillStyle='#fff7d7';c.beginPath();c.arc(376,56,21,0,7);c.fill();
for(let i=1;i<=88;i++){c.fillStyle='#ffffffb8';c.fillRect((i*77)%481,(i*i*17)%189,1+i%3,1+i%3)}
for(let i=0;i<44;i++){
let x=i*11,y=167+(i*i*33%54);
c.fillStyle=i%2?'#343863aa':'#545783bb';c.fillRect(x,y,12,244-y);
c.fillStyle='#ffdf98';for(let j=0;j<5;j++)if((i*j)%3===1)c.fillRect(x+3,y+7*j,4,3)
}
c.fillStyle='#9aabd9';c.fillRect(0,238,480,30);
c.drawImage(sprite(key),58,12,364,228);
c.fillStyle='#ecfaff';c.fillRect(0,239,480,4);
for(let i=0;i<30;i++)c.fillRect((i*113)%480,248+i%11,14+i%17,1);
c.restore()
}
function illustrate(){
for(const el of dialog.querySelectorAll('canvas[data-view]'))if(el.getContext)postcard(el.getContext('2d'),el.dataset.view)
}
const picture=key=>'<canvas width="480" height="268" data-view="'+key+'" aria-hidden="true"></canvas>';
const atlasChapters={
kzn:{shot:'millennium',task:'Поймай в кадре букву «М» над Казанкой',finish:'Мост «Миллениум» уже в альбоме. Найди бронзовое дерево во Дворце земледельцев.',tint:'#2f6785'},
ufa:{shot:'lala',task:'Сними два алых бутона мечети «Ляля-Тюльпан»',finish:'Минареты на снимке. Дальше можно выбрать Михайловку или Зубово в пригороде Уфы.',tint:'#326a6f'},
chelny:{shot:'business',task:'Узнай «Тюбетейку» по круглой крыше и сделай снимок',finish:'«Тюбетейка» в альбоме. Поищи золотые трубы Органного зала.',tint:'#623d74'},
mos:{shot:'moscity',task:'Найди спираль среди башен Москва-Сити и сними её',finish:'Башни Москва-Сити в альбоме. Финиш на Пятницком шоссе, 2.',tint:'#623b66'},
nk:{shot:'fountain',task:'Сними красный шар в сквере Лемаева',finish:'Шар в кадре. От сквера едем к станции на 5-м км трассы на Челны.',tint:'#374279'}
};
const atlasNav={scope:'cityAll',query:'',listTop:0,city:'',station:'',point:'',origin:'',listFocus:'',routeTop:0,albumTop:0,albumFrom:''};
function atlasTabs(tab){
return '<nav class="atlasSwitch" aria-label="Карта">'+[['nav44-places','Места','map'],['cities','Города и АЗС','pin'],['album','Открытки','camera']].map(([key,label,ico])=>'<button data-go="'+key+'" aria-pressed="'+(key===tab)+'">'+icon(ico)+label+'</button>').join('')+'</nav>'
}
function fiveCities(active=''){
return '<div class="cityFive" role="group" aria-label="Пять городских маршрутов">'+Object.keys(atlasChapters).map(k=>'<button aria-label="'+localName(k)+'" data-go="city-'+k+'" aria-pressed="'+(k===active)+'">'+(k==='chelny'?'Челны':localName(k))+'</button>').join('')+'</div>'
}
function atlasBar(){return atlasTabs('map')+fiveCities()}
const tripNote='Панорамы и остановки нарисованы для игры. Маршруты условные. Услуги и часы работы уточняй перед поездкой.';
const brandTag=s=>s.type==='XPRESS'||s.express?'IRBIS XPRESS':s.type+' IRBIS';
const stationType=s=>isGas(s)?'газовая станция':isSelf(s)?'самообслуживание':'с оператором';
const atlasAddress=s=>brandTag(s)+' · '+s.name;
const atlasFirst=k=>byCity[k].find(v=>!st.toured[v.id]&&!isGas(v))||byCity[k].find(v=>!st.toured[v.id])||byCity[k][0];
function branchButton(s,withCity=false){
return '<button data-go="drive-'+s.id+'" class="address">'+icon(st.toured[s.id]?'check':'pin')+'<span>'+(withCity?localName(s.city)+' · ':'')+s.name+'<small>'+brandTag(s)+' · '+stationType(s)+(st.toured[s.id]?' · Посещено':'')+'</small></span>'+icon('car')+'</button>'
}
const outerStops={
ela:'Поспелово, Елабужский район',
nur:'7-й км дороги Нурлат — Кошки',
kst:'Афонино или Большая Ельня',
kov:'М-7, 233-й км, Ковровский район',
sob:'М-7, 147-й и 148-й км, Собинский округ'
};
const atlasScopes={
cityAll:['Все',()=>true],
citySelf:['Терминал',isSelf],
cityGas:['Газ',isGas],
cityRoad:['Трассы',s=>s.city==='m7'||/М-[57]|Р-241|км|трасса/i.test(s.name)],
cityPartners:['Франшиза',s=>s.city==='arz'&&s.name.startsWith('Ленина,')]
};
function atlasFilters(){
return '<div class="cityFive" role="group" aria-label="Фильтр станций">'+Object.entries(atlasScopes).map(([id,[label]])=>'<button data-go="'+id+'" aria-pressed="'+(id===atlasNav.scope)+'">'+label+'</button>').join('')+'</div>'
}
function atlasRows(){
return Object.entries(ROUTES).map(([k,[name,...keys]])=>{
let zn=keys.filter(key=>st.postcards[key]).length;
return (k==='rt'?'<h3>Трассы и посёлки</h3>':k==='ela'?'<h3>Остановки на подъезде к городу</h3>':'')+'<button class="townCard" data-go="city-'+k+'">'+picture(keys[0])+'<strong>'+name+'</strong><span>Станции · '+byCity[k].filter(v=>st.toured[v.id]).length+'/'+byCity[k].length+'</span><i aria-label="Открытки">'+icon('camera')+' '+zn+'/'+keys.length+'</i></button>'
}).join('')
}
const foldQuery=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[^а-я0-9a-z]/g,'');
const atlasTerms=q=>q.trim().toLowerCase().replace(/[^а-яё0-9a-z]+/g,' ').replace(/(\d)\s*([abcehkmoptxy])(?=\s|$)/g,(_,d,c)=>d+'авсенкмортху'['abcehkmoptxy'.indexOf(c)]).split(/\s+/).map(foldQuery).filter(t=>t&&!['ирбис','irbis','ул','улица','д','дом','г','город'].includes(t));
const atlasExact=parts=>Object.keys(ROUTES).find(k=>foldQuery(localName(k))===parts.join('')||k==='chelny'&&parts.join('')==='челны');
const atlasEntries=NETWORK.map(s=>({s,txt:foldQuery(localName(s.city)+' '+s.name+' '+s.type+' '+(s.express?'XPRESS ':'')+(isSelf(s)?'терминал самообслуживание ':isGas(s)?'газовая ':'')+(outerStops[s.city]||'').split(', ').filter(v=>/район|округ/.test(v)).join(' ')+' '+(s.city==='chelny'?'Челны ':/М-7/.test(s.name)?'М7 M7 ':'')+ROUTES[s.city].slice(1).map(k=>POINTS[k][0]).join(' '))}));
function matching(q){
const normalized=q.replace(/(?:^|\s)[мm][\s-]*([57])(?=$|[^0-9])/gi,' м$1 ');
const parts=atlasTerms(normalized),exact=atlasExact(parts);
if(exact)return byCity[exact].slice();
if(parts.join('')==='газ')return NETWORK.filter(isGas);
return atlasEntries.filter(({txt})=>parts.every(p=>txt.includes(p))).map(({s})=>s)
}
function atlasResults(q){
const accepted=atlasScopes[atlasNav.scope][1],rows=matching(q).filter(accepted),terms=atlasTerms(q),exact=atlasExact(terms);
if((atlasNav.scope==='cityPartners'&&(!terms.length||rows.length))||(['cityAll','cityPartners'].includes(atlasNav.scope)&&/^(франшиз|франчайз|партнер)/.test(foldQuery(q)))){
return '<h3>Арзамас · улица Ленина</h3><p>После перехода на бренд IRBIS продажи топлива на станции выросли с 2 500 до 18 000 литров в сутки. На улице Ленина две АЗС. В описании проекта IRBIS не указан номер дома.</p>'+
button('city-arz','Посетить Арзамас','skyline','retryFind')+
'<h3>Какой формат открыть?</h3><p>Представь, что у тебя есть участок в небольшом посёлке у местной дороги. Что выберешь?</p>'+
'<div class="atlasBar" style="grid-column:1/-1">'+button('formatFull','IRBIS','pin')+button('formatMini','IRBIS-мини','pin')+'</div><p id="formatReply" role="status"></p>'
}
if(!rows.length)return '<p>Здесь совпадений нет. Попробуй другой фильтр или часть адреса.</p>'+button('clearTown','Сбросить поиск','back','retryFind');
const towns=[...new Set(rows.map(s=>s.city))];
const city=exact||(towns.length===1?towns[0]:'');
let result=(city?button('city-'+city,'Открыть маршрут · '+localName(city),'skyline','retryFind'):'')+'<h3>Найдено станций · '+rows.length+'</h3>'+rows.map(s=>branchButton(s,!exact)).join('');
if(exact){
const side=NETWORK.filter(s=>accepted(s)&&s.city!==exact&&foldQuery(s.name).includes(terms.join('')));
if(side.length)result+='<h3>Совпадения в других адресах · '+side.length+'</h3>'+side.map(s=>branchButton(s,true)).join('')
}
return result
}
function atlasRestore(top,action){
if(action)dialog.querySelector('[data-go="'+action+'"]')?.focus?.({preventScroll:true});
dialog.scrollTop=top||0
}
function cities(restore=false){
const filtered=atlasNav.scope!=='cityAll'||!!foldQuery(atlasNav.query);
openPanel('cities',(Object.keys(ROUTES).length-3)+' городских направлений · '+NETWORK.length+' точек','Города и АЗС','',[],
atlasTabs('cities')+atlasFilters()+'<div class="findRow"><label>'+icon('pin')+'<input id="findTown" type="search" autocomplete="off" aria-label="Поиск города, места или улицы" placeholder="Город, улица или место"></label></div>'+
'<p class="subline">Посещено станций · '+visitedCount()+' из '+NETWORK.length+'</p><div id="atlas" aria-live="polite" class="'+(filtered?'addressList':'atlasGrid')+'">'+(filtered?atlasResults(atlasNav.query):atlasRows())+'</div><small>'+tripNote+'</small>','mapMode atlasMode');
const field=$('findTown'),grid=$('atlas');
field.value=atlasNav.query;
field.oninput=()=>{
atlasNav.query=field.value.slice(0,140);
const val=atlasNav.scope!=='cityAll'||foldQuery(atlasNav.query);
grid.className=val?'addressList':'atlasGrid';
grid.innerHTML=val?atlasResults(atlasNav.query):atlasRows();
if(!val)illustrate()
};
if(!filtered)illustrate();
if(restore)atlasRestore(atlasNav.listTop,atlasNav.listFocus)
}
function routePanel(k,restore=false){
const [name,...keys]=ROUTES[k],list=byCity[k],s=atlasFirst(k),mission=atlasChapters[k],found=keys.filter(key=>st.postcards[key]).length;
const lead=k==='ufa'?'Финиш в пригороде Уфы. ':k==='nk'?'Финиш на трассе в Челны. ':outerStops[k]?'Остановка за городом · '+outerStops[k]+'. ':'';
const complete=found===keys.length;
const next=keys.find(key=>!st.postcards[key]);
const shot=mission&&!st.postcards[mission.shot]?mission.shot:next;
const prompt=mission&&shot===mission.shot?mission.task:shot?'Сними ещё один вид · '+POINTS[shot][0]:'Все виды в альбоме';
const go=st.toured[s.id]?'Повторить поездку':isGas(s)?'Осмотреть станцию':'Поехать';
atlasNav.city=k;
openPanel('route','Станции · '+list.filter(v=>st.toured[v.id]).length+'/'+list.length+'    /    Открытки · '+found+'/'+keys.length,name,'',[],
fiveCities(k)+'<div class="atlasBar">'+button('ride-'+s.id,'<span>'+go+'<em>'+atlasAddress(s)+'</em></span>','car','gold nextRide')+button('atlasReturn',atlasNav.origin==='map'?'К карте':atlasNav.origin==='branch'?'К станции':atlasNav.query?'К поиску':atlasNav.scope!=='cityAll'?'К фильтру':'Все города','back')+'</div>'+
'<p class="routeLead">'+lead+'Нажми на камеру в пути. <b>+3 ★ за новый вид</b></p>'+
'<div class="routeViews">'+keys.map(key=>'<button class="townCard" data-go="focus-'+key+'">'+picture(key)+'<strong>'+POINTS[key][0]+'</strong><i class="'+(st.postcards[key]?'captured':'')+'">'+icon(st.postcards[key]?'check':'camera')+'</i></button>').join('')+'</div>'+
'<button class="photoHunt" data-go="'+(complete?'album':'see-'+shot)+'">'+icon(complete?'check':'camera')+prompt+'<span class="huntTail">'+(complete?'Смотреть':'В путь')+'</span></button>'+
'<h3>Выбери станцию</h3><div class="addressList">'+list.map(v=>branchButton(v)).join('')+'</div><small>'+tripNote+'</small>','routeMode');
illustrate();
if(restore)atlasRestore(atlasNav.routeTop,'focus-'+atlasNav.point)
}
function album(restore=false){
const taken=allCards.filter(k=>st.postcards[k]);
if(!restore)atlasNav.albumFrom=dialogKey;
openPanel('album','Личный альбом · '+taken.length+' из '+allCards.length,'Зимние открытки','',[],
atlasTabs('album')+'<p class="cityStrip">'+(taken.length?'Выбери открытку, чтобы рассмотреть её или снова проехать мимо.':'В пути нажми на камеру рядом с названием. За каждый новый вид получишь 3 звезды.')+'</p>'+
'<div class="atlasGrid">'+taken.map(k=>'<button class="townCard" data-go="card-'+k+'">'+picture(k)+'<strong>'+POINTS[k][0]+'</strong><span>'+localName(cityOf(k))+'</span></button>').join('')+'</div>','mapMode atlasMode');
illustrate();
if(restore)atlasRestore(atlasNav.albumTop,'card-'+atlasNav.point)
}
function viewPoint(key,mode){
const k=cityOf(key),collected=!!st.postcards[key],mission=atlasChapters[k];
if(mode==='snap'&&!collected){st.postcards[key]=true;award('photo-'+key,localName(k)+' · '+POINTS[key][0],3);save()}
const hintLine=mode==='snap'&&mission?.shot===key&&!collected?'<p class="cityStrip">'+mission.finish+'</p>':'';
const btns=mode==='snap'?[['close',road?.auto?'Продолжить поездку':'К поездке','car'],['album','Открыть альбом','camera']]:
[['see-'+key,'Начать поездку отсюда','car'],mode==='card'?['album','К открыткам','back']:['city-'+k,'К станциям','back']];
atlasNav.point=key;atlasNav.mode=mode;
openPanel('postcard',localName(k)+(mode==='snap'&&!collected?' · В альбоме +3 ★':collected?' · В альбоме':''),POINTS[key][0],'',btns,picture(key)+'<p>'+POINTS[key][1]+'</p>'+hintLine,'postMode');
illustrate()
}
function branchInfo(s,fuelOnly=false){
const pair=BRANCH.get(({'9':'x9',x9:'9','19':'p18',p18:'19'})[s.id]);
const blurb=isGas(s)?(fuelOnly?'Заправиться здесь не получится. ':'')+(s.type==='АГНКС'?'Здесь заправляют метаном.':'Это газовая станция.')+' Нашей машине нужен бензин АИ-95.':isSelf(s)?'В игре заправкой управляешь ты. Подойди к терминалу.':'Можно выйти у колонки или заглянуть в кафе.';
const missing=ROUTES[s.city].slice(1).find(key=>!st.postcards[key]);
const opts=[[inCar?'leave':'close',inCar?'Выйти из машины':'Вернуться к прогулке','car']];
if(pair)opts.push(['drive-'+pair.id,'По соседству · '+brandTag(pair),'car']);
if(missing)opts.push(['see-'+missing,'Снять пропущенный вид · '+POINTS[missing][0],'camera']);
opts.push(['city-'+s.city,'Маршрут и станции','pin'],['cities','Другой город','map']);
openPanel('branch',localName(s.city)+' · '+brandTag(s),s.name,'',opts,picture('@'+s.type)+'<p>'+blurb+'</p><small>'+tripNote+'</small>','postMode');
illustrate()
}
function atlasBack(){
if(dialogKey==='postcard'&&atlasNav.mode==='focus'){routePanel(atlasNav.city,true);return true}
if(dialogKey==='postcard'&&atlasNav.mode==='card'){album(true);return true}
if(dialogKey==='route'){
if(atlasNav.origin==='map'){mapView();atlasRestore(atlasNav.listTop,atlasNav.listFocus)}
else if(atlasNav.origin==='branch'&&currentStation())branchInfo(currentStation());
else cities(true);
return true
}
if(dialogKey==='album'&&atlasNav.albumFrom==='map'){mapView();return true}
if(dialogKey==='album'&&atlasNav.albumFrom==='route'){routePanel(atlasNav.city,true);return true}
if(dialogKey==='album'&&atlasNav.albumFrom==='cities'){cities(true);return true}
return false
}
function cityAction(a){
const [action,id]=a.split('-');
if(a==='cities'){pending='';target=null;const restore=!dialogKey&&!!atlasNav.listFocus;if(!restore&&dialogKey!=='cities')atlasNav.scope='cityAll';cities(restore)}
else if(Object.hasOwn(atlasScopes,a)){
pending='';target=null;atlasNav.scope=a;atlasNav.listTop=0;atlasNav.listFocus='';
if(a==='cityAll'||dialogKey!=='cities'||a==='cityPartners')atlasNav.query='';
cities()
}
else if(a==='formatFull'||a==='formatMini'){
const reply=$('formatReply');
if(reply)reply.textContent=a==='formatMini'?'Верно! IRBIS-мини подходит для небольших посёлков и местных дорог.':'Обычный формат лучше подходит для городов и крупных трасс. Попробуй ещё раз.'
}
else if(a==='clearTown'){atlasNav.scope='cityAll';atlasNav.query='';atlasNav.listFocus='';atlasNav.listTop=0;cities();$('findTown').focus()}
else if(a==='atlasReturn')atlasBack();
else if(a==='album'){
if(dialogKey==='album')return true;
if(dialogKey==='cities'){atlasNav.listTop=dialog.scrollTop;atlasNav.listFocus='album'}
if(dialogKey==='route')atlasNav.routeTop=dialog.scrollTop;
album(dialogKey==='postcard'&&atlasNav.mode==='card')
}
else if(action==='city'&&Object.hasOwn(ROUTES,id)){
const restoring=dialogKey==='postcard'&&atlasNav.mode==='focus';
if(!restoring&&dialogKey!=='route'){
atlasNav.origin=dialogKey;atlasNav.listTop=dialog.scrollTop;atlasNav.listFocus=a
}
routePanel(id,restoring)
}
else if((action==='ride'||action==='drive')&&BRANCH.has(id)){
atlasNav.station=id;
if(dialogKey==='cities'){atlasNav.listTop=dialog.scrollTop;atlasNav.listFocus=a}
touring(BRANCH.get(id))
}
else if(action==='see'&&Object.hasOwn(POINTS,id)){
const city=cityOf(id),station=BRANCH.get(atlasNav.station);
touring(currentStation()?.city===city?currentStation():station?.city===city?station:atlasFirst(city),id)
}
else if(['focus','card'].includes(action)&&Object.hasOwn(POINTS,id)){
if(action==='focus')atlasNav.routeTop=dialog.scrollTop;else atlasNav.albumTop=dialog.scrollTop;
viewPoint(id,action)
}
else if(a==='snap'&&road){const key=currentView();if(key.startsWith('@'))arrived();else viewPoint(key,'snap')}
else if(a==='branch'&&currentStation())branchInfo(currentStation());
else return false;
return true
}
function touring(s,first){
if(st.load&&freightState.cargo&&!first){
const match=st.load==='pastry'&&s.id==='22'||st.load==='tank'&&['20','21'].includes(s.id);
const opts=[...(match?[['drop-'+s.id,'Сдать заказ здесь','box']]:[['resumeFreight','К месту приёмки','box']]),['tour-'+s.id,'Поехать гостем','car'],['cities','В каталог','back']];
return openPanel('role',brandTag(s)+' · '+localName(s.city),s.name,'В машине '+cargoName()+'. '+(match?'Здесь доступна игровая приёмка.':'Здесь доступна прогулка.')+' Гостевая поездка сохранит груз.',opts);
}
trip(isSelf(s)?'auto':'station',s,first)
}
function scenicPlan(id,stop,first){
const last=currentStation();
const city=stop?.city||({office:'kzn',hr:'kzn',cards:'kzn',factory:'zelen',chelny:'chelny',hub:'m7',oil:'zelen',park:'rt',port:'kzn',auto:'rt'})[id]||last?.city||'kzn';
let keys=ROUTES[city].slice(1);
const end=stop||(['station','auto'].includes(id)?{type:id==='auto'?'КАЗС':'АЗС'}:null);
if(first&&keys.includes(first))keys=[first,...keys.filter(k=>k!==first)];
if(end)keys.push('@'+end.type);
return {city,stop,views:keys,duration:stop?keys.length*6.8:Math.max(12,keys.length*3.8)}
}
function focusPosition(){
const n=road.views.length,frame=clamp(road.progress,0,.999999)*n,i=Math.floor(frame);
const a=frame-i;
if(n===1)return (a-.5)*.35;
return i+(a<.5?(i===0?-.14*(1-a*2):-.5*(1-smooth(a/.37))):(i===n-1?.14*(a*2-1):.5*smooth((a-.63)/.37)))
}
function currentView(){return road.views[Math.min(road.views.length-1,Math.floor(road.progress*road.views.length))]}
function roadArt(c){
const pos=focusPosition(),vw=w/scale,center=(w*.5-ox)/scale;
const topSpace=(h<501?52:w<=670?100:80);
const z=clamp(Math.min(vw/334,(331-(topSpace-oy)/scale)/200),.55,1.23);
const gap=clamp(vw*.76,322*z,440*z);
for(let i=0;i<road.views.length;i++){
const x=center+(i-pos)*gap;
if(Math.abs(x-center)>vw/2+162*z)continue;
const key=road.views[i],img=sprite(key);
c.save();c.translate(x,332);c.scale(z,z);
const e=Math.min(1,Math.abs(i-pos));
c.globalAlpha=1-e*.18;
c.drawImage(img,-160,-200,320,200);
c.translate(0,6);c.scale(1,-.19);c.globalAlpha=.23;c.drawImage(img,-160,-200,320,200);
c.restore()
}
}
function forecourtArt(c,s){
if(!s)return;
const keys=ROUTES[s.city].slice(1),idx=byCity[s.city].indexOf(s),j=idx%keys.length;
c.save();
const light=atlasChapters[s.city]?.tint||'#364876',x=820+(idx%4)*18,y=344+(idx%3)*6;
const sky=c.createLinearGradient(0,0,0,341);
sky.addColorStop(0,light+'68');sky.addColorStop(.6,light+'10');sky.addColorStop(1,light+'56');
c.fillStyle=sky;c.fillRect(0,0,1560,341);
let seed=NETWORK.indexOf(s)+21;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(let i=0;i<4;i++){
const a=rand()*1080,b=80+rand()*152;
const mist=c.createLinearGradient(a,b,a+386,b);
mist.addColorStop(0,'#eecce400');mist.addColorStop(.47,'#ffe6dd47');mist.addColorStop(1,'#eecce400');
c.fillStyle=mist;
for(let t=0;t<5;t++)c.fillRect(a+rand()*35,b+t*4,307+rand()*65,1+rand()*2)
}
c.globalAlpha=.93;
const size=251+rand()*37;
c.drawImage(sprite(keys[j]),x-size*.8,y-size,size*1.6,size);
if(keys.length>1)c.drawImage(sprite(keys[(j+1+(Math.floor(idx/keys.length)%Math.max(1,keys.length-1)))%keys.length]),1110,83,390,244);
c.restore()
}
function tripHud(force){
const s=currentStation(),snap=$('snap'),branch=$('branch'),idx=road?currentView():'';
if(force){
$('town').classList.toggle('travelling',!!road);
$('cities').hidden=!!job;
$('cities').innerHTML=icon('skyline')+'Города и АЗС';
branch.hidden=!!road||!!job||!s||place==='cafe';
if(!branch.hidden)branch.innerHTML=icon('pin')+'<span>'+s.type+' · '+s.name+'</span>';
snap.hidden=!road
}
if(road&&(road.info!==idx||force||road.shot!==st.postcards[idx])){
road.info=idx;road.shot=st.postcards[idx];
const end=idx[0]==='@';
snap.innerHTML=icon(end?'car':road.shot?'check':'camera')+'<span>'+(end?'Заехать · '+(road.stop?.name||places[road.dest][0]):POINTS[idx][0])+'</span>';
snap.title=end?'Закончить поездку':road.shot?'Посмотреть открытку':'Сохранить открытку';
}
}
function winterRoutes44(c,key){
const box=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
const dot=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
const shape=(color,...p)=>{c.fillStyle=color;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()};
const snow='#edfbff',shade='#354269',lit='#ffd68b',light='#b3dafa',rust='#a55146',gold='#d88752';
winterScene(c,'edge');
if(key==='ela'){
shape('#7986a4',-152,0,-70,-37,-27,-42,70,-39,155,0);
shape(snow,-152,0,-72,-43,-27,-51,70,-46,155,0,63,-29,-21,-37,-73,-31);
box('#bc9a85',-46,-128,92,88);
box('#937779',-46,-128,22,88);box('#e4c8a4',21,-128,25,88);
for(let j=0;j<10;j++)for(let i=0;i<6;i++)box((i+j)%3?'#47385825':'#fff2cf59',-45+i*15+2*(j%2),-125+j*8,12,6);
for(let i of [-33,-3,28]){box(shade,i,-111,5,21);box(snow,i-1,-91,7,2)}
dot(shade,1,-57,11);box(shade,-10,-57,22,17);
shape(shade,-59,-122,0,-177,59,-122);
shape(snow,-59,-128,0,-181,59,-128,47,-128,-2,-163,-30,-128);
box(snow,-58,-125,116,5);
}else if(key==='nur'){
box(shade,-86,-16,172,16);box('#727796',-67,-40,134,25);box(snow,-75,-43,150,6);
const bronze='#794638';
shape(bronze,-37,-89,-62,-43,-51,-43,-12,-76,8,-77,24,-43,35,-43,27,-89,44,-116,68,-112,73,-120,50,-144,47,-159,39,-148,28,-145,9,-112,-29,-114,-49,-107,-75,-121,-100,-96,-69,-103,-45,-86);
shape(gold,5,-109,29,-144,38,-146,29,-115,17,-93,-36,-90,-45,-102,-24,-110);
shape(gold,21,-89,53,-91,73,-63,62,-63,48,-78,30,-74);
shape(lit,-36,-106,-23,-111,8,-109,31,-142,10,-101);
shape(rust,-34,-93,-36,-67,-17,-45,-25,-43,-48,-61,-47,-91);
dot(shade,48,-137,2.7);box(gold,-29,-30,58,8);
}else if(key==='kst'){
for(let x of [-65,-17,33,68]){
const y=x===-17?-171:x===33?-124:-94;
box(shade,x-11,y,22,-y);box('#6686a1',x-8,y,9,-y);box(light,x-2,y,3,-y);
box(snow,x-11,y,22,4);dot('#ff6979',x,y-3,3);
for(let j=y+13;j<0;j+=24){
box('#1d3253',x-15,j,30,5);dot(lit,x+12,j,2);dot(lit,x-12,j,2)
}
}
for(let x of [-78,6]){
dot('#89adc2',x,-35,22);box('#89adc2',x-22,-35,44,35);
box('#577897',x-22,-36,44,6);box(light,x-10,-49,6,46);
}
for(let y of [-67,-28,-15]){
box(shade,-90,y,175,6);box(lit,-90,y,175,2)
}
}else if(key==='kov'){
for(let x of [-85,71]){
box(shade,x,-121,5,121);box(shade,x-11,-125,31,5);box(lit,x-9,-120,12,5)
}
box('#634d70',-149,-98,298,2);box(shade,-158,-14,316,14);box(snow,-158,-12,316,3);
for(let x of [-138,-46,46]){
box(shade,x,-72,90,51);box('#b63749',x+1,-67,88,43);box(snow,x+1,-73,88,6);
for(let j=6;j<=69;j+=16)box(lit,x+j,-60,12,18);
box('#fff1ce',x+1,-37,88,4);
for(let j of [13,71]){dot(shade,x+j,-20,8);dot('#909ab0',x+j,-20,3)}
}
shape('#b63749',135,-67,153,-39,153,-23,135,-23);dot(lit,148,-36,4)
}else if(key==='sob'){
box(rust,56,-154,19,108);box('#6e4846',53,-161,25,10);box(snow,53,-163,25,4);
box('#904443',-112,-88,224,88);box(snow,-115,-91,230,5);
for(let x=-107;x<=106;x+=21){
box('#c6745a',x,-86,4,86);
for(let y of [-65,-29]){
dot(lit,x+12,y,5);box(lit,x+7,y,10,18);box(shade,x+11,y-4,2,22);box(snow,x+6,y+17,12,3)
}
}
box(rust,-24,-119,48,119);box('#592e45',-28,-128,56,12);box(snow,-29,-130,58,5);
dot(shade,0,-94,14);dot(lit,0,-94,11);box(shade,-1,-102,2,9);box(shade,0,-95,7,2);
dot(shade,0,-42,15);box(shade,-15,-42,30,42)
}
}
;
const panelsTV=[["almond", "Миндальный круассан с капучино", "combo", "Напиток 300 мл."], ["dog", "Хот-дог с куриной сосиской", "dog", "Французская подача в закрытой булочке."], ["morning", "Завтраки «Шеф Крусон»", "cheese", "Сырники, блинчики и каша."], ["winter", "Безалкогольный глинтвейн", "glint", "Два объёма на экране. В игре берём 300 мл."], ["triple", "Три круассана на выбор", "set2", "С шоколадом, миндалём или малиной."], ["snack", "Картофель и наггетсы", "nuggets", "Картофель по 160 г, наггетсы по 6 штук."], ["crepe", "Блинчики с ветчиной и сыром", "set4", "В комбо входит капучино 300 мл."], ["swirl", "Улитка с изюмом и капучино", "set0", "В комбо входит капучино 300 мл."], ["berry", "Три вида улиток", "snailRaisin", "С изюмом, с маком и «3 сыра»."], ["rice", "Рисовая каша на кокосовом молоке", "rice", "Порция 210 г."], ["curds", "Сырники с кофе", "set7", "В игровом наборе подаём капучино."], ["pie", "Пироги по татарским рецептам", "pie", "Пирог по татарскому рецепту. В игре его можно попробовать сразу."], ["pause", "Пауза в пути", "combo", "Миндальный круассан и капучино 300 мл."], ["burger", "Пятничные бургеры", "burger", "Предложение на макете действует по пятницам. В игре выдаём один бургер."], ["ham", "Круассан с ветчиной", "ham", "Макет на 1–31 декабря 2026 года."], ["kids", "Горячий шоколад", "cocoa", "Скидка на макете относится к напитку 200 мл для детей до 14 лет."], ["night", "Ночная выпечка", "triangle", "На макете указано время с 20:00 до 06:00."], ["deals", "Восемь наборов", "set5", "Образец ТВ-меню. Выбирай набор по составу."], ["four", "Четвёртая выпечка в подарок", "triangle", "Только Москва, Пятницкое шоссе, 2. На макете с 10:00 до 20:00."], ["one", "Круассан к кофе ручной работы", "set3", "Только Москва, Пятницкое шоссе, 2. Один круассан при покупке кофе из рожковой кофемашины."], ["hot", "Супы и горячие блюда", "borsch", "В этом меню указан период с 07:00 до 21:00."], ["breakfast", "Утреннее меню", "eggs", "На экране завтраки с 07:00 до 12:00."], ["barista", "Авторские напитки", "latteRuby", "Среди напитков есть горячий шоколад Руби."], ["fresh", "Напитки, соки и выпечка", "juice", "Апельсиновый и морковный соки."], ["pizza", "Пицца на тонком тесте", "pizzaSlice", "В меню диаметры 24 и 32 см. В игре можно взять кусочек."], ["lunch", "Салаты, бургеры и вок", "wok", "Для игрового заказа выбрана лапша с курицей."], ["bread", "Сэндвичи", "sandwich", "Фирменный сэндвич с рваной говядиной."], ["dogs", "Хот-доги и шаурма", "danish", "У датского хот-дога открытая булочка, у французского — закрытая."], ["archWrap", "Шаурма", "wrapChicken", "Серия «Архангельская»."], ["archBurger", "Гамбургеры и пицца", "burger", "Серия «Архангельская»."], ["archSalad", "Салаты и закуски", "salad", "Серия «Архангельская»."], ["archDog", "Датские и французские хот-доги", "danish", "Серия «Архангельская»."]];
;
const kitchen={
danish:['Датский хот-дог','С огурчиками и хрустящим луком'],
dog:['Французский хот-дог','С куриной сосиской'],
combo:['Круассан и капучино','Миндаль · 300 мл'],
coffee:['Латте','Фирменный стакан · 300 мл'],
pastry:['Миндальный круассан','С миндальными лепестками'],
cheese:['Сырники','Со сгущёнкой · 3 шт.'],
burger:['Бургер-гриль','С говядиной и сыром'],
fries:['Картофель фри','Золотистая корочка · 160 г'],
nuggets:['Наггетсы','Куриные · 6 шт.'],
wrapChicken:['Шаурма','С курицей и овощами'],
pizzaSlice:['Пепперони','Кусочек на тонком тесте'],
sandwich:['Сэндвич IRBIS','С рваной говядиной'],
borsch:['Борщ','Со сметаной и зеленью'],
eggs:['Скрэмбл','С томатами и тостом'],
salad:['Греческий салат','С овощами, сыром и маслинами'],
wok:['Вок','Лапша с курицей'],
glint:['Глинтвейн','Безалкогольный · 300 мл'],
cocoa:['Горячий шоколад','С молоком · 200 мл'],
tea:['Холодный чай','С лимоном и льдом'],
juice:['Апельсиновый сок','Свежевыжатый · 250 мл'],
ham:['Круассан с ветчиной','И капучино 300 мл'],
triangle:['Треугольник','По татарскому рецепту'],
pie:['Пирог на заказ','К столу для всей семьи'],
rice:['Рисовая каша','На кокосовом молоке · 210 г'],
snailRaisin:['Улитка с изюмом','Из слоёного теста'],
latteRuby:['Шоколад Руби','Горячий напиток'],
set0:['Улитка и капучино','С изюмом · 300 мл'],
set1:['Круассан и капучино','С начинкой · 300 мл'],
set2:['Три круассана','Малина, шоколад и миндаль'],
set3:['Три французских круассана','Классические, без начинки'],
set4:['Блинчики и капучино','Ветчина и сыр · 300 мл'],
set5:['Сладкие блинчики и капучино','Со сгущёнкой · 300 мл'],
set6:['Каша и капучино','Рисовая на кокосовом молоке · 300 мл'],
set7:['Сырники и капучино','Со сгущёнкой · 300 мл']
};
const mealGroups={
pick:['Популярное','danish dog combo coffee pastry cheese',0],
am:['Завтраки','eggs rice cheese set4 set5 set6 set7 ham',21],
hot:['Обед','burger wrapChicken pizzaSlice sandwich borsch salad wok fries nuggets dog danish',25],
bread:['Выпечка','pastry snailRaisin triangle pie ham set2 set3 combo',8],
sip:['Напитки','coffee glint cocoa latteRuby juice tea',22],
sets:['Комбо','set0 set1 set2 set3 set4 set5 set6 set7',17]
};
const isDrink=k=>mealGroups.sip[1].split(' ').includes(k);
const mealTile=k=>'<canvas aria-hidden="true" data-meal="'+k+'" width="268" height="182" class="orderThumb"></canvas>';
function fillTrays(){
for(const el of dialog.querySelectorAll('canvas[data-meal]'))if(el.getContext)plateIcon(el.getContext('2d'),el.dataset.meal,134,91,222)
}
function labelOrder(key){return kitchen[key]?.[0]||shopNames[key]}
const screenSrc=n=>'media/cafe/'+panelsTV[n][0]+'.webp';
let shelfTab='pick',tvScreen=0;
function menu(){bistro('pick')}
function setMenu(){bistro('sets')}
function bistro(tab){
pending='';shelfTab=tab;
const [title,keys,n]=mealGroups[tab],all=tab==='sets';
const tabs='<nav class="mealTabs" aria-label="Разделы меню">'+Object.entries(mealGroups).map(([k,[name]])=>'<button data-go="'+(k==='sets'?'sets':'kitchen-'+k)+'" aria-pressed="'+(tab===k)+'">'+name+'</button>').join('')+'</nav>';
const marquee='<button class="tvLead" data-go="'+(all?'tv':'screen-'+n)+'"><img alt="" src="'+screenSrc(n)+'"><span><b>ТВ-меню и акции</b><small>32 экрана · Смотреть все</small></span>'+icon('book')+'</button>';
const tray='<div class="dishes">'+keys.split(' ').map(key=>'<button data-go="choose-'+key+'">'+(all?'<em>'+(1+Number(key.slice(3)))+'</em>':'')+mealTile(key)+'<span>'+kitchen[key][0]+'<small>'+kitchen[key][1]+'</small></span></button>').join('')+'</div>';
openPanel(all?'sets':'menu','Кафе IRBIS  /  Игровой заказ',all?'Восемь комбо':'Что приготовить?', '',[all?['menu','Всё меню','back']:['speak','Спросить оператора','talk'],['display','Витрина','camera'],['goods','Маркет','shop']],tabs+marquee+tray,'kitchen');
fillTrays()
}
const tvSeries=[['Акции',0,18],['Москва',18,20],['Гастрокафе',20,28],['Архангельская',28,32]];
function gallery(i,zoom=false){
if(!panelsTV[i])return;
tvScreen=i;pending='';
const [,title,key,note]=panelsTV[i],group=tvSeries.findIndex(([,a,b])=>i>=a&&i<b);
const poster='<button class="artTV'+(i>27?' turn':'')+'" data-go="'+(zoom?'screen-':'expand-')+i+'" aria-label="'+(zoom?'Уменьшить':'Увеличить')+'"><img src="'+screenSrc(i)+'" alt="'+title+'"></button>';
if(zoom){
openPanel('magnify','ТВ-меню',title,'',[],'<div class="widePan">'+poster+'</div>'+button('screen-'+i,'К экрану','back','restoreTV'),'magnify');
return
}
const bar='<nav class="tvNav" aria-label="Виды меню">'+tvSeries.map(([name,a],g)=>'<button aria-pressed="'+(g===group)+'" data-go="screen-'+a+'">'+name+'</button>').join('')+'</nav>';
const jump='<div class="jumpPanel">'+icon('book')+'<select id="panelSelect" aria-label="Выбрать экран из списка">'+tvSeries.map(([name,a,b])=>'<optgroup label="'+name+'">'+panelsTV.slice(a,b).map((r,x)=>'<option value="'+(x+a)+'"'+(i===x+a?' selected':'')+'>'+(1+x+a)+' / '+r[1]+'</option>').join('')+'</optgroup>').join('')+'</select></div>';
const flip='<div class="tvFlip">'+button('screen-'+((i+31)%32),'Назад','back')+'<button class="bigger" data-go="expand-'+i+'">Увеличить</button><button data-go="screen-'+((i+1)%32)+'">Дальше '+icon('back')+'</button></div>';
const choices=i===17||i===19?[['sets','К восьми комбо','cafe']]:[['choose-'+key,'В игре · '+labelOrder(key),'cafe']];
choices.push([i===17?'menu':'kitchen-'+shelfTab,'К меню','back']);
const noteHTML='<p class="tvNote">'+note+' <span>Цены и условия на экранах зависят от АЗС и даты. В игре заказ бесплатный.</span></p>';
openPanel('tvGallery',tvSeries[group][0]+'   /   '+(i+1)+' из 32','ТВ-меню и акции','',choices,bar+jump+poster+flip+noteHTML,'tvGallery')
}
function cafeAction(a){
const [action,id]=a.split('-');
if(action==='kitchen'&&Object.hasOwn(mealGroups,id))bistro(id);
else if((action==='screen'||action==='expand')&&/^\d+$/.test(id)&&panelsTV[+id])gallery(+id,action==='expand');
else return false;
return true
}
function tvFor(n){
const list=st.station==='62'?[19,0,2,3,6,8,10,12,17]:[1,0,3,7,4,6,10,2,9,8,11,12,17,5,15];
return list[(3*Math.floor(sceneTime/8)+n)%list.length]
}
const screenCache=new Map();
function showTV(c){
for(let n=0;n<3;n++){
const i=tvFor(n);
if(!screenCache.has(i)){
const img=new Image();screenCache.set(i,img);
img.onload=()=>{if(screenCache.get(i)!==img)return;
const thumb=document.createElement('canvas');thumb.width=320;thumb.height=180;
thumb.getContext('2d').drawImage(img,0,0,320,180);screenCache.set(i,thumb)
};
img.src=screenSrc(i);
if(screenCache.size>6)screenCache.delete(screenCache.keys().next().value)
}
const slide=screenCache.get(i);
if(slide.getContext){c.fillStyle='#161621';c.fillRect(754+n*140,187,129,86);c.drawImage(slide,754+n*140,194,129,72.56)}
}
}
function logoFallback(k){
const v=document.createElement('canvas');v.width=300;v.height=110;const c=v.getContext('2d');
c.fillStyle='#bd1036';c.font='bold 48px sans-serif';c.textAlign='center';c.fillText(k==='irbis'?'IRBIS':'Шеф Крусон',150,70,295);return v
}
;
const [cardsPaint,hrPaint]=(()=>{
function office(c,art,hr){
c.save();c.lineJoin=c.lineCap='round';
const ink='#152337',coral='#df1745',paper='#fffbf2',sun='#ffda85',jade=hr?'#38796a':'#186880';
let state=hr?1648:1925;
const rand=()=>((state=state*16807%2147483647)/2147483647);
function ramp(x,y,X,Y,...f){const g=c.createLinearGradient(x,y,X,Y);f.forEach((s,i)=>g.addColorStop(i/(f.length-1),s));return g}
const v=(y,h,...f)=>ramp(0,y,0,y+h,...f),u=(x,w,...f)=>ramp(x,0,x+w,0,...f);
function R(x,y,w,h,f,r=0){c.fillStyle=f;if(!r){c.fillRect(x,y,w,h);return}c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function dot(x,y,w,h,f,angle=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,angle,0,2*Math.PI);c.fill()}
function poly(p,f){c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fillStyle=f;c.fill()}
function line(x,y,X,Y,f,w=1){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function txt(s,x,y,n,f,max=290){c.font='bold '+n+'px Ropa,Arial,sans-serif';c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,max)}
function glow(x,y,w,h,f){c.save();c.translate(x,y);c.scale(w,h);const a=c.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,f);a.addColorStop(1,f.slice(0,7)+'00');R(-1,-1,2,2,a);c.restore()}
function bulb(x,y,s=3){glow(x,y,s*5,s*5,'#ffbb4c99');dot(x,y,s,s,'#fff5bd')}
function logo(x,y,w){if(art.irbis?.width)c.drawImage(art.irbis,x,y,w,w/3)}
function plant(x,y,s){
c.save();c.translate(x,y);c.scale(s,s);dot(0,-1,45,7,'#18182846');
for(let i=0;i<15;i++){
let a=-1.31+i*.185,tip=-107-20*Math.cos(a*2)-rand()*53,h=45+rand()*27,base=(i%3-1)*9;
c.save();c.translate(base,-45);c.rotate(a*.85);
line(0,0,0,tip+15,'#234437',2);
const X=(i%2?1:-1)*12;
c.beginPath();c.moveTo(0,tip+h*1.4);c.bezierCurveTo(25,tip+h,13,tip+8,X,tip);
c.bezierCurveTo(-9,tip+12,-26,tip+h,0,tip+h*1.4);
c.fillStyle=i%3?v(tip,h*1.5,'#91b563','#356c4d','#173d38'):v(tip,h*1.5,'#4c9970','#226357','#102f34');c.fill();
line(0,tip+h*1.2,X*.65,tip+9,'#d3ec914e',1.6);c.restore()
}
poly([-34,-61,34,-61,26,-3,-26,-3],u(-34,68,'#887d80','#fff3de','#d8cbc4','#89777a'));
dot(0,-3,26,4,u(-26,52,'#98867b','#eee3d5','#867676'));R(-36,-65,72,10,u(-36,72,'#9d6040',sun,'#ffe5a8','#976445'),3);
c.restore()
}
function lamella(x,w){
R(x,100,w,410,'#372b2c');
for(let i=x;i<x+w-11;i+=12){
R(i,100,10,410,hr?u(i,10,'#f2c887','#c79262','#ae6741'):u(i,10,'#8f644b','#684837','#57332a'));
for(let k=0;k<3;k++)R(i+rand()*7,120+rand()*240,.6,38+rand()*70,'#53221e4a')
}
R(x,100,w,410,v(100,410,'#20192bbe','#f8c16d24','#1a192d6b'))
}
function chair(x,y,s){
c.save();c.translate(x,y);c.scale(s,s);
dot(0,-2,83,8,'#14202d42');
for(let i of [-1,1])line(i*45,-27,i*53,-1,ink,7);
R(-61,-103,122,74,v(-103,74,'#ffc8a5','#c7503d','#8e3438'),22);R(-58,-98,116,63,v(-100,64,'#fa855f','#db5947','#9d3135'),18);
for(let x=-36;x<50;x+=24)line(x,-87,x,-49,'#8e31385d',2);
R(-62,-51,124,34,v(-51,34,'#ff9870','#c6423c','#732837'),11);
for(let i of [-1,1])R(i*59-12,-71,24,54,v(-71,54,'#ffbf8e','#e05347','#a2343f'),10);
line(-51,-39,51,-39,'#922837',2);c.restore()
}
function card(x,y,s){
c.save();c.translate(x,y);c.rotate(-.16);c.scale(s,s);
R(-87,-47,180,110,'#0b142949',13);R(-90,-55,180,110,ramp(-90,-55,90,55,'#254d6e','#132949','#0c1632'),12);
c.save();c.beginPath();c.roundRect(-90,-55,180,110,12);c.clip();
for(let j=0;j<11;j++){c.strokeStyle=j%2?'#ffffff22':'#68e0fe25';c.lineWidth=1;c.beginPath();c.arc(87,57,42+6*j,3,5.2);c.stroke()}
poly([1,55,93,-40,97,59],coral);poly([26,57,91,-11,97,0,97,61],'#ad123e');
R(-90,-55,93,31,paper,8);logo(-80,-51,69);
R(-72,-7,26,20,u(-72,26,'#d38f36','#fff1a7','#e4a140'),4);
for(let i of [0,1])line(-72,-1+i*8,-47,-1+i*8,'#8b5a2e');
R(-65,-5,13,15,'#e6b456',3);
for(let r=6;r<17;r+=5){c.beginPath();c.arc(-41,3,r,-.62,.62);c.lineWidth=2;c.strokeStyle=paper;c.stroke()}
for(let i=0;i<12;i++)dot(-69+i*7+Math.floor(i/4)*7,34,2.1,2.1,paper);
c.restore();c.restore()
}
R(0,0,1560,517,hr?v(0,505,'#243a70','#5d8cc1','#f8ccb3','#debab0','#808bac'):v(0,500,'#0b1733','#233f71','#7c82b4','#fcad99','#697999'));
glow(920,260,425,224,hr?'#ffebb46e':'#febc9257');
dot(hr?939:797,217,23,23,hr?'#fff7d1':'#fff6dd');glow(hr?939:797,217,95,95,'#fff6bd77');
for(let a=0;a<2;a++)for(let x=-12;x<1560;){
let w=17+rand()*57,h=40+rand()*(a?92:112),y=415-h;
R(x,y,w,h,a?'#3c4c73':'#5c6d95');R(x,y,w*.21,h,'#747da8');R(x-2,y-3,w+4,4,'#e0f0fb');
for(let i=x+6;i<x+w-5;i+=8)for(let j=y+7;j<415;j+=11)R(i,j,4,6,rand()>.45?'#ffd999':'#92acd7');
x+=w+rand()*13
}
function landmark(x,y,k,key){c.save();c.translate(x,y);c.scale(k,k);drawCapital(c,key);c.restore()}
landmark(881,396,1.05,hr?'millennium':'kul');landmark(1445,399,.8,hr?'kul':'millennium');landmark(140,374,.79,'bowl');
R(0,401,1560,105,v(401,105,'#f8fbff','#a9c3e0','#7182a2'));
for(let x=-11;x<1590;x+=42+rand()*29){
let sz=.58+rand()*.61;for(let i=0;i<4;i++){
let w=sz*(33-5*i),y=427-i*sz*19;
poly([x-w,y,x,y-59*sz,x+w,y,x,y+5],'#264362');poly([x-w*.81,y-7,x,y-59*sz,x+w*.8,y-10,x,y-17],'#c9def2')
}
}
for(let i=0;i<1080;i++)dot(rand()*1560,rand()*470,rand()*1.7+.3,1.2,'#ffffffaa');
for(let x of [0,205,655,1006,1402])poly([x,126,x+96,126,x-42,479,x-142,479],'#f3faff16');
const metal=x=>u(x,14,'#071b31','#43586e','#1a2637','#0c1826');
for(let x of [20,310,665,730,1032,1092,1360,1515])R(x,124,14,372,metal(x));
for(let y of [154,447,484])R(0,y,1560,10,v(y,10,'#657185',ink,'#09162a'));
R(40,162,243,343,'#182737',8);R(55,179,213,312,v(180,311,'#496077','#1d3048'));
R(60,186,203,300,'#a7ccdd');R(65,191,193,294,'#354c62');
for(let x of [69,166]){R(x,192,89,285,v(192,285,'#284963','#82b2c0','#c3e7e7','#39647c'));poly([x,252,x+89,205,x+89,226,x,273],'#ffffff30');
R(x,368,89,4,'#fffcdbbf');R(x===69?148:171,383,5,52,'#e2ddcb',2)}
R(91,200,142,38,'#125f57',5);txt('ВЫХОД',179,220,21,paper,92);
line(105,218,127,218,paper,3);line(105,218,114,210,paper,3);line(105,218,114,226,paper,3);
lamella(310,356);lamella(1096,254);
R(0,0,1560,140,v(0,140,'#0b1427','#203247','#141922'));R(0,134,1560,9,v(134,9,'#976341','#fff4c5','#a55536'));
for(let i=-4;i<6;i++)line(780+i*280,0,780+i*187,129,'#070c1d',6);
for(let i=0;i<4;i++)R(0,i*36,1560,4,'#151d29');
for(let x of [155,490,881,1226,1460]){
R(x-76,104,152,9,'#0a1632',4);R(x-68,111,136,4,'#fff6c8',2);
poly([x-64,115,x+64,115,x+130,326,x-130,326],v(115,210,'#ffde9237','#ffdf8900'));glow(x,122,132,43,'#ffdb7b47')
}
for(let x of [704,1063]){
line(x,0,x,197,ink,3);glow(x,220,82,83,'#ffc1605a');bulb(x,216,9);
poly([x-14,191,x+14,191,x+32,214,x-32,214],u(x-32,64,'#1e2b3b','#506479','#253344'));R(x-32,213,64,3,sun)
}
R(0,493,1560,327,hr?v(493,327,'#94735f','#e1b58a','#b48e75','#776358'):v(493,327,'#536175','#acb4bc','#8f9fae','#59687f'));
for(let i=-10;i<11;i++){
let x=780+i*102;line(x,493,x+i*115,820,'#1f243842',1.5);line(x+2,493,x+i*115+2,820,'#ffffff26');
}
for(let y of [510,543,591,668,792]){line(0,y,1560,y,'#1420383d',2);line(0,y+2,1560,y+2,'#ffffff33')}
for(let x of [120,850,1410])poly([x-77,493,x+77,493,x+170,800,x-207,800],v(493,307,'#ffecbf55','#ffffff00'));
glow(790,596,440,93,'#ffe6bb41');poly([36,498,281,498,266,525,0,525],'#202e41');line(9,520,263,520,'#7a8f99',2);
R(335,178,311,273,'#0e172a68',14);R(331,173,311,273,ink,13);R(336,178,301,263,hr?v(178,263,'#ecf2dc','#eee7d1'):v(178,263,'#275266','#0e273e'),10);
txt(hr?'ВАКАНСИИ':'ТОПЛИВНЫЕ КАРТЫ',486,207,26,hr?ink:paper,276);
R(457,228,58,4,coral,2);
if(hr){
for(let i=0;i<3;i++){
const x=399+88*i;
R(x-36,358,72,68,'#bfd3c9',8);
c.save();c.beginPath();c.roundRect(x-36,358,72,68,8);c.clip();c.translate(x,453);c.scale(.84,.84);
drawPerson(c,art,['pump','baker','driver'][i],0,0,i===2?-1:1,.8);c.restore();
R(x-35,251,70,27,'#376c65',7);txt(['АЗС','КУХНЯ','РЕЙСЫ'][i],x,265,15,paper,58);
R(x-34,289,68,4,'#90a9a0',2);R(x-34,299,45,4,'#9bb1a8',2);
}
}else{glow(476,337,162,144,'#558ca963');card(486,326,1.34)}
R(353,459,257,36,'#26394b',3);R(362,465,239,26,'#192634');line(370,476,592,476,'#516672',2);
plant(310,522,.67);plant(664,521,.78);
if(hr){
R(1116,183,213,266,'#53362c77',11);R(1113,178,213,266,paper,11);
txt('КОМАНДА',1220,208,24,ink,180);R(1172,228,96,4,coral,2);
c.save();c.translate(1220,0);c.beginPath();c.rect(-92,244,184,174);c.clip();R(-92,244,184,180,v(244,180,'#75a6c3','#fff4cf'));
landmark(8,379,.69,'kul');
for(let i=0;i<5;i++){let x=-74+37*i;c.save();c.translate(x,i%2?458:435);c.scale(.78,.78);drawPerson(c,art,['mechanic','cashier','baker','clerk','loader'][i],0,0,i>2?-1:1,1);c.restore()}
c.restore();chair(1448,539,.95);plant(1352,519,.74)
}else{
R(1123,186,200,70,'#182a3e',8);txt('ТЕРМИНАЛ',1223,219,26,paper,176);
dot(1220,525,119,12,'#0b192f50');R(1136,498,172,28,ink,8);
R(1165,392,114,125,u(1165,114,'#4c6275','#b0c1cf','#59819a','#355166'),6);
R(1130,270,185,183,'#122032',14);R(1136,275,173,170,v(275,170,'#46576c','#263a4f'),10);
R(1145,284,155,107,'#0c1627',7);R(1149,288,147,99,v(288,99,'#416784','#86e3df'),5);
for(let j=0;j<3;j++){c.beginPath();c.arc(1222,372,6+6*j,-2.28,-.86);c.strokeStyle='#124363';c.lineWidth=3;c.stroke()}
dot(1222,373,2.5,2.5,ink);
R(1152,401,63,34,ink,4);
for(let i=0;i<4;i++)for(let j=0;j<3;j++)R(1157+i*14,406+j*10,10,6,i===3?[coral,sun,'#53dba6'][j]:'#dce9ee',1.7);
R(1233,403,57,8,'#10182a',2);R(1240,405,42,2,'#50ebb8');card(1263,424,.35);plant(1438,536,1.13)
}
for(let x of [795,977])line(x,139,x,160,'#172433',2);
R(762,157,246,75,'#1f3047',11);R(766,160,238,67,paper,8);logo(803,166,164);
dot(884,534,217,17,'#101e365a');
R(846,395,79,107,'#192c42',14);
drawPerson(c,art,hr?'cashier':'clerk',885,481,1,.88,'wave',1);
R(710,433,354,100,'#13263b',8);
R(717,444,340,78,hr?u(717,340,'#3e655f','#578e7d','#345550'):u(717,340,'#1c3a52','#325a73','#203549'),6);
R(717,442,340,4,sun);R(717,516,340,2,'#efbf79');
R(681,430,410,11,v(430,11,'#ffda9d','#a26843','#503936'),4);R(686,430,400,2,paper);
R(798,456,179,51,paper,9);logo(821,460,130);
R(736,427,48,3,ink,1);R(752,404,17,24,'#30374a');R(710,372,107,50,'#0d1d36',5);
R(713,375,101,44,u(713,101,'#5c6975','#273646'),4);dot(763,397,5,5,'#afbdc0');
for(let j=0;j<3;j++){R(952+j*3,423-j*5,54,5,[coral,jade,ink][j],2);R(954+j*3,424-j*5,51,2,paper)}
plant(1054,429,.27);
for(let x of [689,1076]){
for(let j=0;j<10;j++){
let X=x+Math.sin(j*.4)*9,Y=344+j*8;
dot(X,Y,8,15,'#24574b',j%2?.77:-.85);dot(X+5,Y-1,5,10,'#39705b',j%2?1:-.92);
if(j%3===0)bulb(X-3,Y,2.2)
}
}
c.restore()
}
return [(c,a)=>office(c,a,false),(c,a)=>office(c,a,true)]
})();
;
const riverQuest=(()=>{
const trips=[
{name:'Грузовое судно',id:'Г-14',pier:1,order:'Пополнить резерв',go:'riverReserve',tip:'Капитан просит пополнить резерв перед долгим переходом.'},
{name:'Пассажирский теплоход',id:'П-08',pier:2,order:'Топливо на рейс',go:'riverTrip',tip:'Капитану нужно топливо на ближайший рейс с пассажирами.'}
];
let ticket=null;
function chart(c,boat,sent){
c.save();c.scale(2,2);c.lineJoin=c.lineCap='round';
const sea='#0c354d',dark='#08233b',warm='#ffdb75',white='#f5fbf8',foam='#9de4d9';
let seed=432;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
function box(x,y,w,h,f,r=0){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function disk(x,y,rx,ry,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function path(a,f,w){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke()}else{c.closePath();c.fillStyle=f;c.fill()}}
const line=(x,y,X,Y,f,w=1)=>path([x,y,X,Y],f,w);
const fill=c.createLinearGradient(0,0,420,170);
fill.addColorStop(0,'#267a86');fill.addColorStop(.4,'#124d67');fill.addColorStop(.72,'#106075');fill.addColorStop(1,'#0a405e');box(0,0,420,170,fill);
for(let x=0;x<420;x+=28)line(x,0,x,170,'#fcffff14');
for(let y=0;y<170;y+=28)line(0,y,420,y,'#fcffff14');
for(let i=0;i<116;i++){let x=rand()*420,y=rand()*170;line(x,y,x+rand()*11+2,y,i%3?'#90f5f034':'#0e415466',1.2)}
function shore(){
const coast=[-20,-20,82,-20,70,18,53,28,49,53,28,77,19,109,27,121,24,145,48,176,-20,189];
for(let x=13;x>=0;x-=6.5){c.save();c.translate(x,0);path(coast,x===0?'#23605b':x>9?'#69e4cf20':'#64c7b28a');c.restore()}
path(coast,'#91c79b',2);
for(let i=0;i<14;i++){
let x=rand()*32-6,y=rand()*172;
if(x>12&&y>60)continue;
disk(x+2,y,10,3,'#0a2c3b60');path([x-8,y,x,y-22,x+8,y],'#113d42');path([x-7,y-6,x,y-22,x+6,y-8,x,y-11],'#76af73')
}
box(24,40,49,14,dark,2);box(24,39,48,12,'#dfaf75',2);
for(let x=28;x<72;x+=5)line(x,40,x,50,'#a56854',1.1);
for(let x of [24,63])for(let y of [39,50]){disk(x,y,3,3,dark);disk(x,y-1,2,2,warm)}
}
shore();c.save();c.translate(420,0);c.scale(-1,1);shore();c.restore();
function hull(x,y,kind,dir){
c.save();c.translate(x,y);c.scale(dir,1);
disk(0,6,49,7,'#06243b78');
for(let j=0;j<3;j++){line(-49+j*6,5+j*3,31-j*3,5+j*3,'#9feedd6e',1.3)}
path([-41,-4,47,-4,36,7,-35,7],dark);path([-41,-5,47,-5,41,1,-38,1],kind===0?'#e45437':kind===1?white:'#df1844');
line(-31,6,34,6,warm,1.3);
if(kind===0){
box(-35,-21,14,16,white);box(-39,-24,21,6,white);box(-37,-23,16,3,sea);
line(-31,-24,-31,-29,dark,2);
for(let j=0;j<3;j++)for(let k=0;k<(j===2?1:2);k++){
let x=-17+j*18,y=-13-k*9;
box(x,y,17,8,['#ffd375','#b75b43','#52cabe','#e97b47'][(j+k*3)%4],1);
for(let t=3;t<17;t+=4)line(x+t,y+1,x+t,y+6,'#14354d44')
}
}else if(kind===1){
box(-33,-13,66,8,white);box(-25,-22,53,10,white);box(-27,-24,55,3,'#d8a464');
box(12,-30,7,6,dark);box(12,-31,7,3,'#ed614e');
for(let j=0;j<2;j++)for(let k=0;k<(j?7:9);k++)box(-29+j*7+k*7,-11-j*10,5,4,sea,1)
}else{
box(-29,-21,22,16,white);box(-33,-23,31,9,white);box(-30,-21,24,4,sea);
for(let i=0;i<2;i++)box(-3+i*21,-14,19,9,'#a7c4cf',4);
line(-17,-23,-17,-32,white,1.4);path([-17,-32,-7,-29,-17,-27],'#e94944');
for(let x of [-27,-15,12,28])disk(x,0,3,3,dark)
}
c.restore()
}
function route(pier){
let selected=boat?.pier===pier;
c.save();if(pier===2){c.translate(420,0);c.scale(-1,1)}
c.beginPath();c.moveTo(184,120);c.bezierCurveTo(127,123,100,108,100,69);
c.setLineDash([4,6]);c.strokeStyle=selected?warm:'#aae8e499';c.lineWidth=selected?3:1.7;c.stroke();c.setLineDash([]);
if(selected)path([94,82,100,69,106,82],warm);
disk(106,49,56,19,selected?'#ffdb7528':'#0c39424c');
c.restore();
const x=pier===1?56:364;
disk(x,77,16,16,dark);disk(x,77,13,13,selected?warm:foam);
c.fillStyle=dark;c.font='bold 20px Ropa, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(pier),x,78)
}
route(1);route(2);hull(112,47,0,-1);hull(308,47,1,1);
hull(210,126,2,boat?.pier===1?-1:1);
box(158,137,104,25,dark,12);c.fillStyle=white;c.font='bold 16px Ropa, sans-serif';c.fillText('ИРБИС-1',210,150);
if(sent){disk(210,41,19,19,'#89f0ce');path([202,41,208,47,220,34],dark,3.2)}
else{disk(210,41,18,18,'#08233b99');disk(210,41,15,15,sea);path([204,41,210,25,216,41],warm);path([204,41,210,57,216,41],foam)}
c.restore()
}
function view(step,error=false){
const start=step===0,bill=step===2,o=ticket;
const heading=['Кому доставим топливо?','К какому причалу идти?','Что заказывал капитан?'][step];
const rows=start?[['riverPassenger',trips[1].name,'talk'],['riverCargo',trips[0].name,'box'],['close','Вернуться в порт','back']]:
bill?[['riverTrip','Топливо на рейс','fuel'],['riverReserve','Пополнить резерв','fuel'],['riverBackPier','Выбрать причал заново','back']]:
[['riverPier1','Причал 1','pin'],['riverPier2','Причал 2','pin'],['riverStart','К другим заказам','back']];
const label='Волга · Бункеровка · '+(step+1)+' из 3';
const map='<canvas class="picture" id="riverChart" aria-label="Грузовое судно у причала 1, пассажирский теплоход у причала 2" width="840" height="340" style="aspect-ratio:42/17;height:auto"></canvas>';
const brief=start?'На Волге ждут два судна. Выбери заявку для бункеровщика «Ирбис-1».':'<strong style="color:#9aefda">Накладная '+o.id+' · Причал '+o.pier+'</strong><br>'+o.name+'. '+o.tip;
const warn=error?'<span role="status" style="display:block;margin-top:7px;color:#ffda78">'+(bill?'Проверь, зачем судну топливо.':'Здесь ждёт другое судно. Проверь номер причала.')+'</span>':'';
openPanel(['riverOrders','riverPier','riverBill'][step],label,heading,'',rows,map+'<p style="font-size:18px;line-height:1.2">'+brief+warn+'</p>','riverMode');
const g=$('riverChart')?.getContext?.('2d');if(g)chart(g,o,bill)
}
return function riverQuest(a){
if(a==='riverStart'){ticket=null;view(0);return true}
if(dialogKey==='riverOrders'&&(a==='riverPassenger'||a==='riverCargo')){ticket=trips[+(a==='riverPassenger')];view(1);return true}
if(!ticket)return false;
if(dialogKey==='riverPier'&&(a==='riverPier1'||a==='riverPier2')){
if(a==='riverPier'+ticket.pier)view(2);else view(1,true);
return true
}
if(dialogKey!=='riverBill')return false;
if(a==='riverBackPier'){view(1);return true}
if(a!=='riverTrip'&&a!=='riverReserve')return false;
if(a!==ticket.go){view(2,true);return true}
ticket=null;act('pumpShip');return true
}
})();
;
const labQuest=(()=>{
const lots=[['А','И-74','АИ-95'],['Б','И-47','АИ-95'],['В','И-47','ДТ']];
const title=(x,y,s,n=16,f='#0c2941')=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="700" text-anchor="middle" fill="'+f+'">'+s+'</text>';
function flask(x,id){
return '<g transform="translate('+x+' 23)"><ellipse cy="100" rx="40" ry="6" fill="#041e32" opacity=".65"/>'+
'<path d="M-14 10V31Q-32 37-32 49V91Q-32 99-23 99H23Q32 99 32 91V49Q32 37 14 31V10Z" fill="url(#labSilver)" fill-opacity=".48" stroke="#c0edf9" stroke-width="2"/>'+
'<rect x="-28" y="51" width="56" height="44" rx="6" fill="url(#labAmber)"/><ellipse cy="51" rx="28" ry="4" fill="#ffe5a2"/>'+
'<path d="M-8 20V32L-22 45V87" fill="none" stroke="#fff" stroke-opacity=".62" stroke-width="5" stroke-linejoin="round"/>'+
'<rect x="-19" width="38" height="15" rx="4" fill="#198baa"/><path d="M-15 4H15" stroke="#75e4f4" stroke-width="3"/>'+
'<rect x="-31" y="57" width="62" height="26" rx="3" fill="#fffbf2"/>'+title(0,76,id,19)+'</g>'
}
function tank(x,item){
return '<g transform="translate('+x+' 28)"><ellipse cy="91" rx="62" ry="10" fill="#082337"/>'+
'<path d="M-54 10H54V83C54 100-54 100-54 83Z" fill="url(#labSilver)"/>'+
'<path d="M-54 31Q0 44 54 31V51Q0 63-54 51Z" fill="#c61b40"/>'+
'<ellipse cy="10" rx="54" ry="10" fill="#deecf5"/><ellipse cy="10" rx="47" ry="7" fill="#99b9d0"/>'+
'<path d="M-47 12V0Q0-11 47 0V12M-26-4V4M27-4V4M38 8V88M45 8V87" stroke="#516b86" stroke-width="2" fill="none"/>'+
'<path d="M38 9H45" stroke="#f6fdff" stroke-width="3" stroke-dasharray="2 5"/>'+
title(-2,30,item[0],18)+title(-2,52,item[2],17,'white')+title(-2,78,item[1],19)+'</g>'
}
function paperwork(mode){
const done=mode===4;
const pass=mode!==2;
return '<g transform="translate(0 3)"><path d="M0 104H420" stroke="#729da5" stroke-width="3"/>'+
'<g transform="translate(12 18)"><circle cx="94" cy="45" r="56" fill="#19869a" opacity=".35"/>'+
'<rect x="12" y="68" width="166" height="12" rx="4" fill="#092237"/><rect x="10" y="21" width="120" height="48" rx="21" fill="url(#labSilver)"/>'+
'<rect x="18" y="38" width="107" height="15" rx="4" fill="#c8133c"/>'+title(69,50,'IRBIS',14,'white')+
'<path d="M134 68V28H164L181 48V68Z" fill="#e83741"/><path d="M141 34H161L172 47H141Z" fill="#b3e8f6"/>'+
[36,67,154].map(x=>'<circle cx="'+x+'" cy="78" r="14" fill="#071627"/><circle cx="'+x+'" cy="78" r="7" fill="#94adb5"/>').join('')+
'<rect x="6" y="2" width="131" height="24" rx="8" fill="#062538"/>'+title(71,19,'И-47 · АИ-95',16,'#a1f9de')+'</g>'+
'<path d="M203 66H236L226 56M236 66L226 76" stroke="#75e4cc" stroke-width="4" fill="none"/>'+
'<rect x="261" y="11" width="131" height="108" rx="9" fill="#6494ab" transform="rotate(6 326 65)"/>'+
'<rect x="253" y="9" width="131" height="109" rx="8" fill="#fffbef"/><rect x="292" y="3" width="52" height="12" rx="4" fill="#94b1c4"/>'+
title(319,35,pass?'ПАСПОРТ':'ДОКУМЕНТЫ',16)+
'<path d="M270 46H365M270 87H325M270 97H315" stroke="#a0b5bf" stroke-width="4"/>'+
title(319,72,done?'И-47 · АИ-95':pass?'АИ-95':'?',20)+
'<circle cx="364" cy="99" r="18" fill="#0f9a85"/><path d="M355 99L362 106L374 92" stroke="white" stroke-width="4" fill="none"/></g>'
}
function picture(mode){
const image=mode===0?['И-74','И-47','И-17'].map((s,i)=>flask(74+i*136,s)).join(''):mode===1?lots.map((t,i)=>tank(74+i*136,t)).join(''):paperwork(mode);
const desc=mode===0?'Три пробы с номерами партий':mode===1?'Резервуары А, Б и В':'Бензовоз с партией И-47 и документы';
return '<svg viewBox="0 0 420 140" role="img" aria-label="'+desc+'" class="picture" style="width:100%;height:auto;aspect-ratio:3;stroke:none;fill:none;font-family:Ropa,sans-serif">'+
'<defs><linearGradient id="labSky" x2="1" y2=".4"><stop stop-color="#0d2845"/><stop offset=".58" stop-color="#18627a"/><stop offset="1" stop-color="#0e354d"/></linearGradient>'+
'<linearGradient id="labSilver"><stop stop-color="#6e98af"/><stop offset=".3" stop-color="#f4feff"/><stop offset=".74" stop-color="#c1d6e1"/><stop offset="1" stop-color="#7192a3"/></linearGradient>'+
'<linearGradient id="labAmber"><stop stop-color="#ca6b37"/><stop offset=".46" stop-color="#ffd880"/><stop offset="1" stop-color="#b57540"/></linearGradient>'+
'<pattern id="labGrid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#ffffff" stroke-opacity=".13" fill="none" stroke-width=".8"/></pattern></defs>'+
'<rect width="420" height="140" rx="13" fill="url(#labSky)"/><rect width="420" height="140" fill="url(#labGrid)"/>'+image+'</svg>'
}
const options=[
[['noSample','И-74'],['sample','И-47'],['noSample','И-17']],
lots.map(([n,id,kind],i)=>['tank'+'ABC'[i],'Резервуар '+n+'  ·  '+id+'  ·  '+kind]),
[['qualityRoute','Маршрутный лист','map'],['qualityPassport','Паспорт качества','book']],
[['qualityMatch','И-47 · АИ-95'],['qualityOther','И-74 · АИ-95']],
[['trip-oil','На нефтебазу','car'],['close','К прогулке','back']]
];
function page(n,warning=''){
const heads=['Найди пробу','Где хранится партия?','Что запросить?','Сверь партию','Документы совпали'];
const text=['В журнале лаборатории записана партия <b>И-47</b>. Выбери пробу с тем же номером.',
'Проба найдена. Для рейса нужен <b>АИ-95</b> из партии <b>И-47</b>. В какой резервуар его приняли?',
'На АЗС встречают бензовоз. В каком документе искать показатели качества топлива этой партии?',
'По накладной привезли <b>АИ-95</b>, партия <b>И-47</b>. Какой паспорт относится к этой поставке?',
'У накладной и паспорта одинаковые номера партии и марка топлива. А как проверяют пробы до отправки?'];
const tag=n<2?'Нефтебаза · '+(n+1)+' из 2':'Контроль качества · '+(n===4?'Финиш':(n-1)+' из 2');
openPanel(['labSamples','labTanks','labPapers','labCompare','labResult'][n],tag,heads[n],'',options[n],picture(n)+'<p style="font-size:18px">'+text[n]+(warning?'<span role="status" style="display:block;color:#ffe483;margin-top:5px">'+warning+'</span>':'')+'</p>','labMode')
}
return function labQuest(a){
if(a==='labStart')page(0);
else if(a==='storageStart')page(1);
else if(a==='qualityStart')page(2);
else if(dialogKey==='labTanks'&&a==='tankA')page(1,'Марка верная, но здесь другая партия.');
else if(dialogKey==='labTanks'&&a==='tankC')page(1,'Номер совпал, но здесь дизельное топливо.');
else if(dialogKey==='labTanks'&&a==='tankB')act('tankReady');
else if(dialogKey==='labPapers'&&a==='qualityRoute')page(2,'В маршрутном листе указан путь бензовоза.');
else if(dialogKey==='labPapers'&&a==='qualityPassport')page(3);
else if(dialogKey==='labCompare'&&a==='qualityOther')page(3,'У этого паспорта другой номер партии.');
else if(dialogKey==='labCompare'&&a==='qualityMatch')page(4);
else return false;
return true
}
})();
;
const fieldQuest=(()=>{
'use strict';
const names={fieldSite:'Спецтехника',fieldNetwork:'Снабжение АЗС',fieldEco:'Забота об экологии'};
let task='',step=0;
const svg=(label,body)=>`<div class="heroFrame"><svg class="winterView" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 165" role="img" aria-label="${label}" font-family="Ropa,sans-serif" font-size="18" font-weight="700" text-anchor="middle">
<defs>
<linearGradient id="fq-sky" x2="0" y2="1"><stop stop-color="#7199d9"/><stop offset=".6" stop-color="#ffe0cd"/><stop offset="1" stop-color="#effaff"/></linearGradient>
<linearGradient id="fq-gold" x2="0" y2="1"><stop stop-color="#ffe48c"/><stop offset="1" stop-color="#f1a134"/></linearGradient>
<linearGradient id="fq-snow" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c0d4ee"/></linearGradient>
<g id="fq-tree"><path fill="#476886" d="M0 0l-9 20h4l-9 16h6l-11 18h38L8 36h6L5 20h4Z"/><path fill="#effaff" d="M0 0l-8 17 8-5 8 5Zm-6 20-7 13 13-7 13 7-7-13-6-3Zm-4 17-8 14 18-9 18 9-8-14-10-5Z"/></g>
</defs>
<path fill="url(#fq-sky)" d="M0 0h420v165H0z"/><circle cx="318" cy="33" r="22" fill="#ffefcc"/>
<path fill="#92acc9" d="M0 62Q38 44 86 57T202 47T343 58L420 36V122H0Z"/>
<path fill="#7796bc" d="M0 62Q100 33 208 64T420 49V128H0Z"/>
${[8,38,65,114,159,188,204,267,300,360,396,417].map((x,i)=>`<use href="#fq-tree" transform="translate(${x} ${22+i%3*9}) scale(${1.04-i%3*.15})"/>`).join('')}
<path fill="url(#fq-snow)" d="M0 77Q106 66 206 77T420 71V165H0Z"/>
<g fill="#173759">${body}</g></svg></div>`;
const mark=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="14" fill="#107459" stroke="#fff" stroke-width="2"/><path d="M-6 0l4 5 9-10" fill="none" stroke="#fff" stroke-width="3"/></g>`;
function site(done=false){
return svg('Две дороги от бензовоза к экскаватору. Мост закрыт, объезд открыт.',`
<path d="M176 68C189 99 219 90 193 165" fill="none" stroke="#72afcf" stroke-width="29"/>
<path d="M72 88H342M95 88l41 47h131l55-47" stroke="#486581" stroke-width="17" fill="none"/>
<path d="M72 88H342" stroke="white" stroke-dasharray="6 6" stroke-width="2"/>
<path d="M95 88l41 47h131l55-47" stroke="${done?'#5cf4c5':'#ffdc72'}" stroke-dasharray="6 6" stroke-width="4" fill="none"/>
<rect x="164" y="74" width="58" height="28" rx="4" fill="#657b91"/>
<circle cx="192" cy="85" r="13" fill="#e52e44" stroke="#fff" stroke-width="2"/>
<path d="M185 85h14" stroke="white" stroke-width="4"/>
<rect x="125" y="15" width="136" height="29" rx="8" fill="#152f4e"/><text x="193" y="35" fill="white">Мост закрыт</text>
<rect x="147" y="120" width="104" height="28" rx="9" fill="#16705d"/><text fill="#fff" x="199" y="140">Объезд</text>
<g transform="${done?"translate(207 14) scale(.83)":"translate(0 0)"}">
<path fill="#102b45" d="M12 73h101v10H12z"/>
<rect x="12" y="42" width="66" height="33" rx="14" fill="url(#fq-snow)"/>
<path d="M12 61h66" stroke="#e12642" stroke-width="6"/>
<path fill="#ec2844" d="M80 45h20l11 15v19H80Z"/><path fill="#274566" d="M85 49h13l8 12H85Z"/>
<path fill="#ffdd7a" d="M105 68h7v6h-7Z"/>
${[25,44,97].map(x=>`<circle cx="${x}" cy="82" r="9"/><circle cx="${x}" cy="82" r="4" fill="#bed1e3"/>`).join('')}</g>
<g transform="translate(312 19)">
<path d="M39 54L10 11l-15 38" stroke="#754524" stroke-width="11" fill="none"/><path d="M39 54L10 11l-15 38" stroke="#f9b739" stroke-width="8" fill="none"/>
<path fill="#314359" d="M-8 44l8 8 10 2q-22 18-25 0Z"/>
<rect x="25" y="55" width="70" height="19" rx="10"/><rect x="31" y="60" width="58" height="9" rx="5" fill="#607790"/>
<path d="M26 56V42l14-23h26v17h27v20Z" fill="url(#fq-gold)"/>
<path d="M33 41l10-18h17v18Z"/><path d="M68 43h18m-18 5h18" stroke="#825421" stroke-width="2"/></g>
<text x="354" y="118">240 л ДТ</text>
${done?mark(290,30):''}`)
}
function network(level){
const pump=(x,id,v)=>`<g transform="translate(${x} 31)">
<rect x="-45" y="13" width="90" height="81" rx="9" fill="#f6fcff"/>
<rect x="-51" y="6" width="102" height="24" rx="5" fill="#d8183c"/>
<text fill="white" y="24">АЗС ${id}</text>
<rect x="-35" y="41" width="70" height="19" rx="4" fill="#dce7f4"/>
<rect x="-35" y="41" width="${70*v/4}" height="19" rx="4" fill="${v===4?'#1cac87':'#efb349'}"/>
<path d="M-17.5 41v19M0 41v19M17.5 41v19" stroke="#fff" stroke-width="2"/>
<text y="83" font-size="21">${v} 000 л</text>${v===4?mark(44,9):''}</g>`;
return svg(`Остатки в резервуарах. АЗС А — ${level?4000:1000} л, АЗС Б — ${level===2?4000:3000} л`,`
<path d="M0 142H420" stroke="#45617e" stroke-width="21"/><path d="M0 142H420" stroke="#edf8fe" stroke-width="3" stroke-dasharray="10 10"/>
${pump(65,'А',level?4:1)}${pump(355,'Б',level===2?4:3)}
<rect x="139" y="24" width="142" height="76" rx="14" fill="#12324c"/>
<text x="210" y="49" fill="#b6f4df">План на АЗС</text><text x="210" y="82" font-size="30" fill="white">4 000 л</text>
<path fill="#e63148" d="M165 135h90v6h-90ZM227 112h16l10 13v13h-26Z"/><path d="M231 115h10l7 10h-17Z"/>
<rect x="166" y="107" width="60" height="28" rx="12" fill="url(#fq-snow)"/>
<path d="M166 124h60" stroke="#e02c4b" stroke-width="5"/>
${[179,194,242].map(x=>`<circle cx="${x}" cy="142" r="8"/><circle fill="white" cx="${x}" cy="142" r="3"/>`).join('')}`)
}
function eco(level){
const bin=(x,label,shade,i,pic)=>`<g transform="translate(${x} 39)">
<ellipse cx="0" cy="103" rx="57" ry="6" fill="#7b93ac" opacity=".36"/>
<path fill="${shade}" d="M-48 9h96l-6 90h-84Z"/>
<path fill="#12345432" d="M41 9h7l-6 90H25Z"/>
<rect x="-52" y="1" width="104" height="15" rx="6"/>
<rect x="-31" y="5" width="62" height="6" rx="3" fill="#09192e"/>
<g transform="translate(0 46)">${pic}</g>
<text y="87" fill="white" font-size="17" textLength="73" lengthAdjust="spacingAndGlyphs">${label}</text>${level>i?mark(39,5):''}</g>`;
return svg('Контейнеры для пластика, батареек и бумаги. Отсортировано '+Math.min(level,3)+' из 3.',`
${bin(72,'Пластик','#146195',0,'<path fill="#fff" d="M-6-16H6v5q6 3 6 9V14q0 4-4 4H-8q-4 0-4-4V-2q0-6 6-9Z"/><path d="M-6-20H6M-12 4h24" stroke="#7edcf5" stroke-width="5"/>')}
${bin(210,'Батарейки','#874269',1,'<rect x="-11" y="-17" width="22" height="36" rx="4" fill="white"/><path d="M-4-19H4" stroke="white" stroke-width="4"/><path d="M-5-6H5M0-11V-1M-5 10H5" stroke="#874269" stroke-width="3"/>')}
${bin(348,'Бумага','#157564',2,'<path fill="#fff" d="M-16-11 0-19l16 8v21L0 19l-16-9Z"/><path fill="none" d="M-17-11 0-2l17-9M0-2v21M-8-15 8-7v9" stroke="#157564" stroke-width="2"/>')}`)
}
function show(title,picture,line,choices,warning=''){
const limit=task==='fieldEco'?4:2;
const copy=warning?`<strong style="color:#ffdf90">${warning}</strong> ${line}`:line;
openPanel(task,names[task]+' · '+(step>=limit?'Готово':(step+1)+' из '+limit),title,'',choices,picture+'<p role="status">'+copy+'</p>','winter')
}
function finish(stamp,title,picture,text){
const earned=award(task,stamp,10);
show(title,picture,text+(earned?' <strong style="color:#ffdc76">+10 ★</strong>':' Звёзды за это задание уже получены.'),[['map','Куда поедем?','map'],['close','Закрыть','close']]);
task=''
}
function render(note=''){
if(task==='fieldSite'){
if(!step)show('Дизель для экскаватора',site(),'На стройке заказали ровно 240 л. Доставка начинается от 200 л. Сколько топлива отправишь?',[
['field-litres-160','160 л','fuel'],['field-litres-240','240 л','fuel'],['field-litres-300','300 л','fuel']],note);
else show('Выбери маршрут',site(),'В цистерне 240 л. Рабочие перекрыли мост до завтра. По какой дороге поедет водитель?',[
['field-bridge','Через мост · 6 км','map'],['field-bypass','В объезд · 9 км','map']],note)
}else if(task==='fieldNetwork'){
if(!step)show('Две станции, две партии',network(step),'Доведи запас каждой АЗС до 4 000 л. По прямому договору пришло 3 000 л, с биржи — ещё 1 000 л. Какую партию отправишь на АЗС А?',[
['field-a-exchange','С биржи · 1 000 л','fuel'],['field-a-direct','По прямому договору · 3 000 л','fuel']],note);
else show('Осталась одна партия',network(step),'АЗС А уже получила 3 000 л по прямому договору. Куда направить 1 000 л, купленные на бирже?',[
['field-a-more','На АЗС А','pin'],['field-b-exchange','На АЗС Б','pin']],note)
}else if(task==='fieldEco'){
const items=['Пустая ПЭТ-бутылка','Старая батарейка','Сухая картонная коробка'];
if(step<3)show(items[step],eco(step),'Выбери подходящий контейнер.',[
['field-paper','Бумага','box'],['field-plastic','Пластик','box'],['field-battery','Батарейки','box']],note);
else show('Покупка в маркете',eco(step),'Всё по местам. На кассе предлагают чек. Как сохранить его без печати на бумаге?',[
['field-print','Распечатать чек','book'],['field-email','Выбрать электронный чек','phone']],note)
}
}
return function fieldQuest(a){
if(Object.prototype.hasOwnProperty.call(names,a)){
task=a;step=0;render();return true
}
if(!task||typeof a!=='string'||!a.startsWith('field-'))return false;
let note='';
if(task==='fieldSite'){
if(!step&&a==='field-litres-160')note='160 л меньше минимального заказа.';
else if(!step&&a==='field-litres-300')note='Это на 60 л больше заказа.';
else if(!step&&a==='field-litres-240')step++;
else if(step===1&&a==='field-bridge')note='На мосту ремонт.';
else if(step===1&&a==='field-bypass'){step++;finish('Дизель доставлен на стройку','Экскаватор снова в работе',site(true),'Бензовоз объехал закрытый мост. На стройке приняли 240 л дизеля.');return true}
else return false
}else if(task==='fieldNetwork'){
if(!step&&a==='field-a-exchange')note='Запас вырастет только до 2 000 л.';
else if(!step&&a==='field-a-direct')step++;
else if(step===1&&a==='field-a-more')note='На АЗС А уже полный запас.';
else if(step===1&&a==='field-b-exchange'){step++;finish('Сеть обеспечена топливом','План выполнен',network(2),'На каждой АЗС теперь по 4 000 л. Ты распределил обе партии без излишков.');return true}
else return false
}else{
const bins=['field-plastic','field-battery','field-paper'];
if(step<3&&bins.includes(a)){
if(a===bins[step])step++;
else note=['ПЭТ — это вид пластика.','Для батареек есть специальный контейнер.','Чистый картон собирают вместе с бумагой.'][step]
}else if(step===3&&a==='field-print')note='Печать потребует бумажной ленты.';
else if(step===3&&a==='field-email'){step++;finish('Раздельный сбор и электронный чек','Чистая остановка',eco(step),'Пластик, батарейка и картон рассортированы. Чек не пришлось печатать.');return true}
else return false
}
render(note);return true
}
})();
;
function artTile44(key){
if(!['site','transport','lab','supply','smart','pay'].includes(key))return '';
const uid='iw44'+key,ink='#122339',blue='#305b7c',red='#e21641',white='#fffcec',ice='#cbe7fa',sun='#ffca56';
const ref=k=>'url(#'+uid+k+')',metal=ref('m'),gold=ref('g'),glass=ref('w'),sky=ref('s'),rows=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const box=(x,y,w,h,f,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>';
const ball=(x,y,r,f,h=r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'"/>';
const path=(d,f='none',s='none',w=0)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const line=(d,f,w)=>path(d,'none',f,w);
const put=(x,y,k,p,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+k+')">'+p+'</g>';
const grad=(id,cols,dir='y')=>'<linearGradient id="'+uid+id+'" x2="'+(dir==='y'?0:1)+'" y2="'+(dir==='x'?0:1)+'">'+cols.map((f,i)=>'<stop offset="'+(i/(cols.length-1))+'" stop-color="'+f+'"/>').join('')+'</linearGradient>';
const palette={site:['#345879','#a7d1d5','#ffe2ad','#c88952'],transport:['#233268','#695baa','#ffa981','#d6eaff'],lab:['#162d55','#316387','#87bad2','#d1f2f2'],supply:['#193d63','#0c2342','#0d3452'],smart:['#743141','#e9773c','#ffd06d'],pay:['#242c54','#66547f','#ffc082','#61aeb9']};
const defs=grad('m',['#6b8ba8',white,'#d3e3ec','#7f9ab4','#466080'])+grad('g',['#fff1a2','#ffbe27','#e07312'],'d')+grad('s',palette[key])+grad('w',['#a7fcff','#347a98','#193355'],'d')+grad('c',['#681936','#bd1641','#f53343'],'d');
let s=box(0,0,420,170,sky);
function wheel(x,y){return ball(x,y,18,ink)+ball(x,y,12,'#324562')+ball(x,y,9,metal)+ball(x,y,4,'#183355')}
function tanker(x,y,k){
const truck=ball(0,10,170,'#11213c77',13)+box(-133,-21,264,23,ink,6)+box(-144,-89,212,72,metal,36)+
path('M-142 -63H66Q72 -50 64 -39H-141Q-146 -49 -142 -63',red)+line('M-123 -75H46','#ffffffb8',4)+
box(-120,-95,156,6,ink,2)+line('M-115 -97V-105H31V-96M-50 -105V-95M-108 -86V-18M-96 -86V-18','#556877',3)+
rows(6,i=>box(-109,-81+10*i,14,2,ice))+ball(-42,-51,17,white)+
path('M-51 -51L-45 -58L-37 -60L-39 -55L-31 -52L-38 -52L-35 -41L-41 -46L-42 -51Z',red)+
path('M73 -17V-82Q73 -92 85 -92H109L138 -55L147 -47V-10H112V-17Z',ref('c'),ink,2)+
path('M82 -77H109L131 -53H82Z',glass,ink,3)+path('M86 -73H105L89 -58H86Z','#d0fbff88')+
box(77,-48,33,4,white)+box(105,-43,24,3,white)+box(75,-83,39,3,sun,1)+
box(134,-29,14,9,'#fff1aa',2)+box(133,-15,18,8,ink,3)+box(-143,-17,22,7,'#c53240',2)+
wheel(-107,0)+wheel(-67,0)+wheel(38,0)+wheel(109,0);
return put(x,y,k,truck)
}
function silo(x,y,k){
return put(x,y,k,ball(0,0,44,'#101c3655',7)+box(-39,-64,78,64,metal,3)+
ball(0,-64,39,7,white)+ball(0,-64,33,5,ice)+line('M-31 -66V-75H31V-66M0 -75V-69M-26 -66V-3M-19 -66V-3','#334961',2)+
path('M-39 -42Q0 -36 39 -42V-28Q0 -22 -39 -28Z',red)+
rows(7,i=>box(-27,-57+8*i,9,2,ice)))
}
function station(x,y,k){
return put(x,y,k,ball(0,0,47,'#0a192c64',6)+box(-34,-36,68,6,red)+box(-31,-31,62,31,white)+box(-28,-24,56,22,glass)+
box(-38,-43,76,10,'#ffeada',2)+box(-38,-40,76,5,red)+box(-17,-29,5,29,white)+box(14,-29,5,29,white)+
box(-6,-19,12,19,red,2)+box(-4,-16,8,6,'#e9faf8'))
}
function sparkle(x,y,k){return put(x,y,k,path('M0 -14Q1 -1 11 0Q1 1 0 14Q-1 1 -11 0Q-1 -1 0 -14',white))}
if(key==='site'){
s+=ball(315,54,24,'#fff1c0')+rows(16,i=>box(i*29,80-i*13%35,25,68,'#53698377'))+
line('M46 132V28H57V132M21 29H149L52 14V26M70 31V70M344 122V40H354V122M293 41H391L350 29V40M313 43V72',blue,3)+
rows(8,i=>line('M45 '+(31+i*11)+'l13 10',blue,1.7))+
path('M0 91L55 87L122 117L170 136L285 108L378 106L420 118V170H0Z','#b6794f')+path('M0 142L161 115L231 133L420 120V170H0Z','#ce955d')+
box(61,116,124,30,ink,15)+rows(5,i=>ball(77+23*i,131,10,'#4b5666')+ball(77+23*i,131,5,'#8799ab'))+
box(81,106,86,12,blue,4)+box(59,80,120,31,gold,7)+box(63,89,36,15,ink,3)+
path('M103 84V44H137L155 83Z',gold,ink,3)+path('M110 78V51H132L144 78Z',glass,ink,2)+
line('M155 92L191 29L248 61L236 109',ink,20)+line('M155 92L191 29L248 61L236 109',gold,14)+
line('M160 75L177 40L193 33M198 26L235 45','#ffe8aa',4)+
path('M236 98L249 103Q243 127 209 118L201 109L220 110Z','#cf731a',ink,3)+
rows(3,i=>ball([155,191,248][i],[92,29,61][i],5,ink)+ball([155,191,248][i],[92,29,61][i],2,white))+
tanker(309,128,.48)+line('M240 120Q218 163 182 124Q174 112 176 107',ink,5);
}else if(key==='transport'){
s+=ball(281,42,22,'#ffeac2')+path('M0 69L31 51L109 70L167 43L229 64L354 37L420 62V128H0Z','#5a6494')+
rows(23,i=>put(19*i,112,.39+((i*23)%91)/90,path('M-26 0L-13 -32H-18L0 -83L18 -31H12L28 0Z','#183b5d')+path('M0 -83L16 -40L-2 -54L-14 -46Z M-12 -32L7 -40L22 -10L0 -20L-17 -12Z','#b9d8ef')))+
path('M0 105L97 98L245 106L420 98V170H0Z','#d6edff')+box(0,115,420,42,'#3c526e')+
rows(5,i=>box(i*95,146,56,3,'#e3dbbf'))+path('M322 115L420 102V143L323 126Z','#fff4a967')+tanker(210,120,.9)+
rows(42,i=>ball(i*61%420,i*67%153,.8+(i%4)/3,'#fffdfad4'));
}else if(key==='lab'){
s+=rows(4,i=>silo(37+118*i,109,1.28))+box(0,109,420,61,'#102f48')+box(0,115,420,4,'#4a7e93')+
ball(209,145,137,'#061f34',11);
for(let i=0;i<3;i++){
const f=['#56d4cf','#ffba37','#55b3f3'][i];
s+=put([118,206,299][i],144,[.72,1,.68][i],
path('M-14 -117H14V-79L54 -12Q59 0 42 0H-42Q-59 0 -54 -12L-14 -79Z','#97e5f477','#e7ffff',4)+
path('M-25 -50Q-12 -44 4 -49Q17 -53 25 -50L47 -12Q49 -6 41 -6H-41Q-49 -6 -47 -12Z',f)+
line('M-9 -102V-79L-38 -23','#ffffffae',4)+box(-21,-123,42,10,'#c1edfa',4)+
ball(4,-32,6,'#ffffffad')+ball(-11,-21,4,white)+ball(9,-63,4,white)+ball(2,-74,2,white)+
rows(3,i=>box(10+i*7,-51+i*14,12,3,white)))
}
}else if(key==='supply'){
s+=rows(15,i=>line('M'+i*31+' 0v170','#ffffff17',1))+rows(6,i=>line('M0 '+i*30+'h420','#ffffff17',1))+
line('M-30 40C100 193 96 -145 269 35S384 101 459 21','#1a6c88',14)+
line('M-10 160L93 93L183 97L268 47L349 53L429 11M59 -10L110 48L84 129L150 183M288 177L232 140L309 116L352 82L430 116','#417289',3);
for(const [x,y] of [[88,45],[89,125],[328,45],[327,125]]){
s+='<path d="M208 83L'+x+' '+y+'" stroke="#ffd565" stroke-dasharray="6 6" stroke-width="4" fill="none"/>'+
ball(x,y,35,'#123952')+ball(x,y,33,'#297989')+station(x,y+14,.73)
}
s+=ball(209,84,54,'#ffba54')+ball(209,84,50,'#17475b')+silo(193,96,.68)+silo(224,109,.75)
}else if(key==='smart'){
s+=rows(18,i=>ball(i*113%423,i*29%180,4+i*19%31,'#ffdf8540'))+
ball(212,145,127,'#7c2f394f',11)+put(210,84,1,
box(-100,-54,204,122,'#641b36',16)+box(-102,-61,204,123,ref('c'),16)+
rows(10,i=>line('M'+(5+i*7)+' 59Q'+(14+i*8)+' 7 100 '+(-52+i*7),'#fff5aa44',1.6))+
box(-79,-26,38,30,gold,6)+line('M-77 -17H-43M-77 -4H-43M-67 -26V4M-54 -26V4','#8c5932',1.8)+
rows(12,i=>ball(-78+i*10+Math.floor(i/4)*8,32,3,'#ffe3c0'))+
path('M44 -36L54 -15L79 -11L61 6L65 30L44 18L22 30L26 5L9 -11L33 -15Z',gold,'#fff6c5',3),-9);
for(let [x,y] of [[88,40],[339,97],[315,24],[107,144],[57,107]])s+=sparkle(x,y,1);
}else{
s+=station(50,110,1.4)+station(364,109,1.5)+box(0,110,420,60,'#345372')+
ball(211,148,143,'#1628409c',10)+line('M158 65Q179 58 180 99T195 125Q213 112 193 65',ink,8)+
box(98,31,76,112,red,9)+box(94,135,84,11,ink,4)+box(102,35,68,67,white,6)+
box(108,44,56,26,ink,5)+box(115,51,42,12,'#4fd9cc',2)+
rows(3,i=>box(111+i*17,79,12,9,[red,sun,'#1c9985'][i],2))+
line('M186 64L179 43H163',ink,7)+line('M188 79L186 61','#d3383d',10)+
put(256,84,1,box(-49,-73,98,147,'#859eb9',17)+box(-47,-71,94,142,ink,16)+box(-41,-65,82,130,'#f1ffff',11)+
box(-18,-62,36,6,ink,3)+ball(0,-5,34,'#c3f5e0')+ball(0,-5,28,'#009468')+
line('M-15 -6L-4 5L15 -15',white,6)+box(-27,37,54,6,'#84b3c4',3)+box(-14,49,28,4,'#bbd6df',2),8)+
sparkle(323,41,1.2)+sparkle(198,33,.8)
}
return '<svg viewBox="0 0 420 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="display:block;width:100%;height:100%;stroke:none;fill:none" stroke-linecap="round" stroke-linejoin="round"><defs>'+defs+'</defs>'+s+'</svg>'
}
;
const sections44={biz:'Бизнесу',driver:'Водителю',team:'Компания',green:'Экология',places:'Места'};
const entries44={
biz:[
['cards','Топливные карты','cards','Выпусти карту для автопарка','Казань, ул. Габдуллы Кариева, 10, офис 1007. Зайди к менеджеру, назначь лимит водителю и проверь расход после заправки.','https://irbiscard.ru/','trip-cards','В офис топливных карт','card44','limitMenu','Настроить игровую карту'],
['opt','Оптовые поставки ГСМ','oil','Согласуй приёмку в Алабуге','В оптовой поставке важны и объём партии, и время приёмки. Клиент ждёт топливо, но бензовоз задерживается. Договорись о новом времени до закрытия площадки.','/opt-fuel','detail-wholesale','Взяться за заказ','talk','trip-oil','На нефтебазу'],
['transport','Перевозка нефтепродуктов','chelny','Проведи бензовоз до АЗС','Выбери рейс из Зеленодольска или Арска. Перед отправкой проверь партию на нефтебазе и передай груз водителю.','/fuel-transportation','route-tura','Зеленодольск → Новая Тура','car','route-sok','Арск → Сокуры'],
['lab','Лаборатория и хранение ГСМ','oil','Сверь пробу и выбери резервуар','У каждой партии свой паспорт и номер. На нефтебазе надень спецодежду, сверь пробу с журналом и найди резервуар для этой партии.','/laboratory','trip-oil','На нефтебазу','flask44','qualityStart','Проверить паспорт качества'],
['river','Бункеровка','port','Подойди к нужному причалу','В навигацию флот IRBIS снабжает суда на Волге и Каме топливом и маслами, принимает отработанное масло. Капитаны прислали две заявки. Кто к какому причалу подходит?','/bunkering','sail44','На Волгу за заказом','anchor44','trip-port','Прогуляться по причалу'],
['partner','Франчайзинг','station','Открой станцию под брендом IRBIS','Партнёр получает помощь с оформлением, обучением команды и запуском станции. В Арзамасе загляни на улицу Ленина и подбери формат для небольшого посёлка.','/franchise','cityPartners','К партнёрам в Арзамасе','pin','allPlaces','Сравнить форматы АЗС'],
['food','Сеть кафе и пищевое производство','factory','Довези выпечку от пекаря','На фабрике «Шеф Крусон» выпечку готовят и замораживают. Собери заказ с пекарем и доставь его на АЗС или через распределительный центр.','/cafe','trip-factory','К пекарю в Зеленодольск','cafe','menu44','Посмотреть меню кафе'],
['tyres','Шинные центры IRBIS Tyres','tyre','Поменяй колесо','На приёмке уточни задачу у мастера. В мастерской попробуй сменить колесо и проверь балансировку.','https://irbis-tyres.ru/','trip-tyre','В шинный центр','wheel'],
['site','Доставка топлива для спецтехники на объект','auto','Заправь экскаватор на стройке','Мобильный топливозаправщик доставляет дизель прямо к технике. Подбери объём от 200 литров и найди проезд на площадку.','/fuel-truck-delivery','fieldSite','Доставить топливо','fuel'],
['sto','Станция технического обслуживания','sto','Прими тягач в ремонт','Грузовик заехал на СТО перед рейсом. Поговори с мастером, осмотри колесо и подготовь тягач к выезду.','https://www.irbissto.ru/','trip-sto','В грузовой сервис','wheel'],
['freight','Центр грузовых перевозок','hub','Отправь груз в Челны','«ТранзитСити» организует перевозки грузов. Начни в распределительном центре «Транзит-Ойл» на М-7, забери автотовары и довези заказ на базу в Челнах.','https://www.tranzitcity-logistics.ru/','trip-hub','На склад на М-7','box','trip-chelny','К получателю'],
['supply','Обеспечение сети АЗС IRBIS ГСМ','station','Распредели топливо между АЗС','Сеть закупает топливо по прямым договорам и на бирже. Сверь остатки на двух станциях и выбери, куда нужна первая поставка.','/supply','fieldNetwork','Открыть план поставок','map','trip-oil','Отправиться на нефтебазу']
],
driver:[
['net','Сеть АЗС IRBIS','station','С оператором или без него','У обычной АЗС, газовой станции и автоматической заправки разные задачи. На XPRESS найди топливо для игровой машины и оплати заказ на терминале.','/drivers','trip-station','На станцию с кафе','fuel','trip-auto','На IRBIS XPRESS'],
['smart','Программа лояльности SMART','/latte','Заработай звёзды в кафе','SMART объединяет бонусы и персональные предложения. В игре подключи карту в телефоне, забери первый заказ с картой и потрать звёзды на кофе. Игровые звёзды и настоящие бонусы учитываются отдельно.','https://smart.azsirbis.ru/about','smart44','Открыть карту SMART','star','menu44','Сделать заказ'],
['pay','IRBIS Pay','station','Оплати заправку из машины','В приложении IRBIS можно оплатить топливо у колонки. В игре выбери колонку № 2, объём и подтверди заказ. Платёжные данные не нужны.','/drivers#irbis-pay','tryPay44','Попробовать IRBIS Pay','phone'],
['offers','Акции','/cafe/ham','Зимние предложения кафе','В архиве игры — 32 присланных макета кафе и меню. Время, адреса и цены на них относятся к конкретным предложениям. Актуальные условия смотри на сайте.','/drivers/promotions','promo44','Смотреть 32 макета','star','menu44','Заглянуть в кафе'],
['kitchen','Кухня','/cab','От хот-дога до завтрака','Загляни в витрину, посмотри меню и закажи у оператора горячий перекус. Дальше можно сесть за столик или взять заказ с собой.','/cafe','menu44','Открыть меню','cafe','display44','К витрине'],
['quality','Гарантия качества','oil','Проверь паспорт партии','Контроль начинается до заправки автомобиля. Образцы проверяют на нескольких этапах, а путь бензовоза отслеживают. Сверь документы на поступившую партию.','/drivers/quality','qualityStart','Начать проверку','flask44','trip-oil','Посетить лабораторию'],
['xtrim','Топливо XTRim','auto','Найди свою марку топлива','В состав XTRim входят многофункциональные присадки. Они помогают очищать топливную систему. Попробуй выбрать марку по подсказке у лючка автомобиля.','/xtrim','quiz44','Подобрать топливо','fuel','trip-auto','Заехать на XPRESS'],
['atlas','Карта АЗС','/cover','Поиск по городу и улице','В игре выбирай город, станцию или партнёра. На официальной карте можно отфильтровать АЗС по виду топлива и услугам, например по наличию кафе, душа или зарядки для электромобилей.','/drivers/map','cityAll','Найти АЗС в игре','pin','cityPartners','Франшиза']
],
team:[
['career','Вакансии','hr','Поговори с HR в Казани','Казань, ул. Аделя Кутуя, 86В. Выбери занятие по душе и попробуй одну смену. Список открытых вакансий смотри на сайте.','/vacancies','trip-hr','Войти в офис HR','talk','roles44','Примерить профессию'],
['contacts','Контакты','cards','Два офиса в Казани','Вопросы команды и карьеры — ул. Аделя Кутуя, 86В. По топливным картам для бизнеса — ул. Габдуллы Кариева, 10, офис 1007.','/contacts','trip-hr','Аделя Кутуя, 86В · HR','pin','trip-cards','Кариева, 10 · Топливные карты'],
['history','История компании','chelny','С чего всё началось','В 1998 году Ринат Назипович Гаптельхаков приобрёл первый бензовоз. Начни с рейса за топливом и посмотри, как оно попадает на станцию.','/history','detail-routes','Выбрать первый рейс','car'],
['mission','Миссия и ценности','/cab','Помоги гостю в пути','За удобной остановкой стоит целая команда. Один сотрудник принимает топливо, другой встречает гостей и помогает с выбором. Познакомься с оператором в кафе.','/mission','operator44','К оператору','talk'],
['news','Новости','park','Что нового у IRBIS','Новости сети и даты открытий публикуются на сайте. В игре можно узнать историю формата XPRESS или найти незнакомый город.','/news','detail-xpress','Открыть XPRESS','book','cityAll','Найти город'],
['tenders','Тендеры и закупки','hub','Знакомство с поставками','На сайте IRBIS публикуются закупки и документы для поставщиков. В игре примерь роль диспетчера и распредели партию топлива.','/tenders','fieldNetwork','Распределить поставку','box']
],
green:[
['eco','Забота об экологии','park','Сортировка и электронный чек','Пластиковым бутылкам и картону можно дать вторую жизнь. В игре рассортируй отходы и выбери электронный чек. В кафе можно использовать свою кружку.','/ecology','fieldEco','Разобрать отходы','leaf44'],
['social','Социальная ответственность','/cafe/morning','Кому помогает компания','IRBIS поддерживает Дербышкинский детский дом-интернат, центр «ГоворУши» и проект «Приют Человека». Выбери на стенде команды, кому нужна помощь со слухом.','/social-orientation','care44','К стенду команды','talk','trip-hr','Познакомиться с HR']
]
};
let section44='biz',row44=null,listY44=0;
function link44(url,text='На сайте IRBIS'){
return '<a class="out44" target="_blank" rel="noopener noreferrer" href="'+(url[0]==='/'?'https://azsirbis.ru'+url:url)+'">'+text+' ↗</a>'
}
function scene44(k,id){
const tile=artTile44(id);if(tile)return tile;
if(['hr','cards'].includes(k))return '<canvas aria-hidden="true" data-mini="'+k+'" width="520" height="272"></canvas>';
const src=k==='/cover'?'cover.jpg':'media/'+(k[0]==='/'?k.slice(1):'loc-'+k)+'.webp';
return '<img alt="" src="'+src+'">'
}
const mini44=new Map();
function paintMini44(){
for(const el of dialog.querySelectorAll('canvas[data-mini]')){
const k=el.dataset.mini;if(!el.getContext||!k)continue;
if(!mini44.has(k)){
const b=document.createElement('canvas');b.width=520;b.height=272;b.getContext('2d').drawImage(background(k),0,0,520,272);mini44.set(k,b)
}
el.getContext('2d').drawImage(mini44.get(k),0,0)
}
}
let fromIntro44=false;
function mapView(tab='biz',restore=false){
if(!dialogKey||dialogKey==='intro')fromIntro44=dialogKey==='intro';
if(!Object.hasOwn(sections44,tab))tab='biz';
section44=tab;
const here=road?road.dest:zones[place]||place;
const tabs='<nav class="tabs44" aria-label="Разделы">'+Object.entries(sections44).map(([id,label])=>'<button aria-pressed="'+(id===tab)+'" data-go="nav44-'+id+'">'+label+'</button>').join('')+'</nav>';
const travel=tab==='places',count=travelKeys.filter(k=>st.visits[k]).length;
const cards=travel?travelKeys.map(k=>['trip-'+k,places[k][0],k,places[k][1],k===here?(road?'В пути':'Здесь'):st.visits[k]?'Был здесь':'В путь','pin']):
entries44[tab].map(([id,title,k,brief,url,link,a,b,i])=>['entry44-'+id,title,k,brief,st.seen44[id]?'Открыто':'',i]);
const tiles='<div class="tiles44 '+(tab==='green'?'pair44':'')+'">'+cards.map(([a,title,k,brief,stamp,i])=>'<button class="tile44" data-go="'+a+'"><div>'+scene44(k,a.slice(8))+'<em>'+icon(i)+stamp+'</em></div><strong>'+title+'</strong><span>'+brief+'</span></button>').join('')+'</div>';
const quick='<div class="quick44">'+button('cityAll','Города и АЗС','skyline')+button('album','Открытки','camera')+button('stories44','Истории','book')+'</div>';
const caption=travel?'Открыто мест · '+count+' / '+travelKeys.length:({biz:'12 направлений бизнеса',driver:'Автомобилистам',team:'О компании',green:'Устойчивое развитие'})[tab];
openPanel('map',caption,'Куда поедем?',st.load?'В машине '+cargoName()+'. Груз сохранится во время прогулки.':'',[],tabs+tiles+quick,'mapMode hub44');
paintMini44();
if(restore)dialog.scrollTop=listY44
}
function showEntry44(id){
const row=entries44[section44]?.find(r=>r[0]===id);if(!row)return;
if(dialogKey==='map')listY44=dialog.scrollTop;
row44=id;if(!st.seen44[id]){st.seen44[id]=true;save()}
const [,title,k,brief,msg,url,a,label,i,b,alt]=row;
openPanel('topic44',sections44[section44],title,'',[[a,label,i],...(b?[[b,alt,'map']]:[])],
'<div class="hero44">'+scene44(k,id)+'</div><p>'+msg+'</p>'+link44(url,id==='offers'?'Действующие акции':id==='atlas'?'Официальная карта с фильтрами':id==='career'?'Открытые вакансии':'Подробнее на сайте'),'topic44');paintMini44()
}
function go44(dest,then){
if(!road&&place===dest){endDialog();target=null;return act(then)}
if(road?.dest===dest&&road.kind==='car'){road.after44=then;endDialog();return}
trip(dest,null,null,false,true);
if(road)road.after44=then;
else if(place===dest&&!job)act(then)
}
function cafe44(a){
if(place==='cafe'&&!road)return act(a);
if(!road&&place==='station'&&!isGas(currentStation())){locationSet('cafe',960,605);return act(a)}
go44('station','cafeDoor44-'+a)
}
function navAction(a){
if(a.startsWith('nav44-'))mapView(a.slice(6));
else if(a.startsWith('entry44-'))showEntry44(a.slice(8));
else if(a==='stories44')business();
else if(a==='sail44')go44('port','walk-supply');
else if(a==='menu44'||a==='display44'||a==='promo44'||a==='operator44')cafe44(({menu44:'menu',display44:'display',promo44:'promoWall44',operator44:'speak'})[a]);
else if(a.startsWith('cafeDoor44-')&&!road&&place==='station'){locationSet('cafe',960,605,false,isGas(currentStation())?'':st.station);act(a.slice(11))}
else if(a==='promoWall44'&&place==='cafe')gallery(0);
else if(a==='care44'||a==='careAgain44')openPanel('care44','Социальные проекты','Помощь детям с нарушениями слуха',a==='care44'?'Какой центр из списка занимается именно этой задачей?':'«Приют Человека» помогает людям в трудной жизненной ситуации. У детского центра говорящее название.',[['careAgain44','Приют Человека'],['careRight44','ГоворУши']]);
else if(a==='careRight44'){award('care44','Социальные проекты');openPanel('care44','Верно','Центр «ГоворУши»','Центр помогает детям с нарушениями слуха. Познакомься с командой в Казани.',[['trip-hr','В казанский офис','talk'],['map','Другие направления','map']])}
else return false;
return true
}
function directions44(key){
const locked=!!(job||road||inCar);
const ss=stops[place]||[],i=ss.findIndex(z=>z[0]===key);
for(const [id,d] of [['west44',-1],['east44',1]]){
const el=$(id),next=ss[i+d];el.hidden=locked||!next;
if(el.hidden)continue;el.dataset.go='walk-'+next[0];
el.setAttribute('aria-label',(d===-1?'Влево':'Вправо')+' · '+next[1]);
el.innerHTML=icon('direction44')+'<span>'+next[1]+'</span>'
}
const previous=visiting[visiting.length-1],label=previous?(BRANCH.get(previous[4])&&['station','auto'].includes(previous[0])?localName(BRANCH.get(previous[4]).city):places[previous[0]][0]):'';
const next=road?label:target?'Остановиться':place==='cafe'?'На АЗС':place==='room'?'В парк':label||(inCar?'В меню':place==='station'?'К машине':'К маршрутам');
$('back').innerHTML=icon('back')+'<span>'+(target&&!road?'Стоп':'Назад')+(target&&!road?'':'<small>'+next+'</small>')+'</span>';
$('back').setAttribute('aria-label',(target&&!road?'Стоп':'Назад')+' · '+next)
}
;
const cardsAddress='Казань · Габдуллы Кариева, 10 · офис 1007',teamAddress='Казань · Аделя Кутуя, 86В';
const methods44={bank44:'Банковская карта',pay44:'IRBIS Pay',corp44:'Топливная карта'};
let order44=null;
function restoreWallet44(){
if(![20,40,60].includes(st.cardLimit))st.cardLimit=0;
st.receipts=(Array.isArray(st.receipts)?st.receipts:[]).filter(r=>r&&Object.hasOwn(methods44,r.method)&&Number.isFinite(r.l)&&r.l>0&&r.l<=60&&typeof r.station==='string'&&!/[<>]/.test(r.station)).slice(0,12)
}
function walletLabel44(){
return currentStation()?.name||(place==='auto'?'IRBIS XPRESS':'АЗС IRBIS')
}
function amount44(pay=false){
order44=null;
const x=place==='auto',empty=60-st.filled,tag=pay?'IRBIS Pay · В машине':x?'IRBIS XPRESS · Терминал':'Колонка № 2 · АИ-95';
if(empty<=0)return openPanel(x?'auto':'fuel',tag,'Бак полный','В баке уже 60 литров. В дороге освободится место.',[...(!x?[['walk-enter','Пойти за кофе','cafe']]:[]),['map','Куда поедем?','map']]);
const opts=[...(empty>20?[[pay?'pay20':'fill20','Долить 20 л · будет '+(st.filled+20)+' л','fuel']]:[]),[pay?'pay60':x?'autoFuel':'fill60','Полный бак · долить '+empty+' л','car'],...(x&&!pay?[['concept','Подобрать топливо','book']]:[])];
const desc='Сейчас '+st.filled+' из 60 л. '+(pay?'Бирюзовая машина стоит у колонки № 2. Проверь номер в приложении.':'Твоей машине нужен АИ-95. Сколько залить?');
if(pay||x)openPanel(x?'auto':'payAmount44',tag,pay?'Колонка № 2 · АИ-95':'Заправка без оператора',desc,opts,'<div class="meter44"><i style="width:'+st.filled/60*100+'%"></i></div>');
else talk(tag,'Здравствуйте!',desc,opts,'pump')
}
function fuelOrder44(key){
const l=Math.min(key.endsWith('20')?20:60,60-st.filled);
if(l<=0)return amount44();
order44={start:st.filled,l,station:walletLabel44(),where:place,viaPay:key.startsWith('pay')};
if(order44.viaPay)return verifyPay44();methodsMenu44()
}
function methodsMenu44(){
const r=order44;if(!r)return amount44();
openPanel('payment44','Игровая заправка · Колонка № 2','Чем оплатишь?','АИ-95 · '+r.l+' л · '+r.station,[
['bank44','Банковская карта','card44'],['pay44','IRBIS Pay · из машины','phone'],['corp44','Топливная карта · юрлицо','skyline']
],'<p class="note">Без ввода реквизитов и списания денег.</p>')
}
function verifyPay44(error=false){
if(!order44)return;
openPanel('verify44','IRBIS Pay · АИ-95 · '+order44.l+' л','Проверь колонку',error?'Твоя машина у колонки № 2. Выбери номер ещё раз.':'Ты у колонки № 2. Укажи её в игровом приложении, затем подтверди заказ.',[['notOwn44','Колонка № 1'],['verifyRight44','Колонка № 2','fuel']],'<div class="hero44">'+artTile44('pay')+'</div>')
}
function confirm44(method){
const r=order44;
if(!r||road||r.where!==place||r.start!==st.filled||!Object.hasOwn(methods44,method))return;
r.method=method;
if(method==='corp44'&&st.cardLimit<r.l)return limits44(true);
const text=method==='corp44'?'Лимит на заправку '+st.cardLimit+' л. Операция появится в отчёте автопарка.':method==='pay44'?'Номер колонки совпадает. Подтверди оплату из машины.':'Приложи игровую карту к терминалу.';
openPanel('confirm44',methods44[method],'АИ-95 · '+r.l+' л','Колонка № 2 · '+r.station+'<br>'+text,[['accept44',method==='bank44'?'Приложить карту':'Подтвердить заправку',method==='pay44'?'phone':'check'],['methodMenu44','Другой способ оплаты','back']],'<p class="note">Это игровая операция. Деньги не списываются.</p>')
}
function tankFill44(){
const r=order44;if(!r||dialogKey!=='confirm44'||!r.method||road||r.where!==place||r.start!==st.filled||r.method==='corp44'&&st.cardLimit<r.l)return;
order44=null;const auto=place==='auto',lit=r.start+r.l;
startJob('fuel',3.3,{from:r.start,to:lit,center:auto?580:506,zoom:1.22},()=>{
st.filled=lit;localPump=true;
st.receipts.unshift({l:r.l,method:r.method,station:r.station});st.receipts=st.receipts.slice(0,12);
award(auto?'express':'fuel',auto?'Терминал освоен':'Машина заправлена',10);save();
hint(methods44[r.method]+' · +'+r.l+' л. Чек в телефоне',4200)
})
}
function limits44(atPump=false){
const over=atPump&&st.cardLimit>0,needed=atPump?order44.l:0;
const text=atPump?(over?'Для заказа на '+needed+' л не хватает лимита '+st.cardLimit+' л. Повысь лимит как диспетчер или измени способ оплаты.':'У компании пока нет игровой карты. Выпусти её в телефоне и задай лимит на одну заправку.'):
'Выбери, сколько литров водитель может получить за одну игровую заправку. После поездки проверь отчёт.';
openPanel(atPump?'pumpLimit44':'limits44','Юрлицо · Автопарк',over?'Лимит превышен':st.cardLimit?'Изменить лимит':'Виртуальная карта',text,[...[20,40,60].filter(n=>n>=needed).map(n=>['setLimit44-'+n,(st.cardLimit?'Установить':'Выпустить')+' · '+n+' л','card44']),atPump?['methodMenu44','Другой способ оплаты','back']:['report44','Отчёт по топливу','book']],cardArt44(false))
}
function cardArt44(smart){
return '<div class="plastic44 '+(smart?'loyal44':'')+'"><div><img alt="IRBIS" src="media/irbis.webp"><b>'+(smart?'SMART':'БИЗНЕС')+'</b></div><div>'+(smart?'Игровые звёзды':st.cardLimit?'Лимит на заправку':'Игровая карта')+'<strong>'+(smart?st.bonuses+' ★':st.cardLimit?st.cardLimit+' л':'Автопарк')+'</strong></div></div>'
}
function log44(corp=false){
const items=st.receipts.filter(r=>!corp||r.method==='corp44');
const list=items.map(r=>'<div class="txn row"><span>'+methods44[r.method]+'<small>'+r.station+'</small></span><strong>'+r.l+' л</strong></div>').join('');
openPanel('log44',corp?'Автопарк · АИ-95':'Телефон · АИ-95',corp?'Отчёт компании':'Чеки за топливо',items.length?'За показанные операции выдано '+items.reduce((a,r)=>a+r.l,0)+' л. В телефоне хранятся 12 последних заправок.':'Здесь появятся игровые заправки'+(corp?' по топливной карте.':'.'),[corp?['limitMenu','Настроить лимит','card44']:['phone','К телефону','phone'],['goFuel44','Заправиться','fuel']],list)
}
function smartCard44(){
openPanel('smart44','Программа лояльности','SMART в игре',st.loyal?'В кафе выбирай «Забрать с картой». Первый заказ каждого вида даёт 10 ★. Звёзды можно обменять на кофе.':'Подключи игровую карту без номера телефона. На настоящую карту SMART игровые звёзды не начисляются.',st.loyal?[['menu44','Пойти в кафе','cafe'],['phone','История звёзд','star']]:[['enroll44','Подключить игровую карту','check']],cardArt44(true)+link44('https://smart.azsirbis.ru/about','Правила настоящей программы'))
}
function walletAction(a){
if(a==='tryPay44'||a==='goFuel44'){
const next=a==='tryPay44'?'payFromCar44':'fuel';
if(!road&&['auto','station'].includes(place)&&!isGas(currentStation()))act(place==='auto'&&a==='goFuel44'?'terminal':next);
else if(!road&&place==='station'&&isGas(currentStation())){visiting.push([place,p.x,p.y,inCar,st.station]);locationSet('station',681,607,true,'');act(next)}
else go44('station',next)
}
else if(a==='payFromCar44'&&['station','auto'].includes(place)&&!road){
if(isGas(currentStation())){locationSet('station',681,607,true,'')}
if(place==='station'){inCar=true;p.x=681;p.walk=false;target=null;hud(true)}
amount44(true)
}
else if(a==='smart44')smartCard44();
else if(a==='enroll44'){st.loyal=true;save();smartCard44()}
else if(a==='limitMenu')limits44();
else if(a==='report44'||a==='logs44')log44(a==='report44');
else if(a.startsWith('setLimit44-')&&['limits44','pumpLimit44'].includes(dialogKey)){
const n=Number(a.split('-')[1]);if(![20,40,60].includes(n))return true;
const on=dialogKey==='pumpLimit44';st.cardLimit=n;award('corpIssued','Карта автопарка',5);save();
if(on)confirm44('corp44');else openPanel('issued44','Юрлицо · Автопарк','Лимит установлен','Теперь можно получить до '+n+' литров за одну заправку. У колонки выбери «Топливная карта».',[['goFuel44','На заправку','fuel'],['report44','Отчёт компании','book'],['close','Вернуться к прогулке','back']],cardArt44(false))
}
else if(a==='methodMenu44')methodsMenu44();
else if(a==='pay44'&&dialogKey==='payment44')verifyPay44();
else if(a==='notOwn44'&&dialogKey==='verify44')verifyPay44(true);
else if(a==='verifyRight44'&&dialogKey==='verify44')confirm44('pay44');
else if((a==='corp44'||a==='bank44')&&dialogKey==='payment44')confirm44(a);
else if(a==='accept44')tankFill44();
else if(a==='manager44')talk(cardsAddress,'Управляешь автопарком?','Выпусти виртуальную карту, выбери лимит и отправляйся на заправку. В отчёте увидишь, где и сколько топлива получил водитель.',[['limitMenu','Карта и лимит','card44'],['report44','Отчёт компании','book'],['detail-cards','Карта осталась в офисе','car']],'clerk');
else if(a==='recruit44')talk(teamAddress,'Чем хочешь заняться?','Помогу выбрать смену. Можно поработать с гостями, отправить груз или проверить топливо в лаборатории.',[['roles44','Выбрать профессию','talk'],['nav44-team','О компании','book']]);
else if(a==='roles44')openPanel('roles44',teamAddress,'Попробуй профессию','Выбери игровую смену. Актуальные вакансии — по ссылке на сайте.',[['operator44','Кафе · Познакомиться с оператором','cafe'],['trip-oil','Лаборант · Сверить партию','flask44'],['trip-hub','Кладовщик · Собрать заказ','box'],['trip-sto','Механик · Принять тягач','wheel']],link44('/vacancies','Открытые вакансии IRBIS'));
else if(a==='team44')openPanel('team44','Главный офис · Казань','Команда IRBIS','Оператор встречает гостей, диспетчер распределяет топливо, а водитель доставляет его на АЗС. Попробуй себя в одной из ролей.',[['roles44','Игровая смена','talk'],['nav44-team','Компания и контакты','book'],['nav44-green','Социальные проекты','leaf44']]);
else if(a==='quiz44'||a==='quizAgain44'||a==='concept')openPanel('quiz44','Марка топлива','Что написано на лючке?',a==='quizAgain44'?'Нужна марка, указанная для этой машины. На наклейке написано «АИ-95».':'На лючке бирюзовой машины наклейка «АИ-95». Какую кнопку нажмёшь на терминале?',[['quizAgain44','АИ-92'],['quizOK44','АИ-95'],['quizAgain44','ДТ']],'<div class="lid44">IRBIS <strong>АИ-95</strong></div>');
else if(a==='quizOK44'){award('quiz44','Выбор марки топлива');openPanel('quizDone44','IRBIS XPRESS','Верно, АИ-95','Оформи заказ и выбери способ оплаты.',[(place==='auto'&&!road)?['walk-terminal','К терминалу','fuel']:['trip-auto','На автоматическую АЗС','fuel'],['nav44-driver','Для водителей','car']])}
else return false;
return true
}
;
'use strict';
const $=id=>document.getElementById(id),canvas=$('scene'),ctx=canvas.getContext('2d',{alpha:false}),dialog=$('dialog');
const art={},cache=new Map(),W=1560,H=820,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),mix=(a,b,t)=>a+(b-a)*t,smooth=n=>(n=clamp(n,0,1),n*n*(3-2*n));
const icons={
direction44:'M3 12h18m-8-8 8 8-8 8',
anchor44:'M12 7a3 3 0 1 0 0-6 3 3 0 1 0 0 6M12 7v15M7 10h10M2 14c1 10 19 10 20 0M2 17v-4l4 2m16 2v-4l-4 2',
card44:'M3 5h18a1 1 0 0 1 1 1v12H2V6zM2 9h20M6 14h5',
flask44:'M9 3h6M10 3v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',
leaf44:'M4 19C-1 5 10 4 21 3c1 13-5 20-17 16zM2 22 15 9',
skyline:'M2 21h20M4 21V9h5v12M9 21V4l6-2v19M15 9h5v12M12 7v1M12 11v1M12 15v1M6 12v1M18 12v1M18 16v1',
map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17 M15 5v17',
pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1114 0z M15 10a3 3 0 11-6 0 3 3 0 016 0',
back:'M9 5l-6 6 6 6M4 11h10q7 0 7 6v2',
phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 19h2M9 9l2 2 4-4',
car:'M3 12l3-6h12l3 6v6H3z M3 12h18 M6 18v2M18 18v2M6 15h1M17 15h1',
settings:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0M18 17a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0',
fuel:'M3 21h12m-10 0V4q0-1 1-1h7v18M5 10h8m0 3h2q2 0 2 2v2a2 2 0 004 0V8l-4-4m2 3v3h2',
cafe:'M3 9h14v5a7 7 0 01-7 7 7 7 0 01-7-7zM17 10h2a3 3 0 010 6h-2M6 5V3m4 2V2m4 3V3',
talk:'M3 4h18v13H10l-6 4v-4H3zM7 9h10m-10 4h6',
box:'M3 7l9-5 9 5v11l-9 4-9-4zM3 7l9 5 9-5M12 12v10m-5-17l10 5',
shop:'M4 10v11h16V10M2 9l3-6h14l3 6q-3 5-7 1-3 4-6 0-4 4-7-1M9 21v-6h5v6',
wheel:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 7v10M7 12h10',
check:'M4 12l5 5L20 6', close:'M6 6l12 12M18 6L6 18',
star:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',
camera:'M9 4h6l2 3h5v13H2V7h5zM16 13a4 4 0 11-8 0 4 4 0 018 0',
book:'M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1zM12 6v15'
};
const icon=k=>k?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>':'';
const button=(key,title,i='',cls='')=>'<button data-go="'+key+'" class="'+cls+'">'+icon(i)+title+'</button>';
const shopNames={dog:'Французский хот-дог',danish:'Датский хот-дог',coffee:'Латте',pastry:'Миндальный круассан',combo:'Круассан и капучино',cheese:'Сырники',goods:'Щётка для снега',snail:'Улитка',pancake:'Блинчики с ветчиной и сыром',sweet:'Блинчики со сгущёнкой',porridge:'Рисовая каша',classic:'Французские круассаны',three:'Три круассана на выбор',fill:'Круассан с начинкой'};
const sets=['snail','fill','three','classic','pancake','sweet','porridge','cheese'];
const places={
station:['АЗС ИРБИС','Заправиться и зайти в кафе',stationPaint],
factory:['Шеф Крусон','Собрать заказ с пекарем',factoryPaint],
hub:['РЦ на М-7','Принять груз и собрать заказ',(c,a)=>warehousePaint(c,a,false)],
chelny:['База в Челнах','Доставить товары на склад',(c,a)=>warehousePaint(c,a,true)],
oil:['Нефтебаза','Сменить форму и загрузить цистерну',oilPaint],
auto:['Автоматическая АЗС','Попробовать терминал',autoPaint],
tyre:['IRBIS Tyres','Поменять колесо',(c,a)=>servicePaint(c,a,false)],
sto:['Грузовая СТО','Обслужить тягач',(c,a)=>servicePaint(c,a,true)],
park:['Парк-отель','Прогуляться и поужинать',resortPaint],
port:['Волга','Заглянуть на причал летом',portPaint],
cards:['Топливные карты','Кариева, 10 · офис 1007',cardsPaint],
hr:['Офис HR','Аделя Кутуя, 86В · Казань',hrPaint],
cafe:['Кафе и маркет','Познакомиться с оператором',cafePaint],
room:['Отель и «Юмарт»','Осмотреть зал',roomPaint],
road:['В пути','',roadPaint],layer:['','',roadLayer]
};
const travelKeys=Object.keys(places).slice(0,12),zones={cafe:'station',room:'park'};
const stops={
cards:[['car','Выйти',160,350,'car'],['limitMenu','Лимиты',520,350,'card44'],['manager44','Менеджер',885,350,'talk'],['report44','Отчёт',1220,350,'book']],
hr:[['car','Выйти',160,350,'car'],['roles44','Вакансии',520,350,'book'],['recruit44','Поговорить с HR',885,350,'talk'],['team44','Команда',1220,350,'star']],
station:[['fuel','Заправиться',485,330,'fuel'],['car','Машина',681,393,'car'],['enter','В кафе',1125,347,'cafe'],['fleet','О сети',1410,400,'book']],
cafe:[['exit','На улицу',135,327,'back'],['goods','Маркет',331,382,'shop'],['display','Витрина',603,304,'star'],['speak','Оператор',886,312,'talk'],['menu','Меню',1144,323,'book'],['table','Столик',1392,368,'cafe']],
oil:[['car','Машина',154,380,'car'],['suit','Раздевалка',360,310,'star'],['lab','Лаборатория',780,323,'book'],['load','Бензовоз',1215,291,'fuel']],
factory:[['car','Машина',155,393,'car'],['recipe','Выпечка',414,307,'book'],['pack','Пекарь',881,298,'talk'],['van','Фургон',1275,307,'box']],
hub:[['car','Машина',146,354,'car'],['sort','Отбор',409,328,'box'],['receive','Кладовщик',816,316,'talk'],['freight','Отгрузка',1220,305,'car']],
chelny:[['car','Машина',144,358,'car'],['sort','Стеллажи',410,328,'box'],['receive','Приёмка',816,310,'talk'],['freight','Транспорт',1220,290,'car']],
tyre:[['car','Выехать',140,363,'car'],['consult','Приёмка',400,324,'talk'],['tire','Колесо',864,316,'wheel'],['balance','Балансировка',1280,325,'wheel']],
sto:[['car','Выехать',144,353,'car'],['consult','Мастер',400,326,'talk'],['tire','Тягач',865,253,'wheel'],['balance','Осмотр',1290,319,'book']],
park:[['car','Машина',163,328,'car'],['tree','Парк',425,393,'star'],['into','В отель',845,331,'shop'],['yum','Юмарт',1240,341,'cafe']],
room:[['out','В парк',132,295,'back'],['reception','Ресепшен',440,315,'talk'],['view','У окна',856,327,'camera'],['dinner','Ресторан',1210,295,'cafe']],
port:[['car','Выехать',152,352,'car'],['ship','«Ирбис-1»',482,282,'camera'],['captain','Капитан',832,358,'talk'],['supply','Бункеровка',1220,291,'fuel']],
auto:[['car','Машина',181,339,'car'],['terminal','Терминал',644,296,'fuel'],['concept','Подобрать топливо',1181,309,'book']]
};
const legacyKey='irbis.world.walk.4',stateKey=legacyKey+'.v43';
let saved={},volatileSave=false,lastSaved=null,storageConflict=false;
try{
lastSaved=localStorage.getItem(stateKey);
const raw=lastSaved??localStorage.getItem(legacyKey);
if(raw!==null)saved=JSON.parse(raw);
if(lastSaved===null&&saved?.bag==='goods'){
saved.previousGoods=true; saved.bag='';
}
}catch{
volatileSave=true;
if(lastSaved!==null){
try{localStorage.setItem(stateKey+'.unreadable',lastSaved)}catch{storageConflict=true}
}
}
const record=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
if(!record(saved))saved={};
for(const key of ['postcards','toured','visits','stamp']){
if(!record(saved[key]))saved[key]={};
if(key==='stamp')for(const name in saved.stamp)if(typeof saved.stamp[name]!=='string'||/[<>]/.test(saved.stamp[name]))saved.stamp[name]='Открытие в игре'
}
saved.history=(Array.isArray(saved.history)?saved.history:[]).filter(r=>Array.isArray(r)&&typeof r[0]==='string'&&!/[<>]/.test(r[0])&&Number.isSafeInteger(r[1]));
if(!Number.isSafeInteger(saved.bonuses)||saved.bonuses<0)saved.bonuses=Math.max(0,saved.history.reduce((s,r)=>s+r[1],0));
if(![1,2,4].includes(saved.speed))saved.speed=2;
if(!Number.isFinite(saved.filled)||saved.filled<0||saved.filled>60)saved.filled=0;
if(saved.food&&!Object.hasOwn(kitchen,saved.food))saved.food='';
const st={bonuses:0,stamp:{},visits:{},filled:0,sound:false,low:false,speed:2,loyal:false,food:'',bag:'',load:'',oiled:0,packed:0,sort:0,tyre:0,sto:0,suit:false,lit:false,history:[],station:'',toured:{},postcards:{},...saved};
if(!record(st.seen44))st.seen44={};
if(typeof st.still!=='boolean')st.still=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!BRANCH.has(st.station))st.station='';restoreWallet44();
let place='station',t=0,sceneTime=0,cam=780,scale=1,ox=0,oy=0,w=0,h=0,ratio=1,F=0,locked=false,backdrop,shake=0,prev=0,focusX=null,road=null,job=null,btnSig='',dialogKey='',lastHint,panId=null;
let inCar=true,paused=false,ready=false,near='',manual=false,pending='',visiting=[],firstDrive=true;
let p={x:690,y:609,dir:1,walk:false,phase:0},target=null;
let localPump=false;
const keys=new Set();let joy={x:0,y:0};
const snd=new Audio('media/motor.mp3'),bite=new Audio('media/crunch.mp3');snd.loop=true;snd.volume=.17;bite.volume=.5;
function audio(){if(road&&road.auto&&!paused&&!document.hidden&&st.sound){snd.play().catch(()=>{})}else snd.pause()}
function save(){
const warn=$('storageWarning');
try{
if(localStorage.getItem(stateKey)!==lastSaved)storageConflict=true;
if(storageConflict)throw Error('save changed');
const next=JSON.stringify(st);
if(next!==lastSaved){localStorage.setItem(stateKey,next);lastSaved=next}
volatileSave=false
}catch{volatileSave=true}
if(warn){
warn.hidden=!volatileSave;
if(storageConflict)warn.textContent='Сохранение изменилось. Обнови страницу, чтобы продолжить с последней записи.'
}
}
function hint(text,ms=3300){const e=$('hint');clearTimeout(lastHint);e.textContent=text;e.hidden=!text;if(text)lastHint=setTimeout(()=>e.hidden=true,ms)}
function award(key,name,n=5){
if(!st.stamp[key]){st.stamp[key]=name;st.bonuses+=n;st.history.unshift([name,n]);phoneUpdate();save();hint(name+'   +'+n+' ★');return true}
return false
}
function phoneUpdate(){$('phone').innerHTML=icon('phone')+'<b>'+st.bonuses+'</b> ★'}
function resize(){
w=innerWidth;h=innerHeight;ratio=Math.min(devicePixelRatio||1,st.low?1:1.75,Math.sqrt((st.low?580000:1300000)/(w*h)));
canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
camera(0,true)
}
function camera(dt,init=false){
let z=job?.zoom?1+(job.zoom-1)*smooth(job.f*5)*smooth((1-job.f)*6):1;
const base=Math.max(w/W,h/H);
scale=base*z;
const front=place==='station'&&(inCar||!p.walk&&p.x>=636&&p.x<=692);
const mid=road?(st.still?600:515+road.progress*160):(focusX??(front?Math.min(644,481+w/(2*scale)-45/scale):p.x));
const aim=clamp(mid,w/(2*scale),W-w/(2*scale));
cam=init||road?aim:mix(cam,aim,1-Math.exp(-dt*8));
ox=clamp(w/2-cam*scale,w-W*scale,0);
oy=clamp(h*(job?.cy||.70)-(job?.fy||560)*scale,h-H*scale,0);
if(!job&&w/h>2.05)oy=clamp(h*.67-540*scale,h-H*scale,0)
}
function background(name){
const short=name==='station'||name==='auto',s=short?currentStation():null,key=name+(s?'/'+s.id:'');
if(cache.has(key))return cache.get(key);
const b=document.createElement('canvas');b.width=W;b.height=H;
places[name][2](b.getContext('2d'),art,s);cache.set(key,b);
if(cache.size>3)cache.delete(cache.keys().next().value);
return b
}
function release(){joy.x=joy.y=0;keys.clear();$('stick').firstChild.style.transform='';panId=null}
function endDialog(){
if(dialog.open)dialog.close();dialogKey='';paused=false;release();prev=performance.now();audio()
}
function locationSet(id,x,y=605,riding=false,stationId=st.station){
st.station=BRANCH.has(stationId)?stationId:'';
endDialog();place=id;road=job=target=null;focusX=null;p={x,y,dir:1,walk:false,phase:0};pending='';inCar=riding;sceneTime=0;
if(id==='cafe')shelfTab='pick';
const s=currentStation();if(s)st.toured[s.id]=true;
stops.station[0][1]=isGas(s)?'Газовая колонка':'Заправиться';
stops.station[2][1]=isGas(s)?'О станции':'В кафе';
backdrop=background(id);hint('');st.visits[id]=true;save();audio();
$('wheel').hidden=true;$('place').innerHTML=icon('pin')+(s&&id!=='cafe'?localName(s.city):places[id][0]);
$('marks').innerHTML=stops[id].map(([k,label,,yr,i])=>button('walk-'+k,label,i,'mark')).join('');
btnSig='';camera(0,true);hud(true);
}
function face(){return place==='oil'&&st.suit?'oil':'guest'}
function openPanel(key,tag,title,message,opts=[],extra='',mode=''){
paused=true;release();audio();dialogKey=key;dialog.className=mode;dialog.innerHTML=(volatileSave?'<div class="saveMsg" role="status">'+$('storageWarning').textContent+'</div>':'')+'<div class="panel"><div class="row"><span class="tag">'+tag+'</span>'+(key==='intro'?'':button('back','Назад','back','undo44'))+'<button aria-label="Закрыть" class="close" data-go="close">'+icon('close')+'</button></div><h2 id="headline">'+title+'</h2>'+(message?'<p>'+message+'</p>':'')+extra+'<div class="choices">'+opts.map(([k,a,i],n)=>button(k,a,i,n?'':'gold')).join('')+'</div></div>';
if(!dialog.open)dialog.showModal();dialog.scrollTop=0;hint('');
}
function portrait(role){
const a=dialog.querySelector('.portrait');if(!a)return;
const c=a.getContext('2d');c.scale(2.15,2.15);drawPerson(c,art,role,39,119,1,1,'wave')
}
function talk(tag,title,msg,opts,role='cashier'){
openPanel('talk',tag,title,'<canvas class="portrait" width="168" height="188"></canvas>'+msg,opts);portrait(role)
}
function photo(id,title,msg,opts=[['close','Продолжить прогулку','check']],tag='ИРБИС · Изнутри'){
openPanel('photo',tag,title,'',opts,'<img alt="'+title+'" class="picture" src="media/'+id+'.webp"><p>'+msg+'</p>')
}
const validMeal=k=>Object.hasOwn(kitchen,k);
const storePictures={
water:'<path d="M34 9h12v10l8 12v28q0 5-5 5H31q-5 0-5-5V31l8-12z" fill="#b9e9fa" stroke="#326781" stroke-width="2"/><path d="M26 32h28v19H26z" fill="#2b83c3"/><path d="M27 45l7-5 8 4 12-6v10H27z" fill="#8bdacf"/><rect x="31" y="5" width="18" height="9" rx="2" fill="#185cac"/><path d="M30 26v30" stroke="#fff" stroke-width="3" opacity=".6"/>',
fir:'<path d="M40 19C19 0 60 0 40 19" stroke="#63746e" stroke-width="2.5" fill="none"/><path d="M40 12L27 30h6L20 45h8L16 56h19v7h10v-7h19L52 45h8L47 30h6z" fill="#04765e"/><path d="M40 12L27 30h6L20 45h8L16 56h24" fill="#21b898"/><path d="M24 44h32" stroke="#e3f3b9" stroke-width="5"/>',
brush:'<g transform="rotate(-37 40 36)"><rect x="32" y="33" width="47" height="5" rx="2" fill="#425a7a"/><rect x="54" y="30" width="26" height="11" rx="5" fill="#d9193b"/><path d="M0 20h37v16H0z" fill="#6bcbbb"/><path d="M4 20v10m6-10v10m6-10v10m6-10v10m6-10v10m6-10v10" stroke="#268c91" stroke-width="2"/><rect x="-2" y="32" width="43" height="8" rx="3" fill="#d3193e"/></g>'
};
function storeProp(id){return '<svg class="prop" viewBox="0 0 80 70" aria-hidden="true">'+storePictures[id]+'</svg>'}
function winterStart(){
const here=currentStation(),opts=[];
if(st.load)opts.push(['resumeFreight','Продолжить рейс','car']);
if(st.food)opts.push(['eat',isDrink(st.food)?'Допить напиток':'Закончить перекус','cafe']);
if(!st.food&&!isGas(here)&&!isSelf(here))opts.push(['visitCafe','Зайти в кафе','cafe']);
opts.splice((st.food?1:0)+(st.load?1:0),0,['map','Куда поедем?','map']);opts.push(['cities','Города и АЗС','skyline']);
if(!isGas(here)&&!isSelf(here))opts.push(st.bag==='goods'?['bag',st.glassClear?'К машине':'Очистить стекло','car']:['visitMarket','В маркет за щёткой','shop']);
opts.push(['close','Свободная прогулка','pin']);
const intro='<img class="landscape" alt="IRBIS WORLD. Зимние маршруты" src="cover.jpg" fetchpriority="high">';
const phrase=st.load?'Груз уже в машине. Продолжи рейс или сделай остановку.':st.food?labelOrder(st.food)+' уже у тебя.':here?localName(here.city)+' · '+here.name:'Выбери дело на сегодня или отправляйся в путь. На карте 28 городских направлений.';
openPanel('intro','IRBIS WORLD  /  4.4','Зимняя остановка','',opts,intro+'<p class="startLine">'+phrase+'</p>','welcome')
}
function visitShop(market){
if(!['station','cafe'].includes(place)||isGas(currentStation())||isSelf(currentStation()))return mapView();
if(place!=='cafe')locationSet('cafe',market?331:1060,590);
drawWorld();market?showShelf():menu()
}
function showShelf(wrong=''){
if(st.bag==='goods')return carBag();
const msg=wrong==='water'?'Вода пригодится в дороге. Чем смахнуть снег?':wrong==='fir'?'В салоне будет приятно пахнуть. А что поможет очистить стекло?':'Машина на стоянке. Стекло занесло снегом. Что возьмёшь с собой?';
const choice=(id,word,go)=>'<button data-go="'+go+'">'+storeProp(id)+'<span>'+word+'</span></button>';
const grid='<div class="rack">'+choice('water','Вода','tryWater')+choice('brush','Щётка для снега','choose-goods')+choice('fir','Ароматизатор','tryFir')+'</div>';
openPanel('shelf','Маркет  /  1 из 3','Снег на стекле','',[['menu','Заглянуть в кафе','cafe'],['close','К прогулке','back']],'<canvas class="look shelf" id="marketArt" width="834" height="390" aria-label="Игровой маркет"></canvas>'+'<p role="status">'+msg+'</p>'+grid+'<small>Предметы в задании игровые. На кассе можно изменить выбор.</small>','winter')
const market=$('marketArt');if(market?.getContext)market.getContext('2d').drawImage(background('cafe'),225,285,278,130,0,0,834,390)
}
function winterGlass(clear){
let flecks='';for(let n=1;n<43;n++)flecks+='<circle cx="'+(5+((n*53)%345))+'" cy="'+(6+((n*43)%123))+'" r="'+(n%3*.6+.7)+'" fill="#e4f6ff"/>';
return '<div class="glass"><svg class="winterView" role="img" aria-label="'+(clear?'Стекло очищено':'Заснеженное стекло')+'" viewBox="0 0 360 158"><defs><linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#172d55"/><stop offset="1" stop-color="#e2a097"/></linearGradient><clipPath id="ws"><path d="M16 127L45 25Q47 16 64 16H296Q312 16 315 25L344 127Z"/></clipPath></defs><rect width="360" height="158" fill="#122437"/><g clip-path="url(#ws)"><rect width="360" height="133" fill="url(#winSky)"/><path d="M0 110Q80 84 150 109T360 91V150H0" fill="#bed7f3"/><path d="M-8 138L116 105H250L383 138" fill="#657d9e"/><g fill="#29395c">'+[58,103,278,310].map((x,i)=>'<path transform="translate('+x+' '+(49+i%2*13)+')" d="M0 0l-24 52h48Z"/><path transform="translate('+x+' '+(39+i%2*13)+')" d="M0 0l-19 44L0 36l19 8Z" fill="#e0effa"/>').join('')+'</g><rect x="124" y="67" width="108" height="37" fill="#273756"/><rect x="132" y="79" width="91" height="22" fill="#ffcc71"/><path stroke="#644733" stroke-width="3" d="M158 78v23m23-23v23m22-23v23"/><rect x="111" y="47" width="132" height="26" rx="3" fill="#142332"/><path d="M110 50h42m54 0h38" stroke="#9fdc28" stroke-width="6"/><text x="179" y="65" text-anchor="middle" font-family="sans-serif" font-weight="bold" fill="white" font-size="13">IRBIS</text>'+flecks+'<g class="snowcoat '+(clear?'cleaned':'')+'"><path fill="#cbe5fa" d="M0 4H360V130H0Z"/><path fill="#eff8ff" d="M0 37Q36 68 82 42T174 51T250 48T365 52V135H0Z"/><path d="M8 80Q87 33 154 78T313 80T410 90V137H0" fill="#dbeefc"/></g></g><rect y="129" width="360" height="29" fill="#0c182f"/><path d="M53 165A51 51 0 0 1 154 165" fill="none" stroke="#425779" stroke-width="10"/><path d="M217 138h79" stroke="#65708b" stroke-width="3"/></svg></div>'
}
function carBag(){
if(st.bag!=='goods')return showShelf();
const clear=!!st.glassClear;
const foodChoice=st.food?[['eat','Закончить перекус','cafe']]:['station','cafe'].includes(place)&&!isGas(currentStation())?[['visitCafe','Вернуться за перекусом','cafe']]:[];
openPanel('bag',(clear?'Маркет  /  3 из 3':'Маркет  /  2 из 3')+'   ·   '+st.bonuses+' ★',clear?'Можно ехать!':'Щётка в машине','',clear?[['trip-hub','Откуда привозят товары?','box'],...foodChoice,['map','Выбрать маршрут','map'],['close','Закрыть']]:[['clearGlass','Смахнуть снег','check'],['close','Сделать позже','back']],winterGlass(clear)+'<p class="pitch">'+(clear?'Стекло чистое. Щётка осталась в машине до следующего снегопада.':'Машина припаркована. Смахни снег, чтобы снова видеть дорогу.')+'</p>','winter')
}
function checkout(key){
const desc=key==='goods'?'К машине после выдачи':kitchen[key][1];
const image=key==='goods'?storeProp('brush'):mealTile(key);
const bonus=st.stamp['sale-'+key]?0:10;
let opts=[[st.loyal?'paybonus':'paylink',st.loyal?'Забрать с картой  ·  +'+bonus+' ★':'Открыть игровую карту','phone']];
if(st.loyal&&key==='coffee'&&st.bonuses>=10)opts.push(['redeem','Списать 10 ★  ·  останется '+(st.bonuses-10)+' ★','star']);
opts.push(['pay','Забрать без карты  ·  +0 ★','check'],[key==='goods'?'goods':'menu','Изменить выбор','back']);
openPanel('pay','Оператор  /  Проверка заказа','Всё верно?','',opts,'<div class="ticket">'+image+'<div><strong>'+labelOrder(key)+'</strong><small>'+desc+'</small></div></div><p class="pitch">'+(st.loyal?'На карте '+st.bonuses+' ★. ':'')+(bonus?'Первый заказ каждого вида с картой даёт 10 игровых звёзд.':'За этот вид заказа звёзды уже получены.')+'</p>','winter');fillTrays()
}
function phone(){
const log=st.history.slice(0,5).map(([m,n])=>'<div class="row txn"><span>'+m+'</span><strong>'+(n<0?'':'+')+n+' ★</strong></div>').join('');
openPanel('phone','IRBIS WORLD · Телефон','Мой ИРБИС','',[...(!road&&st.bag==='goods'?[['bag','В машине · Щётка для снега','car']]:[]),[st.loyal?'qr':'loyal',st.loyal?'Как начисляются звёзды':'Подключить SMART в игре','phone'],['album','Зимние открытки · '+cardCount()+'/'+allCards.length,'camera'],['journal','Мои открытия','star'],...(st.loyal?[['smart44','Карта SMART','star']]:[]),['tryPay44','IRBIS Pay · Заправка','phone'],['limitMenu','Топливные карты · Юрлицо','card44'],['logs44','Чеки за топливо','book'],['map','Направления бизнеса','map']],'<div class="balance">Игровые бонусы<strong>'+st.bonuses+' ★</strong></div>'+log+'<p class="note">Звёзды остаются в этой игре. На настоящий счёт они не поступают.</p>','phoneMode')
}
function journal(){
openPanel('journal','Путешествие','Мои открытия','Ты побывал в '+travelKeys.filter(k=>st.visits[k]).length+' из '+travelKeys.length+' мест. Загляни туда, где ещё не был.',[['map','Открыть карту','map']],'<div class="list">'+(Object.values(st.stamp).map(s=>'<div>'+icon('check')+s+'</div>').join('')||'Начни с колонки у бирюзовой машины.')+'</div>')
}
function pay(k){
if(st.food&&k!=='goods')return openPanel('hands','Твой заказ','Руки заняты','Сначала попробуй то, что уже у тебя в руках.',[['eat','Попробовать','cafe'],['close','Вернуться']]);
pending=k;
checkout(k)
}
function operator(){
if(st.food)return talk('Оператор · '+(currentStation()?.name||'Кафе IRBIS'),'Приятного аппетита!','Можно расположиться у окна. Кстати, знаете, откуда у нас выпечка?', [['story','Расскажите про круассаны'],['walk-table','Пойду к окну','cafe']]);
talk('Оператор · '+(currentStation()?.name||'Кафе IRBIS'),'Добрый вечер!',(localPump?'Вижу вторую колонку. ':'')+'С мороза хочется горячего? Могу предложить фирменный хот-дог или миндальный круассан с капучино.',[['menu','Посмотреть меню','book'],['choose-danish','Датский хот-дог','cafe'],['choose-dog','Французский хот-дог','cafe'],['chat','А как у вас проходит смена?','talk'],['story','Откуда у вас выпечка?','box']])
}
function cargoName(){return ({pastry:'выпечка для кафе',rc:'товары для базы в Челнах',tank:'топливо для АЗС'})[st.load]||''}
const more={
routes:['По дорогам и Волге','Четыре истории из первого путешествия. Две начинаются на нефтебазах. Третья ведёт на Волгу, а в четвёртой нужно успеть доставить топливо в Алабугу.','oil'],
xpress:['IRBIS XPRESS','Колонка и терминал работают без кассира. Проверь марку на лючке машины, выбери объём и оплати заправку любым из трёх игровых способов.','auto'],
stores:['Хранение на складе','У клиента есть товар, но нет свободного места для него. Он передаёт товар на хранение. Найди нужную коробку на стеллаже и проверь маркировку перед выдачей.','hub'],
fleet:['Сеть АЗС','В обычной смене встречаются заправщик, оператор, водитель бензовоза и поставщик еды. Посмотри, как отличаются станция с магазином и автоматическая АЗС.','auto'],
methane:['Метановая станция','На 847-м километре М-7 есть станция для транспорта на сжатом природном газе. На колонке его обозначают «КПГ». Метановая станция и автоматическая АЗС — разные форматы.','auto'],
small:['Малая доставка','Экскаватор работает на стройке. Чтобы технику не пришлось снимать с объекта, небольшую партию дизеля привозит топливозаправщик.','oil'],
wholesale:['Оптовые поставки','В 10:20 стало ясно, что бензовоз прибудет в Алабугу между 11:30 и 12:00. На площадке ждут к 11:00 и принимают до 11:15. Что сделать логисту?','oil'],
cards:['Топливные карты','Пластиковая карта осталась у диспетчера. Как водитель сможет заправиться в дороге со смартфона?','station'],
partner:['Франчайзинг','Когда предприниматель открывает станцию под брендом ИРБИС, к новому оформлению добавляются обучение команды и стандарты обслуживания.','station'],
ship:['Речной флот','«Ирбис-1» доставляет топливо на воде. Во время навигации у разных судов совпадает время стоянки, чтобы пополнить запас в рейсе.','port'],
centre:['Центр грузовых перевозок','Есть машина, водитель и адрес приёмки. В РЦ оформляют заказ, а перевозчик доставляет его до получателя. В игре можно довезти коробку с автотоварами из РЦ на М-7 до базы в Челнах.','hub'],
quality:['Лаборатория и хранение','В пробе важен номер конкретной партии. На нефтебазе можно побывать в роли сотрудника, сверить номер на этикетке и открыть путь к бензовозу.','oil']
};
function business(){openPanel('business','Изнутри','Истории IRBIS','',Object.entries(more).map(([k,v])=>['detail-'+k,v[0],'book']).concat([['map','Карта мира','map']]))}
function detail(k){
const [title,msg,id]=more[k],choices=k==='routes'?[['route-tura','Новая Тура · от нефтебазы до колонки'],['route-sok','Сокуры · смена водителя'],['trip-port','Волга · встреча на воде'],['detail-wholesale','Алабуга · время приёмки']]:k==='fleet'?[['cities','Посмотреть все станции','pin'],['trip-station','На АЗС','car']]:k==='xpress'?[['drive-x9','На Аделя Кутуя, 160Б','car'],['trip-auto','Попробовать терминал','fuel']]:k==='methane'?[['drive-p18','На 847-й км М-7','car'],['map','Выбрать место','map']]:k==='wholesale'?[['timeok','Обсудить с клиентом новое окно'],['wrongtime','Дождаться прибытия машины']]:k==='cards'?[['virt','Предложить виртуальную карту'],['wrongcard','Оставить пластик в офисе']]:[['trip-'+id,places[id][0],'map']];
openPanel('info','ИРБИС · Изнутри',title,msg,choices.concat([['business','Другие истории','book'],['map','Все направления','map']]))
}
function options(){
openPanel('settings','IRBIS WORLD · 4.4','Настройки','',[
['still44','Фон в поездке · '+(st.still?'без движения':'панорама'),'car'],
['light','Лёгкая графика · '+(st.low?'включена':'выключена'),'settings'],
['sound','Звук мотора и хруст · '+(st.sound?'вкл.':'выкл.'),'cafe'],
...(!road&&place==='station'&&!isGas(currentStation())?[['winter','Зимняя остановка','shop']]:[]),['guide','Как играть','book'],['journal','Мои открытия','star'],['restart','Сначала','back']])
}
function guide(){openPanel('guide','IRBIS WORLD','Ты в зимнем городе','Нажми «Куда поедем?» и выбери занятие или место. Стрелки по краям экрана ведут к соседним объектам. Под кнопкой «Назад» указан пункт возврата. В «Городах и АЗС» ищи улицу или выбери франшизу. В дороге нажимай на камеру, чтобы собирать открытки. На остановке выйди из машины и нажми на вывеску или предмет. Для свободной ходьбы есть джойстик, стрелки и WASD. Клавиша E выбирает действие рядом.',[['close','Играть','check'],['cities','Города и АЗС','pin'],['map','Выбрать место','map']],'<p class="note">Загляни в кафе, возьми заказ и найди столик у окна. Карту можно открыть в любой момент. Поездки короткие, планировки игровые. Звёзды, покупки и реплики сотрудников действуют только в игре. Прогресс сохраняется в этом браузере.</p>')}
const dispatchOrigin={pastry:'factory',rc:'hub',tank:'oil'};
const validBatch=n=>Number.isSafeInteger(n)&&n>0;
const freightState=st.logistics&&typeof st.logistics==='object'&&!Array.isArray(st.logistics)?st.logistics:{};
st.logistics=freightState;
if(!validBatch(freightState.seq))freightState.seq=0;
if(!Object.hasOwn(dispatchOrigin,st.load))st.load='';
const oldCargo=freightState.cargo;
if(!st.load)freightState.cargo=null;
else if(!validBatch(oldCargo?.id)||!(oldCargo.from===dispatchOrigin[st.load]||st.load==='pastry'&&oldCargo.from==='hub')){
freightState.cargo={id:++freightState.seq,from:dispatchOrigin[st.load]};
}
freightState.bread=[...new Set(Array.isArray(freightState.bread)?freightState.bread:[])].filter(n=>validBatch(n)&&n!==freightState.cargo?.id);
for(const n of freightState.bread)freightState.seq=Math.max(freightState.seq,n);
freightState.seq=Math.max(freightState.seq,freightState.cargo?.id||0);
function dispatchCargo(type,from,id=++freightState.seq){
st.load=type;freightState.cargo={id,from};
}
function returnCargo(){
const cargo=freightState.cargo;
if(!cargo||!st.load||freightState.pending)return;
if(st.load==='pastry'){
if(cargo.from==='hub')freightState.bread.unshift(cargo.id);
else st.packed=1;
}else if(st.load==='rc')st.sort=1;
else if(st.load==='tank')st.oiled=0;
st.load='';freightState.cargo=null;save();hint('Груз вернулся на склад')
}
function deliveryKind(id){
if(st.load==='tank'&&id==='station')return 'tank';
if(st.load==='rc'&&id==='chelny')return 'rc';
if(st.load==='pastry'&&(id==='station'||id==='hub'&&freightState.cargo?.from!=='hub'))return 'van';
return 'car'
}
function trip(id,stop=null,first=null,asDelivery=false,explore=false){
if(!travelKeys.includes(id))return;
endDialog();
if(!stop&&road?.dest===id&&!explore)return;
if(!stop&&place===id){if(road){const last=visiting.pop();if(last)locationSet(...last);else locationSet(id,p.x,p.y)}else if(inCar)act('leave');return}
if(!stop&&zones[place]===id){if(road)visiting.pop();locationSet(id,id==='park'?843:1118);return}
const kind=explore||stop&&!asDelivery?'car':deliveryKind(id);
if(!road)visiting.push([place,p.x,p.y,inCar,st.station]);
pending='';
if(visiting.length>25)visiting.shift();
road={dest:id,source:place,kind,progress:0,velocity:0,auto:true,x:0,...scenicPlan(id,stop,first)};
target=null;job=null;focusX=null;inCar=false;sceneTime=0;
backdrop=background('road');road.layer=background('layer');
$('marks').innerHTML='';$('place').innerHTML=icon('pin')+localName(road.city);hint('');btnSig='';audio();camera(0,true);hud(true)
}
function arrived(){
if(!road)return;
const {dest,kind,stop,after44}=road;localPump=false;
if(['station','auto'].includes(dest))st.station=stop?.id||'';
if(kind!=='car'){
freightState.pending={id:freightState.cargo.id,dest};
resumeDelivery();return
}
st.filled=Math.max(0,st.filled-2);
if(dest==='station'){locationSet(dest,688,615,true);if(after44){drawWorld();act(after44)}return}
const x={tyre:540,sto:550,auto:414,oil:311,park:408,factory:505,hub:394,chelny:417,port:452,cards:779,hr:779}[dest];
locationSet(dest,x);if(after44){drawWorld();act(after44)}else if(!stop)hint(places[dest][1])
}
function resumeDelivery(){
const transfer=freightState.pending;
if(!transfer)return false;
const {id,dest}=transfer,kind=deliveryKind(dest);
if(kind==='car'||!validBatch(id)||freightState.cargo?.id!==id){
delete freightState.pending;return false
}
const pos=dest==='station'?1080:815;
locationSet(dest,pos,590);
startJob('delivery',2.45,{kind,center:pos},()=>{
if(freightState.pending!==transfer||freightState.cargo?.id!==id)return;
if(dest==='hub')freightState.bread.push(id);
if(kind==='tank')st.oiled=0;
freightState.receipt={id,dest,from:freightState.cargo.from};
freightState.cargo=null;delete freightState.pending;st.load='';
award('delivered'+dest+kind,kind==='tank'?'Топливо принято':kind==='rc'?'Груз в Челнах':dest==='hub'?'Заказ в РЦ':'Выпечка в кафе',15)||hint('Доставка завершена');
if(dest==='station'&&kind==='van')talk('Приёмка · Игровой диалог','Спасибо, коробки у нас!','Готовая выпечка приехала замороженной. Хочешь попробовать миндальный круассан? На витрине уже есть порция к кофе.',[['walk-enter','Зайти в кафе','cafe'],['close','Остаться у машины']]);
});
return true
}
function startJob(type,duration,details,done){
endDialog();hint('');target=null;p.walk=false;job={type,duration,elapsed:0,f:0,...details,done};focusX=details.center??p.x;btnSig='';hud(true)
}
function finishJob(){if(!job)return;const fn=job.done;job=null;focusX=null;$('wheel').hidden=true;btnSig='';fn?.();save();hud(true)}
function walk(key){
const stop=stops[place]?.find(a=>a[0]===key);if(!stop)return;
if(inCar)unseat();
if(key!=='speak')pending='';
endDialog();hint('');
const x=({speak:982,pack:982,fuel:416,load:1010,tire:1043,freight:1020,van:986,receive:907,terminal:700,manager44:970,recruit44:970})[key]??stop[2];
target={x,y:key==='speak'||key==='pack'?548:590,key};
}
function unseat(){inCar=false;p.x=681;p.y=606;p.dir=-1;hint(isGas(currentStation())?'Здесь заправляют газом':'Выбери колонку или загляни в кафе');btnSig=''}
function deliverySet(kind){
if(st.load&&st.load!==kind)return openPanel('load','Логистика','Уже есть груз','В машине '+cargoName()+'. Сначала можно закончить эту доставку.',[['map','Выбрать место','map'],['cancelLoad','Вернуть груз на склад','box']]);
return false
}
function truckReady(){
let ids=st.load==='rc'?['chelny']:st.load==='pastry'&&freightState.cargo?.from!=='hub'?['station','hub']:['station'];
return openPanel('loaded','Водитель','Можно выезжать','В машине '+cargoName()+'. Куда везём?',ids.map(id=>['trip-'+id,places[id][0],'car']).concat([['map','Другие места','map'],['cancelLoad','Вернуть груз','box']]))
}
function fuelChoice(){return amount44()}
function receive(){
if(st.load)return truckReady();
if(place==='hub'&&freightState.bread.length)return talk('Кладовщик · Транзит-Ойл','Выпечка принята','Коробки пришли из Зеленодольска. Дальше продукты разъедутся по станциям. Возьмёшь партию для кафе?', [['rcBread','Загрузить выпечку','box'],['walk-sort','Собрать другой заказ']],'clerk');
talk('Транзит-Ойл · Склад',place==='hub'?'Заказ в Челны':'Грузовая база',place==='hub'?'В заказе автотовары. Найди на стеллаже коробку с маркировкой «Авто», и мы отправим её на базу в Челнах.':'Сюда поступают товары с других складов. Проверь маркировку, и мы передадим груз в зону хранения.',[['walk-sort','К стеллажам','box'],['detail-centre','Кто везёт грузы?','car']],'clerk')
}
function service(){
const big=place==='sto',flag=st[place];
if(!flag)return talk(big?'Мастер · Грузовая СТО':'Мастер · IRBIS Tyres','Пора сменить колесо',big?'На посту тягач. Для него нужен большой комплект. Выберешь колесо для передней оси?':'Кроссовер уже на посту. Найдём подходящее колесо и проверим его на станке.',[['fit-small','Легковое колесо','wheel'],['fit-big','Грузовое колесо','wheel']],'mechanic');
return openPanel('tyre','Сервис','Новое колесо на месте',big?'Мастер ждёт на осмотре.':'Дальше можно посмотреть балансировку.',[['walk-balance',big?'К мастеру':'К станку','wheel'],['repeatWheel','Поменять ещё раз']])
}
function back(){
if(dialog.open){
if(atlasBack())return;
if(dialogKey==='topic44')return mapView(section44,true);
if(['confirm44','pumpLimit44'].includes(dialogKey))return methodsMenu44();
if(dialogKey==='verify44')return order44?.viaPay?amount44(true):methodsMenu44();
if(dialogKey==='payment44')return amount44();
if(dialogKey==='riverBill')return riverQuest('riverBackPier');
if(dialogKey==='riverPier')return riverQuest('riverStart');
if(dialogKey==='labCompare')return labQuest('qualityStart');
if(dialogKey==='labTanks')return labQuest('labStart');
if(dialogKey==='quizDone44')return act('quiz44');
if(['labPapers','labResult','fieldEco','fieldSite','fieldNetwork','care44'].includes(dialogKey)&&row44&&entries44[section44]?.some(e=>e[0]===row44))return showEntry44(row44);
if(dialogKey==='smart44'||dialogKey==='log44')return phone();
if(dialogKey==='info'||dialogKey==='business')return mapView(section44,true);
if(dialogKey==='map'&&section44!=='biz')return mapView();
if(dialogKey==='map'&&fromIntro44)return winterStart();
if(dialogKey==='magnify')return gallery(tvScreen);
if(dialogKey==='tvGallery')return bistro(shelfTab);
if(dialogKey==='pay'&&pending!=='goods')return bistro(shelfTab)
}
if(dialog.open){pending='';return endDialog()}
if(job)return;
if(road){const last=visiting.pop()||['station',678,590];locationSet(...last);return}
if(target){target=null;pending='';p.walk=false;btnSig='';return}
if(place==='cafe')return act('exit');
if(place==='room')return act('out');
if(visiting.length){locationSet(...visiting.pop());return}
if(inCar)return winterStart();
if(place==='station'){inCar=true;p.x=682;btnSig='';return}
mapView()
}
function act(a){
if(!ready)return;
if(a==='close'){pending='';return endDialog()}
if(a==='back')return back();
if(!job&&!road){
if(place==='cafe'&&cafeAction(a))return;
if(a==='winter')return winterStart();
if(a==='visitCafe'||a==='visitMarket')return visitShop(a==='visitMarket');
if(a==='resumeFreight'&&st.load)return truckReady();
if(a==='tryWater'||a==='tryFir')return showShelf(a==='tryWater'?'water':'fir');
if(a==='bag'&&st.bag==='goods')return carBag();
if(a==='clearGlass'&&st.bag==='goods'){
if(!st.glassClear){st.glassClear=true;award('glass','Стекло очищено',3);save()}
return carBag()
}
}
if(job){if(a==='skip')finishJob();return}
if(navAction(a)||walletAction(a)||fieldQuest(a)||labQuest(a))return;
if(place==='port'&&!road&&riverQuest(a))return;
if(a.startsWith('drop-')||a.startsWith('tour-')){
const selected=BRANCH.get(a.slice(5));if(!selected)return;
const matches=st.load==='pastry'&&selected.id==='22'||st.load==='tank'&&['20','21'].includes(selected.id);
if(a.startsWith('drop-')&&!matches)return truckReady();
return trip(isSelf(selected)?'auto':'station',selected,null,a.startsWith('drop-'))
}
if(cityAction(a))return;
if(a==='options')return options();if(a==='guide')return guide();if(a==='sound'){st.sound=!st.sound;save();return options()}
if(a==='still44'){st.still=!st.still;save();return options()}
if(a==='light'){st.low=!st.low;resize();save();return options()}
if(a==='restart')return openPanel('reset','Новая прогулка','Начать заново?','Сбросятся звёзды и прогресс этой версии на этом устройстве. Сохранение версии 4.1 останется.',[['close','Продолжить игру'],['reset','Сбросить и начать сначала']]);
if(a==='reset'){try{if(localStorage.getItem(stateKey)===lastSaved)localStorage.setItem(stateKey,'{}')}catch{}location.reload();return}
if(a==='phone')return phone();if(a==='journal')return journal();
if(a==='map'){pending='';target=null;return mapView()}
if(a==='loyal'){st.loyal=true;save();return phone()}
if(a==='qr')return openPanel('phone','Мой ИРБИС','Карта подключена','При заказе выбери «Забрать с картой». Первый заказ каждого вида с картой даёт 10 игровых звёзд. Бонусы можно потратить на кофе в игре.',[['phone','Вернуться к карте','phone']],'','phoneMode')
if(a.startsWith('trip-'))return trip(a.slice(5));
if(a==='business')return business();
if(a==='route-tura'||a==='route-sok'){
const tu=a==='route-tura';
return openPanel('info','По дорогам и Волге · Сюжет',tu?'Новая Тура':'Сокуры',tu?'Из Зеленодольска в Новую Туру идёт бензовоз на АЗС № 49. Попробуй роль сотрудника нефтебазы. Переоденься, найди в журнале свою партию и передай груз водителю.':'Из Арска топливо доставляют на АЗС № 8. В этой истории у водителя запланирован обед в «Юмарт» в Сокурах. Можно начать с нефтебазы или посмотреть, как принимают топливо. В игре обе истории проходят в общих декорациях.',[['trip-oil','На нефтебазу','fuel'],[tu?'drive-21':'drive-20',tu?'На АЗС в Новой Туре':'На АЗК в Сокурах','car'],['detail-routes','К историям','back']])
}
if(a.startsWith('detail-'))return detail(a.slice(7));
if(a==='virt'||a==='timeok'){award(a,a==='virt'?'Карта в телефоне':'Приёмка согласована');return openPanel('case','Отлично',a==='virt'?'Карта всегда под рукой':'Клиент предупреждён',a==='virt'?'Водитель сможет оплатить топливо с помощью виртуальной карты. Диспетчер сверит операции и лимиты в личном кабинете.':'В нашей истории клиент продлил приёмку до 12:00. Водитель знает новое время, а на площадке его встретят.',[['phone','Мои открытия','star'],['business','Другие направления']])}
if(a==='wrongcard'||a==='wrongtime')return openPanel('case','Ещё одна попытка','Есть нюанс',a==='wrongcard'?'Водитель уже в пути, а карта осталась в офисе.':'После обеда на площадке некому встретить водителя.',[[a==='wrongcard'?'detail-cards':'detail-wholesale','Попробовать ещё раз']])
if(road){
if(a==='arrive')return arrived();
if(a==='autoRun'){road.auto=!road.auto;if(!road.auto){road.velocity=0;release();audio()}else audio()}
if(a.startsWith('speed-')){st.speed=Number(a.slice(6));road.auto=true;save();audio()}
btnSig='';return
}
if(a.startsWith('walk-'))return walk(a.slice(5));
if(a.startsWith('choose-')){
const k=a.slice(7);
if(k==='goods'&&st.bag==='goods')return carBag();
if(k!=='goods'&&!validMeal(k))return;
endDialog();pending=k;
return walk('speak')
}
if(['goods','menu','sets','display','story','chat','table'].includes(a))pending='';
endDialog();
switch(a){
case 'leave':return unseat();
case 'car': if(place==='station'){inCar=true;p.x=680;btnSig=''}return st.load?truckReady():mapView();
case 'fuel':if(isGas(currentStation()))return branchInfo(currentStation(),true);return fuelChoice();
case 'fill20':case 'fill60':case 'autoFuel':case 'pay20':case 'pay60':return fuelOrder44(a);
case 'enter':if(isGas(currentStation()))return branchInfo(currentStation());locationSet('cafe',253,604);hint('Загляни в витрину или подойди к оператору');return
case 'exit':locationSet('station',1120);return
case 'speak':if(pending){let order=pending;pending='';return pay(order)}return operator();
case 'chat':return talk('Оператор · '+(currentStation()?.name||'Кафе IRBIS'),'Утром пахнет кофе','Я уже по звуку узнаю, когда водитель открывает дверь фургона. Через минуту на приёмке коробки с выпечкой. А вы к нам по дороге или за любимым круассаном?', [['story','Хочу узнать, кто его печёт'],['menu','В путь, возьму перекус'],['walk-table','Сначала посижу у окна']]);
case 'story':return talk('Оператор · '+(currentStation()?.name||'Кафе IRBIS'),'Из Зеленодольска','На фабрике «Шеф Крусон» круассаны полностью готовят и замораживают. На станцию они приезжают уже готовыми, замороженными. Хотите попробовать миндальный с капучино?', [['choose-combo','Да, беру комбо','cafe'],['trip-factory','Хочу съездить на фабрику','car'],['display','Покажите витрину','camera']]);
case 'display':return photo('cab','Витрина «Шеф Крусон»','На верхней полке сэндвичи, сырники и блинчики. В середине круассаны и улитки, внизу пироги и треугольники. Цены на фото относятся к моменту съёмки.',[['choose-pastry','Миндальный круассан','cafe'],['bigCab','Увеличить фото','camera'],['menu','Открыть меню','book']],'Кафе · Фотография витрины');
case 'tv':return gallery(17);
case 'bigCab':return openPanel('zoom','Кафе · Архивный кадр','Витрина крупно','',[['display','Вернуться','back']],'<div class="zoom"><img alt="Фото витрины" src="media/cab.webp"></div><small>Прокрути изображение, чтобы увидеть детали.</small>','mapMode');
case 'menu':return menu();case 'sets':return setMenu();
case 'goods':return showShelf();
case 'paylink':if(pending){st.loyal=true;save();return checkout(pending)}return;
case 'pay':case 'paybonus':case 'redeem':{
const order=pending;if(!order)return;
if(a==='redeem'&&(!st.loyal||st.bonuses<10||order!=='coffee'))return checkout(order);
if(a==='paybonus'&&!st.loyal)return checkout(order);
pending='';
if(st.food&&order!=='goods')return act('eat');
return startJob('hand',2.9,{order,center:933,zoom:Math.min(2.35,Math.max(1.37,885/w)),fy:486,cy:.57},()=>{
if(order==='goods')st.bag='goods';else st.food=order;
if(a==='redeem'){st.bonuses=Math.max(0,st.bonuses-10);st.history.unshift(['Кофе за звёзды',-10]);phoneUpdate()}
const earned=a==='paybonus'&&award('sale-'+order,labelOrder(order),10);
save();
if(order==='goods')return carBag();
hint(labelOrder(order)+' · '+(earned?'+10 ★':a==='redeem'?'−10 ★':'+0 ★')+' · Баланс '+st.bonuses+' ★',3800)
})
}
case 'table':if(st.food)return openPanel('table','Место у окна',labelOrder(st.food),'Здесь тихо и видно, как идёт снег.',[['eat','Попробовать','cafe'],['close','Взять с собой']]);return openPanel('table','У окна','Время для перекуса','Закажи что-нибудь у оператора. Еду можно взять с собой или съесть здесь.',[['menu','Открыть меню','book'],['walk-speak','К оператору','talk']]);
case 'eat':if(st.food){if(st.sound&&!isDrink(st.food)){bite.currentTime=0;bite.play().catch(()=>{})}return startJob('eat',2.2,{center:p.x,zoom:1.52},()=>{const food=st.food;st.food='';award('taste-'+food,isDrink(food)?'Напиток в пути':'Первый укус',3);hint('Вкусно! Куда дальше?')})}return;
case 'fleet':return detail('fleet');
case 'suit':st.suit=!st.suit;hint(st.suit?'Каска и спецодежда на месте. Зайди в лабораторию.':'Ты снова в своей куртке');save();return
case 'lab':if(!st.suit)return openPanel('safe','Нефтебаза','Сначала в раздевалку','Во время экскурсии на площадке нужна спецодежда.',[['walk-suit','Переодеться','check']]);
return labQuest('labStart');
case 'noSample':return openPanel('sample','Лаборатория','Другая партия','В журнале записано И-47. Сверь номер ещё раз.',[['lab','Проверить']]);
case 'sample':return labQuest('storageStart');
case 'tankReady':st.oiled=1;award('lab','Проба сверена');save();return walk('load');
case 'load':if(st.load)return truckReady();if(!st.suit||!st.oiled)return openPanel('oil','Нефтебаза','Подготовка заказа',!st.suit?'Переоденься и зайди в лабораторию.':'Осталось сверить номер партии в лаборатории.',[[!st.suit?'walk-suit':'walk-lab',!st.suit?'В раздевалку':'Сверить пробу']]);
return startJob('tank',3.6,{center:1160,zoom:1.23},()=>{dispatchCargo('tank','oil');award('load','Цистерна готова');truckReady()});
case 'recipe':return talk('Пекарь · Шеф Крусон','Что даёт хруст?','Тесто раскатываем и складываем с маслом. В миндальном креме есть рубленый миндаль и миндальная мука. Сверху — миндальные лепестки.',[['walk-pack','Собрать коробку','box'],['trip-station','Попробовать в кафе','cafe']],'baker');
case 'pack':if(st.load)return truckReady();if(st.packed)return walk('van');
return talk('Шеф Крусон · Пекарь','Собираем заказ','Круассаны готовы и заморожены. Я положу упаковки в коробку. Поможешь передать её коллеге?', [['wrap','Да, упаковываем','box'],['recipe','Расскажите о начинке']],'baker');
case 'wrap':return startJob('wrap',4.6,{center:936,zoom:1.31},()=>{st.packed=1;award('pack','Заказ в коробке');hint('Передай коробку у фургона')});
case 'van':if(st.load)return truckReady();if(!st.packed)return walk('pack');return startJob('van',2.9,{center:1095,zoom:1.23},()=>{p.x=961;p.y=574;st.packed=0;dispatchCargo('pastry','factory');save();truckReady()});
case 'receive':return receive();
case 'sort':if(st.load)return truckReady();return openPanel('sort','Транзит-Ойл','Найди автотовары','Сверь надпись на коробке с заявкой на автотовары.',[['otherBox','Продукты','box'],['rightBox','Авто','box'],['otherBox','Хозтовары','box']]);
case 'otherBox':return openPanel('sort','Выбор товара','Не та секция','Эту коробку оставим для другого заказа.',[['sort','Проверить ещё раз']]);
case 'rightBox':if(place==='hub')st.sort=1;award('sort'+place,'Коробка найдена');save();if(place==='chelny'){hint('Коробка на своём стеллаже');return}return walk('freight');
case 'freight':if(st.load)return truckReady();if(place==='chelny')return detail('centre');if(!st.sort)return walk('receive');
return startJob('freight',2.75,{center:1100,zoom:1.23},()=>{dispatchCargo('rc','hub');st.sort=0;save();truckReady()});
case 'rcBread':
if(st.load)return truckReady();
if(place!=='hub'||!freightState.bread.length)return hint('В РЦ пока нет партии выпечки');
return startJob('freight',2.75,{center:1085,zoom:1.23,bread:true},()=>{dispatchCargo('pastry','hub',freightState.bread.shift());save();truckReady()});
case 'cancelLoad':return returnCargo()
case 'consult':return talk(place==='sto'?'Грузовая СТО':'IRBIS Tyres','Добро пожаловать!',place==='sto'?'В этом боксе работают с тяжёлой техникой. Пойдём к тягачу.':'На Технической меняют автомобильные шины, а на Декабристов работают с мотошинами. Сегодня у нас кроссовер.',[['walk-tire','К машине','wheel']],'mechanic');
case 'tire':return service();
case 'repeatWheel':st[place]=0;return service();
case 'fit-big':case 'fit-small':if((a==='fit-big')!==(place==='sto'))return openPanel('fit','Мастер','Другой размер','Это колесо для другого автомобиля.',[['tire','Выбрать заново','wheel']]);
return startJob('wheel',3.85,{center:960,zoom:1.4},()=>{st[place]=1;award(place,place==='sto'?'Колесо тягача заменено':'Колесо кроссовера заменено',10);hint('Колесо на месте. Осталось проверить работу.')});
case 'balance':if(!st[place])return walk('tire');return startJob('check',2.2,{center:1275,zoom:1.45},()=>{award('check'+place,place==='sto'?'Тягач · осмотр завершён':'Легковой автомобиль · проверка завершена');hint('Мастер подтвердил готовность. Можно ехать.')});
case 'tree':st.lit=!st.lit;award('park','Огни у отеля');save();hint(st.lit?'На ёлке зажглись огни':'Гирлянда погасла');return
case 'into':locationSet('room',353);return
case 'yum':locationSet('room',1190);return act('dinner')
case 'out':locationSet('park',859);return
case 'reception':return talk('Парк-отель «Ирбис»','Добро пожаловать!','Мы на 812-м километре М-7. Через холл можно пройти в ресторан «Юмарт». А у окна видно парк.',[['walk-view','Посмотреть из окна'],['walk-dinner','Пойти в ресторан']],'clerk')
case 'view':award('window','Окно в парк');return openPanel('park','Парк-отель','Вечер за окном','Снег ложится на ели. Пойдём посмотрим на огни?', [['out','Выйти в парк','star'],['walk-dinner','Зайти в «Юмарт»']])
case 'dinner':return talk('Ресторан «Юмарт»','Заходите с дороги','Согреться за чашкой кофе или прогуляться в парке?', [['warm','Выпить кофе','cafe'],['out','К ёлке','star']],'clerk');
case 'warm':if(st.food)return openPanel('full','Юмарт','Сначала перекусим','У тебя уже есть заказ из кафе.',[['eat','Попробовать','cafe']]);st.food='coffee';award('yum','Пауза в «Юмарте»');return act('eat');
case 'ship':return detail('ship');
case 'captain':return talk('Флот · Летняя навигация','Добро пожаловать на Волгу','На воде тоже нужна заправка. Капитан согласует место встречи, а бункеровщик привозит топливо к судну. Вспомним, как это было летом?', [['walk-supply','Подойти к причалу'],['detail-ship','О танкере']],'driver');
case 'supply':return riverQuest('riverStart');
case 'pumpShip':return startJob('river',3.3,{center:1184},()=>{award('port','Встреча на Волге',10);hint('Топливо передано. Судно продолжает путь.')});
case 'terminal':return amount44();
}
}
const descriptions={fuel:'Идёт заправка',hand:'Передаём заказ',eat:'Приятного аппетита',wrap:'Собираем коробку',van:'Загружаем фургон',tank:'Идёт погрузка',wheel:'Меняем колесо',check:'Мастер проверяет работу',freight:'Отгрузка со склада',delivery:'Передаём груз',river:'Встреча двух судов'};
function currentStop(){
let list=stops[place]||[],best=list[0],dist=1e6;
for(const z of list){let d=Math.abs(z[2]-p.x);if(d<dist){dist=d;best=z}}
return best
}
function hud(force=false){
const stop=currentStop(),key=stop?.[0];
let sig=[place,key,inCar,job?.type,road?.auto,st.speed,st.food,st.suit,st.packed,st.load,st.filled,!!target,!!st.oiled].join('|');
tripHud(force||sig!==btnSig);
if(sig!==btnSig||force){
btnSig=sig;directions44(key);
let opts=[];
$('back').hidden=!!job;$('marks').hidden=!!road||!!job;
$('stick').hidden=!!job||inCar;
if(road)opts=[['autoRun',road.auto?'Пауза':'Ехать',null,'main'],...[1,2,4].map(v=>['speed-'+v,v+'×',null,v===st.speed?'on':'']),['arrive','Приехать']];
else if(job)opts=[['skip','Завершить','check']];
else if(inCar)opts=[['leave','Выйти из машины','car','main'],...(!isGas(currentStation())?[['tryPay44','IRBIS Pay','phone']]:[]),['map','Куда поедем?','map']];
else{
let primary=key,second=null;
if(place==='station'){
primary=p.x>889?'enter':st.filled>=60?'enter':'fuel';second=primary==='enter'?'car':'enter'
}else if(place==='cafe'){
primary=p.x<213?'exit':p.x<430?'goods':p.x<725?'display':p.x<1030?'speak':p.x<1270?'menu':'table';
if(p.x>=213&&p.x<430){primary='goods';second='menu'}else second=primary==='speak'?'menu':'speak';
if(st.food){primary='table';second=p.x<1100?'table':'exit'}
}else if(place==='factory'){primary=st.packed?'van':key==='car'?'car':'pack';second='recipe'}
else if(place==='oil'){primary=!st.suit?'suit':!st.oiled?'lab':'load';second=st.suit?'suit':'lab'}
else if(place==='sto'||place==='tyre'){primary=st[place]?'balance':'tire';second='consult'}
else if(place==='auto'){primary='terminal';second='concept'}
else if(place==='cards'){primary='manager44';second=st.cardLimit?'report44':'limitMenu'}
else if(place==='hr'){primary='recruit44';second='roles44'}
else if(place==='hub'||place==='chelny'){primary=st.sort&&place==='hub'?'freight':'receive';second='sort'}
else if(place==='park'){primary=p.x>1060?'yum':'into';second='tree'}
else if(place==='port'){primary='captain';second='supply'}
else if(place==='room'){primary='dinner';second='out'}
for(let id of [primary,second]){
const z=stops[place]?.find(u=>u[0]===id);if(!z)continue;
const label=place==='station'&&isGas(currentStation())&&['fuel','enter'].includes(id)?z[1]:({car:'Сесть в машину',enter:'Войти в кафе',suit:st.suit?'Снять форму':'Переодеться',pack:'Собрать заказ',speak:'К оператору',fuel:'Заправиться',tire:'Сменить колесо',lab:'К пробам',tree:'К ёлке',table:'К столику',load:'Загрузить',van:'К фургону',terminal:'Заправиться'})[id]||z[1];
opts.push(['walk-'+id,label,z[4],opts.length?'':'main'])
}
if(st.food&&['station','cafe','park','room'].includes(place)){if(primary!=='table'&&primary!==second&&primary!=='exit')opts[1]=opts[0];opts[0]=['eat',isDrink(st.food)?'Выпить':'Попробовать','cafe','main']}
}
$('acts').classList.toggle('road',!!road);$('acts').innerHTML=opts.map(z=>button(...z)).join('');
$('wheel').hidden=!job&&!road;
if(job||road)$('wheel').innerHTML='<span></span><progress max="1"></progress>';
}
if(road||job){
const progress=road?road.progress:job.f;
const text=road?(road.stop?'':places[road.dest][0]+' · ')+Math.round(road.velocity*65)+' км/ч'+(road.velocity>.2?' · '+Math.max(1,Math.ceil(road.duration*(1-progress)/(road.velocity*st.speed)))+' с':''):job.type==='fuel'?Math.round(mix(job.from,job.to,progress))+' л · АИ-95':descriptions[job.type];
const el=$('wheel').firstElementChild;
if(el&&el.textContent!==text)el.textContent=text;
if(el)el.nextElementSibling.value=progress
}else{
const elements=$('marks').children,ss=stops[place];
let prevX=-160;
for(let i=0;i<ss.length;i++){
const el=elements[i];if(!el)continue;
const [id,,x,y]=ss[i],visible=(!inCar||id!=='car')&&x*scale+ox>29&&x*scale+ox<w-29;
const px=clamp(x*scale+ox,Math.min(w/2,75),Math.max(w/2,w-75));
const py=clamp(y*scale+oy,h<500?83:135,h-135)-(px-prevX<132?45:0);
if(el.hidden===visible)el.hidden=!visible;
if(visible){
const x0=Math.round(px),y0=Math.round(py),lit=key===id&&!inCar;
if(el.px!==x0||el.py!==y0){
el.style.transform='translate3d('+x0+'px,'+y0+'px,0) translate(-50%,-100%)';
el.px=x0;el.py=y0
}
if(el.lit!==lit){el.classList.toggle('near',lit);el.lit=lit}prevX=px
}
}
}
}
function update(dt){
t+=dt;sceneTime+=dt;
if(job){
job.elapsed+=dt;job.f=clamp(job.elapsed/job.duration,0,1);
if(job.f>=1)finishJob();
}else if(road){
let x=joy.x+Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'));
let v=!road.auto?0:x>0.15?1.5:x<-.15||keys.has('Space')?0:1;
road.velocity=mix(road.velocity,v,1-Math.exp(-dt*5));
const dist=road.velocity*dt*st.speed;
road.x+=dist*254;road.progress+=dist/road.duration;
if(road.progress>=1)arrived();
}else if(!inCar){
const ax=joy.x+Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'));
const ay=joy.y+Number(keys.has('ArrowDown')||keys.has('KeyS'))-Number(keys.has('ArrowUp')||keys.has('KeyW'));
const len=Math.hypot(ax,ay);
p.walk=false;
if(len>.12){target=null;pending='';p.x=clamp(p.x+dt*282*ax/Math.max(1,len),44,W-44);p.y=clamp(p.y+dt*172*ay/Math.max(1,len),550,693);if(ax)p.dir=Math.sign(ax);p.walk=true}
else if(target){
const dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy),delta=dt*clamp(240+d*.38,232,460);
if(d<=delta+1){
const dest=target;target=null;p.x=dest.x;p.y=dest.y;
if(['speak','pack','receive','terminal','tire','manager44','recruit44'].includes(dest.key))p.dir=-1;
if(['fuel','van'].includes(dest.key))p.dir=1;
if(dest.key)act(dest.key)
}else{p.x+=dx*delta/d;p.y+=dy*delta/d;p.walk=true;if(Math.abs(dx)>1)p.dir=Math.sign(dx)}
}
if(p.walk)p.phase+=dt*12
}
camera(dt);hud()
}
function shadow(x,y,r=26){
ctx.fillStyle='#06112747';ctx.beginPath();ctx.ellipse(x,y,r,6,0,0,7);ctx.fill()
}
function human(role,x,y,d,pose='',a=1,phase=t*3){
if((x+90)*scale+ox<0||(x-90)*scale+ox>w)return;
shadow(x,y);drawPerson(ctx,art,role,x,y,d,phase,pose,a)
}
function wander(role,x0,x1,y,cycle,delay=0,carry=false){
const q=((t+delay)%cycle)/cycle,d=q<.5?1:-1,r=clamp((q%.5)*2.34,0,1);
const x=mix(x0,x1,d===1?r:1-r);
human(role,x,y,d,r>=1?(carry?'carry':''):(carry?'carryWalk':'walk'),1,r>=1?t*3:t*9);
if(carry)parcel(x+27*d,y-65,44)
}
function parcel(x,y,s=54,chef=false,open=false){
const c=ctx;c.save();c.translate(x,y);c.scale(s/54,s/54);
c.fillStyle='#ac6229';c.fillRect(-28,-18,56,36);
c.fillStyle='#f0bd74';c.fillRect(-27,-17,54,33);
c.fillStyle=chef?'#7fb832':'#d18c4c';c.fillRect(-4,-17,8,33);
c.fillStyle='white';c.fillRect(-17,-9,34,19);
if(chef)c.drawImage(art.chef,-15,-7,30,14);
else{c.fillStyle='#233853';c.font='bold 11px Ropa';c.textAlign='center';c.fillText('АВТО',0,4)}
if(open){c.fillStyle='#dca569';c.fillRect(-34,-20,68,6);c.fillStyle='#834323';c.fillRect(-26,-23,52,6)}
c.restore()
}
function tube(x,y,a,b,color='#13283a',bend=65){
ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-15,y+bend,a-46,b+bend,a,b);ctx.strokeStyle=color;ctx.lineWidth=7;ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#89b1bb88';ctx.stroke();
ctx.fillStyle='#232b37';ctx.fillRect(a-7,b-4,17,8)
}
function fuelMan(tx,ty,sx,sy,r){
let m=smooth(r*4)*smooth((1-r)*4);
let x=mix(sx-26,tx-43,m),y=ty+44;
human('pump',x,y,1,'fuel',1,t*3);tube(sx,sy,x+43,y-44,'#122233',76);
ctx.fillStyle='#35b67e';ctx.fillRect(x+35,y-52,14,9)
}
function walkPlayer(){
const f=job?.f||0,isEating=job?.type==='eat';
const load=st.food?'meal':place==='factory'&&st.packed?'box':null;
const pose=isEating?'eat':load?(p.walk?'carryWalk':'carry'):p.walk?'walk':'';
human(face(),p.x,p.y,p.dir,pose,1,p.walk?p.phase:t*3);
if(load==='meal'){
const biteFactor=isEating?1-smooth(f*.94)*.96:1;
mealPaint(ctx,st.food,p.x+p.dir*(isEating?17:29),p.y-(isEating?82:65),51*biteFactor)
}
if(load==='box')parcel(p.x+p.dir*26,p.y-68,51,true)
if(!job){
const a=p.y-139+Math.sin(t*3)*2;
ctx.lineWidth=2.2;ctx.fillStyle='#ffdc63';ctx.strokeStyle='#482c22';ctx.beginPath();ctx.moveTo(p.x-8,a);ctx.lineTo(p.x+8,a);ctx.lineTo(p.x,a+9);ctx.closePath();ctx.fill();ctx.stroke()
}
}
function counter(bakery){
const f=job?.f||0,pass=job?.type==='hand',pack=job?.type==='wrap';
const reach=pass?smooth(f*3)*smooth((1-f)*3):pack?smooth(f*6)*smooth((1-f)*4):0;
const reached=pass||pack;
const stroke=clamp((f-Math.min(2,Math.floor(f/.175))*.175)/.17,0,1);
const putting=pack&&f<.52;
const take=smooth((f-(pack ? .72 : .61))/(pack ? .24 : .28));
const clerk=bakery?'baker':'cashier';
human(clerk,885,489,1,putting?'place':reached?'serve':paused?'speak':Math.sin(t*.8)>.88?'wave':'',putting?stroke:reach);
if(bakery)factoryFront(ctx,art);else cafeFront(ctx,art);
if(pass||pack){
const arm=smooth((f-(pack ? .49 : .18))/(pack ? .21 : .28))+take;
human(face(),982,548,-1,'receive',arm);
if(pass){
const mx=mix(904,933,smooth(f/.38))+20*take;
mealPaint(ctx,job.order,mx,mix(435,483,take),51)
}else{
if(f<.60)for(let j=0;j<3;j++){
const r=clamp((f-j*.175)/.17,0,1);
if(r>0&&r<1){
const x=mix(899,933,r),y=mix(431,420,r)-Math.sin(r*Math.PI)*10;
ctx.fillStyle='#fffee6b8';ctx.fillRect(x-16,y-10,32,20);
drawSnack(ctx,'pastry',x,y,28)
}
}
parcel(mix(933,956,take),mix(432,480,take),51,true,f<.57)
}
}else if(bakery&&!st.packed&&job?.type!=='van'&&st.load!=='pastry')parcel(933,432,51,true,true)
}
function carryTo(x,cx,tx,f,chef,bread=chef){
const drop=smooth((f-.32)/.43),away=smooth((f-.81)/.18),arm=.65+.35*smooth(f/.18);
const a=mix(x,x-25,drop),b=mix(cx,tx-26,drop);
human(chef?'guest':'clerk',a,574,1,'give',arm*(1-drop));
human(chef?'loader':'driver',b,574,drop>.40?1:-1,drop>.40?'carryWalk':'give',arm*(1-drop),t*11);
if(f<.92)parcel(mix(mix(x+29,x+49,arm),b+27,drop),mix(507,493,away),52*(1-.65*away),bread)
}
function repair(){
const big=place==='sto',z=big?371:274,r=z*.09;
const x=868+z*.31,base=541,change=job?.type==='wheel',f=change?job.f:0;
const up=28*smooth(f*6)*smooth((1-f)*6);
const missing=f>.23&&f<.79;
const c=ctx;
c.fillStyle='#b7293a';c.fillRect(728,base-9-up,257,11+up);
carPaint(c,art,big?'truck':'car',868,base-up,z,0,missing);
if(missing){
const k=f<.5?smooth((f-.23)/.25):smooth((.79-f)/.27);
tirePaint(c,x+k*96,base-up-r+up*k,r*(1+.14*k),k*5)
}
human('mechanic',x+76,563,-1,change?'give':'',missing?1:.3);
if(job?.type==='check')tirePaint(c,1261,489,36,t*10);
}
function movingRoad(){winterDrive(ctx,road,art)}
function drawWorld(){
const c=ctx,f=job?.f||0,type=job?.type;
c.setTransform(ratio*scale,0,0,ratio*scale,ratio*ox,ratio*oy);
c.drawImage(backdrop,0,0);
if(road)movingRoad();
else{
switch(place){
case 'station':{
let a=((t+4)%17)/17;
let x=210-smooth((a-.64)/.17)*520-520*(1-smooth(a/.17));
carPaint(c,art,'other',x,542,215,a<.17||a>.64?t*8:0);
if(a>.18&&a<.62)fuelMan(x-87,502,172,433,(a-.18)/.44);
else human('pump',83,551,1,'wave');
carPaint(c,art,'car',648,565,245,0);
if(type==='fuel')fuelMan(549,520,558,434,f);
else human('pump',481,566,1,Math.sin(t)>0?'wave':'');
if(type!=='delivery'){wander('woman',886,1414,593,14,2);wander('visitor',776,1160,649,12,8)}
if(type==='delivery')carPaint(c,art,job.kind,1290,540,job.kind==='tank'?354:295);
break
}
case 'cafe':
showTV(c);counter(false);wander('visitor',170,652,578,15,4);if(!st.low)wander('woman',1142,1443,580,13,5);
break;
case 'factory':
carPaint(c,art,'van',1306,544,289);
counter(true);wander('baker',207,578,572,14,2);
if(type==='van')carryTo(986,1084,1175,f,true);else human('loader',1084,570,-1,'');
break;
case 'hub':case 'chelny':
carPaint(c,art,job?.bread||job?.kind==='van'||st.load==='pastry'?'van':'rc',1243,541,302);
wander('driver',238,590,573,11,1,true);
if(type==='freight')carryTo(862,960,1098,f,false,!!job.bread);
else if(type!=='delivery'){human('clerk',812,578,1,'wave');human('driver',1086,563,-1,'')}
break;
case 'oil':
carPaint(c,art,'tank',1215,542,365);
human('oil',862,563,-1,'');wander('oil',444,666,557,12,2);
if(type==='tank')tube(1100,356,1146,409,'#293943',43);
break;
case 'tyre':case 'sto':
human('clerk',400,566,1,'');repair();break;
case 'auto':
carPaint(c,art,'car',type==='fuel'?236+324*smooth(f*4)*smooth((1-f)*4):236,550,238);
if(type==='fuel'&&f>.25&&f<.75){human('guest',506,551,-1,'fuel');tube(714,405,463,506)}
break;
case 'park':
carPaint(c,art,'car',176,563,227);wander('woman',617,1145,581,17,4);human('visitor',1283,570,-1,'wave');
if(st.lit)for(let i=0;i<43;i++){
const y=275+i*5.7;c.fillStyle=i%2?'#ffde72':'#f76b65';c.beginPath();c.arc(570+Math.sin(i*1.3)*(i*1.4+7),y,3.8+Math.cos(i+t*4),0,7);c.fill()
}break;
case 'room':human('clerk',440,553,1,'wave');wander('woman',805,1282,584,18,4);break;
case 'port':
carPaint(c,art,'car',178,568,231);human('driver',832,555,1,'wave');wander('mechanic',1011,1409,568,17,2);
if(type==='river')tube(901,461,1151,452,'#202e41',45);
break
}
if(type==='delivery'){
const x=job.center;
human('driver',x+49,570,-1,'give',smooth(f*3));human(place==='station'?(job.kind==='van'?'cashier':'pump'):'clerk',x-49,570,1,'give',smooth(f*3));
if(job.kind!=='tank')parcel(mix(x+19,x-20,smooth((f-.23)/.56)),502,52,job.kind==='van');
else {c.fillStyle='#f2eddb';c.fillRect(x-14,493,27,19)}
}
if(!inCar&&!['hand','wrap','van','delivery','freight'].includes(type)&&!(type==='fuel'&&place==='auto'))walkPlayer()
}
if(!road&&['park','station','oil','auto','chelny'].includes(place)&&!st.low){
c.fillStyle='#fff9';c.beginPath();
for(let i=1;i<91;i++){
const x=(i*391+Math.sin(t+i)*13+t*11)%W,y=(i*537+t*(31+(i*11)%51))%H;
c.moveTo(x+2,y);c.arc(x,y,.76+i%3*.55,0,6.29)
}
c.fill()
}
c.setTransform(1,0,0,1,0,0)
}
function aimInput(e){
if(!ready||paused||job||road)return;
const x=(e.clientX-ox)/scale,y=(e.clientY-oy)/scale;
if(place==='cafe'&&x>=750&&x<1170&&y>=182&&y<278){pending='';target=null;return gallery(tvFor(Math.floor((x-750)/140)))}
const pick=stops[place].reduce((a,b)=>Math.abs(a[2]-x)<Math.abs(b[2]-x)?a:b);
if(inCar&&y>430&&y<625&&Math.abs(x-649)<150)return unseat();
if(y<550&&Math.abs(x-pick[2])<180)return walk(pick[0]);
if(inCar)unseat();pending='';target={x:clamp(x,39,W-39),y:clamp(y,556,688)}
}
canvas.addEventListener('pointerdown',aimInput);
document.addEventListener('click',e=>{
const buttonEl=e.target.closest('button[data-go]');
if(!buttonEl)return;
if(buttonEl.dataset.go==='close')pending='';
act(buttonEl.dataset.go)
});
dialog.addEventListener('click',e=>{if(e.target===dialog){pending='';endDialog()}});
dialog.addEventListener('cancel',e=>{e.preventDefault();back()});
dialog.addEventListener('change',e=>{if(e.target.id==='panelSelect')gallery(+e.target.value)});
dialog.addEventListener('keydown',e=>{
if(dialogKey==='tvGallery'&&e.target.id!=='panelSelect'&&['ArrowLeft','ArrowRight'].includes(e.key)){
e.preventDefault();gallery((tvScreen+(e.key==='ArrowLeft'?31:1))%32)
}
});
const stick=$('stick');
function shift(e){
if(panId!==e.pointerId)return;const rect=stick.getBoundingClientRect();
const x=e.clientX-rect.x-rect.width/2,y=e.clientY-rect.y-rect.height/2;
const norm=Math.max(1,Math.hypot(x,y)/(rect.width*.31));
joy.x=x/norm/(rect.width*.31);joy.y=y/norm/(rect.width*.31);
stick.firstChild.style.transform='translate('+x/norm+'px,'+y/norm+'px)'
}
stick.onpointerdown=e=>{panId=e.pointerId;stick.setPointerCapture(panId);shift(e)};
stick.onpointermove=shift;
stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=release;
document.addEventListener('keydown',e=>{
if(!ready||paused||e.altKey||e.ctrlKey||e.metaKey)return;
const k=e.code;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','Space'].includes(k)){
if(k==='Space'&&!road)return;
e.preventDefault();if(inCar&&!job)unseat();keys.add(k);return
}
if(e.repeat)return;
if(k==='Escape')back();if(k==='KeyE')$('acts').querySelector('button')?.click();if(k==='KeyM')act('map')
});
document.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('resize',()=>{resize();if(ready)hud(true)});
window.addEventListener('blur',release);
document.addEventListener('visibilitychange',()=>{release();prev=performance.now();audio()});
let slow=0,painted=0;
function frame(now){
requestAnimationFrame(frame);
if(document.hidden||!ready||paused)return;
if(now-painted<(st.low?31:14))return;
const delta=(now-prev)*.001;
prev=painted=now;
if(!st.low&&delta>.046&&delta<.3){slow++;if(slow>48){st.low=true;resize();slow=0}}else slow=Math.max(0,slow-.2);
update(Math.min(.13,Math.max(0,delta)));drawWorld()
}
async function init(){
$('map').innerHTML=icon('map')+'<span>Куда поедем?</span>';$('options').innerHTML=icon('settings');$('back').innerHTML=icon('back');phoneUpdate();
await Promise.all(['irbis','chef','baker'].map(k=>new Promise(resolve=>{
const im=new Image();let done=false;
const finish=ok=>{if(done)return;done=true;art[k]=ok?im:logoFallback(k);resolve()};
im.onload=()=>finish(true);im.onerror=()=>finish(false);setTimeout(()=>finish(false),4000);
im.src='media/'+k+(k==='chef'?'.png':'.webp')
})));
resize();ready=true;
if(!resumeDelivery()){
if(isSelf(BRANCH.get(st.station)))locationSet('auto',414);else locationSet('station',681,607,true);
if(!st.station||(!isGas(currentStation())&&!isSelf(currentStation())))winterStart();
}
drawWorld();$('load').hidden=true;prev=performance.now();requestAnimationFrame(frame)
}
init().catch(err=>{console.error(err);$('load').innerHTML='<div>IRBIS WORLD</div><span>Не загрузилась сцена</span>'+button('reload','Повторить попытку','','gold');$('load').onclick=()=>location.reload()});
})();