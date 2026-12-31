const meadow=picture('meadow'),sprites=picture('toys'),pal=s.pal??={points:0,tricks:[0,0,0],cheeks:[0,0],plays:[0,0,0,0,0],photos:[],hat:0}
let out=null,moveClip=null,helloUntil=0,followUntil=0,fx=[],voice
const games=['Call','Catch','Wings','Bubbles','Tricks'],moves=['Hop','Twirl','Shimmy'],signals=['Swipe up','Draw a circle','Zigzag sideways'],icons=[6,1,2,3,5]
function wakeSound(){if(pal.mute)return;try{voice??=new (window.AudioContext||window.webkitAudioContext)();if(voice.state==='suspended')voice.resume()}catch{}}
function toggleSound(){pal.mute=!pal.mute;save();wakeSound();sound('coo')}
function sound(k){if(!voice||pal.mute)return
 let [a,b,d]=({coo:[420,810,.19],pop:[680,1400,.08],boing:[310,100,.14],call:[1250,1100,.38]})[k],t=voice.currentTime,o=voice.createOscillator(),v=voice.createGain()
 o.frequency.value=a;o.frequency.exponentialRampToValueAtTime(b,t+d);v.gain.value=.001;v.gain.linearRampToValueAtTime(.055,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(voice.destination);o.start();o.stop(t+d)}
function sprite(n,x,y,w,h=w,a=0){if(!sprites.naturalWidth)return;let u=sprites.width/3,v=sprites.height/3;c.save();c.translate(x,y);c.rotate(a);c.drawImage(sprites,u*(n%3),v*Math.floor(n/3),u,v,-w/2,-h/2,w,h);c.restore()}
function headwear(){sprite(pal.hat,pal.hat===8?85:0,pal.hat===8?-318:-359,pal.hat===8?83:125,96,pal.hat===8?.49:-.09)}
function burst(x,y,n=9,k='star'){for(let i=0;i<n;i++)fx.push({x,y,k,t:T,v:(Math.random()-.5)*165,u:65+Math.random()*95})}
function particles(){fx=fx.filter(p=>T-p.t<1);for(let p of fx){let a=T-p.t;c.save();c.globalAlpha=1-a;txt(p.k==='heart'?'♥':'✦',p.x+p.v*a,p.y-p.u*a+45*a*a,19+10*Math.sin(a*3),p.k==='heart'?'#ed4260':'#fff2ad');c.restore()}}
function trackPath(h,x,y){h.path??=[[h.x,h.y]];let p=h.path.at(-1);if(dist(x,y,...p)>3)h.path.push([x,y])}
function recognize(h){let p=h.path;if(!p||p.length<2)return -1
 let xs=p.map(v=>v[0]),ys=p.map(v=>v[1]),w=Math.max(...xs)-Math.min(...xs),b=Math.max(...ys)-Math.min(...ys),l=0,last=h.x,dir=0,turns=0,area=0
 for(let i=1;i<p.length;i++){let [x,y]=p[i],[u,v]=p[i-1];l+=dist(x,y,u,v);area+=(x-h.x)*(v-h.y)-(y-h.y)*(u-h.x)
 if(Math.abs(x-last)>18){let d=Math.sign(x-last);if(dir&&dir!==d)turns++;dir=d;last=x}}
 if(h.y-ys.at(-1)>49&&w<b*.65&&l<b*1.7)return 0
 if(Math.min(w,b)>42&&dist(...p[0],...p.at(-1))<Math.max(w,b)*.6&&Math.abs(area)>w*b)return 1
 if(turns>=2&&w>48&&l>116&&w>b*.72)return 2
 return -1}
function rememberTouch(h){if(h.x===X)return;pal.cheeks[+(h.x>X)]++}
function fave(a){return a.indexOf(Math.max(...a))}
function welcomeBack(){helloUntil=T+2;if(s.tutorial||s.spot===3||age()>12)return
 if(pal.points)pop(pal.tricks.some(v=>v>=3)?'Shall I show you my '+moves[pal.tricks.findIndex(v=>v>=3)].toLowerCase()+'?':pal.plays[1]>1?'Did you bring my ball?':'You came back!','love',3600)}
function pose(){let a=moveClip;if(a&&a.end>T){let u=1-(a.end-T)/a.len,q=Math.sin(Math.PI*u)
 if(a.i===0)c.translate(0,-90*q*q)
 if(a.i===1){c.translate(0,-25*q);c.scale(Math.cos(2*Math.PI*u),1)}
 if(a.i===2)c.rotate(.19*Math.sin(u*8*Math.PI)*q)
 if(a.i===3)c.translate(0,-24*q)}
 else if(out){c.rotate(clamp((out.goal-X)*.001,-.12,.12));if(Math.abs(out.goal-X)>8)c.translate(0,-13*Math.abs(Math.sin(T*10)))}
 else if(helloUntil>T&&s.spot!==3)c.rotate(.045*Math.sin(9*T))}
function animatePet(i,face,len){moveClip={i,face,len,end:T+len}}
function perform(i){animatePet(i,['love','wink','laugh'][i],1.05);sound('coo');burst(X,Y-225*Z,15);if(!out)pop(['Wheee!','Did you see me?','Wiggle wiggle!'][i],'love',1500)}
let wish=null,nextWish=14
function shelfCue(){if(wish&&(T>nextWish-39||down||panel.open||s.spot===3||age()>=12))wish=null;if(T>nextWish&&!panel.open&&!welcome.open&&!down&&!s.tutorial&&now()>until&&s.spot!==3&&age()<12){nextWish=T+47;let m=pal.points?fave(pal.plays):[1,0,3,2][s.flour];wish={m,text:['Picnic together?','Play catch?','Find a butterfly?','Blow bubbles?','Trick time?'][m]};animatePet(3,'wink',.5)}if(down&&!down.band&&pal.tricks.some(v=>v>=3))gestureTrail(down)}
function gestureTrail(h){if(!h?.path)return;c.save();c.beginPath();for(let p of h.path)c.lineTo(...p);c.lineWidth=6;c.strokeStyle='#fffbdedd';c.stroke();c.restore()}
function heartsUI(){let n=Math.min(5,Math.ceil(pal.points/6));$('hearts').textContent='♥'.repeat(n)+'♡'.repeat(5-n)}
function tell(t,d=2.6){$('tip').textContent=t;out.expire=T+d}
function reward(t,face='love',n=1){let day=new Date().toDateString(),first=life.played!==day;life.played=day;earn([0,4,3,1,6][out.mode],n,first?3:0,first?'A picnic in the garden':'');let old=pal.points;pal.points+=n;pal.plays[out.mode]++;out.face=face;out.happy=T+1.6
 if(old<6&&pal.points>=6||old<30&&pal.points>=30){pal.hat=pal.points>=30?7:8;t+='  '+(pal.hat===8?'A daisy':'A crown')+' for '+s.name+'!';log(pal.hat===8?'A daisy for two':'Picnic royalty')}
 heartsUI();tell(t);save()}
function picnic(){touchLife();wish=null;panel.close();down=null;until=0;document.body.classList.add('outing');$('field').hidden=false;$('petname').textContent=s.name;heartsUI()
 out={x:W/2,goal:W/2,lookX:W/2,lookY:H*.6,face:'',bubbles:[],last:T,lesson:0,active:T}
 $('toys').innerHTML=games.map((g,i)=>'<button onclick="chooseToy('+i+')"><i class="toy t'+icons[i]+'"></i>'+g+'</button>').join('')
 chooseToy(0);if(fresh)tell('Meet '+s.name+'! Try a cheek rub. Choose Kitchen to start your own save.',5)}
function goHome(){nextWish=T+45;out=null;fx=[];moveClip=null;document.body.classList.remove('outing');$('field').hidden=true;if(fresh)adopt();else pop('Can we do that again?','wink')}
function chooseToy(m){wakeSound();let o=out;o.mode=m;o.hand=null;o.stroke=false;o.face='';o.active=T;o.happy=0;o.bubbles=[];o.goal=W/2;o.landed=false;o.perch=0;o.chain=0
 o.ball={x:W*.23,y:H*.48,vx:0,vy:0};o.fly={x:W*.75,y:H*.34}
 Array.from($('toys').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===m))
 if(!m){sound('call');animatePet(3,'love',.45)}
 lessonUI()}
function lessonUI(){let o=out;$('cue').innerHTML=o.mode===4?moves.map((m,i)=>'<button aria-pressed="'+(i===o.lesson)+'" onclick="out.lesson='+i+';lessonUI()">'+m+' '+(pal.tricks[i]>=3?'✓':pal.tricks[i]+'/3')+'</button>').join(''):''
 o.hint=['Touch the blanket to call '+s.name+', or rub a cheek.','Flick the ball up. Catch it on the rebound!','Guide the butterfly to the lid and hold still.','Sweep to make bubbles. Pop them together!',signals[o.lesson]+' over the jar.'][o.mode];tell(o.hint,1000)}
function blow(x,y){let o=out;if(o.bubbles.length>=24)return;o.bubbles.push({x,y,r:14+Math.random()*21,v:45+Math.random()*50,t:T})}
function playTouch(e,phase){if(e.cancelable)e.preventDefault();let o=out,h=o.hand,m=o.mode,x=e.clientX,y=e.clientY,b=o.ball
 if(!phase){if(h)return;scene.setPointerCapture(e.pointerId);wakeSound();h=o.hand={id:e.pointerId,x,y,lx:x,ly:y,time:T,at:T,near:Math.abs(X-x)<144*Z&&y<Y+12&&y>Y-350*Z}
 if(m===1){h.held=dist(x,y,b.x,b.y)<69;if(!h.held){o.goal=x;tell('Start on the red ball and flick it up.');return}}
 if(m===2){o.landed=false;o.perch=0}
 if(m===3){let i=o.bubbles.findIndex(p=>dist(p.x,p.y,x,y)<p.r+12);if(i>=0){o.bubbles.splice(i,1);burst(x,y);sound('pop');reward('You got one!','wink');h.popped=true}else blow(x,y)}
 if(!m&&!h.near){o.goal=x;sound('call');animatePet(3,'love',.4);tell('Coming!')}}
 if(!h||h.id!==e.pointerId)return
 px=x;py=y;o.active=T;o.lookX=x;o.lookY=y;trackPath(h,x,y)
 let dt=Math.max(.012,T-h.at),dx=x-h.lx,dy=y-h.ly
 if(m===1&&h.held){if(dx||dy){b.vx=clamp(dx/dt,-630,630);b.vy=clamp(dy/dt,-1050,830)}b.x=x;b.y=y;if(phase===2){b.vy=Math.min(b.vy,-Math.sqrt(2*980*Math.max(110,y-o.lid+82)));if(Math.abs(b.vx)<55)b.vx=(X-x)*1.2;b.hit=false;b.thrown=true;sound('boing')}}
 if(m===2){o.fly={x,y};if(Math.hypot(dx,dy)>7)o.perch=0}
 if(!m&&h.near){o.goal=X;o.stroke=true;o.face=T-h.time>.4?'cuddle':'love';h.rub=(h.rub||0)+Math.hypot(dx,dy);if(h.rub>135)o.face='laugh'}
 if(m===3&&!h.popped&&dist(x,y,h.lx,h.ly)>0){h.travel=(h.travel||0)+Math.hypot(dx,dy);if(h.travel>32){blow(x,y);h.travel=0}}
 h.lx=x;h.ly=y;h.at=T
 if(phase!==2)return;o.hand=null;o.stroke=false
 if(!m&&h.near){rememberTouch(h);s.pets++;s.love=Math.min(5,s.love+1);burst(x,y,8,'heart');sound('coo')
 let right=+(h.x>X),sweet=pal.cheeks[right]>=3&&right===fave(pal.cheeks)
 reward(h.rub>135?'That tickles!':sweet?'My favorite spot!':T-h.time>.48?'Stay here a little longer…':'One for you, too!',h.rub>135?'laugh':sweet?'wink':'kiss')}
 if(m===4){let i=o.lesson;if(recognize(h)!==i){tell(signals[i]+' in one long stroke.');o.face='curious';o.happy=T+1;return}
 perform(i);let learned=pal.tricks[i]===2;pal.tricks[i]=Math.min(3,pal.tricks[i]+1);lessonUI();reward(learned?moves[i]+' learned! Try it on the kitchen jar.':pal.tricks[i]===3?'I remember!':(3-pal.tricks[i])+' more to learn '+moves[i]+'!', 'love',2);if(learned)log('Learned '+moves[i])}}
function tickField(){
 let o=out,m=o.mode,dt=Math.min(.045,T-o.last),wide=H<=550&&W>H;o.last=T
 let bw=Math.max(W,Math.min(1.5*H,W*2.15))
 if(meadow.naturalWidth){let sw=meadow.width*W/bw;c.drawImage(meadow,(meadow.width-sw)/2,0,sw,meadow.height,0,0,W,H)}
 else box(0,0,W,H,0,'#d0e5cd')
 for(let i=0;i<18;i++)oval((W*i*.618+T*8)%W,H*(.25+.32*Math.abs(Math.sin(i*63)))+9*Math.sin(T+i),2,2,'#fffbc2bb')
 Y=wide?H*.81:Math.min(H*.75,H- (m===4?192:143));Z=Math.max(.32,Math.min(W/435,(Y-(wide?66:145))/392,1.33))
 let left=147*Z,right=W-left-(wide?175:0),lid=o.lid=Y-330*Z*[1,.91,1.08,1,1][s.jar],floor=wide?H-40:H-136
 let b=o.ball,f=o.fly
 if(m===1)o.goal=b.x
 if(m===3&&o.bubbles.length)o.goal=o.bubbles[0].x
 o.goal=clamp(o.goal,left,right);o.x=clamp(o.x+clamp((o.goal-o.x)*5,-365,365)*dt,left,right);X=o.x
 if(!o.hand)o.stroke=false;else if(o.stroke&&T-o.hand.time>.4&&!(o.hand.rub>135))o.face='cuddle'
 if(T>o.expire)tell(o.hint,1000)
 if(T>o.happy&&!o.stroke)o.face=m>0&&m<4?'watch':''
 if(!m&&!o.hand&&T-o.active>3){o.lookX=X+90*Math.sin(T*.8);o.lookY=Y-Z*118
 if(T-o.active>14){o.active=T;animatePet(3,'wink',.55);let best=fave(pal.plays);tell(best&&pal.plays[best]?'One more round of '+games[best]+'?':pal.cheeks.some(v=>v>=3)?'A little rub on my '+(fave(pal.cheeks)?'right':'left')+' cheek?':'Over here, baker!',4)}}
 if(m===1){if(!o.hand?.held){
 b.vy+=980*dt;b.x+=b.vx*dt;b.y+=b.vy*dt
 if(b.x<33||b.x>W-33){b.x=clamp(b.x,33,W-33);b.vx*=-.85}
 if(b.y<80){b.y=80;b.vy=Math.abs(b.vy)*.45}
 if(b.thrown&&!b.hit&&b.vy>0&&b.y>lid-28&&b.y<lid+12&&Math.abs(b.x-X)<102*Z){b.hit=true;b.vy=-Math.sqrt(1960*Math.max(40,lid-202));b.vx=(X<W/2?1:-1)*190;b.y=lid-29;burst(b.x,b.y);animatePet(3,'wink',.4);sound('boing');o.chain++;pal.record=Math.max(pal.record||0,o.chain);reward('Boop! Your turn.  ×'+o.chain,'wink')}
 if(b.y>=floor){b.y=floor;b.vy=Math.abs(b.vy)>60?-b.vy*.53:0;b.vx*=.87;o.chain=0}}
 o.lookX=b.x;o.lookY=b.y;oval(b.x,floor+23,29,7,'#6b392944')}
 if(m===2){if(!o.landed&&!o.hand&&!o.perch){f.x=X+Math.sin(T*1.3)*Math.min(W*.35,235);f.y=lid-32+57*Math.cos(T*1.9)}
 if(!o.landed&&(o.hand||o.perch)&&Math.abs(f.x-X)<102*Z&&Math.abs(f.y-lid)<52){o.perch+=dt;if(o.perch>.58){o.landed=true;reward('Shhh… I think she likes us.','wink',2);burst(X,lid,14);sound('coo');log('A butterfly kiss')}}else o.perch=0
 if(o.landed){f.x=X-15*Z;f.y=lid-21;if(T>o.happy)o.face='curious'}
 o.lookX=f.x;o.lookY=f.y}
 if(m===3&&o.bubbles.length){o.lookX=o.bubbles[0].x;o.lookY=o.bubbles[0].y}
 if(pal.picnicFood!=null&&food.naturalWidth&&m===0){let n=pal.picnicFood,u=food.width/4,v=food.height/4,r=52*Z,x=X<W/2?W-r-8:r+8,y=Y+13
 c.save();oval(x,y,r,r*.82,'#fff9e6',3,'#985737');c.beginPath();c.ellipse(x,y,r*.93,r*.76,0,0,7);c.clip();c.drawImage(food,u*(n%4),v*Math.floor(n/4),u,v,x-r,y-r,r*2,r*2);c.restore()}
 jar(X,Y,Z)
 $('tip').style.visibility=m===1&&b.y<195&&!wide?'hidden':'visible';if(m===1&&life.styles.ball){c.save();c.shadowColor='#ffbb21';c.shadowBlur=24;oval(b.x,b.y,34,34,'#ffe596');c.restore()}if(m===1)sprite(1,b.x,b.y,82,82,b.x/57)
 if(m===2)sprite(2,f.x,f.y,68*(.3+.7*Math.abs(Math.cos(T*(o.landed?3:12)))),64,.15*Math.sin(T*5))
 if(m===3){o.bubbles=o.bubbles.filter(p=>{p.y-=p.v*dt;p.x+=26*Math.sin(T*4+p.r)*dt
 if(T-p.t>.35&&dist(p.x,p.y,X,Y-101*Z)<75*Z){burst(p.x,p.y,4);if(T>(o.cool||0)){sound('pop');reward('Got it!','laugh');o.cool=T+.7}return false}
 let g=c.createRadialGradient(p.x,p.y,1,p.x,p.y,p.r);g.addColorStop(0,'#ffffff18');g.addColorStop(.73,'#7fefff59');g.addColorStop(1,'#ffb8f1bc');oval(p.x,p.y,p.r,p.r,g,2,'#fff');oval(p.x-p.r*.4,p.y-p.r*.5,p.r*.21,p.r*.12,'white');return p.y>60})}
 if(m===4){if(!o.hand&&!(moveClip?.end>T)){c.save();c.translate(X,Y-198*Z);let z=clamp(Z,.65,1.2);c.scale(z,z);c.setLineDash([7,8]);let path=['M0 55V-53','M0 -55A55 55 0 1 1 -17 -52','M-55 -39H55L-55 30H55'][o.lesson]
 line(path,null,7,'#85422ab0');line(path,null,4,'#fffdf1');c.setLineDash([]);line(['M-13 -42L0 -58L13 -42','M-31 -62L-14 -53L-25 -38','M42 18L58 30L42 42'][o.lesson],null,5,'#b53d39');c.restore()}else gestureTrail(o.hand)}
 particles()}
function albumBox(title,body){let d=$('keepsake');d.innerHTML='<button class=x aria-label="Close" onclick="keepsake.close()">×</button><h2>'+escapeText(title)+'</h2>'+body;if(!d.open)d.showModal();d.scrollTop=0}
function capturePicnic(){let p=document.createElement('canvas'),scale=Math.min(1,680/Math.max(scene.width,scene.height));p.width=scene.width*scale;p.height=scene.height*scale;p.getContext('2d').drawImage(scene,0,0,p.width,p.height)
 pal.photos.unshift({img:p.toDataURL('image/jpeg',.83),date:new Date().toLocaleDateString(),game:games[out.mode]});pal.photos.length=Math.min(6,pal.photos.length);save();sound('pop');seePhoto(0)}
function seePhoto(i){let p=pal.photos[i];albumBox('A day with '+s.name,'<img class=photo alt="Picnic snapshot" src="'+p.img+'"><p>'+p.date+' · '+p.game+'</p><button onclick="memories()">Album</button> <a download="picnic.jpg" href="'+p.img+'">Download</a>')}
function wearPicnic(i){pal.hat=pal.hat===i?0:i;save();memories()}
function memories(){let best=fave(pal.plays)
 albumBox('Picnic album','<div class=row><i class="toy t'+icons[best]+'"></i><span><b>'+escapeText(s.name)+' · '+pal.points+' petals</b><br>'+(pal.points?'Favorite game · '+games[best]:'Try a game together')+'<br>Best rally · '+(pal.record||0)+'</span></div>'+
 '<h3>Little tricks</h3>'+moves.map((m,i)=>'<div class=row><span>'+m+' · '+signals[i]+'</span><b>'+(pal.tricks[i]>=3?'✓':pal.tricks[i]+'/3')+'</b></div>').join('')+
 '<p class=tiny>Practice each gesture three times, then try it on the glass at home.</p>'+
 [[8,6,'Daisy'],[7,30,'Crown']].map(([i,n,t])=>'<div class=row><i class="toy t'+i+'"></i><span>'+t+'</span>'+(pal.points<n?n+' petals':'<button onclick="wearPicnic('+i+')">'+(pal.hat===i?'Take off':'Wear')+'</button>')+'</div>').join('')+
 '<h3>Last six snapshots</h3><div class=gallery>'+pal.photos.map((p,i)=>'<button onclick="seePhoto('+i+')"><img alt="View photo" src="'+p.img+'"></button>').join('')+'</div>'+(pal.photos.length?'':'<p>Use the camera on your picnic.</p>')+(fresh?'<p>Choose Kitchen and name your jar to save your progress.</p>':'')+(!out?'<button class=hot onclick="keepsake.close();picnic()">Go on a picnic</button>':''))}
