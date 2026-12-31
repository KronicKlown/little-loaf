// Daily life. Times in the save are wall-clock milliseconds. Animation uses T.
const livingDemo=['oops','bored','rolls'].includes(trial)
const life=s.life??={last:now(),xp:Math.min(48,s.pets+s.bakes.length*5+pal.points),gold:6,owned:[],styles:{},habits:[0,0,0,0,0,0,0,0],notes:[],times:[0,0,0,0],count:0,plants:0}
const traits=['Sweetheart','Mischievous','Sleepyhead','Curious','Energetic','Shy','Dramatic','Foodie']
const quirks=['Leans in for a kiss','Finds flour irresistible','Naps and dreams of toast','Follows the light across the window','Shows off little hops','Peeks out after a quiet moment','Swoons for attention','Sniffs the air for fresh bread']
const friends=['Acquaintances','Little friends','Companions','Best friends','Inseparable','Soulmates'],gates=[0,6,16,30,55,90]
const level=()=>gates.filter(n=>n<=life.xp).length-1
const nature=()=>{let scores=life.habits.slice();scores[[3,0,4,2][s.flour]]+=2;return fave(scores)}
const timeSlot=()=>Math.floor(new Date().getHours()/6)
const rooms=picture('rooms'),radio=new Audio('radio.mp3')
radio.loop=true;radio.volume=.26
let prevDayFrame=0,quiet=0,pausePranks=0,dayAct='',actUntil=0,nextAct=6,slosh=0,sloshV=0,cleaning=false,rag=null,studio=null,away=now()-life.last,incidentY=0
function note(t){life.notes.unshift([now(),t]);life.notes.length=Math.min(life.notes.length,35)}
function touchLife(){quiet=0;life.last=now();dayAct='';actUntil=0;wish=null}
function earn(type,amount,coins,msg){let was=level();touchLife();life.habits[type]+=amount;life.xp+=amount;life.gold+=coins
 if(msg)note(msg)
 if(level()>was){note('We became '+friends[level()].toLowerCase()+'!');log(friends[level()]);burst(X,Y-190*Z,19,'heart')}
 save()}
function dailyPet(kind){let pay=now()-(life.pat||0)>60000;if(pay)life.pat=now();earn(kind,pay?2:0,pay?1:0)}
function music(){if(life.radio&&!document.hidden&&radio.paused)radio.play().catch(()=>{});else if(!life.radio||document.hidden)radio.pause()}
document.addEventListener('pointerdown',()=>{music();if(!task&&!out&&!panel.open&&!welcome.open)wakeSound()},{passive:true})
document.addEventListener('visibilitychange',()=>{music();if(document.hidden){life.left=now();save()}else{away=now()-(life.left||now());returnVisit()}})
function foley(k){
 if(!voice||pal.mute)return
 let ac=voice,d={pour:.39,rub:.18,crust:.5,rain:.8,oven:.4}[k]||.14,len=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,len,ac.sampleRate),v=b.getChannelData(0)
 for(let i=0;i<len;i++)v[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/len)*(k==='crust'?(i%3100<260?1:.05):1)
 let src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=b;f.type='bandpass';f.frequency.value=({pour:720,rub:340,crust:3900,rain:2400,oven:170})[k]||1100;g.gain.value=k==='rain'?.023:.11;src.connect(f).connect(g).connect(ac.destination);src.start()}
const issues={
 flour:['Who tipped the flour?','I tried to make a snow angel.','Wipe the flour off the shelf.'],
 spill:['A sticky accident','I got a little carried away…','Rub away the three sticky drips.'],
 dizzy:['Too much spinning','My bubbles are doing flips!','Hold a steady finger on my cheek for two seconds.'],
 hungry:['Running on empty','My bubbles have gone quiet.','A fallen starter with a sharp aroma needs a refresh. Keep 50 g, then mix in equal weights of flour and water.'],
 grime:['Sticky glass','I feel a little green…','Move me to fresh glass and scrub the old jar.'],
 overflow:['Over the rim','I grew right out of my jar!','Clean the spill, then check the rise mark.']
}
function trouble(){if(s.tutorial||s.spot===3)return ''
 return life.issue|| (age()>=14?'hungry':age()>=9&&now()-s.clean>10*hr?'grime':'')}
function cause(k){if(life.issue)return;life.issue=k;life.when=now();life.cleared=[];life.count++;wish=null;until=0;moveClip=null;dayAct='';note(issues[k][0]);sound('boing');save()}
function recovered(k){life.issue='';life.cleared=[];cleaning=false;rag=null;pausePranks=T+140;document.body.classList.remove('mending');earn(0,2,1,'We solved it together · '+issues[k][0]);sound('coo');burst(X,Y-125*Z,15,'heart');pop('Much better. Thank you!','love',3100)}
function returnVisit(){if(storefront||fresh||s.tutorial||out||task||s.spot===3||livingDemo)return
 if(!trouble()&&away>3*hr&&now()-life.last>3*hr)cause(age()>=6&&age()<9?'overflow':'flour')
 if(away>hr&&!trouble())pop('I missed you!','love',3500)
 let slot=timeSlot();if(now()-(life.visit||0)>hr){if(life.times[slot]>=3&&slot===fave(life.times)&&!trouble())pop('Our usual time!','wink',3600);life.times[slot]++;life.visit=now();save()}
 away=0}
function tickLife(){
 let elapsed=clamp(T-prevDayFrame,0,1),dt=Math.min(.06,elapsed);prevDayFrame=T
 sloshV+=(-slosh*32-sloshV*5)*dt;slosh=clamp(slosh+sloshV*dt,-.18,.18)
 if(storefront||s.tutorial||fresh||document.hidden||panel.open||welcome.open||$('keepsake').open||studio||s.spot===3||down)return
 if(cleaning&&rag&&trouble()==='dizzy'&&T-rag.at>=2)recovered('dizzy')
 if(trouble()){wish=null;dayAct='';return}
 if(T>=pausePranks)quiet+=elapsed
 let limit=livingDemo?(nature()===1?35:55):(nature()===1?100:165)
 if(T>=pausePranks&&quiet>=limit){cause(rise()>.92?'overflow':life.count%2?'spill':'flour');return}
 if(T>=pausePranks&&quiet>=limit-9){dayAct='scheme';actUntil=T+1;wish=null;return}
 if(T>actUntil)dayAct=''
 if(T>nextAct&&now()>until){
 nextAct=T+8+Math.random()*5;let n=nature()
 let learned=pal.tricks.findIndex(v=>v===3)
 if(learned>=0&&Math.random()<.23){perform(learned);return}
 dayAct=Math.random()<.55?['kiss','scheme','nap','window','bounce','peek','drama','sniff'][n]:['window','bubble','nap','bounce','bubble'][Math.floor(Math.random()*5)]
 actUntil=T+(dayAct==='nap'?6:3)
 if(dayAct==='bounce')animatePet(0,'laugh',.88)
 if(dayAct==='kiss')burst(X,Y-125*Z,4,'heart')
 if(dayAct==='sniff')pop('Is that cinnamon?','curious')
 if(dayAct==='bubble')sloshV=.21
 if(dayAct==='drama')pop('A moment together?','sad')
 }}
function lifeFace(m){let k=trouble()
 if(studio)return studio.pose
 if(k)return k==='flour'?'surprise':'sick'
 if(s.spot===3)return 'sleep'
 if(down||now()<until)return m
 return ({nap:'sleep',window:'watch',bubble:'surprise',scheme:'wink',kiss:'kiss',peek:'curious',sniff:'watch'})[dayAct]||m}
function lifePose(){
 if(out||studio)return
 if(dayAct==='scheme')c.rotate(.05*Math.sin(T*4));if(dayAct==='kiss')c.rotate(.095);if(dayAct==='nap')c.rotate(-.09)
 if(dayAct==='peek')c.rotate(.16*Math.sin(T*2))
 if(dayAct==='drama')c.rotate(-.16)
 if(trouble()&&trouble()!=='flour')c.rotate(.035*Math.sin(T*4))
 if(down&&!down.band) c.rotate(.065*clamp((px-X)/(100*Z),-1,1))
 c.translate(0,2*Math.sin(T*2.6))}
function upsetFace(){
 oval(0,-3,97,53,'#a2c267b8')
 for(let i of [-1,1]){c.save();c.scale(i,1);line('M60 -26Q43 -21 29 -32',null,5);line('M60 -14L33 -6L59 1',null,6);oval(66,16,20,12,'#87b569');c.restore()}
 line('M-25 19Q-18 8 -10 17T5 16T25 19',null,5)
 let y=-21+7*Math.sin(T*3);line('M78 '+y+'q-18 25 0 26q18 -1 0 -26','#88deec',2,'#458397')}
function dots(){return trouble()==='flour'?[[-135,24],[0,49],[134,26]]:[[-104,-181],[82,-222],[110,-17]]}
function afterJar(){
 let k=trouble();c.save();c.translate(X,Y);c.scale(Z,Z)
 if(s.spot===3){box(-128,-89,256,94,20,'#839fb3',4);for(let i=-110;i<=110;i+=22)line('M'+i+' -79v74',null,7,'#aecad7');box(-134,-100,268,25,11,'#fff3de',3);box(-195,-35,75,39,7,'#ffe389',3);txt('Butter',-158,-15,14)}
 if(dayAct==='nap'||s.spot===3){oval(126,-245,11,10,'#fff9ec');oval(142,-272,16,14,'#fff9ec');oval(139,-320,48,41,'#fff9ec',2);sprite(1+Math.floor(T/6)%3,139,-320,54)}
 if(dayAct==='kiss'||(level()>=4&&T%42<5&&!k))line('M0 -210C-61 -257 -66 -184 0 -151C66 -184 61 -257 0 -210',null,8,'#fffdf3cc')
 if(['spill','flour','overflow'].includes(k))dots().forEach(([x,y],i)=>{if(life.cleared?.includes(i))return
 if(k==='flour'){for(let j=0;j<20;j++)oval(x+Math.sin(j*3)*32,y+Math.sin(j*13)*12,6+j%6,5,'#fffbe7');oval(x,y,27,13,'#fffdf6')}
 else if(k==='spill'||i===2){for(let j=0;j<8;j++)oval(x+28*Math.cos(j*5.4),y+23*Math.sin(j*5.4),3+j%4,3+j%3,'#ffdf9f',1,'#c38854');oval(x,y,24,16,'#ffe2a8',2,'#bf8057');oval(x+8,y+9,11,15,'#ffe2a8');oval(x-7,y-4,8,4,'#fff5d2')}
 else{let a=-310;line('M'+x+' '+a+' Q'+(x-14)+' '+(y-50)+' '+x+' '+y,null,24,'#bf793c');line('M'+x+' '+a+' Q'+(x-14)+' '+(y-50)+' '+x+' '+y,null,20,'#ffdfa3');oval(x,y,18,16,'#ffdfa3',2,'#ad7139')}
 if(cleaning){c.setLineDash([6,6]);oval(x,y,40,36,null,3,'#a5333d');c.setLineDash([])}})
 if(k==='dizzy'&&cleaning){c.beginPath();c.arc(0,-88,65,-Math.PI/2,-Math.PI/2+6.28*(rag?Math.min(1,(T-rag.at)/2):1));c.strokeStyle=rag?'#54865d':'white';c.lineWidth=7;c.stroke()}
 c.restore()
 if(cleaning&&rag&&k!=='dizzy'){prop(13,px,py,86,.2)}
}
function diagnose(){let k=trouble();if(!k)return care()
 let [title,why,fix]=issues[k]
 page(title,'<div class=hero><canvas id=avatar width=240 height=290></canvas><div><strong>'+escapeText(s.name)+'</strong><small>'+why+'</small></div></div><div class=note>'+fix+'</div>'+btn(({hungry:'Feed by weight',grime:'Clean the jar',dizzy:'Settle the bubbles'})[k]||'Pick up the cloth',({hungry:'feed()',grime:'wash()'})[k]||'fixShelf()',true)+'<p class=pretty>Nothing is lost. Finish the repair and carry on.</p>',{tab:0,back:true});portrait()}
function fixShelf(){panel.close();cleaning=true;document.body.classList.add('mending');$('repair').textContent=trouble()==='dizzy'?'Hold on my cheek · 2 seconds':'Rub each dotted patch'}
function mend(e,p){
 holdSurface(e);track(e);let k=trouble(),x=(px-X)/Z,y=(py-Y)/Z
 if(!p){if(rag||k==='dizzy'&&dist(x,y,0,-88)>90)return;scene.setPointerCapture(e.pointerId);rag={id:e.pointerId,at:T,x,y}}
 if(!rag||e.pointerId!==rag.id)return
 if(k==='dizzy'){if(dist(x,y,0,-88)>90){rag=null;return}if(dist(x,y,rag.x,rag.y)>34)rag={id:e.pointerId,at:T,x,y}}
 else if(p===1&&dist(x,y,rag.x,rag.y)>6){dots().forEach(([a,b],i)=>{if(dist(a,b,x,y)<53&&!life.cleared.includes(i)){life.cleared.push(i);foley('rub');burst(px,py,4);save()}});if(life.cleared.length===3)recovered(k)}
 if(p===2)rag=null}
function startDemo(k){life.count=0;s.tutorial=false;s.spot=0;s.fed=now();s.offset=2;fresh=false;life.issue='';life.cleared=[];if(k==='oops')cause('spill');else if(k==='bored')quiet=nature()===1?26:46;else buns(true)}
const places=['Bakery window','Copper farmhouse','Seaside cottage','Sakura bakery','Maple cabin']
const stock=[['Copper farmhouse',6,11,'room',1],['Seaside cottage',10,11,'room',2],['Sakura bakery',14,11,'room',3],['Maple cabin',18,11,'room',4],['Basil pot',3,5,'plant',1],['Berry ribbon',4,12,'bow',1],['Gilded swing-top',7,7,'gold',1],['Walnut shelf',5,9,'wood',1],['Lucky whisk',8,3,'tool',1],['Honey ball',6,14,'ball',1],['Cardamom bun filling',9,1,'spice',1],['Coffee mug',3,13,'coffee',1]]
function shop(){
 let list=stock.map(([name,cost,i,key,value],n)=>row(n<4?40+n:[22,26,30,31,27,14,24,23][n-4],name,(life.owned.includes(n)?life.styles[key]===value?'In use · Tap to put away':'Owned · Tap to use':cost+' wheat'),'buyItem('+n+')'))
 page('The wheat shop','<div class=note><b>'+life.gold+' golden wheat</b><br>Earn 4 for feeding, 2 for glass care and up to 8 for baking. Your first picnic reward each day earns 3.</div>'+section('Kitchen scenes')+list.slice(0,4).join('')+section('For our shelf')+list.slice(4).join('')+'<p class=pretty>The whisk widens the weighing tolerance. The honey ball glows during catch. Cardamom adds a twist to the bun recipe.</p>',{render:shop})}
function buyItem(n){let [name,cost,i,key,value]=stock[n]
 if(!life.owned.includes(n)){if(life.gold<cost){panel.querySelector('.note').textContent='You need '+(cost-life.gold)+' more wheat for '+name+'.';panel.querySelector('.page').scrollTop=0;return}
 life.gold-=cost;life.owned.push(n);note('Brought home '+name)}
 life.styles[key]=life.styles[key]===value?0:value;save();sound('coo');let y=panel.querySelector('.page').scrollTop;goingBack=true;shop();panel.querySelector('.page').scrollTop=y}
function drawRoom(){let n=life.styles.room;if(!n||!rooms.naturalWidth)return false
 let w=rooms.width/2,h=rooms.height/2,bw=Math.max(W,Math.min(H*1.5,W*2.1)),sw=(w-6)*W/bw
 c.drawImage(rooms,((n-1)%2)*w+(w-sw)/2,Math.floor((n-1)/2)*h+3,sw,h-6,0,0,W,H);return true}
function atmosphere(hour){
 let q=life.styles,date=new Date(),r=Math.min(32,W*.069,H*.047),x=W*.102,y=Math.max(130,H*.252)
 if(s.spot===3){box(0,0,W,H,0,'#709abc55');box(0,H*.8,W,13,5,'#d3ecf4b3')}
 else if(hour>=6&&hour<18){c.save();c.globalAlpha=.08;c.translate((hour-12)*W/24+20*Math.sin(T*.08),0);line('M'+W*.28+' 0 L'+W*.56+' 0 L'+W*.91+' '+H+' L'+W*.51+' '+H+'Z','#fff7bd',0);c.restore()}
 if(q.wood){for(let i=0;i<5;i++){box(0,H*(.67+i*.066),W,H*.066,0,['#9b593f','#944e37'][i%2],1,'#693722');for(let j=0;j<5;j++)box(W*(.5+.4*Math.sin(56*i+j)),H*(.67+i*.066+j*.012),W*.18,1,1,'#fadd9a52')}}
 if(dayAct==='window'&&!down){px=X+Math.sin(T*.8)*110;py=H*.18;followUntil=T+.2}
 if(q.plant)prop(6,W*.91,H*.647,70+life.plants*4)
 if(q.coffee){let u=W*.09,v=H*.693;prop(7,u,v-20,78);for(let j=0;j<3;j++)for(let i=0;i<17;i++)oval(u+j*9-10+Math.sin(i*.48+T*3)*4,v-40-i*3,2,3,'#ffffff66')}
 if(birthday()||new Date().getMonth()===11&&new Date().getDate()===25)for(let j=0;j<12;j++)sprite(j%2?6:8,W*(j+.5)/12,H*.16+12*Math.sin(j),34)
 if(hour>=6&&hour<20&&date.getDate()%4===0&&T>(lifeRain||0)&&s.spot!==3&&!life.styles.room&&(s.season||Math.floor(((date.getMonth()+10)%12)/3)+1)!==4){lifeRain=T+.68;foley('rain')}}
let lifeRain=0
function waterHerb(){if(life.watered===new Date().toDateString()){pop('One drink a day!','wink');return}life.watered=new Date().toDateString();life.plants=Math.min(6,life.plants+1);earn(3,1,2,'Watered the windowsill basil');foley('pour');pop('Basil smells so good!')}
function birthday(){let d=new Date(),b=new Date(s.born);return b.getFullYear()<d.getFullYear()&&b.getMonth()===d.getMonth()&&d.getDate()===b.getDate()}
function dailyGift(){let day=new Date().toDateString();if(life.gift===day)return;life.gift=day;earn(0,1,birthday()?12:2,birthday()?'A birthday on our shelf!':'A little heart in the condensation');panel.close();dayAct='kiss';actUntil=T+5;pop(birthday()?'Happy birthday to us!':'I made this for you.','love')}
function diary(){
 let i=level(),n=nature()
 let html='<div class=hero><canvas id=avatar width=240 height=290></canvas><div><strong>'+traits[n]+'</strong><small>'+quirks[n]+'</small><b>'+friends[i]+'</b><small>'+(i<5?(gates[i+1]-life.xp)+' to '+friends[i+1]:life.xp+' hearts')+'</small></div></div>'
 if(life.gift!==new Date().toDateString())html+=btn(birthday()?'Open birthday surprise':'Open today’s little gift','dailyGift()',true)
 html+=row(11,'Wheat shop',life.gold+' golden wheat · '+(life.styles.room?places[life.styles.room]:life.classic?'Country kitchen':places[0]),'shop()')+row(7,'Family tree',s.kids.length+' little jars','treePage()')+row(9,'Our scrapbook','Photos, badges and bakes','book()')+section('Friendship')+friends.map((f,j)=>'<div class=journal><b>'+(i>=j?'✓ ':gates[j]+' ♥ · ')+f+'</b><small>'+['First pats','Blow a kiss','Family portrait poses','A hidden recipe','Window hearts','Golden portrait frame'][j]+'</small></div>').join('')
 html+=section('In my own words')+life.notes.map(([d,t])=>'<div class=journal><small>'+new Date(d).toLocaleDateString()+'</small><b>'+escapeText(t)+'</b></div>').join('')
 page(escapeText(s.name)===s.name?s.name+'’s journal':'Our journal',html,{render:diary});portrait()}
function treePage(){
 let html='<div class=note><b>'+escapeText(s.name)+'</b> · '+traits[nature()]+'<br>Original culture</div>'
 s.kids.forEach((kid,i)=>{let p=kid.parent??-1,gen=2;for(let j=p;j>=0;j=s.kids[j].parent??-1)gen++
 html+=row(7,babies[i]+' · Generation '+gen,'From '+(p<0?escapeText(s.name):babies[p])+' · '+traits[kid.trait??i],'babyPage('+i+')')
 if(s.extra&&s.kids.length<3&&ready(i))html+=btn('Split from '+babies[i],'split('+i+')')})
 page('Family tree',html+'<p class=pretty>Use a discard portion with a ready helper to pass on its personality. Three little jars fit on the shelf.</p>'+btn('Visit the nursery','nursery()'),{render:treePage})}
function childHug(i){panel.close();let b=s.kids[i];b.hugs=(b.hugs||0)+1;dailyPet(5);if(b.hugs%3===0){pop('What about me?','sad');burst(X,Y-125*Z,3)}else pop(['A jammy kiss!','Caught me!','Five more minutes…','Look at that!','Again!','A little closer…','Oh my goodness!','Is it snack time?'][b.trait??i],'love')}
function hiddenRecipe(){page('A Recipe for Happiness','<div class=secret><p>One cozy kitchen.<br>A little patience.<br>A handful of flour.<br>Someone to share it with.<br>And more love than you could ever measure.</p><p>I know how much you love taking care of Penelope, so I thought I’d make you a little Penelope who could love you back.</p><p>Love, Zack ♥</p></div>',{tab:1,back:true});log('The tucked-away recipe')}
function portraitMode(){panel.close();studio={pose:'love',light:0,arrange:0,plate:true};document.body.classList.add('studio');$('photoBar').innerHTML=btn('Pose','changePose()')+btn('Light','studio.light=(studio.light+1)%3')+btn('Arrange','studio.arrange=1-studio.arrange')+btn('Bake','studio.plate=!studio.plate')+btn('Save','snapShelf()',true)+btn('×','leaveStudio()')}
function changePose(){let poses=level()>=2?['love','laugh','wink','surprise','kiss','sleep']:['love','laugh'];studio.pose=poses[(poses.indexOf(studio.pose)+1)%poses.length]}
function leaveStudio(){studio=null;document.body.classList.remove('studio')}
function snapShelf(){leaveStudio();photo()}
function photoLayer(){if(studio.plate&&food.naturalWidth){let n=pal.picnicFood??0,u=food.width/4,v=food.height/4,r=Math.min(65,W*.15),x=W*(studio.arrange?.22:.78),y=H*.31;c.save();oval(x,y,r,r,'#fff2df',4);c.clip();c.drawImage(food,u*(n%4),v*Math.floor(n/4),u,v,x-r,y-r,r*2,r*2);c.restore()}
 if(studio.light)box(0,0,W,H,0,studio.light===1?'#ffb74738':'#34337842')
 if(level()===5)box(10,10,W-20,H-20,22,null,6,'#f3c561')}
const props=picture('props')
function prop(n,x,y,w,a=0){if(!props.naturalWidth)return;let u=props.width/4,v=props.height/4;c.save();c.translate(x,y);c.rotate(a);c.drawImage(props,(n%4)*u,Math.floor(n/4)*v,u,v,-w/2,-w/2,w,w);c.restore()}
