const $=id=>document.getElementById(id)
const stories=[
['Sunward','Sci-fi','A courier. A dying beacon. One last ride across the salt flats before the fleet loses its way.','#ffda8c',
'At sunset I got a parcel addressed to a building that no longer existed.',
'The desert had swallowed the town. Only its lighthouse still stood.',
'Inside the parcel was a tiny sun. Inside the tower, a socket exactly its size.',
'My father’s ship was first through the clouds. He’d been missing for eleven years.'],
['Midnight Line','Fantasy','One small passenger boards the last train. The conductor knows a shortcut through the stars.','#e0caff',
'Every night at twelve, Miso counted the passengers twice.',
'Tonight there was one extra. “I lost my family,” it said. “Our stop was the moon.”',
'Miso closed his eyes and followed the silver rails that only cats can see.',
'On the way back he counted once. He knew exactly who was missing.'],
['Rootbound','Adventure','The last seed in the valley remembers a time when the forest could fly.','#b9dba0',
'Grandmother left me a seed and a warning. “Give it room.”',
'I gave it the whole valley. For three years nothing grew.',
'On the fourth spring the earth yawned, and a forest unfolded its wings.',
'We spent the summer dropping seeds into every empty valley we could find.']]
let data={}
try{data=JSON.parse(localStorage.inkrail1||'{}')}catch{}
function persist(){try{localStorage.inkrail1=JSON.stringify(data)}catch{}}
let featured=0,onlySaved=false,current=0,page=0,local=[],touchStart=null
function art(node,i,p){
 node.style.backgroundImage='url("'+(i===-1?local[p]:i+'.webp')+'")'
 node.style.backgroundPosition=i===-1?'center':(p%2*100)+'% '+(Math.floor(p/2)*100)+'%'
}
function mark(i){
 const b=document.createElement('button'),on=data['s'+i]
 b.className='mark'+(on?' saved':'');b.textContent=on?'★':'☆'
 b.setAttribute('aria-label',(on?'Unsave ':'Save ')+stories[i][0]);b.setAttribute('aria-pressed',!!on)
 b.onclick=()=>{data['s'+i]=!on;persist();render()};return b
}
function render(){
 const i=featured,s=stories[i]
 $('hero').style.display=onlySaved||$('search').value?'none':''
 $('hero').style.backgroundColor=s[3];$('title').textContent=s[0]
 $('tag').textContent='★ Featured   /   '+s[1]+'   /   4 panels'
 $('intro').textContent=s[2];$('num').textContent='0'+(i+1)+' / 03'
 $('start').textContent=(data[i]===4?'Read again':data[i]?'Continue':'Start reading')+'  →'
 $('star').replaceChildren(mark(i));$('cover').innerHTML='<span class="art"></span>';art($('cover').firstChild,i,0)
 $('heading').textContent=onlySaved?'Saved comics':'All comics'
 $('home').className=onlySaved?'':'active';$('saved').className=onlySaved?'active':''
 $('cards').replaceChildren()
 stories.forEach(([name,genre],j)=>{
 if((onlySaved&&!data['s'+j])||!(name+' '+genre).toLowerCase().includes($('search').value.trim().toLowerCase()))return
 const a=document.createElement('article')
 a.innerHTML='<button><span class="thumb"><span class="art"></span></span><small>'+genre+' / '+(data[j]===4?'Finished':data[j]?'Resume · '+(data[j]+1)+'/4':'4 panels')+'</small><h3>'+name+'</h3></button>'
 art(a.querySelector('.art'),j,j===i?1:0);a.firstChild.onclick=()=>begin(j);a.append(mark(j));$('cards').append(a)
 })
 if(!$('cards').children.length)$('cards').textContent=$('search').value?'No matching comics.':'Tap ☆ on a comic to save it here.'
}
function count(){return current<0?local.length:4}
function show(){
 $('page').style.setProperty('--progress',((page+1)/count()*100)+'%')
 art($('frame'),current,page);$('frame').classList.toggle('local',current<0)
 $('caption').textContent=current<0?'':stories[current][page+4]
 $('frame').setAttribute('aria-label',$('book').textContent+' panel '+(page+1))
 $('counter').textContent=(page+1)+' / '+count();$('prev').disabled=!page
 $('next').textContent=page===count()-1?'Finish ✓':'Next →'
 if(current>=0){data[current]=page;persist()}
}
function begin(i){current=i;page=i<0?0:(data[i]||0)%4;$('book').textContent=i<0?'Local pages':stories[i][0];show();$('reader').showModal()}
function move(n){
 if(page+n<0)return
 if(page+n===count()){if(current>=0){data[current]=4;persist()}$('reader').close();return}
 page+=n;show()
}
$('reader').onclose=()=>{local.forEach(url=>URL.revokeObjectURL(url));local=[];render()}
$('reader').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}
const frame=$('frame')
frame.ontouchstart=e=>{
 touchStart=e.touches.length===1?e.touches[0]:null
}
frame.ontouchcancel=()=>{touchStart=null}
frame.ontouchend=e=>{
 const start=touchStart
 touchStart=null
 if(!start||e.touches.length)return
 const end=e.changedTouches[0]
 if(end.identifier!==start.identifier)return
 const dx=end.clientX-start.clientX
 const dy=end.clientY-start.clientY
 // Preserve vertical scrolling and pinch zoom. Only consume horizontal swipes.
 if(Math.abs(dx)<=60||Math.abs(dx)<=Math.abs(dy))return
 e.preventDefault()
 move(dx<0?1:-1)
}
$('frame').onclick=$('next').onclick=()=>move(1);$('prev').onclick=()=>move(-1)
$('exit').onclick=()=>$('reader').close()
$('left').onclick=()=>{featured=(featured+2)%3;render()};$('right').onclick=()=>{featured=(featured+1)%3;render()}
$('start').onclick=()=>begin(featured)
$('search').oninput=render
for(const key of ['home','saved'])$(key).onclick=()=>{onlySaved=key==='saved';$('search').value='';render()}
$('open').onclick=()=>$('files').click()
$('files').onchange=e=>{
 const chosen=[...e.target.files].filter(f=>['image/jpeg','image/webp','image/png'].includes(f.type)).sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}))
 e.target.value='';if(!chosen.length)return alert('Choose JPG, PNG or WebP pages.')
 local=chosen.map(f=>URL.createObjectURL(f));begin(-1)
}
render()
