const tabNames=['Care','Baking','Options'], rootActions=['care()','bake()','options()']
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const art=n=>n>=40?'<span class="art roomTile" style="background-position:'+((n-40)%2*100)+'% '+(n>=42?100:0)+'%"></span>':n>=16?'<span class="art propTile" style="background-position:'+((n-16)%4)*100/3+'% '+Math.floor((n-16)/4)*100/3+'%"></span>':'<span aria-hidden="true" class="art" style="background-position:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%"></span>'
const countText=(n,word)=>n+' '+word+(n===1?'':'s')
const section=t=>'<div class="eyebrow section">'+t+'</div>'
function row(icon,name,sub,action){
 return '<button class=row onclick="'+action+'">'+art(icon)+'<span><strong>'+name+'</strong><small>'+sub+'</small></span><span class=chev aria-hidden=true>›</span></button>'
}
let currentTab=0,trail=[],lastRender=null,goingBack=false
s.favs??=[];s.cleanRuns??=[];
function tabs(active=-1){
 return tabNames.map((name,i)=>'<button aria-pressed="'+(active===i)+'" onclick="'+rootActions[i]+'">'+glyph(i)+name+'</button>').join('')
}
document.querySelector('nav').innerHTML=tabs();$('invite').insertAdjacentHTML('afterbegin',glyph(3))
function page(title,body,{tab,back,root=false,icon,render,subtitle}={}){
 if(!panel.open||root){trail=[];lastRender=null;currentTab=tab??0}
 if(panel.open&&lastRender&&!root&&!goingBack){
   let fn=lastRender,scroll=panel.querySelector('.page').scrollTop
   trail.push(()=>{fn();panel.querySelector('.page').scrollTop=scroll})
 }
 goingBack=false
 if(tab!=null)currentTab=tab
 lastRender=render||null
 const homeBtn=(trail.length||back)?'<button aria-label="Back" onclick="previousPage()">‹</button>':glyph(currentTab)
 panel.setAttribute('aria-label',title)
 panel.innerHTML='<div class=heading>'+homeBtn+'<div><small>'+(subtitle||'Little Loaf')+'</small><h2>'+escapeText(title)+'</h2></div><button aria-label="Close" onclick="panel.close()">×</button></div><div class=page>'+body+'</div><div class=foot>'+tabs(currentTab)+'</div>'
 if(!panel.open)panel.showModal()
 panel.querySelector('.page').scrollTop=0
}
function previousPage(){
 if(trail.length){goingBack=true;trail.pop()();return}
 ;[care,bake,options][currentTab]()
}
panel.addEventListener('click',e=>{if(e.target!==panel)return;let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()})
function show(t,html){page(t,html,{tab:panel.open?currentTab:2})}
function portrait(id='avatar',kid=-1){
 const a=$(id);c=a.getContext('2d');c.clearRect(0,0,a.width,a.height);c.lineCap=c.lineJoin='round'
 jar(a.width/2,a.height*.87,Math.min(a.width/380,a.height/475),kid);c=ctx
}
const canBakeBread=()=>age()>=6&&age()<9&&!s.used&&s.spot!==3
function care(){
 const cold=s.spot===3,dirty=now()-s.clean>7*hr,need=s.tutorial||s.used||age()>=9,high=canBakeBread()
 let action=cold?['Move to the counter','relocate(0)']:need?[s.tutorial?'Start first feeding':'Feed by weight','feed()']:high?['Choose a bread','bake()']:dirty?['Clean the jar','wash()']:s.extra?['Bake with discard','bake(1)']:['Inspect the rise','inspectPet()']
 if(trouble())action=['Help '+escapeText(s.name),'diagnose()'];let body='<div class=hero><canvas id=avatar width=240 height=290></canvas><div><div class=eyebrow>'+spots[s.spot]+' · Day '+(1+Math.floor((now()-s.born)/hr/24))+'</div><strong>'+escapeText(s.name)+'</strong><small>'+state()+' · '+(1+rise()).toFixed(1)+'× height</small><div class=meter><i style="width:'+Math.max(3,rise()*100)+'%"></i></div><small>'+countdown()+'</small></div></div>'+btn(...action,true)
 body+=row(9,'Our journal',traits[nature()]+' · '+friends[level()]+' · '+life.gold+' wheat','diary()')+section('At the counter')+(action[1]==='feed()'?'':row(3,'Feed',countText(s.extra,'portion')+' of discard in reserve','feedChoice()'))+(action[1]==='inspectPet()'?'':row(4,'Inspect','Check bubbles, height and aroma','inspectPet()'))+(action[1]==='wash()'?'':row(5,'Clean',dirty?'Dried flour on the glass':'The glass is clear','wash()'))+row(6,'Move the jar',spots[s.spot]+' · '+(cold?'Resting':'Fermenting'),'locations()')
 body+=section('Together')+row(11,'Garden picnic','Play, train and collect keepsakes','picnic()')+row(7,'Baby jars',s.kids.length?'On the shelf · '+s.kids.map((b,i)=>babies[i]).join(', '):'Raise a little baking companion','nursery()')+row(12,'Affection',countText(s.pets,'moment')+' together · '+['Shy','Curious','Familiar','Fond','Close','Best friends'][s.love],'affection()')
 page('Starter care',body,{root:true,tab:0,render:care});portrait()
}
function feedChoice(){
 if(age()>=9||s.used||s.tutorial)return feed()
 page('Before feeding','<div class=hero>'+art(3)+'<div><strong>'+state()+'</strong><small>'+countdown()+'</small></div></div><p>Feeding now starts a new rise. '+(canBakeBread()?'Take a portion for bread first if you want to bake this batch.':'You can let the current rise finish or feed early.')+'</p>'+btn('Feed now','feed()',true)+btn('Wait','previousPage()'))
}
function affection(){
 page('A little company','<div class=hero><canvas id=avatar width=240 height=290></canvas><div><strong>'+escapeText(s.name)+'</strong><small>'+flour[s.flour]+'</small><div style="letter-spacing:3px;color:#b24742">'+'♥'.repeat(s.love)+'♡'.repeat(5-s.love)+'</div></div></div><p>Hold a finger against the glass for a cuddle. Stroke slowly to pet, rub quickly to tickle, or double tap for a kiss.</p>'+btn('Give a kiss','kiss()',true)+btn('Visit the shelf','panel.close()'));portrait()
}
function inspectPet(){
 page('Reading the jar',riseDiagram()+btn('Lift the lid','inspectLid()',true)+'<div class=mini>'+btn('Check aroma','sniff()')+btn('Feed','feedChoice()')+'</div>',{render:inspectPet})
 showSample()
}
function locations(){page('Where to rest',spots.map((name,i)=>row([0,11,14,6][i],name+(s.spot===i?'  ✓':''),['Steady rise · 3–4 hours','A slower rise','A quicker rise','Pause until you return'][i],'relocate('+i+')')).join('')+'<p class=pretty>Moving the jar keeps its current rise.</p>')}
function relocate(i){let a=age();s.spot=i;resetAge(a);care()}
function options(){
 let unlocked=Math.min(13,2+s.bakes.length+s.kids.length)
 page('Options',section('Your bakery')+row(11,life.classic?'Country kitchen':'Bakery window',life.styles.room?'Put away the shop scene to switch views':life.classic?'Switch to the bakery':'Switch to the original kitchen',life.styles.room?'shop()':'life.classic=!life.classic;save();panel.close()')+row(25,'Wheat shop',life.gold+' wheat · '+(life.styles.room?places[life.styles.room]:life.classic?"Country kitchen":"Bakery window"),'shop()')+row(9,'Friendship journal',friends[level()],'diary()')+row(20,'Kitchen radio',life.radio?'Playing · Tap to pause':'Tap for acoustic music','life.radio=!life.radio;music();save();options()')+row(14,'Picnic album',pal.points+' petals · '+pal.tricks.filter(v=>v>=3).length+' tricks learned','memories()')+row(12,'Jar & accessories',escapeText(s.name)+' · '+flour[s.flour].split(' · ')[0],'custom()')+row(11,'Kitchen & seasons',unlocked+' of 13 shelf decorations unlocked','home()')+section('Keepsakes')+row(9,'Scrapbook',Object.keys(s.log).length+' milestones · '+countText(s.bakes.length,'bake'),'book()')+row(8,'Photo booth','Save a portrait of your shelf','portraitMode()')+row(10,'A letter for you','From Zack','letter()')+section('Baking lessons')+row(1,'How to play','Reading the rise and caring for a starter','help()')+row(6,'Sound effects',pal.mute?'Muted · Tap to enable':'On · Tap to mute','toggleSound();options()')+row(13,'Stirring practice','Try two turns without using ingredients','practiceStir()')+'<p class=pretty>Saved on this browser</p>',{tab:2,root:true,render:options})
}
function custom(){
 const options=[['shape','Glass',['Swing-top','Round','Tall bakery','Vintage','Heart'],'jar'],['lid','Cover',['Orange gasket','Gingham','Floral','Mushrooms','Strawberries','Linen','Wood tones'],'cover'],['styleJar','Accessory',['None','Round glasses','Bow tie','Hair ribbon','Scarf','Winter hat'],'wear'],['paper','Label',['No label','Parchment','Sage','Rose'],'label'],['rubber','Rise band',['Coral','Mint','Plum','Honey'],'bandColor'],['diet','Flour',flour,'flour']]
 page('Jar & accessories','<canvas id=look class=preview width=450 height=400></canvas><div class=form><label>Name<input id=rename maxlength=16></label>'+options.map(([id,l,arr,key])=>select(id,l,arr,s[key])).join('')+'</div>'+btn('Save changes','dress()',true),{back:true,tab:panel.open?currentTab:2})
 $('rename').value=s.name
 function previewLook(){
 let draft={...s};s.name=$('rename').value.trim()||s.name
 for(let [id,,,key] of options)s[key]=$(id).selectedIndex
 try{portrait('look')}finally{s=draft}
 }
 panel.querySelector('.form').oninput=previewLook;previewLook()
}
function home(){
 let decor=['Bare shelf','Basil','Tulips','Teapot','Kitten','Teddy','Cake','Measuring cup','Flour crock','Checked towel','Recipe books','Ceramic bunny','Seasonal keepsake']
 const max=Math.min(decor.length,2+s.bakes.length+s.kids.length)
 page('Kitchen & seasons','<canvas class=preview id=kitchenPic width=550 height=300></canvas><div class=form>'+(life.styles.room?'<p class=note>This room has a fixed view. Put it away in the wheat shop to use seasonal windows and curtains.</p>':'')+select('weather','Window view',['Local season','Spring','Summer','Autumn','Winter'],s.season)+select('room','Country kitchen curtains',['Cherry','Sage','Blueberry','Honey'],s.room)+select('countertop','Countertop',['Walnut','Pale maple','Dark cherry','Whitewashed'],s.table)+select('paperWall','Wall pattern',['Original','Tiny flowers','Honey dots','Leaf print'],s.pattern)+select('place','Jar location',spots,s.spot)+select('prop','Shelf decoration',decor.slice(0,max),s.decor)+'</div><small>'+(max<13?'Next unlock · '+decor[max]+' after one bake or baby jar':'Every shelf decoration is available.')+'</small>'+btn('Save kitchen','move()',true),{tab:2,back:true})
 function kitchenPreview(){
 let tmp={...s},dims=[W,H,X,Y,Z],a=$('kitchenPic')
 try{
 for(let [id,key] of Object.entries({weather:'season',room:'room',countertop:'table',paperWall:'pattern',place:'spot',prop:'decor'}))s[key]=$(id).selectedIndex
 c=a.getContext('2d');W=550;H=300;X=275;Y=250;Z=.4
 let scale=W/1536,bh=1024*scale
 if(!drawRoom()&&(life.classic||!bakeryWindow(12))){c.drawImage(bg,0,(H-bh)*.65,W,bh);outside(scale,bh,12)}shelfDetails();jar(X,Y,Z)
 }finally{c=ctx;s=tmp;[W,H,X,Y,Z]=dims}
 }
 panel.querySelector('.form').oninput=kitchenPreview;kitchenPreview()
}
function nursery(){
 let html='<div class=hero>'+art(7)+'<div><strong>'+s.kids.length+' of 3 raised</strong><small>'+countText(s.extra,'portion')+' of discard. Each little jar can help with one sweet bake per day.</small></div></div>'
 babies.forEach((name,i)=>{html+=i<s.kids.length?row(7,name,ready(i)?'Ready to help today':'Resting until tomorrow','babyPage('+i+')'):i===s.kids.length?row(3,'Raise '+name,s.extra?'Use one portion of discard':'Feed first to collect discard',s.extra?'split()':'feedChoice()'):''})
 page('Baby jars',html+btn('See family tree','treePage()')+btn('Open sweet recipes','bake(1)',true),{render:nursery,back:true})
}
function babyPage(i){
 page(babies[i],'<canvas id=look width=360 height=400 class=preview></canvas><p class=pretty>'+['A jam-loving giggler','A shy little sweetheart','A golden sleepyhead'][i]+'</p>'+(ready(i)?btn('Bake together','bake(1,'+i+')',true):'<p>Resting after baking. Back tomorrow!</p>')+btn('Cuddle','childHug('+i+')'),{back:true});portrait('look',i)
}
function letter(){log('A letter from Zack');page('To my favorite baker','<div style="display:flex;justify-content:center">'+art(10)+'</div><p class=sheet>I know how much you love taking care of Penelope, so I thought I’d make you a little Penelope who could love you back.<br><br>Love, Zack ♥</p>',{tab:2,back:true})}
function book(mode=0){
 let stats='<div class=segments>'+['Milestones','Baking log'].map((name,i)=>'<button class="'+(mode===i?'selected':'')+'" onclick="goingBack=true;book('+i+')">'+name+'</button>').join('')+'</div>'
 let html=mode?s.bakes.map((item,i)=>{
 let n=[...bread,...sweet].indexOf(item)
 return n<0?row(1,'Spiced rolls','Bake '+(i+1),'bunPage()'):'<button class=row onclick="recipePage('+n+')"><span style="width:65px">'+plate(n)+'</span><span><strong>'+titles[n]+'</strong><small>Bake '+(i+1)+(s.finish[i]!=null?' · '+(s.finish[i]===0?'Clean bake':countText(s.finish[i],'correction')):'')+'</small></span><span class=chev>›</span></button>'
 }).reverse().join('')||'<p>Your first bake will go here.</p>':Object.entries(s.log).sort((a,b)=>b[1]-a[1]).map(([name,time])=>'<div class=journal>'+(s.stamps?.[name]?'<img src="'+s.stamps[name]+'" alt="">':art(9))+'<div><small>'+new Date(time).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})+'</small><b>'+escapeText(name)+'</b></div></div>').join('')
 page('Our scrapbook',stats+html,{tab:2,back:true,render:()=>book(mode)})
}
const bakedCount=i=>s.bakes.filter(v=>v===[...bread,...sweet][i]).length
const learned=()=>titles.filter((_,i)=>bakedCount(i)).length
function bake(type=0,k=-1){

 let indexes=type===2?s.favs:type?[11,8,9,10,12,13,14]:[0,1,2,3,4,5,6,7]
 let html='<div class=segments>'+['Bread','Discard','Favorites'].map((name,i)=>'<button class="'+(i===type?'selected':'')+'" onclick="bake('+i+','+k+')">'+name+'</button>').join('')+'</div>'
 html+='<div class=line><b>'+learned()+' of 15 baked</b><small>'+s.cleanRuns.length+' without corrections</small></div><div class=progress>'+titles.map((_,i)=>'<i class="'+(i<learned()?'done':'')+'"></i>').join('')+'</div>'
 let sub=type===1?(ready(k)?babies[k]+' is helping':countText(s.extra,'portion')+' of discard'):type===2?'Tap a recipe to revisit it':countdown()
 html+='<div class=line><small>'+sub+'</small><button class=star style="padding:2px" onclick="challenges()">Badges ›</button></div>'
 if(!type)html+=row(24,life.styles.spice?'Cardamom rolls':'Cinnamon rolls','Baker’s workshop · 17 steps','bunPage()');html+=indexes.length?'<div class=collection>'+indexes.map(n=>'<button class=tile onclick="recipePage('+n+','+k+')">'+plate(n)+(s.favs.includes(n)?'<span class=fav>♥</span>':'')+(bakedCount(n)?'<span class=stamp>✓</span>':'')+titles[n]+'<small>'+(s.cleanRuns.includes(n)?'Clean bake':bakedCount(n)?'Baked '+bakedCount(n)+'×':n>=8?'Discard':'Ripe starter')+'</small></button>').join('')+'</div>':'<div class=hero>'+art(1)+'<div><strong>Save a favorite</strong><small>Open a recipe and tap the heart to keep it here.</small></div></div>'+btn('Browse bread','bake()',true)
 if(level()>=3)html+=row(10,'A folded note','Tucked inside the back cover','hiddenRecipe()');page('The cookbook',html,{tab:1,root:true,render:()=>bake(type,k)})
}
const badgeList=()=>[
 ['First loaf',new Set(s.bakes.filter(b=>bread.includes(b))).size,1,14],
 ['Sweet tooth',new Set(s.bakes.filter(b=>sweet.includes(b))).size,3,13],
 ['Steady hands',s.cleanRuns.length,3,15],
 ['The whole family',s.kids.length,3,7],
 ['Every recipe',learned(),15,1]]
function challenges(){
 let html=badgeList().map(([name,num,target,n])=>'<div class=journal>'+art(n)+'<div style="flex:1"><b>'+name+(num>=target?' ✓':'')+'</b><small>'+Math.min(num,target)+' / '+target+' · '+(['bread recipe','different discard bakes','recipes without corrections','baby jars','recipes baked'][[14,13,15,7,1].indexOf(n)])+'</small><div class=meter style="margin:7px 0"><i style="width:'+Math.min(num/target*100,100)+'%"></i></div></div></div>').join('')
 page('Baking badges',html+'<p class=pretty>Practice lets you learn the motions. Bake with your starter to earn badges.</p>',{render:challenges})
}
function favorite(n,k){
 if(s.favs.includes(n))s.favs=s.favs.filter(i=>i!==n);else s.favs.push(n)
 save();let top=panel.querySelector('.page').scrollTop;goingBack=true;recipePage(n,k);panel.querySelector('.page').scrollTop=top
}
function recipePage(n,k=-1){
 let dessert=n>=8,can=dessert?s.extra>0||ready(k):canBakeBread(),fav=s.favs.includes(n)
 let list=recipeSteps(n).map(step=>'<div>'+step[1]+'</div>').join('')
 let what=n===0?'75 g ripe starter · 131 g water · 198 g bread flour · 6 g salt':dessert?(ready(k)?babies[k]+' will help with this bake.':'Uses one portion of discard.'):'Uses a scoop of ripe starter.'
 let html='<div class=line><span class=label>'+(bakedCount(n)?'Baked '+bakedCount(n)+'×':'First attempt')+'</span><button class=star aria-pressed="'+fav+'" onclick="favorite('+n+','+k+')">'+(fav?'♥ Saved':'♡ Save recipe')+'</button></div>'+plate(n,true)+'<p class=pretty>'+flavors[n]+'</p>'+section('What you’ll do')+'<div class=list>'+list+'</div><div class=note>'+what+(!can?'<br>'+(dessert?'Feed your starter or ask a baby jar to help.':countdown()):'')+'</div>'
 html+=(can?btn('Begin baking','cook('+(+dessert)+','+(dessert?n-8:n)+','+k+')',true):'')+btn('Practice this recipe','demoBake('+n+')',!can)+'<p class=muted>Practice leaves your ingredients and baking record unchanged.</p>'+(!can&&dessert?btn('Ask a baby jar to help','nursery()'):'')
 page(titles[n],html,{tab:1,subtitle:n===0?'Guided recipe':'Technique lesson',back:true,render:()=>recipePage(n,k)})
}

draw()
if(trial==='stir')practiceStir()
else if(trial==='cookies')demoBake(11)
else if(trial==='knead')demoBake(1)
else if(livingDemo){startDemo(trial);bond.textContent='Practice · Unsaved'}
else if(trial==='picnic')picnic()
else if(trial==='welcome')adopt()
else if(trial==='rise'){inspectPet();showSample(7);if(fresh)panel.addEventListener('close',()=>{if(!task&&!out)adopt()},{once:true})}
else if(trial==='shelf'){if(fresh)adopt();else {welcomeBack();returnVisit()}}
else frontDoor()
