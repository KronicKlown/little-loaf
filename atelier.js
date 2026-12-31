// Texture is seeded by flour and the feeding, so individual gas pockets
// stay in the same part of the paste as a batch expands and recedes.
const crumbCache=new Map(), interior=picture('atelier')
function crumbTexture(flour,active,seed){
 let id=flour+'-'+active+'-'+seed
 if(crumbCache.has(id))return crumbCache.get(id)
 let cv=document.createElement('canvas');cv.width=600;cv.height=500
 let p=cv.getContext('2d');p.scale(2,2)
 let n=(seed%99871+flour*1193+1993)>>>0,random=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<5100;i++){let x=random()*300,y=random()*250,r=random()**4*(flour===1||flour===2?1.8:1.15)
 p.fillStyle=i%4?'#6a33171a':'#ffffee55';p.fillRect(x,y,r+.35,r*.65+.22)}
 for(let i=0;i<425;i++){
 let x=10+random()*280,y=6+random()*241,depth=random(),r=.55+random()**4*7.8,
 elong=.51+random()*.65,tilt=(random()-.5)*1.4,lean=random()*.35
 let strength=active/24
 if(depth>.1+.84*strength)continue
 r*=.3+.82*strength
 if(Math.hypot((x-150)/70,(y-134)/45)<1)r*=.39
 p.save();p.translate(x,y);p.rotate(tilt);p.scale(r,r*elong)
 p.beginPath();p.moveTo(-1,0);p.bezierCurveTo(-1,-.85,-.35,-1.14,.27,-.93);p.bezierCurveTo(1.2,-.8,1.15,.48,.68,.71);p.bezierCurveTo(.16,1.2,-1+lean,1,-1,0);p.closePath()
 let g=p.createLinearGradient(0,-1,0,1);g.addColorStop(0,'#6e391b9c');g.addColorStop(.5,'#8f4c2666');g.addColorStop(1,'#ac704238');p.fillStyle=g;p.fill()
 p.beginPath();p.moveTo(-.94,.35);p.quadraticCurveTo(.08,1.63,.91,.36);p.strokeStyle='#fff7de9a';p.lineWidth=.22;p.stroke();p.restore()
 }
 if(crumbCache.size>=9)crumbCache.delete(crumbCache.keys().next().value)
 crumbCache.set(id,cv);return cv
}
function paste(h,r,k,a,actor){
 const baby=k>=0,f=baby?0:s.flour
 const shade=baby?['#e5ac99','#c2a6b9','#e1bd89'][k]:['#d6b48d','#bc8e64','#986846','#dfc29d'][f]
 const top=baby?['#fff1d6','#faece9','#ffefca'][k]:['#f8e6c6','#e9c295','#d0a374','#fff0d7'][f]
 let activity=baby?.48:task?.care&&['mix','scrape','mark','cover'].includes(task.kind)?.04:r
 let arc=5+activity*9
 c.save();c.translate(0,-h);if(actor&&!out)c.rotate(slosh*.38)
 line('M-154 2 Q-90 -3 -57 -1 T14 -2 T98 0 L154 1V'+(h+55)+'H-154Z',grad(0,0,0,h,top,shade,shade),0)
 c.drawImage(crumbTexture(f,Math.round(activity*24),baby?k:s.fed),-150,0,300,h+3)
 let high=a>=14&&!baby&&!task?.care
 oval(0,0,138,arc,high?'#99886d':grad(0,-arc,0,arc,shade,top,top),1.3,high?'#9a8059':'#bd926780')
 for(let i=0;i<9+40*activity;i++){
 let u=121*Math.sin(i*97.79),v=arc*.76*Math.cos(i*34.46)*Math.sqrt(1-u*u/16400)
 let size=(.6+activity*(1.4+Math.sin(i*23)*1.1))*(i%9===0?1+.18*Math.sin(T*.67+i):1)
 oval(u,v,size,size*.54,'#83502e66')
 }
 c.restore()
}
function glassShine(){
 line('M-94 -255 Q-115 -237 -115 -201 L-114 -61 Q-114 -33 -102 -24 L-108 -82 L-107 -194 Q-109 -227 -94 -255','#fffef5ae',0)
 line('M-82 -257 Q-99 -243 -100 -205 M-99 -196V-184 M-102 -60 Q-102 -33 -83 -26',null,3.4,'#fffff4aa')
 line('M112 -215L110 -61 Q109 -31 94 -21L104 -67Z','#fffefa8c',0)
 line('M-87 -13Q-8 0 79 -12',null,3,'#fff9e7aa')
}
const symbols=[
 'M7 5V3h10v2M6 6h12M7 8c0 2-2 2-2 4v7q0 2 2 2h10q2 0 2-2v-7c0-2-2-2-2-4M5 14q3-2 7 0t7 0',
 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1',
 'M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11M10 4a2 2 0 1 1 0 4 2 2 0 1 1 0-4M15 10a2 2 0 1 1 0 4 2 2 0 1 1 0-4M8 16a2 2 0 1 1 0 4 2 2 0 1 1 0-4',
 'M2 10h20l-3 10H5L2 10m4 0 4-7m8 7-4-7m-6 11 1 3m3-3v3m4-3-1 3',
 'M12 22V4M12 7Q7 4 12 1Q17 4 12 7M12 12Q6 12 5 6Q11 6 12 12M12 12Q18 12 19 6Q13 6 12 12M12 18Q6 18 5 12Q11 12 12 18M12 18Q18 18 19 12Q13 12 12 18'
]
function glyph(i){return '<svg class="mark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[i]+'"/></svg>'}
let storefront=false
function frontDoor(){
 storefront=true
 $('entrance').showModal()
 $('enter').textContent=fresh?'Begin your starter':'Return to '+s.name
 $('entrance').oncancel=e=>{e.preventDefault();enterKitchen()}
 $('enter').onclick=enterKitchen
}
function enterKitchen(){
 if(!storefront)return
 storefront=false;$('entrance').close();music();wakeSound();quiet=0;nextAct=T+7;nextWish=T+28
 if(fresh)adopt();else {welcomeBack();returnVisit()}
}
function counterStatus(){
 if(out||task)return
 let v=trouble()?state():s.tutorial?'First feeding':state()
 if($('phase').textContent!==v)$('phase').textContent=v
}
function counterMessage(a,y,w,size){
 c.save();c.translate(X,y);box(-w/2,-20,w,40,9,'#193b32f7',1,'#cfb27b')
 c.font='500 '+Math.min(size,17)+'px Georgia';c.fillStyle='#fff4d9';c.textAlign='center';c.textBaseline='middle';c.fillText(a,0,0,w-14);c.restore()
}
function bakeryWindow(hour){
 if(!interior.naturalWidth)return false
 let w=Math.max(H*.655,Math.min(W,H*.98)),x=(W-w)/2
 c.save()
 if(W>w){
 for(let i=1;i<=Math.ceil((W-w)/2/w);i++){
 for(let side of [-1,1]){c.save();c.translate(x+w*(side*i+(i%2)),0);c.scale(i%2?-1:1,1);c.drawImage(interior,0,0,w,H);c.restore()}}
 }
 c.drawImage(interior,x,0,w,H)
 c.translate(x,0);c.scale(w/370,H/526)
 c.beginPath();c.rect(96,40,182,109);c.rect(96,161,182,106);c.clip()
 let date=new Date(),season=s.season?s.season-1:Math.floor((date.getMonth()+10)%12/3),night=hour>=20||hour<6
 if(garden.naturalWidth&&season!==1){let u=garden.width/2;c.drawImage(garden,u*(season%2)+20,u*Math.floor(season/2)+5,u-40,u-14,96,40,182,227);box(96,40,182,227,0,'#ece3cf33')}
 if(night){box(96,40,182,227,0,'#0b253bba');oval(209,84,13,13,'#ffedc0')}
 let rain=season!==3&&date.getDate()%4===0
 if(season!==1||rain)for(let i=0;i<32;i++){
 let y=40+(i*91+T*(rain?145:season===3?13:24))%230
 let u=187+92*Math.sin(i*126.5)+Math.sin(i+T)*5
 if(rain)box(u,y,.8,9,.4,'#ffffff99')
 else oval(u,y,season===3?1.25:2,1,['#ffd3bf','','#c8823c','#fff'][season])}
 c.restore()
 if(W>w){let g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#091c18dc');g.addColorStop(.5-w/W*.42,'#091c1800');g.addColorStop(.5+w/W*.42,'#091c1800');g.addColorStop(1,'#091c18dc');box(0,0,W,H,0,g)}
 return true
}
function riseDiagram(){
 return '<div class="proof"><div><strong id=sampleStage></strong><button id=present onclick="showSample()">Now</button></div><canvas id=sample width=520 height=410></canvas><svg viewBox="0 0 300 98" role="img" aria-label="Estimated rise and fall since feeding"><path fill="#d9dfcd" d="M18 71L140 24H201L282 71Z"/><path fill="none" stroke="#b6ac90" stroke-dasharray="3 4" d="M18 24H282M18 71H282"/><path fill="none" stroke="#42665b" stroke-width="2.5" d="M18 71L140 24H201L282 71"/><circle id=sampleDot r="5" fill="#ae552f" stroke="#fff8e9" stroke-width="2"/><g font-family="Georgia" font-size="12" fill="#5c5443"><text x="12" y="90">Fed</text><text x="152" y="90">Peak</text><text x="245" y="90">Fallen</text><text x="127" y="15">Double height</text></g></svg><input type=range id=ageSample aria-label="Explore the rise from fresh to fallen" min=0 max=13 step=.1 oninput="showSample(+this.value)"><small id=sampleMode></small></div><div class=note id=sampleText></div>'
}
function showSample(a=null){
 let live=a===null;if(live)a=age()
 let r=clamp(Math.min(a/6,(13-a)/4),0,1),p=clamp(a/13,0,1)
 $('ageSample').value=a;$('sampleDot').setAttribute('cx',18+264*p);$('sampleDot').setAttribute('cy',71-r*47)
 $('sampleStage').textContent=(live?state():a<1?'Freshly fed':a<6?'Rising':a<9?'At peak':a<12?'Settling':'Fallen')+' · '+(1+r).toFixed(2)+'×'
 $('sampleMode').textContent=live?'Slide to compare stages':'Preview only · Your starter stays as it is'
 $('present').textContent=live?'Live':'Back to now'
 $('sampleText').textContent=live&&s.spot===3?'In the fridge, the rise pauses.':a>=14?'A gray layer has collected above the starter. Check the aroma and give it a fresh feeding.':a>=9?'The streak above the dough marks its highest point. Notice how the pockets have collapsed.':a>=6?'Larger pockets crowd the glass. The dough has doubled above the band. This is the bread-baking window.':a>=1?'Small pockets form in the thick paste. Watch how the surface rises above the band.':'The mix sits at the band, with only a few pinholes. Give it time to rise.'
 let old=c;try{c=$('sample').getContext('2d');c.clearRect(0,0,520,410);c.lineCap=c.lineJoin='round';jar(260,368,s.jar===2?.93:.99,-1,live?null:a)}finally{c=old}
}
