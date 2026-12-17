'use strict';
const chapters = [
 ['Our Love Story','The beginning','couple','Edna and Thabang facing each other on the wedding floor'],
 ['Preparing for Forever','The arrival','celebration','The wedding party arriving in vibrant orange outfits'],
 ['The Ceremony','The celebration begins','celebration','Family and guests celebrating together'],
 ['A Promise of Forever','The toast','couple','Edna and Thabang raising glasses together'],
 ['Portrait Session','Heritage & honour','family','Family posing in traditional attire'],
 ['Bridal Party','The bridal party','family','The bridal party gathered outdoors'],
 ['Family & Friends','Roots that hold us','family','Family portrait with loved ones in traditional blue clothing'],
 ['Reception','A new radiance','couple','Edna wearing her bridal gown'],
 ['Celebration','The dance floor','celebration','Guests enjoying the wedding dance floor'],
 ['Beautiful Memories','Forever memories','couple','A joyful moment shared by the couple']
].map(([title,chapter,category,alt],i)=>({title,chapter,category,alt,id:String(i+1).padStart(2,'0'),src:'/photos/chapter-'+String(i+1).padStart(2,'0')+'.jpeg'}));
const $=id=>document.getElementById(id);
let current=0,filter='all', previousFocus=null;
const photoDialog=$('photoDialog'),shareDialog=$('shareDialog');
const rootUrl=()=>new URL('/',location.origin).href;
const photoUrl=p=>new URL('/?photo='+p.id,location.origin).href;
const social=(network,url,title)=>network==='wa'?'https://wa.me/?text='+encodeURIComponent(title+' — '+url):'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url);
const downloadName=p=>'Edna-Thabang-'+p.id+'-'+p.title.replace(/[^a-z0-9]+/gi,'-')+'.jpeg';
function render(){
 $('galleryGrid').replaceChildren();
 chapters.forEach((p,i)=>{
  if(filter!=='all'&&p.category!==filter)return;
  const card=document.createElement('article');card.className='photo-card';
  const b=document.createElement('button');b.className='photo-open';b.setAttribute('aria-label','Open '+p.title);const img=new Image();img.src=p.src;img.alt=p.alt;img.loading='lazy';const view=document.createElement('span');view.className='view';view.textContent='View photo ↗';b.append(img,view);b.addEventListener('click',()=>openPhoto(i));
  const meta=document.createElement('div');meta.className='photo-meta';const title=document.createElement('div');const kicker=document.createElement('p');kicker.className='eyebrow';kicker.textContent='CHAPTER '+p.id+' · '+p.chapter;const h=document.createElement('h3');h.textContent=p.title;title.append(kicker,h);const dl=document.createElement('a');dl.className='card-download';dl.href=p.src;dl.download=downloadName(p);dl.textContent='↓ Download';meta.append(title,dl);card.append(b,meta);$('galleryGrid').append(card);
 });
 $('empty').hidden=$('galleryGrid').children.length>0;
}
function updatePhoto(i,changeUrl=true){
 current=(i+chapters.length)%chapters.length;const p=chapters[current];$('fullPhoto').src=p.src;$('fullPhoto').alt=p.alt;$('photoTitle').textContent=p.title;$('photoCount').textContent='CHAPTER '+p.id+' OF '+chapters.length;
 $('downloadPhoto').href=p.src;$('downloadPhoto').download=downloadName(p);$('waPhoto').href=social('wa',photoUrl(p),p.title+' | Edna & Thabang');$('fbPhoto').href=social('fb',photoUrl(p));$('photoStatus').textContent='';if(changeUrl)history.replaceState(null,'',photoUrl(p));
}
function openPhoto(i){previousFocus=document.activeElement;updatePhoto(i);if(!photoDialog.open){photoDialog.showModal();$('closePhoto').focus();}}
photoDialog.addEventListener('close',()=>{history.replaceState(null,'',rootUrl()+'#gallery');previousFocus?.focus();});
$('closePhoto').addEventListener('click',()=>photoDialog.close());
$('prevPhoto').addEventListener('click',()=>updatePhoto(current-1));$('nextPhoto').addEventListener('click',()=>updatePhoto(current+1));
photoDialog.addEventListener('click',e=>{if(e.target===photoDialog)photoDialog.close();});photoDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();updatePhoto(current-1);}if(e.key==='ArrowRight'){e.preventDefault();updatePhoto(current+1);}});
let start=0; $('fullPhoto').addEventListener('touchstart',e=>start=e.changedTouches[0].screenX,{passive:true});$('fullPhoto').addEventListener('touchend',e=>{const dist=e.changedTouches[0].screenX-start;if(Math.abs(dist)>55)updatePhoto(current+(dist<0?1:-1));},{passive:true});
async function copy(url,status){try{await navigator.clipboard.writeText(url);status.textContent='Link copied!';}catch{status.textContent='Copy this link: '+url;}}
async function shareNative(p){const url=p?photoUrl(p):rootUrl(),status=p?$('photoStatus'):$('shareStatus'),title=p?p.title+' | Edna & Thabang':'Edna & Thabang — The Lebethe Wedding';
 if(navigator.share){try{if(p&&navigator.canShare){const res=await fetch(p.src);if(res.ok){const blob=await res.blob();const file=new File([blob],downloadName(p),{type:'image/jpeg'});if(navigator.canShare({files:[file]})){await navigator.share({files:[file],title,text:'The Lebethe Wedding'});return;}}}await navigator.share({url,title});return;}catch(e){if(e.name==='AbortError')return;}}
 await copy(url,status);
}
$('nativePhoto').addEventListener('click',()=>shareNative(chapters[current]));$('nativeAlbum').addEventListener('click',()=>shareNative());$('copyAlbum').addEventListener('click',()=>copy(rootUrl(),$('shareStatus')));
document.querySelectorAll('[data-share-album]').forEach(b=>b.addEventListener('click',()=>{ $('waAlbum').href=social('wa',rootUrl(),'Edna & Thabang — The Lebethe Wedding');$('fbAlbum').href=social('fb',rootUrl());$('shareStatus').textContent='';shareDialog.showModal();}));$('closeShare').addEventListener('click',()=>shareDialog.close());shareDialog.addEventListener('click',e=>{if(e.target===shareDialog)shareDialog.close();});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});render();}));
let slide=0,timer=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;const slides=[...document.querySelectorAll('.slide')];function showSlide(i){slide=(i+slides.length)%slides.length;slides.forEach((x,j)=>x.classList.toggle('active',j===slide));$('slideStatus').textContent=String(slide+1).padStart(2,'0')+' / 0'+slides.length;}function restart(){clearInterval(timer);if(!paused)timer=setInterval(()=>showSlide(slide+1),6500);$('pauseSlide').textContent=paused?'▶':'Ⅱ';$('pauseSlide').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');}
$('prevSlide').onclick=()=>{showSlide(slide-1);restart();};$('nextSlide').onclick=()=>{showSlide(slide+1);restart();};$('pauseSlide').onclick=()=>{paused=!paused;restart();};restart();
render();const deep=new URLSearchParams(location.search).get('photo');if(deep){const i=chapters.findIndex(p=>p.id===deep);if(i>=0)openPhoto(i);}
