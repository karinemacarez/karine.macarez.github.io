const menu=document.querySelector('#menu'),links=document.querySelector('#links');
if(menu && links){menu.onclick=()=>menu.setAttribute('aria-expanded',String(links.classList.toggle('open')));links.onclick=e=>{if(e.target.closest('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}};}
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n};
function images(root=document){
  root.querySelectorAll('[data-image]').forEach(slot=>{
    const img=new Image();
    img.alt=slot.dataset.alt||'';
    img.loading='eager';
    img.onload=()=>slot.replaceChildren(img);
    img.onerror=()=>console.warn('Image unavailable:',img.src);
    img.src=slot.dataset.image;
  });
}
function link(parent,label,url){if(!url)return;let a=el('a',label);a.href=url;parent.append(a,document.createTextNode('  '))}
function entry(r){let a=el('article','','entry'),b=el('div');a.append(el('div',r.year,'year'),b);b.append(el('h4',r.title),el('p',r.citation||r.description,'citation'));if(r.abstract||r.overview||r.details){let d=el('details');d.append(el('summary',r.abstract?'Abstract':r.overview?'Research overview':'Details'),el('p',r.abstract||r.overview||r.details));b.append(d)}let p=el('p');link(p,'Read online ↗',r.url);link(p,'DOI ↗',r.doi?'https://doi.org/'+r.doi.replace(/^https?:\/\/doi.org\//,''):'');link(p,'PDF ↗',r.pdf);if(p.children.length)b.append(p);if(r.image){let im=el('div','Cover','image-slot cover');im.dataset.image=r.image;im.dataset.alt='Cover: '+r.title;a.append(im)}return a}
async function load(name){try{let res=await fetch(name+'.json');if(!res.ok)return;let data=await res.json(),root=document.querySelector('#'+(name==='publications'?'publication':name)+'-list'),frag=document.createDocumentFragment();if(name==='publications'){for(let cat of new Set(data.map(r=>r.category))){let d=el('details','','pub-group');d.open=true;d.append(el('summary',cat));data.filter(r=>r.category===cat).sort((a,b)=>(parseInt(b.year)||9999)-(parseInt(a.year)||9999)).forEach(r=>d.append(entry(r)));frag.append(d)}}else{let last;for(let r of data){if(r.category&&r.category!==last){frag.append(el('h3',r.category,'category'));last=r.category}frag.append(entry(r))}}root.replaceChildren(frag);images(root)}catch(e){console.warn('Content unavailable:',name,e)}}
images();['publications','teaching','talks','news'].forEach(load);document.querySelectorAll('[data-optional]').forEach(async a=>{a.hidden=true;try{let r=await fetch(a.href,{method:'HEAD'});if(r.ok)a.hidden=false}catch{}});
