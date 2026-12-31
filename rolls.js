// The bun lesson uses the regular scale, overhead mixer and oven controls.
function bunPage(){let ok=canBakeBread()
 page(life.styles.spice?'Cardamom rolls':'Cinnamon rolls','<div class=hero>'+art(24)+'<div><strong>Six hand-cut rolls</strong><small>From the pantry to the icing bag</small></div></div><div class=note>Use 75 g of ripe starter. This is a technique lesson with shortened rises. The cuts, color and icing are yours to keep.</div>'+section('Baker’s method')+'<p>Weigh and knead an enriched dough. Let it puff up, then roll it into a sheet. Spread soft butter and spiced sugar, roll snugly and cut five times. Arrange, proof, bake and ice.</p>'+(ok?btn('Bake a batch','buns(false)',true):'<p>'+countdown()+'</p>')+btn('Practice from scratch','buns(true)',!ok)+(life.rollShot?'<img id=snap src="'+life.rollShot+'"><a download="my-rolls.jpg" href="'+life.rollShot+'">Save last batch</a>':''),{render:bunPage,tab:1})}
function buns(practice){
 let spice=life.styles.spice?'cardamom':'cinnamon',a=recipeSteps(4)
 let steps=[['pantry','Pack your bowl','Drag the milk, flour and butter down to the bowl. The sweet dough also uses sugar and salt.','Bring down each ingredient'],a[0],
 ['water','Weigh the milk','Bring the milk over the bowl and release at 120 g.','',120],['flour','Weigh the flour','Aim for 250 g. Our game folds in the sugar, salt and dough butter.','',250],a.find(v=>v[0]==='mix'),a.find(v=>v[0]==='knead'),
 ['rise','First rise','Watch the dough expand. Slide the cloth up when the dough fills the dashed outline.','Wait for a puffy dome'],
 ['pin','Roll a rectangle','Push the rolling pin away from you, then bring it back. Repeat to make an even sheet.','Two long passes'],
 ['butter','Spread softened butter','Swipe across the whole sheet. Leave a small border to seal the roll.','Cover all nine patches'],
 ['dust','Dust with '+spice,'Sweep spiced sugar over the butter, all the way out to the edges.','Cover the buttery patches'],
 ['coil','Roll it snugly','Draw the far edge down toward you in one long stroke.','From the top to the bottom'],
 ['cut','Slice five times','Swipe down across the log at five different spots. Use the little ticks to guide your cuts.','Your spacing sets the roll sizes'],
 ['tray','Fill the pan','Drag each swirl into an empty ring. Give them space to expand.','Arrange six rolls'],
 ['rise','Second rise','Let the swirls puff up to the dotted circles before lifting the towel.','Lift when the rolls look plump'],
 a.find(v=>v[0]==='oven'),a.find(v=>v[0]==='timing'),
 ['glaze','Pipe the icing','Swipe over each cooled roll. Your exact design goes into the photo.','Ice all six rolls']]
 let batch={cuts:[],order:Array(6).fill(-1),lines:[],iced:new Set(),shade:0}
 start((practice?'Practice · ':'')+spice[0].toUpperCase()+spice.slice(1)+' rolls',steps,false,()=>{
 if(!practice){s.used=true;s.remaining=75;resetAge(10);s.finish[s.bakes.length]=mistakes;s.bakes.push('Spiced rolls');life.rollShot=batch.photo;pal.picnicFood=4;earn(7,6,Math.max(2,8-mistakes),'Baked six '+spice+' rolls');log('Fresh from the oven')}
 foley('crust');show('Warm from the oven','<img id=snap src="'+batch.photo+'"><p>'+(batch.shade?'Extra toasted edges':'Golden swirls')+' · '+(mistakes?countText(mistakes,'correction'):'Clean bake')+'</p><p>'+(practice?'Practice complete. Your starter is untouched.':'Your batch is saved in the cookbook.')+'</p><a download="rolls.jpg" href="'+batch.photo+'">Save my rolls</a>'+btn('Back to kitchen','panel.close()',true))})
 task.batch=batch;task.recipe=4;mistakes=0}
const bunKinds=['pantry','rise','pin','butter','dust','coil','cut','tray','glaze']
const slots=Array.from({length:6},(_,i)=>[(i%3-1)*107,-186+Math.floor(i/3)*110])
const bunSize=(b,i)=>{let a=[-156,...b.cuts,156];return clamp(44+(a[i+1]-a[i]-52)*.32,27,52)}
function swirl(x,y,r,cooked,b){c.save();c.translate(x,y);c.scale(r/44,r/44);oval(0,4,44,43,cooked?(b.shade?'#763318':'#b86529'):'#deb789',3);oval(0,-2,43,41,cooked?'#f6b552':'#ffe6b5',2)
 c.beginPath();for(let j=0;j<130;j++){let a=j*.128;c.lineTo(Math.cos(a)*j*.29,Math.sin(a)*j*.28-2)}c.strokeStyle=cooked?'#9e4620':'#b06938';c.lineWidth=5;c.stroke();line('M-32 -17Q-27 -30 -9 -36',null,4,'#ffedbe');c.restore()}
function icing(b){for(let pts of b.lines){c.beginPath();for(let p of pts)c.lineTo(...p);c.lineWidth=9;c.strokeStyle='#773a233d';c.stroke();c.lineWidth=6;c.strokeStyle='#fff9e9';c.stroke()}}
function pan(b,cooked=true,f=1){box(-177,-248,354,238,23,'#577d7b',4);box(-168,-239,336,220,18,'#ead6ad',3)
 slots.forEach(([x,y],i)=>{let n=b.order[i];if(n>=0)swirl(x,y,bunSize(b,n)*f,cooked,b)
 if(n<0||f<1){c.setLineDash([6,5]);oval(x,y,45,45,null,3,'#86482c');c.setLineDash([])}});icing(b)}
function drawBuns(t){let k=t.kind,b=t.batch,d=t.drag,x=d?.x??0,y=d?.y??-29
 if(k==='pantry'){oval(0,-55,115,56,'#9bc9bf',4);oval(0,-66,108,37,'#f9eed8',3)
 ;['Milk','Flour','Butter'].forEach((a,i)=>{if(t.marks[i])return;let u=d?.item===i?x:(i-1)*115,v=d?.item===i?y:-204;prop(i,u,v-10,101);box(u-43,v+33,86,28,13,'#fff8df',2);txt(a,u,v+47,16)})}
 if(k==='rise'){let p=clamp((T-t.start)/5,0,1)
 if(b.cuts.length)pan(b,false,.62+.38*p);else{oval(0,-117,155,118,'#7eada5',4);oval(0,-117,142,108,'#fff6df',3);batter(0,-117,69+p*60,43+p*52,false);c.setLineDash([6,5]);oval(0,-117,129,95,null,3);c.setLineDash([])}
 box(-159,-273,318,34,12,'#d47362',3);for(let i=-144;i<160;i+=30)box(i,-272,12,31,2,'#ffeebd99');if(p===1&&!t.busy)readout.textContent='Puffy and ready · Swipe up'}
 if(['pin','butter','dust','coil'].includes(k)){let w=k==='pin'?98+t.n*23:156,v=k==='coil'?clamp(y,-245,-34):-245
 if(!d&&k==='coil')v=-245
 box(-w,v,w*2,234-(v+245),16,'#f8d69c',4)
 for(let j=0;j<9;j++){let u=j%3*99-99,z=-201+72*Math.floor(j/3);if(z<v||k==='pin')continue
 box(u-47,z-34,94,68,9,k!=='butter'||t.marks[j]?'#ffbc48':'#ffe7b7')
 if(k==='coil'||k==='dust'&&t.marks[j])for(let l=0;l<80;l++)oval(u+42*Math.cos(l*93),z+30*Math.sin(l*54),2,2,'#9d4724')}
 if(k==='pin'){let a=clamp(y,-249,-32);box(-178,a-9,356,18,7,'#9c4d24',3);box(-128,a-24,256,48,16,'#e8a259',4);if(!d)guide(0,-43,0,-214)}
 if(k==='coil')box(-158,v-16,316,38,19,'#eab773',4)}
 if(k==='cut'){box(-156,-174,312,90,43,'#f6be78',4);for(let i=-104;i<=104;i+=52)line('M'+i+' -188v10',null,4,'#fffbee');for(let x of b.cuts)line('M'+x+' -171v84',null,4);if(d)line('M'+d.sx+' -198V'+y,null,5,'#dae3e4')}
 if(k==='tray'||k==='glaze'){pan(b,k==='glaze');if(k==='tray')for(let i=0;i<6;i++)if(!b.order.includes(i))swirl(d?.item===i?x:i*54-135,d?.item===i?y:-293,25,false,b)}
}
function rollGesture(t,e,p,x,y){
 let k=t.kind,b=t.batch,d=t.drag
 if(!p){if(d)return;scene.setPointerCapture(e.pointerId);d=t.drag={id:e.pointerId,sx:x,sy:y,pts:[]}
 if(k==='pantry'&&Math.abs(y+204)<68)d.item=Math.round(x/115)+1
 if(k==='tray'&&Math.abs(y+293)<44)d.item=Math.round((x+135)/54)
 if(k==='glaze')b.lines.push(d.pts)}
 if(!d||d.id!==e.pointerId)return
 d.x=x;d.y=y;let i=d.item
 if(k==='glaze'&&Math.abs(x)<168&&y<-17&&y>-240){d.pts.push([x,y]);if(p===1&&d.pts.length>=3)slots.forEach(([u,v],j)=>{if(dist(x,y,u,v)<40)b.iced.add(j)});readout.textContent=b.iced.size===6?'Lift to finish':'Iced '+b.iced.size+' / 6'}
 if(k==='pin'&&d.sy> -105&&y< -192)d.up=true
 if(['butter','dust'].includes(k)&&p===1){for(let j=0;j<9;j++)if(dist(x,y,j%3*99-99,-201+72*Math.floor(j/3))<56)t.marks[j]=true
 let n=t.marks.filter(Boolean).length;readout.textContent=n+' / 9 covered';if(n===9){pass();return}}
 if(p!==2)return;t.drag=null
 if(k==='pantry'&&i>=0&&i<3&&dist(x,y,0,-60)<100){t.marks[i]=true;sound('pop');if(t.marks.filter(Boolean).length===3)pass()}
 if(k==='rise'&&y<d.sy-45){if(T-t.start>=5)pass();else{readout.textContent='Too soon · Look for the dome'}}
 if(k==='pin'&&d.up&&y>-105){if(++t.n>=2)pass();else readout.textContent='Once more, up and back'}
 if(k==='coil'&&d.sy<-183&&y>-74)pass()
 if(k==='cut'&&d.sy<-143&&y>-110){let a=Math.round(d.sx);if(Math.abs(a)>135||b.cuts.some(v=>Math.abs(a-v)<20)){readout.textContent='Leave a little more space';return}
 b.cuts.push(a);b.cuts.sort((a,b)=>a-b);sound('pop');readout.textContent=b.cuts.length+' / 5 cuts';if(b.cuts.length===5)pass()}
 if(k==='tray'&&i>=0&&i<6&&!b.order.includes(i)){let j=slots.findIndex(([u,v])=>dist(x,y,u,v)<53)
 if(j>=0&&b.order[j]<0){b.order[j]=i;sound('pop');if(!b.order.includes(-1))pass()}else readout.textContent='Aim for an empty ring'}
 if(k==='glaze'&&b.iced.size===6){let old=c,a=document.createElement('canvas');a.width=740;a.height=540;c=a.getContext('2d');c.scale(2,2);c.translate(185,265);c.lineCap=c.lineJoin='round';box(-185,-265,370,270,0,'#e3b783');pan(b);c=old;b.photo=a.toDataURL('image/jpeg',.87);pass()}}
