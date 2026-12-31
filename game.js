const $=id=>document.getElementById(id),now=()=>Date.now(),hr=36e5,key='littleLoafV1',ctx=scene.getContext('2d'),bg=new Image;bg.src='kitchen.png'
let s={name:'Starter',born:now(),fed:now()-6.6*hr,love:2,band:130,jar:0,flour:0,cover:0,wear:0,decor:0,spot:0,kids:[],extra:1,bakes:[],log:{'We met':now()},clean:now()-5*hr}

const picture=file=>{let a=new Image;a.src=file+'.webp';return a}
const garden=picture('garden'),bench=picture('bench'),food=picture('food')
const trial=new URLSearchParams(location.search).get('practice');let fresh=true
try{let prev=JSON.parse(localStorage.getItem(key));if(prev&&trial!=='welcome'){Object.assign(s,prev);fresh=false}}catch{}
if(fresh){s.extra=0;s.fed=now()-6*hr;s.log={};s.tutorial=true}
else if(!s.version){let phase=(now()-s.fed)/hr*[1,.65,1.35,0][s.spot]*[1,1.12,1.25,.96][s.flour]+(s.offset||0);s.offset=phase;s.fed=now()}
s.version=5;s.table??=0;s.pattern??=0;s.label??=0;s.finish??=[];s.season??=0;s.checks??=0;s.bandColor??=0;s.room??=0;s.event??=0;s.pets??=0
const bandColors=['#ea7256','#4e9083','#ab7199','#d3a041']

let W,H,X,Y,Z,T=0,px=0,py=0,say='',mood='',until=0,task=null,down=null,kidHits=[],c=ctx
function save(){titleName.textContent=s.name;bond.textContent='Day '+(1+Math.floor((now()-s.born)/hr/24))+' · '+['Counter','Pantry','Warm','Fridge'][s.spot];if(['oops','bored','rolls','rise'].includes(trial)){bond.textContent='Practice · Unsaved';return}if(fresh||trial==='welcome')return;try{localStorage.setItem(key,JSON.stringify(s))}catch{bond.textContent='Session only'}}
function log(a){if(!s.log[a]){s.log[a]=now();s.stamps??={};let card=document.createElement('canvas');card.width=280;card.height=190;let side=Math.min(scene.width,scene.height*1.47);card.getContext('2d').drawImage(scene,(scene.width-side)/2,(scene.height-side/1.47)/2,side,side/1.47,0,0,280,190);s.stamps[a]=card.toDataURL('image/jpeg',.75)}save()}
function pop(a,b='love',ms=2400){say=a;mood=b;until=now()+ms}
function resize(){
 // Browser toolbars can resize the viewport during a touch. Hold the
 // drawing buffer and finger coordinates together until the action ends.
 if(task && (task.drag || task.kind==='mix') && Math.abs(innerWidth-W)<45 && Math.abs(innerHeight-H)<180)return
 if(task){task.frame=null;task.drag=null}
 W=innerWidth;H=innerHeight;scene.style.width=W+'px';scene.style.height=H+'px';let d=Math.min(devicePixelRatio,2);scene.width=W*d;scene.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
onresize=resize;resize();save()
function holdSurface(e){if(e.cancelable)e.preventDefault()}
for(const name of ['touchstart','touchmove','gesturestart','gesturechange','contextmenu']){
 scene.addEventListener(name,holdSurface,{passive:false})
}
document.addEventListener('touchmove',e=>{if(task&&!panel.open)holdSurface(e)},{passive:false})

const speed=()=>[1,.65,1.35,0][s.spot]*[1.78,1.87,1.97,1.68][s.flour],age=()=> (now()-s.fed)/hr*speed()+(s.offset||0)
function resetAge(a){s.fed=now();s.offset=a;save()}
function state(){let a=age();if(trouble())return trouble()==='flour'?'Flour everywhere':'Feeling queasy';return s.spot===3?'Sleeping':a>=24?'Feeling woozy':a>=12?'Hungry':a>=9?'Settling':a>=6?'Ready to bake':a>=1?'Rising':'Freshly fed'}
const rise=()=>Math.max(0,Math.min(1,age()/6,(13-age())/4))
const brown='#593c2d'
function oval(x,y,w,h,f,l=0,ink=brown){c.beginPath();c.ellipse(x,y,w,h,0,0,7);paint(f,l,ink)}
function paint(f,l,ink){if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=ink;c.lineWidth=l;c.stroke()}}
function box(x,y,w,h,r,f,l=0,ink=brown){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,l,ink)}
function line(d,f=null,l=3,ink=brown){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(l){c.lineWidth=l;c.strokeStyle=ink;c.stroke(p)}return p}
function txt(t,x,y,size,color=brown,font='system-ui'){c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='900 '+size+'px '+font;c.fillText(t,x,y)}
function grad(x,y,u,v,...colors){let g=c.createLinearGradient(x,y,u,v);colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k));return g}
function jar(x,y,z,k=-1,sample=null){
let baby=k>=0,live=now()<until,a=sample??age(),r=baby?.35:sample===null?rise():clamp(Math.min(a/6,(13-a)/4),0,1),h=131+110*r,m=baby?(live?'love':''):live?mood:s.spot===3?'sleep':a>=24?'sick':a>=12?'sad':s.spot===1?'cold':s.spot===2?'warm':a<1?'rest':'',j=baby?1:s.jar
if(task&&!task.care&&!baby)m=task.kind==='timing'&&T%6<1.5?'sleep':task.mess?'surprise':task.busy?'love':task.drag?'watch':'curious'
if(!task&&!baby&&down&&!down.band&&now()-down.t>340&&!down.rub)m='cuddle'
let actor=!baby&&c===ctx&&!task&&!panel.open&&!welcome.open
if(actor&&out)m=out.face
if(actor&&!out&&helloUntil>T&&!down&&s.spot!==3&&a<12)m='love'
if(actor&&moveClip&&moveClip.end>T)m=moveClip.face
if(!baby&&!out&&!task&&(actor||trouble()&&c!==ctx))m=lifeFace(m);if(sample!==null)m=a>=12?"sad":a>=6&&a<9?"love":"rest";if(baby&&s.kids[k]?.trait===2&&T%9<3)m='sleep';if(!baby&&task?.care){h=task.level;m=task.mess?'sick':task.kind==='flour'&&task.drag?'love':task.kind==='mix'?'rest':''}c.save();c.translate(x,y);c.scale(z,z);oval(8,4,175,36,'#55231255')
if(!baby){oval(0,-2,173,44,'#ad7353',4);for(let i=0;i<9;i++){oval(0,-6,166-i*15,41-i*3.7,'#ebc7a3',2,'#bf8864');c.setLineDash([3,5]);oval(0,-6,160-i*15,39-i*3.7,null,5,'#fff0cc');c.setLineDash([])}}
if(actor){pose();lifePose()}
if(!task&&!baby&&!trouble()&&s.love===5&&T%26<1)c.translate(0,-Math.abs(Math.sin(T*8))*7);if(m==='love'||m==='laugh')c.translate(0,-Math.abs(Math.sin(T*(s.flour===2?10:6)))*(m==='laugh'?12:5))
if(m==='watch'||m==='curious')c.rotate(-.09+.045*Math.sin(T*3))
if(m==='cuddle'||m==='kiss')c.rotate(clamp((px-x)/800,-.11,.11))
if(!baby&&down?.rub)c.rotate(.045*Math.sin(T*10));if(m==='cold'||m==='laugh'||m==='dizzy')c.rotate(.04*Math.sin(T*22))
c.scale([1,1.13,.87,1,1][j],task?.care?1:[1,.91,1.08,1,1][j])
let d=['M-94 -293L-94 -273Q-126 -260 -126 -223L-123 -44Q-121 -4 -90 0Q0 14 90 0Q121 -4 123 -44L126 -223Q126 -260 94 -273L94 -293Z','M-92 -293V-272C-154 -215 -149 -40 -95 -10Q0 22 95 -10C149 -40 154 -215 92 -272V-293Z','M-104 -291Q-125 -266 -122 -222V-35Q-122 6 -86 4H86Q122 6 122 -35V-222Q125 -266 104 -291Z','M-90 -290V-265C-165 -220 -78 -178 -120 -102Q-153 -26 -78 1H78Q153 -26 120 -102C78 -178 165 -220 90 -265V-290Z','M-87 -291V-264C-181 -252 -151 -60 0 5C151 -60 181 -252 87 -264V-291Z'][j]
let path=line(d,grad(-125,0,125,0,'#7a978bde','#fffdf1bd','#f7f4e9a8','#a2b9addd'),3)
c.save();c.clip(path)
if(!baby&&!task?.care&&a>9){for(let i=0;i<82;i++){let x=121*Math.sin(i*24.723);oval(x,-237+Math.sin(i*62.38)*3,1+i%4,1+i%3,'#be935c47');if(i%5===0)oval(x,-227+12*Math.cos(i*36.54),1+i%3,3+i%7,'#b8855344')}}
paste(h,r,k,a,actor)
box(-151,-310,302,350,0,grad(-140,0,140,0,'#84392377','#fff0','#fff0','#94432555'))
if(!baby){let band=-(sample!==null?131:task?.care?task.band:s.band);for(let xx of [-149,83])box(xx,band-4,66,8,3,bandColors[s.bandColor],2,'#9d4836')}
c.restore();line(d,null,3,'#594532');line(d,null,1.2,'#eedac7a6')
let fy=-h*.52+Math.sin(T*2)*3,dx=Math.max(-1,Math.min(1,(px-x)/110)),dy=Math.max(-1,Math.min(1,(py-y-fy*z)/130))
if(task&&!task.care){dy=.95;dx=task.drag?clamp((task.drag.x-80)/140,-1,1):-.6+Math.sin(T*1.8)*.35}
if(!task&&!down&&now()>until&&!out&&T>followUntil){
 dx=.42*Math.sin(T*.7+k);dy=.22*Math.cos(T*.9)
 if(s.kids.length&&T%12<4){dx=baby?(k===1?-1:1):-1;dy=baby?-.6:.65}
 if(!baby&&T%21>18){dy=-.92;dx=Math.sin(T*2)}
}
if(actor&&out){dx=clamp((out.lookX-x)/(108*z),-1,1);dy=clamp((out.lookY-y-fy*z)/(108*z),-1,1)}
c.save();c.translate(dx*(m==='cuddle'?33:15),fy+dy*9);if(actor&&out&&out.stroke)c.rotate(.09*dx);if(m==='watch'||m==='curious')c.scale(1.12,1.12);let faceSize=Math.min(baby?.98:.83,h/164);c.scale(faceSize,faceSize)
if(m==='sick')oval(0,-12,85,56,'#aac5698c')
for(let side of [-1,1]){
 c.save();c.scale(side,1)
 oval(69,13,['love','cuddle','kiss','laugh'].includes(m)?23:18,10,['love','cuddle','kiss'].includes(m)?'#df7976aa':'#ec8c775c');
 if(m==='sick'){}else if(m==='wink'&&side===1)line('M26 -8L59 -16M26 -8L58 1',null,6);else if(m==='sleep'||(!task&&(T+k*.71+8)%9<.09))line('M27 -6Q46 11 62 -7',null,6)
 else if(m==='laugh'&&T%1.4<.32)line('M27 -4Q44 -30 61 -4',null,7)
 else if(m==='dizzy')txt('๑',46,-8,50)
 else if(m==='sick'||m==='cold')line('M58 -17L32 -7L58 0',null,6)
 else{oval(45,-10,18,24,['#472527','#704b27','#4d324f','#335056'][baby?(k+1):s.flour]);oval(45+side*dx*6,-9+dy*6,12,16,'#281921');oval(45,-.5,10,6,'#995032');oval(45+side*(dx*5-5),-20+dy*5,6,7,'white');oval(50,-7,3,3,'white');if(['love','kiss','cuddle'].includes(m))txt('♥',45,-7,19,'#ff9eac');line(m==='sad'?'M29 -46Q39 -37 54 -38':'M33 -43Q41 -48 49 -44',null,4)}
 c.restore()
}
if(m==='sick')upsetFace();else if(['sad','cold'].includes(m))line('M-15 21Q-5 10 0 17T15 15',null,5)
else if(['sleep','surprise','warm'].includes(m))oval(0,15,7,9,'#77382c')
else if(m==='kiss')line('M-4 9Q11 12 1 17Q12 24 -4 25',null,4)
else if(m==='watch')oval(0,15,8,10,'#763328')
else if(m==='rest'||m==='curious'||m==='cuddle')line('M-10 12Q0 25 10 12',null,4)
else if(!['laugh','love','wink'].includes(m))line('M-13 10 Q0 25 13 10',null,4.5);else{line('M-17 9Q0 15 17 9C15 40 -15 40 -17 9Z','#692832',4);oval(0,24,9,5,'#ff8c89')}
if(!baby&&s.wear===1){for(let i of [-1,1])oval(i*45,-9,34,32,'#acdadd33',5);line('M-11 -10H11',null,5)}
c.restore()
glassShine()
box(-107,-307,214,29,13,'#c2cfc0',2)
c.save();if(task?.care&&!baby){c.translate(0,-task.lift);c.globalAlpha=task.kind==='cover'?1:Math.max(0,1-task.lift/75)}if(!baby&&now()<(window.sniffEnd||0)){c.translate(0,-45);c.rotate(.08)}box(-112,-312,224,15,7,baby?'#fa8199':'#c65329',2)
box(-109,-331,218,26,12,grad(0,-331,0,-305,'#e3dfce','#90a497','#fff8e5'),2)
oval(0,-325,102,10,'#d7ded1',2)
line('M-74 -324L-24 -324',null,6,'white')
for(let i of [-1,1]){c.save();c.scale(i,1);let wire='M0 -284H111Q128 -284 121 -307Q116 -323 105 -316M111 -286L126 -256L112 -235';line(wire,null,7,'#453e36');line(wire,null,3,'#dbd3bf');oval(118,-285,7,7,'#dbe1d6',3);c.restore()}
if(!baby&&s.cover&&!task?.care){let col=['','#eb6860','#ecc2d1','#a8cc89','#ffb7a1','#efcb8f','#bb7340'][s.cover];let p=line('M-100 -330Q0 -353 100 -330L135 -267Q115 -254 94 -269Q71 -255 47 -268Q22 -253 0 -267Q-21 -253 -47 -268Q-72 -255 -94 -269Q-115 -254 -135 -267Z',col,4);c.save();c.clip(p);for(let i=-6;i<=6;i++){if(s.cover===1){box(i*23,-350,11,100,0,'#fff8');box(-140,-295+i*23,280,11,0,'#fff8')}else if(s.cover!==6)txt(['','','🌸','🍄','🍓','✿'][s.cover],i*36,-304+(i%2)*14,21)}c.restore();box(-116,-298,232,7,3,'#ffc45c',2)}
if(baby||s.wear===2){for(let i of [-1,1])oval(67+i*18,-306,21,18,'#ef6172',4);oval(67,-306,11,12,'#ffb16e',3)}
c.restore();if(!baby&&s.wear===3)txt('🎀',0,-340,62)
if(!baby&&life.styles.gold)box(-109,-330,218,20,9,'#efc456',3);if(!baby&&life.styles.bow){for(let a of [-1,1])oval(73+16*a,-280,18,14,'#b7244a',3);oval(73,-280,10,10,'#ff8898',3)}if(!baby&&pal.hat&&!task?.care)headwear();if(!baby&&!task&&s.label){c.save();c.translate(0,-25);box(-68,-13,136,26,7,['','#fff1cb','#e1eee2','#ffe2df'][s.label],2);txt(s.name,0,1,Math.min(18,183/s.name.length),'#714126','Georgia');c.restore()}
if(!baby&&s.wear===4){line('M-110 -266Q0 -245 110 -266V-234Q0 -212 -110 -234Z','#488476',4);box(53,-253,31,70,8,'#548f7c',3)}
if(!baby&&(s.wear===5||m==='sleep')){line('M-97 -322Q-40 -420 112 -353L140 -315Q55 -348 -97 -309Z',m==='sleep'?'#687ba9':'#b34c37',4);oval(139,-314,15,15,'#fff9e4',3);box(-102,-332,205,24,12,'#fff7df',3)}
c.restore()
}
function drawTransfer(t){
 let left=t.kind==='transfer',x=left?-99:99
 c.save();c.translate(X,Y);c.scale(Z,Z)
 box(-x-71,-270,142,203,33,'#ddfff0aa',4);box(-x-69,-280,138,22,9,'#d5e9de',3)
 jar(t.drag?clamp(t.drag.x,-111,111):x,-66,.56)
 guide(x,-160,-x,-160);c.restore()
}
function shelfDetails(){
 let date=new Date(),month=date.getMonth(),event=month===11?'🎄':month===9?'🎃':month===1?'💝':month>=2&&month<=4?'🌷':month<8?'🌻':'🍂'
 if(s.table)box(0,H*.647,W,H*.353,0,['','#f5cf9180','#47132166','#fffbe2a1'][s.table])
 if(s.pattern){c.save();c.beginPath();c.rect(0,H*.54,W,H*.099);c.clip();for(let i=0;i<W+15;i+=26)for(let j=0;j<5;j++)txt(['','✿','•','❧'][s.pattern],i+j%2*13,H*.55+j*22,13,'#875a3977');c.restore()}
 if(s.decor>=7)txt(['🥛','🫙','🧺','📚','🐇',event][s.decor-7],W*.13,H*.63,Math.min(W*.15,90))
 if(s.extra&&!s.kids.length){
 c.save();c.translate(Math.max(W*.103,X-182*Z),Y-7*Z);c.scale(Z*.71,Z*.71)
 box(-42,-99,84,99,15,'#e9fff8aa',4);box(-37,-36-Math.min(40,7*s.extra),74,31+Math.min(40,7*s.extra),11,'#eabb80');box(-46,-108,92,18,6,'#88af9a',3);box(-39,-53,78,27,4,'#fff6df',1);txt('Discard',0,-39,16);c.restore()
 }
 if(month===9||month===1||now()-s.born>=365*24*hr&&Math.floor((now()-s.born)/hr/24)%365===0)txt(month===9?'🎃':month===1?'♥':'🎂',W*.91,H*.61,33,'#dd5163')
}
function draw(){
 T=performance.now()/1000;c=ctx;if(storefront){requestAnimationFrame(draw);return}c.lineCap=c.lineJoin='round'
 if(out){tickField();requestAnimationFrame(draw);return}
 let scale=Math.max(W/1536,H/1024),bh=1024*scale
 let themed=drawRoom()||(!life.classic&&bakeryWindow(new Date().getHours()));if(!themed&&bg.naturalWidth)c.drawImage(bg,(W-Math.max(W,Math.min(W*1.92,1536*scale)))/2,(H-bh)*.65,Math.max(W,Math.min(W*1.92,1536*scale)),bh)
 let hour=new Date().getHours(),night=hour<6||hour>=20
 if(night||s.spot===3)box(0,0,W,H,0,s.spot===3?'#386ca58a':'#4c356844')
 if(hour>=17&&hour<20)box(0,0,W,H,0,'#fa7b2133')
 if(!themed)outside(scale,bh,hour)
 if(task){station();requestAnimationFrame(draw);return}
 let side=task&&H<=500
 Z=Math.min(W/(side?820:420),(H-(task&&!side?Math.min(H*.21,180)+215:185))/415,1.44);Z=Math.max(.32,Z)
 X=side?W*.25:W/2;Y=task&&!side?H-Math.min(H*.21,180)-177:Math.min(H*.776,H-(H<510?82:124));if(task&&!side){Z=Math.min(Z,(Y-12)/370)}if(side)Y=H*.84;if(!task&&s.kids.length){Z=Math.min(Z,W/493);Y=Math.min(Y,H-112-65*Z)}
 let space=Math.min(W*.366,245*Z)
 if(!task){
 tickLife();atmosphere(hour);shelfDetails()
 if(s.decor&&s.decor<=6)txt(['','🪴','🌷','🫖','🐈','🧸','🎂'][s.decor],W*.12,H*.64,Math.min(W*.16,96))
 }
 jar(X,Y,Z)
 particles();if(!trouble()&&!studio)shelfCue()
 kidHits=[]
 if(!task)s.kids.forEach((b,i)=>{let x=X+space*(studio?.arrange?-1:1)*(i===1?1:-1)+(i===2?Z*66:0),y=Y+Z*(i===2?57:16);jar(x,y,Z*.38,i);kidHits.push([x,y-Z*60])})
 if(!task){
 afterJar()
 if(studio){photoLayer();requestAnimationFrame(draw);return}
 let k=trouble(),a=cleaning?k==='dizzy'?'Hold steady…':(life.cleared?.length||0)+' of 3 cleaned':k?({flour:'Oops! Tap to clean',spill:'Queasy · Tap to help',overflow:'Too full! Tap to help',hungry:'Hungry · Tap to help',grime:'Sticky · Tap to help',dizzy:'Dizzy · Tap to help'})[k]:dayAct==='scheme'&&quiet>24?'A little restless…':now()<until?say:s.tutorial?'First feeding':wish?wish.text:state(),size=Math.max(14,Math.min(21,Z*19)),w=Math.min(W-18,a.length*size*.61+48),y=Math.max(96,Y-(now()<(window.sniffEnd||0)?455:pal.hat===7?455:pal.hat?418:389)*Z)
 incidentY=y;if(wish)wish.y=y;counterStatus();if(cleaning||k||now()<until||wish||dayAct==='scheme'&&quiet>24)counterMessage(a,y,w,size)
 }
 requestAnimationFrame(draw)
}
function btn(t,f,hot=false){return '<button class="'+(hot?'hot':'')+'" onclick="'+f+'">'+t+'</button>'}
function select(id,label,arr,v){return '<label>'+label+'<select id="'+id+'">'+arr.map((a,i)=>'<option '+(i===v?'selected':'')+'>'+a+'</option>').join('')+'</select></label>'}
const flour=['All-purpose · cheerful','Whole wheat · cuddly','Rye · lively','Bread flour · sleepy'],spots=['Counter','Cool pantry','Warm nook','Fridge']
function dress(){let a=age();s.name=$('rename').value.trim()||s.name;for(let [k,id] of Object.entries({jar:'shape',cover:'lid',wear:'styleJar',label:'paper',bandColor:'rubber',flour:'diet'}))s[k]=$(id).selectedIndex;resetAge(a);panel.close();pop('Ta-da!')}
function inspectPet(){
 let a=age(),scent=a>=24?'Sharp and boozy. A little gray liquid called hooch has formed on top. Time for a refresh.':a>=12?'Sharp and tangy. I’ve fallen back down and need fresh flour and water.':a>=9?'Tangy. The little tide mark shows where I peaked.':a>=6?'Fruity and yeasty. Look at all those bubbles! Take a scoop for dough.':a>=1?'Mildly sour. Bubbles are lifting me up.':'Fresh flour. Give my bubbles a little time.'
 show(state(),'<p>'+spots[s.spot]+' · '+Math.round(100+100*rise())+'% of starting height</p><p>'+(s.spot===3?'My clock is paused for a long nap.':scent)+'</p><p>'+(now()-s.clean>7*hr?'The glass needs a wipe.':'The glass is clean.')+'</p><p>Slide the coral band on the glass to mark my height.</p>'+btn('Lift lid & inspect','inspectLid()')+btn('Move jar','home()')+btn('Kiss goodnight','kiss()')+btn('Feed by weight','feed()',true))}
function inspectLid(){lesson('check')}function sniff(){panel.close();window.sniffEnd=now()+2100;pop(age()>=24?'Oof! Hooch!':age()>=12?'Phew! Vinegary!':age()>=6?'Mmm… fruity!':'Fresh flour!',age()>=12?'sick':'surprise')}
function kiss(){panel.close();petMe('A kiss for you','kiss')}
function move(){let a=age();s.season=$('weather').selectedIndex;s.room=$('room').selectedIndex;s.table=$('countertop').selectedIndex;s.pattern=$('paperWall').selectedIndex;s.spot=$('place').selectedIndex;s.decor=$('prop').selectedIndex;resetAge(a);panel.close();pop(['Home!','Brrr…','So toasty!','Zzz…'][s.spot],['love','cold','warm','sleep'][s.spot])}
function help(){show('A day together','<p>Drag the lid up for a guided feeding. Hold or rub the glass to pet her. Tap the name to change jars. Check the aroma and drag the band after a feed.</p><p>Our game starts with a mature starter. Feed, then wait 3–4 game hours on the counter for peak rise. Bake once per rise. Use discard for sweets or give it a fresh feed to start a baby.</p><p>Fridge naps pause time. Even after days away, a refresh brings her back. This is a game, not a food safety guide.</p><p>Progress stays in this browser.</p>')}
function photo(){show('Shelf portrait','<img id=snap alt="Kitchen portrait"><a id=dl download="little-loaf.png">Save photo</a>'+btn('Pose ♥','panel.close();pop("Cheese!");setTimeout(photo,400)'));$('snap').src=$('dl').href=scene.toDataURL()}
function petMe(a,m){dailyPet(m==="laugh"?1:m==="cuddle"?5:0);s.pets++;if(s.pets===10)log('Ten little cuddles');if(!s.petTime||now()-s.petTime>60000){s.love=Math.min(5,s.love+1);s.petTime=now();if(s.love===5)log('Best friends');save()}save();pop(a,m)}
function track(e){px=e.clientX;py=e.clientY;followUntil=performance.now()/1000+1.6}
document.onpointermove=track
scene.onpointerdown=e=>{
 if(studio)return;if(cleaning)return mend(e,0);if(out)return playTouch(e,0);if(!task)wakeSound();
 if(task)return gesture(e,0);track(e);let u=(px-X)/Z,v=(Y-py)/Z
 if(trouble()&&(Math.abs(py-incidentY)<35&&Math.abs(px-X)<150||Math.abs(u)<153&&v>=-65&&v<350)){diagnose();return}
 if(life.styles.plant&&Math.abs(px-W*.91)<34&&Math.abs(py-H*.647)<54){waterHerb();return}
 if(wish&&now()>=until&&Math.abs(px-X)<110&&Math.abs(py-wish.y)<27){let m=wish.m;wish=null;picnic();if(m)chooseToy(m);return}
 for(let [i,[x,y]] of kidHits.entries())if(Math.abs(px-x)<56*Z&&Math.abs(py-y)<72*Z){babyPage(i);return}
 if(!s.kids.length&&s.extra&&Math.abs(px-Math.max(W*.103,X-182*Z))<37*Z&&v>0&&v<93){bake(1);return}
 if(Math.abs(u)>158||v<0||v>349)return
 touchLife();if(v>272){lesson('feed');gesture(e,0,true);return}scene.setPointerCapture(e.pointerId);down={x:px,y:py,t:now(),band:Math.abs(v-s.band)<14&&Math.abs(u)>63}
 if(!down.band)pop('Oh!','surprise',600)
}
scene.onpointermove=e=>{if(cleaning)return mend(e,1);if(out)return playTouch(e,1);if(task)return gesture(e,1);track(e);if(!down)return
 if(!down.band){let dx=px-(down.prev??down.x);sloshV+=clamp(dx*.012,-.4,.4);down.prev=px;if(Math.abs(px-(down.turnX??down.x))>40){let dir=Math.sign(px-(down.turnX??down.x));if(dir!==down.dir){down.flips=(down.flips||0)+1;down.dir=dir}down.turnX=px}
 if(down.flips>=6&&now()-down.t<2500&&!s.tutorial&&s.spot!==3){down=null;cause('dizzy');return}}
 trackPath(down,px,py);if(down.band){s.band=Math.round(Math.min(255,Math.max(40,(Y-py)/Z)));pop('Rise marked','rest',500)}
 else if(Math.hypot(px-down.x,py-down.y)>15){down.rub=true;down.travel=(down.travel||0)+Math.hypot(e.movementX||0,e.movementY||0);pop(down.travel>130?'That tickles!':'A little closer…',down.travel>130?'laugh':'cuddle',800)}}
scene.onpointerup=e=>{if(cleaning)return mend(e,2);if(out)return playTouch(e,2);if(task)return gesture(e,2);if(!down)return;if(!down.band){
 let idx=recognize(down)
 if(idx>=0&&pal.tricks[idx]>=3){perform(idx);down=null;return}
 rememberTouch(down);burst(px,py,2,'heart');sound('coo')
}
if(down.band)save();else if(down.rub&&down.travel<130&&pal.cheeks[+(down.x>X)]>=3&&fave(pal.cheeks)===+(down.x>X))petMe('You remembered!','wink');else if(down.rub)petMe(down.travel>130?'That tickles!':'Right there…',down.travel>130?'laugh':'cuddle');else if(now()-down.t>430)petMe('Stay a little longer','cuddle');else if(now()-s.tap<450)petMe('One for you!','kiss');else petMe([['Hi, baker!','You found me!'],['A hug?','Come closer'],['Did you see that bubble?','Again!'],['Good morning…','Just a little pat']][s.flour][s.pets%2],'love');s.tap=now();down=null}
scene.onpointercancel=scene.onlostpointercapture=e=>{
 rag=null;down=null;if(out?.hand?.id===e.pointerId){out.hand=null;out.stroke=false}
 if(task?.drag?.id===e.pointerId){task.drag=null;if(task.complete)pass()}
}
const bread=['🍞 Country loaf','🥪 Sandwich loaf','🌿 Rosemary focaccia','🥯 Everything bagels','🍥 Cinnamon swirl','🧄 Garlic bread','🫓 English muffins','🍕 Pizza'],sweet=['🥞 Pancakes','🧇 Waffles','🍘 Crackers','🍪 Cookies','🍫 Brownies','🍌 Banana bread','🧈 Biscuits'],babies=['Berry','Sugar','Honey']
function split(parent=-1){if(!s.extra||s.kids.length>=3)return;lesson('baby',()=>{s.extra--;if(parent>=0)s.kids[parent].last=now();s.kids.push({last:0,parent,trait:parent>=0?s.kids[parent].trait??parent:nature()});earn(0,4,2,"A baby joined the family");save();let kid=babies[s.kids.length-1];setTimeout(()=>log('Welcome, '+kid),300);pop('Hello, little one!')})}
function ready(i){return s.kids[i]&&new Date(s.kids[i].last).toDateString()!==new Date().toDateString()}
function feed(){lesson('feed')}
function wash(){lesson('clean')}
function clock(){if(fresh||s.tutorial||storefront)return;let date=new Date();if(date.getMonth()===11)log('Winter on the shelf');if(date.getMonth()===9)log('A pumpkin for the kitchen');if(date.getMonth()===1&&date.getDate()===14)log('Valentine hearts');if(age()>1)log('First bubbles');if(rise()===1)log('Doubled in size');if(now()-s.born>=7*24*hr)log('Our first week');if(now()-s.born>=365*24*hr)log('First birthday')}
bg.addEventListener('load',()=>setTimeout(clock,500));setInterval(clock,60000)
const clamp=(n,l,h)=>Math.min(h,Math.max(l,n)),dist=(x,y,u,v)=>Math.hypot(x-u,y-v)
function start(name,steps,care,finish){
 touchLife();panel.close();document.body.classList.add('busy');down=null;until=0
 task={name,steps,i:0,care,finish,level:131+110*rise(),band:s.band,lift:0,mass:s.remaining||150}
 document.querySelector('nav').style.display=document.querySelector('header').style.display='none';work.style.display='flex';stage()
}
function stopTask(){document.body.classList.remove('busy');$('inks').hidden=true;work.classList.remove('moving');task=null;if(innerWidth!==W||innerHeight!==H)resize();work.style.display='none';document.querySelector('nav').style.display=document.querySelector('header').style.display='flex'}
function lesson(mode,after){let problem=trouble();
 let retained=mode==='baby'?20:50,rest=(s.remaining||150)-retained
 let steps=[['open','Lift the glass lid','Drag the orange rim upward. Look for bubbles, the high-water mark and any liquid on the surface.','Lift straight up']]
 if(mode==='clean')steps=[['transfer','Move to clean glass','Drag the starter into the clean jar on the right. Keep the same culture while you wash its old home.','Transfer left to right'],['wipe','Polish the glass','Rub over each flour smudge on the outside. Clear glass makes yesterday’s rise easier to read.','Wipe the six marks'],['returnJar','Bring the starter back','Slide the full jar back onto the mat. Keep the rim clean and cover loosely.','Move from right to left']]
 if(mode==='feed'||mode==='baby'){
 if(mode==='baby')steps=[]
 else steps.push(['remove','Keep 50 g of starter','The scale excludes the jar. Drag a spoonful from the starter into the bowl on the right. Keeping less limits how much flour you need.', 'Drag to the bowl'])
 steps.push(['water','Weigh the water','Drag the pitcher above the opening. Hold to pour, then lift your finger at '+retained+' g. Equal weights make this feeding easy to repeat.', '',retained],
 ['flour','Weigh the flour','Bring the flour scoop over the rim. Match the water by weight. Flour and water occupy different volumes.', '',retained],
 ['mix','Mix until smooth','Draw two full circles in the starter. Work around the edges to hydrate the flour and distribute the culture.','Trace the dotted circle'],
 ['scrape','Scrape down the sides','Draw down each streak to the mixture. A clean wall makes the next high-water mark easy to spot.','Clear both sides'],
 ['mark','Mark the starting level','Drag either coral tab to the top of the starter. A doubled, bubbly rise is easier to judge from a baseline.','Align the band with the surface'],
 ['cover','Cover loosely','Pull the raised lid down to rest on the rim. Leave the latch open so gas can escape.','Drag the lid down'])
 }
 start(s.tutorial&&mode==='feed'?'First feeding':mode==='baby'?'Split a culture':mode==='clean'?'Glass care':mode==='check'?'Observation':'Daily feeding',steps,true,()=>{
 if(mode==='clean'){if(problem==='grime')recovered(problem);earn(3,2,2,'Polished the glass');s.clean=now();log('Sparkling glass');save();pop('All clear','rest');return}
 if(mode==='check'){dailyPet(3);show('Reading the jar','<p>'+(s.spot===3?'Cold slows fermentation. Let the jar warm up and observe its next feed.':age()>=24?'Gray liquid on top can be hooch. A sharp smell and a low level point to hunger.':age()>=9?'The line above the starter shows it rose and fell. A fresh feeding will restart the cycle.':age()>=6?'Bubbles throughout and about twice the starting height. This is a good time to take a portion for bread.':'The surface is still low. Wait for more bubbles and a clear rise.')+'</p><p>Discard a real starter with mold or pink or orange streaks.</p>'+btn('Feed','feed()')+btn('Recipes','bake()'));return}
 if(after){after();return}
 if(['hungry','grime'].includes(problem))recovered(problem);earn(7,4,4,'Fed equal weights of flour and water');s.tutorial=false;s.remaining=150;s.extra++;s.used=false;s.band=131;s.spot=0;s.clean=now();resetAge(0);log('First feeding')
 show('A balanced feeding','<p><b>50 g starter + 50 g water + 50 g flour</b></p><p>You kept 50 g and removed '+rest+' g. The jar now holds 150 g. Equal weights are called a 1:1:1 feeding.</p><p>Watch for bubbles and a rise to about twice the mark. Try checking in 3–4 hours in this game. A cooler kitchen may take longer.</p>'+btn('Return to the shelf','panel.close()',true)+btn('Bake cookies now','recipePage(11)')+btn('Raise a baby','nursery()'))
 })
 if(mode==='baby'){task.mass=20;task.level=64;task.lift=80}
}
function stage(){
 task.frame=null;task.complete=false;task.drag=null;if(task.kind!=='mix'&&(innerWidth!==W||innerHeight!==H))resize()
 let t=task,[kind,title,help,hint,goal]=t.steps[t.i];setupExtra(t,kind)
 Object.assign(t,{kind,hint,goal,drag:null,p:0,best:0,turn:0,reverse:false,angle:null,n:0,marks:[],busy:false,base:t.level,grams:0})
 chapter.textContent=t.name+'  ·  '+(t.i+1)+' / '+t.steps.length;taskTitle.textContent=title;msg.textContent=help;readout.textContent=hint
 if(kind==='mark')t.band=78
 if(kind==='cover')t.lift=66
 if(kind==='scrape')t.marks=[0,0]
 if(kind==='wipe')t.marks=[0,0,0,0,0,0]
 if(goal)weight(t);work.classList.remove('moving');if(kind==='mix'){t.lastAngle=0;t.pan=performance.now();t.prompt=false;t.back=null;work.classList.add('moving');taskTitle.textContent='';msg.textContent='';readout.textContent=''}
}
function weight(t){readout.textContent=Math.round(t.grams)+' g  /  '+t.goal+' g   ·   '+(t.grams>t.goal+.5?'Over target · Release to clean up.':t.grams?'Release at the target':'Move over the opening')}
function pass(){let t=task;if(t.busy)return;if(t.kind==='oven')foley('oven');else if(t.kind==='timing')foley('crust');else if(t.kind==='knead'||t.kind==='mix'||t.kind==='wipe')foley('rub');else sound('pop');t.busy=true;t.drag=null;if(t.kind==='mix'){t.back=performance.now();work.classList.add('moving')}readout.textContent=t.goal?t.goal+' g measured':'✓  '+taskTitle.textContent
 setTimeout(()=>{if(t!==task)return;if(++t.i<t.steps.length)stage();else{stopTask();t.finish()}},t.kind==='mix'?860:490)}
function guide(x,y,u,v){
 c.save();c.lineWidth=4;c.strokeStyle='#336856';c.setLineDash([5,8]);c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();c.setLineDash([]);oval(x,y,12+2*Math.sin(T*5),12+2*Math.sin(T*5),'#fff9e8b0',3,'#336856');c.translate(u,v);c.rotate(Math.atan2(v-y,u-x));line('M-12 -9L0 0L-12 9',null,5,'#336856');c.restore()
}
const dirt=[[-69,-195],[54,-226],[81,-84],[-48,-58],[6,-135],[10,-242]]
function scoop(x,y,kind){
 c.save();c.translate(x,y);c.rotate(-.35)
 if(kind==='water'&&task?.batch){prop(0,0,0,91,.4)}else if(kind==='water'){
 box(-42,-23,32,42,12,null,6);line('M-29 -35H39L26 -18V32Q0 43 -29 32Z','#ebfaf8',4);box(-25,-6,47,36,5,'#86c5ce');for(let i=-15;i<25;i+=10)line('M-25 '+i+'h13',null,2)
 }else{line('M0 0L-73 -23',null,14);line('M0 0L-73 -23',null,8,'#e3a260');oval(0,0,31,19,'#c88849',3);oval(0,-6,27,15,kind==='remove'?'#ffe1a2':'#fff9e6',2)}
 c.restore()
}
function station(){
 let t=task,k=t.kind,d=t.drag
 if(k==='mix'){
   if(!t.frame){
     const landscape=H<=520&&W>H
     const upper=landscape?0:Math.min(178,H*.29),lower=landscape?H:H-102
     const z=Math.max(.2,Math.min((lower-upper)/420,(landscape?W*.5:W)/430,1.42))
     t.frame={x:landscape?W*.745:W/2,y:(upper+lower)/2+181*z,z}
   }
   X=t.frame.x;Y=t.frame.y;Z=t.frame.z
   overhead(t);return
 }
 let side=H<=520&&W>H,top=side?0:k==='mix'?155:work.getBoundingClientRect().bottom+4,bottom=side?H:readout.getBoundingClientRect().top-5
 Z=Math.max(.25,Math.min((bottom-top)/490,(side?W*.52:W)/430,1.42));X=W*(side?.74:.5);Y=top+(bottom-top)/2+188*Z

 c.save();box(0,0,W,H,0,'#4c302338')
 if(k==='transfer'||k==='returnJar'){drawTransfer(t);c.restore();return}
 if(t.care)jar(X,Y,Z)
 else bakingBackdrop(t)
 c.translate(X,Y);c.scale(Z,Z)
 if(t.batch&&bunKinds.includes(k)){drawBuns(t);c.restore();return}
 if(!t.care)drawBake(t)
 if(t.mess){showMess(t);c.restore();return}
 if(t.care&&t.lift>55&&k!=='cover')oval(0,-301,101,15,'#946c4c',4);if(k==='open')guide(0,-310-t.lift,0,-410)
 if(k==='cover')guide(0,-315-t.lift,0,-293)
 if(k==='remove'){oval(143,-29,58,34,'#769f9b',4);oval(143,-45,59,21,'#fff9e4',3);guide(0,-t.level,143,-45);scoop(d?.x??0,d?.y??-t.level,'remove');readout.textContent=t.mass+' g in jar  ·  Keep 50 g'}
 if(k==='starter'){guide(109,-320,0,-109);scoop(d?.x??109,d?.y??-320,'remove')}
 if(t.goal){
 let a=t.care?-386:-303,b=t.care?-t.level:-125,x=d?.x??-135,y=d?.y??a;t.pourY=a
 if(d&&Math.abs(x)<85&&Math.abs(y-a)<60&&!t.busy){
 let dt=Math.min(.05,(performance.now()-d.last)/1000);d.last=performance.now()
 if(T>(t.pouring||0)){foley("pour");t.pouring=T+.36}t.grams=Math.min(t.goal*1.35,t.grams+dt*(t.grams<t.goal*.94?t.goal*.49:Math.min(t.goal*.13,Math.max(1.2,t.goal*.033))))
 if(t.care)t.level=t.base+33*t.grams/t.goal
 for(let i=0;i<21;i++)oval(x+Math.sin(i*77+T*7)*5,y+((T*1.8+i/21)%1)*(b-y),4,7,k==='water'?'#71c2d7':'#fff9ec')
 weight(t)
 }else if(d)d.last=performance.now()
 if(!d)guide(-112,a,0,a)
 oval(0,b,12+Math.min(82,t.grams/t.goal*82),12,k==='water'?'#8acbd9':'#fffcee',2)
 scoop(x,y,k)
 }
 if(k==='wipe')dirt.forEach(([x,y],i)=>{if(!t.marks[i]){oval(x,y,21,18,'#c28b55bb');oval(x+10,y-14,9,7,'#fff3d8')}})
 if(k==='scrape')for(let i=0;i<2;i++){let x=i?92:-92;if(!t.marks[i]){box(x-9,-244,18,106,9,'#d49758');guide(x,-235,x,-130)}}
 if(k==='mark'){guide(104,-t.band,104,-131);line('M-110 -131H110',null,2,'#45735a')}
 if(k==='fold'){let [x,y]=folds[t.n%4];guide(x,y,-x*.42,-105+(-105-y)*.4);if(d)oval((x+d.x)/2,(y+d.y)/2,44,40,'#ffe4ad',3)}
 if(k==='shape')guide(0,-171,0,-41)
 if(k==='score'){guide(-57,-66,55,-146);if(d)line('M-57 -66L'+d.x+' '+d.y,null,6,'#fff4d1')}
 if(k==='oven')guide(0,-45,0,-222)
 c.restore()
}
const folds=[[-105,-105],[0,-179],[105,-105],[0,-33]]
function gesture(e,phase,direct=false){
 let t=task;if(!t||t.busy)return;holdSurface(e);track(e)
 let k=t.kind,x=(px-X)/Z,y=(py-Y)/Z,d=t.drag
 if(t.batch&&bunKinds.includes(k))return rollGesture(t,e,phase,x,y);if(phase===0)wakeSound();if(extraGesture(t,e,phase,x,y))return; if(k==='mix'&&!t.prompt)return; if(phase===0){
 if(d)return
 let valid=direct||({open:y< -252&&Math.abs(x)<150,cover:y< -320&&Math.abs(x)<150,remove:dist(x,y,0,-t.level)<93,starter:dist(x,y,109,-320)<83,mark:Math.abs(y+t.band)<37&&Math.abs(x)>52,mix:true,scrape:Math.abs(Math.abs(x)-92)<44&&y< -181&&y> -280,wipe:true,shape:dist(x,y,0,-149)<97,score:dist(x,y,-57,-66)<41,oven:dist(x,y,0,-48)<99,fold:dist(x,y,...folds[t.n%4])<56}[k]??(x< -65&&Math.abs(y-t.pourY)<70))
 if(!valid){readout.textContent=t.goal?'Start on the utensil at the left':'Start on the marked area';return}
 scene.setPointerCapture(e.pointerId);t.drag={x,y,sx:x,sy:y,screen:py,size:Z,id:e.pointerId,last:performance.now(),travel:0};t.angle=k==='mix'?Math.atan2(y+181,x):null;return
 }
 if(!d||d.id!==e.pointerId)return
 d.travel+=dist(d.x,d.y,x,y);d.x=x;d.y=y
 if(k==='open'){t.lift=clamp((d.screen-py)/d.size,0,80);if(t.lift>=58){t.lift=80;pass()}}
 if(k==='cover'){t.lift=clamp(66-(y-d.sy),0,66);if(t.lift<12)pass()}
 if(k==='mix'){
 let radius=dist(x,y,0,-181),a=Math.atan2(y+181,x)
 if(radius>36&&radius<210){if(t.angle!==null){let da=Math.atan2(Math.sin(a-t.angle),Math.cos(a-t.angle));if(Math.abs(da)<1.4){t.turn=clamp(t.turn+da,0,Math.PI*4);t.best=Math.max(t.best||0,t.turn)}if(da<-.018)t.reverse=true;else if(da>.018)t.reverse=false}t.angle=a}else t.angle=null
 t.p=Math.min(1,(t.best||0)/(Math.PI*3.97))
 if(t.p>=1){
   t.complete=true;readout.textContent='Mixed · Lift your finger to finish'
   if(phase===2)pass()
   return
 }
 readout.textContent=t.reverse?'Other way · Follow the arrow clockwise':t.angle===null?'Keep the spoon on the dotted ring':'Clockwise · '+Math.min(100,Math.round(t.p*100))+'%'
 }
 if(k==='wipe'&&d.travel>12){dirt.forEach(([a,b],i)=>{if(dist(x,y,a,b)<33)t.marks[i]=1});readout.textContent=t.marks.filter(Boolean).length+' of 6 marks cleared';if(t.marks.every(Boolean))pass()}
 if(k==='scrape'&&y-d.sy>73&&y>=-151&&Math.abs(x-d.sx)<46){t.marks[+(x>0)]=1;t.drag=null;readout.textContent='Now scrape the other side';if(t.marks.every(Boolean))pass()}
 if(k==='mark'){t.band=clamp(-y,38,246);readout.textContent=Math.abs(t.band-131)<13?'Aligned · Release to set':t.band>131?'Move down to the surface':'Move up to the surface'}
 if(phase!==2)return
 t.drag=null;if(t.busy)return
 if(k==='open')t.lift=0
 if(k==='cover')t.lift=66
 if(k==='mark'&&Math.abs(t.band-131)<13){t.band=131;pass()}else if(k==='mark'){t.band=78;readout.textContent='Band slipped · Line it up with the surface'}
 if(k==='remove'&&d.travel>100&&dist(x,y,143,-45)>84){spill(t,'Missed the bowl');return}
 if(k==='remove'&&dist(x,y,143,-45)<74&&d.travel>68){t.mass=Math.max(50,t.mass-50);t.level=65+(t.mass-50)*.7;if(t.mass===50)pass()}
 if(k==='starter'&&dist(x,y,0,-109)<97)pass()
 if(t.goal){
 if(Math.abs(t.grams-t.goal)<=(life.styles.tool?1.5:.5)){t.level=t.base+33;t.grams=t.goal;pass()}
 else if(t.grams>t.goal){t.grams=t.goal*.8;t.level=t.base+26;spill(t,'Over target')}
 else readout.textContent=Math.round(t.grams)+' g · Pour a little more to reach '+t.goal+' g'
 }
 if(k==='fold'&&dist(x,y,0,-105)<66&&d.travel>52){t.n++;readout.textContent='Folds  ·  '+t.n+' of 4';if(t.n===4)pass()}
 if(k==='shape'&&y-d.sy< -48){mistakes++;t.n=0;readout.textContent='The dough stretched out · Two more pulls'}
 if(k==='shape'&&y-d.sy>77){if(++t.n===2)pass();else readout.textContent='One more pull toward you'}
 if(k==='oven'){if(y< -150&&Math.abs(x)<106)pass();else if(d.travel>80)spill(t,'Tray tipped')}
 if(k==='score'){if(dist(x,y,55,-146)<45)pass();else if(d.travel>45)spill(t,'The cut slipped')}
}
function overhead(t){
 const elapsed=(performance.now()-t.pan)/1000,raw=clamp(t.back?1-(performance.now()-t.back)/850:elapsed/1.12,0,1),p=raw*raw*(3-2*raw)
 if(!t.prompt&&raw===1){t.prompt=true;taskTitle.textContent='Stir clockwise';msg.textContent='Follow the arrow for two turns. Blend in the pale flour streaks until the mixture looks even.';readout.textContent='Start on the spoon · Sweep clockwise';work.classList.remove('moving');}
 c.save()
 let scroll=p*H*.67,sw=Math.max(W,H*1.55)
 if(bg.naturalWidth&&p<1)c.drawImage(bg,(W-sw)/2,-scroll,sw,H+scroll)
 if(bg.naturalWidth){c.save();c.globalAlpha=p*p;for(let i=0;i<3;i++){c.save();c.translate(0,H*(i+(i%2))/3);c.scale(1,i%2?-1:1);c.drawImage(bg,230,710,1076,310,0,0,W,H/3+1);c.restore()}c.restore()}
 box(0,0,W,H,0,'#4d281533')
 if(t.care&&p<1){c.save();c.translate(X,Y-Z*296*(1-p)-Z*181*p);c.scale(1,Math.max(.01,1-p));c.globalAlpha=1-p*p;jar(0,296*Z,Z);c.restore()}
 else if(!t.care){jar(X+117*Z,Y-255*Z,Z*.41)}
 c.translate(X,Y-Z*((t.care?296:115)*(1-p)+181*p));c.scale(Z,Z)
 let radius=(t.care?106:151)*(1-p)+181*p
 c.scale(radius/181,(radius/181)*((t.care?.11:.76)*(1-p)+p))
 if(p>.12){c.save();c.globalAlpha=p;oval(3,9,194,194,'#48281366');for(let i=0;i<4;i++)oval(0,0,198-6*i,198-6*i,'#e6c59b',3,'#aa7552');c.restore()}
 if(t.care)for(let sign of [-1,1])box(sign*178-13,-37,26,74,10,'#dabfa1',4)
 oval(0,0,180,180,t.care?'#abd2cc':'#59968b',5)
 oval(0,0,168,168,t.care?'#ecfff6':'#fff8e6',3)
 oval(0,0,157,157,grad(-125,-125,110,145,'#916448','#fff1c4','#b68850'),3)
 oval(0,1,148,148,grad(-110,-145,100,140,'#edb875','#ffe6af','#eec087'),2,'#b77a45')
 c.save();c.rotate(t.turn*.08);oval(0,0,147,147,null);c.clip();c.drawImage(crumbTexture(s.flour,2,s.fed),-150,-150,300,300);c.restore()
 c.save();c.rotate(t.turn*.74);c.globalAlpha=1-Math.min(1,t.p)*.93
 for(let i=0;i<7;i++){c.rotate(.92);let r=52+12*i;c.beginPath();c.arc(0,0,r,.2,1.65);c.lineWidth=15-i;c.strokeStyle='#fff4d7';c.stroke();for(let q=0;q<7;q++)oval(r+Math.sin(q*5)*9,8+q*7,6,5,'#fff9df')}
 c.restore()
 if(t.prompt&&!t.back){
 c.setLineDash([4,10]);oval(0,0,102,102,null,4,'#40695b');c.setLineDash([])
 let angle=t.drag?Math.atan2(t.drag.y+181,t.drag.x):(t.lastAngle??t.turn);t.lastAngle=angle
 c.save();c.rotate(angle);line('M98 0L151 101',null,23);line('M98 0L151 101',null,16,'#cc8949');oval(97,0,24,34,'#cd8649',4);oval(94,-4,18,24,'#9a5728');oval(92,-10,17,17,'#f8d796');c.restore()
 let head=t.drag?angle+.85:((elapsed-1.12)*1.9+.5)%(Math.PI*2)
 c.save();c.rotate(head);c.beginPath();c.arc(0,0,102,-.85,0);c.strokeStyle='#28594e';c.lineWidth=9;c.stroke();line('M88 -9L102 12L116 -9','#28594e',5,'#28594e');c.restore()
 oval(0,0,31,31,'#fff9ec');txt(Math.min(100,Math.round(t.p*100))+'%',0,1,17,'#28594e')
 }
 c.restore()
}

// Practice uses the same jar, camera, and gesture code without feeding the starter.
function practiceStir(){
 start('Stirring practice',[['mix','Stir clockwise','','']],true,()=>{
 show('Two turns complete','<p>Practice finished. Your starter and ingredients are unchanged.</p>'+btn('Practice again','practiceStir()')+btn('Return to shelf','panel.close()',true))
 })
 task.level=131;task.lift=80
}

// The garden is drawn through twelve clips in the original painted window.
function outside(scale,bh,hour){
 const month=new Date().getMonth(),q=s.season?s.season-1:Math.floor(((month+10)%12)/3)
 const width=Math.max(W,Math.min(W*1.92,1536*scale))
 c.save();c.translate((W-width)/2,(H-bh)*.65);c.scale(width/768,bh/512)
 if(s.room){
 c.save();c.globalCompositeOperation='color';let col=['','#8eb27e','#6485b1','#edbc69'][s.room]
 line('M150 0H606L579 163L605 284H526L516 262L543 168L487 48H277L228 167L238 265L227 284H162L184 161Z',col,0);c.restore()
 }
 c.save();c.beginPath()
 for(let [l,r] of [[229,298],[306,376],[397,467],[475,536]])for(let [a,b] of [[48,108],[118,184],[193,259]])c.rect(l,a,r-l,b-a)
 c.clip();c.clip(new Path2D('M278 48H487L542 167L516 259H237L228 167Z'))
 if(garden.naturalWidth){let u=garden.width/2,v=garden.height/2;c.drawImage(garden,(q%2)*u+3,Math.floor(q/2)*v+3,u-6,v-6,226,41,316,224)}
 const night=hour<6||hour>=20
 if(night){box(220,35,330,236,0,'#173264bb');oval(437,75,16,16,'#ffe9ad');for(let i=0;i<29;i++)oval(375+129*Math.sin(i*134),52+(i*71)%74,1,1,'#fff2c0')}
 else if(hour>=17)box(220,35,330,236,0,'#e67c4240')
 const rain=q!==3&&new Date().getDate()%4===0
 for(let i=0;i<52;i++){
 let x=382+161*Math.sin(i*47)+Math.sin(T+i)*8,y=39+(i*61+T*(rain?117:13+i%18))%231
 if(rain)box(x,y,1,10,1,'#dceffc99')
 else if(q!==1)oval(x,y,q===3?1.7:3,1.6,['#ffd4dd','','#dc8039','#fffeff'][q])
 }
 c.restore();c.restore()
}
function countdown(){
 if(s.spot===3)return 'Resting in the fridge'
 if(s.used||age()>=9)return 'Ready for a fresh feeding'
 if(age()>=6)return 'At peak · ready for bread'
 let minutes=Math.ceil((6-age())/speed()*60)
 return 'Peak in '+(minutes>=60?Math.floor(minutes/60)+' h ':'')+minutes%60+' min'
}
function adopt(){
 welcome.innerHTML='<div class=kicker>Little Loaf</div><h2>Meet your starter</h2><canvas id=preview width=620 height=420></canvas>'+select('pick','Choose a culture',flour,0)+select('glass','Choose a jar',['Classic swing-top','Round glass','Tall bakery','Vintage glass','Heart-shaped'],0)+'<label>Give your starter a name<input id=given maxlength=16 placeholder="Name your starter" required autocomplete=off></label>'+btn('Begin our first feeding','begin()',true)
 const glass=$('glass'),pick=$('pick')
 glass.parentElement.hidden=true
 $('preview').outerHTML='<div class="turntable"><button aria-label="Previous jar" id=prevGlass>‹</button><canvas id=preview width=620 height=420></canvas><button aria-label="Next jar" id=nextGlass>›</button></div><div id=jarTitle aria-live=polite></div>'
 function cycle(step){glass.selectedIndex=(glass.selectedIndex+step+glass.length)%glass.length;paintPreview()}
 $('prevGlass').onclick=()=>cycle(-1);$('nextGlass').onclick=()=>cycle(1)
 let startX=null
 $('preview').onpointerdown=e=>{startX=e.clientX;e.target.setPointerCapture(e.pointerId)}
 $('preview').onpointerup=e=>{if(startX!==null&&Math.abs(e.clientX-startX)>30)cycle(e.clientX<startX?1:-1);startX=null}
 if(trial==='welcome')welcome.insertAdjacentHTML('beforeend','<p class=muted>Preview only · Your saved jar stays untouched.</p>');welcome.oncancel=e=>e.preventDefault();welcome.showModal()
 function paintPreview(){$('jarTitle').textContent=glass.options[glass.selectedIndex].text+'  ·  '+(glass.selectedIndex+1)+' / '+glass.length;s.jar=$('glass').selectedIndex;s.flour=$('pick').selectedIndex;c=$('preview').getContext('2d');c.clearRect(0,0,620,420);c.lineCap='round';c.lineJoin='round';jar(310,365,.96,-1,3.6);c=ctx}
 $('glass').onchange=$('pick').onchange=paintPreview;paintPreview()
}
function begin(){
 s.jar=$('glass').selectedIndex;s.flour=$('pick').selectedIndex;let input=$('given');if(!input.value.trim()){input.placeholder='Choose a name';input.focus();return}
 s.name=input.value.trim();fresh=false;s.born=now();s.log={'We met':now()};s.fed=now();s.offset=13;welcome.close();save();feed()
}
const titles=[...bread,...sweet].map(a=>a.slice(a.indexOf(' ')+1))
const flavors=['A crackling crust and an open crumb','Soft slices for lunch','Dimpled dough with rosemary oil','A chewy ring with a seeded crust','A ribbon of cinnamon sugar','A golden garlic butter crust','Griddle bread with a tender center','Stretch the rim and place toppings','Golden edges and maple syrup','A crisp grid with soft centers','Thin, crisp squares','Cut hearts and pipe your own icing','Fudgy chocolate squares','A tender fruit loaf','Flaky, folded layers']
function plate(n,big=false){return '<span class="plate '+(big?'herofood':'')+'" style="background-position:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%"></span>'}
function demoBake(n){cook(+(n>=8),n>=8?n-8:n,-1,true)}
function cook(type,i,k,practice=false){
 const n=type?8+i:i,title=titles[n]
 let steps=recipeSteps(n)
 const previousBadges=badgeList().filter(([,v,m])=>v>=m).length
 start((practice?'Practice · ':'')+title,steps,false,()=>{
 if(!practice){
 if(type){if(ready(k))s.kids[k].last=now();else s.extra--}else{s.used=true;s.remaining=75;resetAge(10);log('First bread together')}
 s.finish[s.bakes.length]=mistakes
 if(!mistakes&&!s.cleanRuns.includes(n))s.cleanRuns.push(n)
 earn(7,5,Math.max(2,8-mistakes),'Baked '+titles[n]+(mistakes?' with a little help':' perfectly'));pal.picnicFood=n;s.bakes.push((type?sweet:bread)[i]);log('Our first bake');if(s.bakes.length===100)log('100 bakes!');save()
 }
 pop('Look what we made!','love')
 let badges=badgeList().filter(([,v,m])=>v>=m).length
 show(title,(!practice&&badges>previousBadges?btn('New badge · View collection','challenges()',true):'')+(n===11&&lastCookies?'<img id=snap src="'+lastCookies+'">':plate(n,true))+'<p>'+(practice?'Practice complete. Your ingredients are untouched.':'Bake #'+s.bakes.length+' · '+(mistakes?countText(mistakes,'correction')+' along the way':'A clean bake!'))+'</p>'+(n===0?'<p class=muted>This lesson compresses the rests and bake. Check the full-size recipe for real timing.</p><a target="_blank" rel="noopener" href="https://www.kingarthurbaking.com/recipes/no-knead-sourdough-bread-recipe">Full-size recipe</a>':'')+(n===11&&lastCookies?'<a download="my-cookies.jpg" href="'+lastCookies+'">Save my cookies</a>':'')+'<br>'+btn('Back to shelf','panel.close()',true)+btn('Scrapbook','book()'))
 })
 task.recipe=n;task.helper=ready(k)?k:-1;mistakes=0;lastCookies=''
}
let mistakes=0,lastCookies='',ink=0
const frosting=['#fff7de','#ef7793','#643520','#80bc9f','#cda0e6']
const centers=[[-85,-163],[82,-164],[0,-29]]
const crumbs=[[-109,-171],[0,-93],[105,-149]]
function setupExtra(t,k){
 t.mess=null;t.paths=[];t.decorated=[0,0,0];t.start=T;t.trouble=0
 $('inks').hidden=k!=='ice'
 if(k==='ice')chooseInk(0)
}
function chooseInk(i){ink=i;$('inks').innerHTML=frosting.map((color,j)=>'<button class="'+(j===i?'on':'')+'" aria-label="'+['Vanilla','Berry','Chocolate','Mint','Lavender'][j]+' icing" style="background:'+color+'" onclick="chooseInk('+j+')"></button>').join('')+'<button aria-label="Finish cookies" style="background:#fff9e9" onclick="finishIce()">✓</button>'}
function finishIce(){
 if(!task||task.kind!=='ice'||task.busy)return
 if(task.decorated.some(n=>n<24)){readout.textContent='Draw a little icing on every heart';return}
 let shot=document.createElement('canvas');shot.width=680;shot.height=780
 let scale=scene.width/W
 shot.getContext('2d').drawImage(scene,(X-185*Z)*scale,(Y-380*Z)*scale,370*Z*scale,425*Z*scale,0,0,680,780)
 lastCookies=shot.toDataURL('image/jpeg',.9);pass()
}
function spill(t,reason){if(t.mess)return;sound('boing');if(t.care&&!s.tutorial&&t.name!=='Split a culture'&&s.spot!==3&&!trouble()&&!life.issue){cause('spill');t.createdSpill=true}t.mess=[false,false,false];t.drag=null;mistakes++;readout.textContent=reason+' · Wipe all three splashes'}
function showMess(t){crumbs.forEach(([x,y],i)=>{if(t.mess[i])return;oval(x,y,35,27,'#69372155');for(let j=0;j<13;j++)oval(x+Math.cos(j*5)*26,y+Math.sin(j*5)*18,6+j%4,5+j%3,'#fff6d4');oval(x,y,26,19,'#ffefc8');line('M'+(x-12)+' '+y+'l24 -5',null,3,'#b88855')})}
function extraGesture(t,e,phase,x,y){
 const k=t.kind
 if(!t.mess&&!['transfer','returnJar','knead','place','pour','flip','timing','ice'].includes(k))return false
 if(phase===0){
 if(t.drag)return true
 scene.setPointerCapture(e.pointerId)
 t.drag={x,y,sx:x,sy:y,id:e.pointerId,stroke:null,at:T}
 if(!t.mess&&k==='place'){
 let i=centers.findIndex(([a,b])=>dist(a,b,x,y)<48)
 if(i>=0){t.marks[i]=true;readout.textContent=t.marks.filter(Boolean).length+' of 3';if(t.marks.filter(Boolean).length===3)pass()}
 else if(++t.trouble>=2){spill(t,'Missed the dough');t.trouble=0}else readout.textContent='Aim inside a dotted circle'
 }
 }
 let d=t.drag;if(!d||d.id!==e.pointerId)return true
 let travel=dist(d.x,d.y,x,y);d.x=x;d.y=y
 if(t.mess){
 if(phase===1&&travel>0)crumbs.forEach(([a,b],i)=>{if(dist(x,y,a,b)<43)t.mess[i]=true})
 if(t.mess.every(Boolean)){if(t.createdSpill){life.issue='';life.cleared=[];t.createdSpill=false;save()}t.drag=null;t.mess=null;t.start=T;readout.textContent=t.goal?'Clean again · Top up to '+t.goal+' g':t.hint}
 }else if(k==='ice'){
 let index=centers.findIndex(([a,b])=>c.isPointInPath(heartPath(),x-a,y-b))
 if(index>=0){
 if(!d.stroke||d.stroke.index!==index){d.stroke={index,ink,pts:[]};t.paths.push(d.stroke)}
 if(travel>0||!d.stroke.pts.length){d.stroke.pts.push([x,y]);t.decorated[index]+=Math.min(12,travel)}
 let n=t.decorated.filter(v=>v>=24).length;readout.textContent=n===3?'All decorated · Tap ✓ when ready':n+' of 3 hearts decorated'
 }else d.stroke=null
 }else if(k==='knead'){
 if(d.sy> -120&&y< -160&&Math.abs(x)<133)d.push=true
 if(d.push&&y> -83){t.drag=null;t.n++;readout.textContent=t.n+' of 3 folds';if(t.n===3)pass()}
 else if(phase===2)readout.textContent='Keep holding · Push up and fold back'
 }else if(phase===2){
 if(k==='transfer'||k==='returnJar'){
 if((k==='transfer'?d.sx< -35&&x>45:d.sx>35&&x< -45)&&Math.abs(y+167)<172)pass()
 else readout.textContent=t.hint
 }
 if(k==='timing'){
 if(d.at<(t.lockUntil||0))readout.textContent='Let the tray settle for a second';else if(y-d.sy<45)readout.textContent='Pull down to take it out'
 else if(Math.abs(Math.sin((d.at-t.start)*1.55))<.41)pass()
 else{if(t.batch)t.batch.shade=1;t.trouble++;mistakes++;readout.textContent='Missed it · Wait for the next green band';t.start=T+1; t.lockUntil=T+1}
 }
 if(k==='flip'){if(d.sy> -108&&y< -177)pass();else {mistakes++;readout.textContent='Start at the bottom and flick up'}}
 if(k==='pour'){if(d.sy< -185&&dist(x,y,0,-76)<83)pass();else if(travel>0||dist(x,y,d.sx,d.sy)>50)spill(t,'Batter spilled')}
 }
 if(phase===2)t.drag=null;return true
}
function bakingBackdrop(t){
 if(bench.naturalWidth){
 let ww=bench.width,hh=bench.height,r=Math.max(W/ww,H/hh);c.drawImage(bench,(W-ww*r)/2,(H-hh*r)*.45,ww*r,hh*r)
 }
 let lean=t.drag?clamp(t.drag.x/12,-12,12):Math.sin(T*2)*3
 jar(X+(114+lean)*Z,Y-246*Z,Z*.47)
 if(t.helper>=0)jar(X-132*Z,Y-242*Z,Z*.32,t.helper)
}
function heartPath(){return new Path2D('M0 56C-22 32 -72 3 -65 -31C-60 -64 -22 -71 0 -38C22 -71 60 -64 65 -31C72 3 22 32 0 56Z')}
function cookie(x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);let p=heartPath();c.translate(0,5);c.fillStyle='#994823';c.fill(p);c.translate(0,-5);c.fillStyle=grad(0,-60,0,55,'#e99841','#ffda8e','#d68035');c.fill(p);c.strokeStyle='#8d481e';c.lineWidth=3;c.stroke(p)
 c.clip(p);for(let i=1;i<35;i++)oval(57*Math.sin(i*43),52*Math.cos(i*74),2,1.5,i%2?'#bc7644':'#ffe9ac')
 c.restore()
}
function batter(x,y,w,h,crust=false){
 c.save();c.translate(x,y);c.scale(w/100,h/76)
 oval(0,7,103,76,'#65331249');oval(0,0,100,76,grad(0,-76,0,75,...(crust?['#a64c20','#ed933e','#ffcb69','#994521']:['#f6d598','#fff2cb','#ffdfa0','#d5924c'])),3,'#a66031')
 for(let j=0;j<42;j++)oval(87*Math.sin(j*342)*Math.cos(j),60*Math.sin(j),2+j%2,1.5,j%3?'#fff7da99':'#b6794855')
 line('M-74 -31Q-48 -63 6 -60',null,5,'#fff5d6aa');c.restore()
}
function drawBake(t){
 let d=t.drag,k=t.kind,n=t.recipe,drag=d?clamp(d.y-d.sy,-97,100):0
 if(t.goal||k==='starter'){
 oval(0,-82,146,118,'#477975',4);oval(0,-109,155,118,'#bfddd1',4);oval(0,-112,142,107,'#fff7d9',3);oval(0,-108,132,95,n>=8?'#e5b378':'#ebcca1',2)
 for(let i=0;i<44;i++)oval(Math.cos(i*52)*100,Math.sin(i)*52-109,3+i%4,3,n===11&&i%4===0?'#754327':'#fff5db');return
 }
 if(k==='oven'||k==='timing'){
 let oven=k==='oven',offset=oven?(d?clamp(d.y-d.sy,-151,10):0):-143
 box(-186,-255,372,228,24,'#31504d',4);box(-173,-242,346,199,17,'#66847b',3)
 box(-160,-203,320,145,12,grad(0,-203,0,-58,'#46242a','#934326','#ffad52'),5)
 for(let i=0;i<3;i++){oval(-118+i*43,-224,14,14,'#fff0ca',3);line('M'+(-118+i*43)+' -225l5 -10')}
 box(33,-237,108,27,6,'#272a27');txt(n===0?'450 °F':'HEAT',85,-223,16,'#ffcf81')
 for(let i=0;i<4;i++)box(-153,-135+i*20,306,4,2,'#f9bf7d')
 c.save();c.translate(d&&oven?clamp(d.x,-60,60):0,-25+offset*.72);box(-133,-51,266,101,14,'#ab8c63',4);box(-125,-46,250,86,12,'#ffedc4',2)
 if(t.batch){for(let j=0;j<6;j++)swirl((j%3-1)*67,Math.floor(j/3)*42-21,bunSize(t.batch,t.batch.order[j])*.45,!oven,t.batch)}else if(n===11)for(let i=-1;i<=1;i++)cookie(i*80,0,.52)
 else if([2,7,10,12].includes(n)){box(-99,-36,198,66,n===7?30:10,n===12?'#733823':n===7?'#d76a40':'#e6a54f',3);for(let i=0;i<19;i++)oval(Math.sin(i*7)*81,Math.cos(i*42)*21,6,4,n===7?'#ffe7a3':n===2?'#718048':'#9f5930')}
 else if([3,6,8,14].includes(n)){for(let i=-1;i<=1;i++){batter(i*78,0,34,27,!oven);if(n===3)oval(i*78,0,11,8,'#e7d4b2',2)}}
 else if(n===9){box(-82,-38,164,67,8,'#efb74d',2);for(let i=0;i<9;i++)for(let j=0;j<3;j++)box(-76+i*17,-31+j*18,13,14,3,'#be742b')}
 else{batter(0,0,78,38,!oven);for(let j=-1;j<2;j++)line('M'+(j*32-10)+' -17l21 33',null,5,'#b17340')}
 c.restore()
 if(!oven){
 let f=Math.sin((T-t.start)*1.55)
 box(-147,-19,294,27,12,'#ecd09f',3);box(-53,-17,106,23,5,'#648257');oval(130*f,-6,10,15,'#fffdef',3)
 txt('Pull down on green',0,30,17)
 for(let j=0;j<4;j++){let xx=-100+j*64;line('M'+xx+' -161q-18 -15 0 -27t0 -22',null,3,'#fff5d67a')}
 }
 return
 }
 if(k==='ice'||k==='place'){
 if(k==='place')box(-176,-231,352,274,61,'#ffe2a8',3,'#af7341')
 centers.forEach(([a,b],i)=>{
 if(k==='ice'||t.marks[i]&&n===11)cookie(a,b)
 else if(!t.marks[i]){c.setLineDash([6,6]);oval(a,b,41,41,'#fff5d255',4,'#487569');c.setLineDash([])}
 else if(n===14)batter(a,b,43,38)
 else{oval(a,b,31,21,n===7?'#be4427':'#cd8f47',2);for(let j=0;j<8;j++)oval(a+25*Math.sin(j*47),b+15*Math.cos(j),5,4,n===12?'#532716':n===2?'#758443':'#ffedac')}
 })
 if(k==='ice')for(let path of t.paths){
 c.beginPath();let [x,y]=path.pts[0];c.moveTo(x,y);c.lineTo(x+.1,y+.1);for(let [a,b] of path.pts)c.lineTo(a,b)
 c.strokeStyle='#8e593799';c.lineWidth=12;c.stroke();c.strokeStyle=frosting[path.ink];c.lineWidth=9;c.stroke()
 }
 return
 }
 if(k==='pour'||k==='flip'){
 oval(0,-83,125,104,'#393533',5);oval(0,-86,110,89,'#68564a',3)
 if(k==='pour'){oval(d?.x??0,d?.y??-230,72,42,'#509181',4);oval(d?.x??0,(d?.y??-230)-9,64,32,'#ffdaa1',3);guide(0,-228,0,-85)}
 else{batter(0,-86+drag/2,85,64,true);guide(0,-26,0,-199)}
 return
 }
 let knead=k==='knead',dy=knead?drag*.36:0
 batter(0,-105+dy,109-Math.abs(dy)*.5,78+Math.abs(dy)*.8)
 if(knead){
 if(d)oval(d.x,d.y,37,18,'#a3653644')
 if(d?.push)guide(0,-172,0,-49);else guide(0,-49,0,-175)
 }
 if(k==='shape'&&n>=8){let y=d?.y??-186;box(-151,y-7,302,14,7,'#9a5726',3);box(-105,y-21,210,42,12,grad(0,y-21,0,y+21,'#a95d2a','#ffd395','#ba6d34'),3)}
}
function recipeSteps(n){let type=n>=8
 let steps=n===0?[['starter','Keep the culture going','Drag a spoonful from the jar to the bowl. Use 75 g of ripe starter and keep 75 g to feed again.','Move starter into the bowl'],['water','Add water','Move the pitcher over the bowl. Release when the scale reads 131 g.','',131],['flour','Add bread flour','Pour in 198 g of flour. The starter contributes flour and water too.','',198],['salt','Add salt','Add 6 g of salt for flavor and dough strength.','',6]]:[['starter',type?'Spoon in the discard':'Scoop the starter',type?'Drag a portion into the prepared ingredients. Discard adds flavor to the batter.':'Bring a spoonful of bubbly starter to the prepared flour mixture.','Drag the spoon to the bowl']]
 steps.push(['mix','Combine','Mix until evenly hydrated.','Follow the arrow'])
 if(!type){
 if(![0,2].includes(n))steps.push(['knead','Knead the dough','Push away with the heel of your hand, then fold the dough back toward you. Repeat three times to build elasticity.','Push up, then pull back'])
 steps.push(['fold','Build strength','Fold each highlighted edge into the center. Resting between folds helps the dough stretch. Rest time passes quickly here.','Fold from four sides'])
 }
 if([0,1,3,4,5,6,7,10,11,14].includes(n))steps.push(['shape',n===0?'After a cold rest':type?'Roll out the dough':'Shape the dough',n===0?'After a cold rest, round the dough and rest it for 15 minutes. Pull toward you twice to tighten the surface.':type?'Roll toward yourself twice to even out the thickness before cutting.':'Draw the dough toward you twice to give it a smooth outer skin.','Two strokes toward you'])
 if(n===0||n===5)steps.push(['score','Score the loaf','Once proofed, slash along the guide in one stroke so the crust can open as it bakes.','Trace the diagonal'])
 if([2,3,4,5,7,10,11,12,13,14].includes(n))steps.push(['place',({2:'Dimple the focaccia',3:'Seed the bagels',4:'Spread cinnamon sugar',5:'Scatter garlic',7:'Top the pizza',10:'Dock the crackers',11:'Cut three hearts',12:'Scatter chocolate chips',13:'Add banana slices',14:'Cut the biscuits'})[n],'Press each marked spot on the dough. '+(n===11?'Keep the cutters apart so the edges stay neat.':n===2?'The wells hold rosemary oil.':n===10?'Small holes release steam for a crisp snap.':'Space the portions evenly.'),'Press inside each ring'])
 if([6,8,9,12,13].includes(n))steps.push(['pour','Fill the pan','Drag the bowl to the center. Keep the mixture inside the rim.','Draw the bowl down into the pan'])
 if([6,8].includes(n))steps.push(['flip','Flip on the griddle','When bubbles appear, slide the spatula underneath and flick upward.','Lift from the lower edge'])
 else steps.push(['oven',n===9?'Close the waffle iron':'Into the oven',n===0?'Preheat to 500°F. Slide in the covered loaf, then reduce to 450°F. Steam helps the crust expand.':'Slide the tray up the middle of the guides. Keep it level so nothing slips off.','Slide up the center'])
 steps.push(['timing','Watch the color','Slide the mitt down when the pointer enters the green band. Too early or too late means a little extra attention.','Wait for green · Pull down'])
 if(n===11)steps.push(['ice','Decorate your cookies','After cooling, pick an icing color and draw on each heart. Switch colors whenever you like.','Pipe on all three hearts'])
return steps}
