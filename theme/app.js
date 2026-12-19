/* Suweiwei Notes — zero-dep ES2020 client enhancers */
(() => {
'use strict';
const TK='sw-notes-theme',GK='sw-notes-nav-collapsed',ROOT=typeof window.__SITE_ROOT__=='string'?window.__SITE_ROOT__:'./';
const d=document,el=d.documentElement,$=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
const gLS=k=>{try{return localStorage.getItem(k)}catch{return null}};
const sLS=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const EM={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>EM[c]);
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const urlOf=u=>(!u||/^(?:javascript|vbscript|data):/i.test(u.trim()))?'#':/^(?:https?:|mailto:|#|\/|\.\.?\/)/i.test(u)?u:ROOT+u.replace(/^\/+/,'');
const openId=id=>{const n=$(id);return!!(n&&!n.hidden)};
const syncLock=()=>d.body.classList.toggle('is-modal-open',!!($('#sidebar')?.classList.contains('is-open')||openId('#search-modal')||openId('#lightbox')));

/* 1. Legacy Docsify hash redirector */
const redir=window.__LEGACY_REDIRECTS__,hash=location.hash;
if(redir&&hash.startsWith('#/')){
  const raw=hash.slice(1).split(/[?#]/)[0];let dec=raw;try{dec=decodeURIComponent(raw)}catch{}
  const a=dec.replace(/^\//,''),b=a.replace(/\.md$/i,'');
  for(const k of[dec,a,dec.replace(/\.md$/i,''),b,dec.endsWith('.md')?dec:dec+'.md',raw]){
    const hit=redir[k]??redir[k.toLowerCase()];if(hit){location.replace(urlOf(hit));return}
  }
}

/* 2. Theme toggle */
const setTheme=t=>{
  const n=t==='dark'?'dark':'light';el.setAttribute('data-theme',n);
  $('#theme-toggle')?.setAttribute('aria-pressed',String(n==='dark'));
  dispatchEvent(new CustomEvent('sw-theme-change',{detail:{theme:n}}));
};
const initTheme=()=>{
  if(!el.getAttribute('data-theme'))setTheme(gLS(TK)||(matchMedia?.('(prefers-color-scheme:dark)').matches?'dark':'light'));
  const btn=$('#theme-toggle');if(!btn)return;
  btn.setAttribute('aria-pressed',String(el.getAttribute('data-theme')==='dark'));
  btn.onclick=()=>{const n=el.getAttribute('data-theme')==='dark'?'light':'dark';sLS(TK,n);setTheme(n)};
};

/* 3. Reading progress + back to top */
const initProgress=()=>{
  const bar=$('#read-progress'),top=$('#back-to-top');
  if(top)top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
  if(!bar&&!top)return;
  const isDoc=!/page-(?:home|404)/.test(d.body.className);let busy=0;
  const upd=()=>{
    busy=0;const y=scrollY||el.scrollTop,max=Math.max(0,el.scrollHeight-innerHeight);
    if(bar&&isDoc){
      bar.style.transform=`scaleX(${(max?Math.min(1,Math.max(0,y/max)):0).toFixed(4)})`;
      bar.classList.toggle('is-visible',y>24&&max>80);
    }
    if(top)top.hidden=y<380;
  };
  addEventListener('scroll',()=>{if(!busy){busy=1;requestAnimationFrame(upd)}},{passive:true});upd();
};

/* 4. Sidebar groups, filter, active scroll & mobile drawer */
let closeDrawer=()=>{};
const initSidebar=()=>{
  const sb=$('#sidebar');if(!sb)return;
  let col={};try{col=JSON.parse(gLS(GK)||'{}')||{}}catch{}
  const gs=$$('.nav-group',sb);
  gs.forEach((g,i)=>{
    const id=g.dataset.groupId||`g-${i}`,b=$(':scope>.nav-group-toggle',g);
    if(col[id]&&!$('.nav-link.is-active',g)){g.classList.add('is-collapsed');b?.setAttribute('aria-expanded','false')}
    b?.addEventListener('click',()=>{const c=g.classList.toggle('is-collapsed');b.setAttribute('aria-expanded',String(!c));c?col[id]=1:delete col[id];sLS(GK,JSON.stringify(col))});
  });
  $('.nav-link.is-active',sb)?.scrollIntoView({block:'center'});
  const f=$('#sidebar-filter'),em=$('#sidebar-empty');
  f?.addEventListener('input',()=>{
    const q=f.value.trim().toLowerCase();let n=0;
    gs.forEach(g=>{
      let h=0;$$(':scope>.nav-list>li',g).forEach(li=>{const ok=!q||li.textContent.toLowerCase().includes(q);li.hidden=!ok;h+=ok});
      const show=!q||h||$$('.nav-group--nested>.nav-list>li',g).some(li=>!li.hidden);
      g.hidden=!show;n+=h;
      if(q&&show)g.classList.remove('is-collapsed');
      else if(!q&&col[g.dataset.groupId]&&!$('.nav-link.is-active',g))g.classList.add('is-collapsed');
    });
    if(em)em.hidden=!q||n>0;
  });
  const m=$('#menu-toggle'),bd=$('#sidebar-backdrop');
  const setO=o=>{sb.classList.toggle('is-open',o);if(bd)bd.hidden=!o;m?.setAttribute('aria-expanded',String(o));syncLock()};
  closeDrawer=()=>setO(false);
  m?.addEventListener('click',()=>setO(!sb.classList.contains('is-open')));
  bd?.addEventListener('click',closeDrawer);
  sb.addEventListener('click',e=>{if(e.target.closest('a.nav-link')&&innerWidth<=1024)closeDrawer()});
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&sb.classList.contains('is-open'))closeDrawer()});
};

/* 5. TOC scrollspy */
const initToc=()=>{
  const links=$$('.toc-link[href^="#"]');if(!links.length||!('IntersectionObserver'in window))return;
  const map=new Map(),tg=[];
  links.forEach(a=>{
    let id=a.getAttribute('href').slice(1);try{id=decodeURIComponent(id)}catch{}
    const n=d.getElementById(id);if(n){map.set(n,a);tg.push(n)}
  });
  if(!tg.length)return;
  let cur=null;const vis=new Set();
  const set=a=>{if(a===cur)return;cur?.classList.remove('is-active');(cur=a)?.classList.add('is-active')};
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));
    if(vis.size)return set(map.get(tg.find(t=>vis.has(t))));
    let last=tg[0];for(const t of tg){if(t.offsetTop<=scrollY+120)last=t;else break}set(map.get(last));
  },{rootMargin:'-72px 0px -65% 0px'});
  tg.forEach(t=>io.observe(t));set(links[0]);
};

/* 6. Copy code */
const initCopy=()=>d.addEventListener('click',async e=>{
  const btn=e.target.closest('.code-copy-btn'),code=btn?.closest('.code-block')?.querySelector('pre code,pre');
  if(!code)return;
  let ok=false;try{await navigator.clipboard.writeText(code.textContent||'');ok=true}
  catch{
    const ta=d.createElement('textarea');ta.value=code.textContent||'';ta.style.cssText='position:fixed;opacity:0';
    d.body.append(ta);ta.select();try{ok=d.execCommand('copy')}catch{}ta.remove();
  }
  btn.dataset.orig||=btn.textContent;btn.textContent=ok?'已复制!':'复制失败';btn.classList.toggle('is-copied',ok);
  clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.textContent=btn.dataset.orig;btn.classList.remove('is-copied')},1800);
});

/* 7. Image lightbox */
const initLightbox=()=>{
  let box;const close=()=>{if(box){box.hidden=true;syncLock()}};
  d.addEventListener('click',e=>{
    const img=e.target.closest('.article-body img,.article img');
    if(!img||img.closest('.missing-img-card,.no-lightbox,.lightbox'))return;
    const href=img.closest('a')?.getAttribute('href');
    if(href&&!/\.(?:png|jpe?g|webp|gif|svg)(?:\?.*)?$/i.test(href))return;
    e.preventDefault();
    if(!box){
      box=d.createElement('div');box.id='lightbox';box.className='lightbox';box.hidden=true;
      box.innerHTML='<button type="button" class="lightbox-close" aria-label="关闭">&times;</button><img class="lightbox-img" alt=""><div class="lightbox-caption" hidden></div>';
      box.onclick=ev=>{if(ev.target===box||ev.target.closest('.lightbox-close'))close()};d.body.append(box);
    }
    const v=$('.lightbox-img',box),cap=$('.lightbox-caption',box);
    v.src=img.currentSrc||img.src;v.alt=cap.textContent=img.alt||'';cap.hidden=!img.alt;box.hidden=false;syncLock();
  });
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&box&&!box.hidden)close()});
};

/* 8. Search modal (Ctrl+K / '/') */
const initSearch=()=>{
  const src=d.body.dataset.searchUrl||ROOT+'search-index.json';
  let modal,inp,list,em,cnt,p,hits=[],cur=-1,tm;
  const load=()=>(p||=fetch(src).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(j=>Array.isArray(j)?j:j.items||j.docs||[]).catch(e=>{p=null;throw e}));
  const hl=(raw,ts)=>{
    const s=String(raw??'');if(!ts.length)return esc(s);
    const re=new RegExp(`(${ts.map(escRe).join('|')})`,'gi');let o='',i=0,m;
    while((m=re.exec(s))){o+=esc(s.slice(i,m.index))+`<mark class="search-hl">${esc(m[0])}</mark>`;i=m.index+m[0].length;if(!m[0])re.lastIndex++}
    return o+esc(s.slice(i));
  };
  const setCur=i=>{const ns=$$('.search-item',list);if(!ns.length)return void(cur=-1);cur=(i+ns.length)%ns.length;ns.forEach((n,k)=>n.classList.toggle('is-active',k===cur));ns[cur].scrollIntoView({block:'nearest'})};
  const draw=(it,ts,err)=>{
    hits=it;cur=-1;
    if(err||!it.length){list.innerHTML='';em.textContent=err||'没有找到匹配的文档';em.hidden=false;if(cnt)cnt.textContent=err?'':'0 条结果';return}
    em.hidden=true;
    list.innerHTML=it.map(x=>`<li><a class="search-item" href="${esc(urlOf(x.url))}"><div class="search-item-head"><span class="search-item-title">${hl(x.title,ts)}</span>${x.section?`<span class="search-item-section">${esc(x.section)}</span>`:''}</div>${(x._s??x.excerpt)?`<div class="search-item-snippet">${hl(x._s??x.excerpt,ts)}</div>`:''}</a></li>`).join('');
    if(cnt)cnt.textContent=`${it.length} 条结果`;setCur(0);
  };
  const run=async raw=>{
    const ts=raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let docs;try{docs=await load()}catch{return draw([],ts,'索引加载失败（请用 HTTP 打开）')}
    if(!ts.length)return draw(docs.slice(0,12),[]);
    const out=[];
    for(const x of docs){
      const ti=String(x.title||''),ex=String(x.excerpt||''),hd=Array.isArray(x.headings)?x.headings.join(' / '):String(x.headings||'');
      const tl=ti.toLowerCase(),sl=String(x.section||'').toLowerCase(),hl2=hd.toLowerCase(),el2=ex.toLowerCase();
      let sc=0,ok=1;
      for(const t of ts){const v=(tl===t?100:tl.includes(t)?36:0)+(hl2.includes(t)?16:0)+(sl.includes(t)?10:0)+(el2.includes(t)?6:0);if(!v){ok=0;break}sc+=v}
      if(ok)out.push({...x,_k:sc,_s:(hl2.includes(ts[0])&&!el2.includes(ts[0])?hd:ex).slice(0,180)});
    }
    draw(out.sort((a,b)=>b._k-a._k).slice(0,20),ts);
  };
  const close=()=>{if(modal){modal.hidden=true;syncLock()}};
  const open=()=>{
    closeDrawer();
    if(!modal){
      modal=d.createElement('div');modal.id='search-modal';modal.className='search-modal';modal.hidden=true;
      modal.innerHTML='<div class="search-backdrop" data-search-close></div><div class="search-dialog" role="dialog" aria-modal="true" aria-label="站内搜索"><div class="search-input-wrap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" class="search-input" placeholder="搜索标题、章节、关键词..." autocomplete="off"><button type="button" class="search-close-btn" data-search-close>Esc</button></div><ul class="search-results"></ul><div class="search-empty" hidden></div><div class="search-footer"><div class="search-hints"><span>↑↓ 选择</span><span>Enter 打开</span><span>Esc 关闭</span></div><span class="search-count"></span></div></div>';
      d.body.append(modal);
      inp=$('.search-input',modal);list=$('.search-results',modal);em=$('.search-empty',modal);cnt=$('.search-count',modal);
      modal.onclick=e=>{if(e.target.closest('[data-search-close]'))close()};
      inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>run(inp.value),80)};
      inp.onkeydown=e=>{
        if(e.key==='ArrowDown'){e.preventDefault();setCur(cur+1)}
        else if(e.key==='ArrowUp'){e.preventDefault();setCur(cur-1)}
        else if(e.key==='Enter'&&cur>=0&&hits[cur]){e.preventDefault();location.href=urlOf(hits[cur].url)}
        else if(e.key==='Escape'){e.preventDefault();close()}
      };
    }
    modal.hidden=false;syncLock();setTimeout(()=>{inp.focus();inp.select()},10);run(inp.value);
  };
  d.addEventListener('click',e=>{if(e.target.closest('#search-trigger,[data-open-search]'))open()});
  d.addEventListener('keydown',e=>{
    const ed=/input|textarea|select/i.test(e.target.tagName)||e.target.isContentEditable;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}
    else if(e.key==='/'&&!ed&&(!modal||modal.hidden)){e.preventDefault();open()}
  });
};

const boot=()=>{initTheme();initProgress();initSidebar();initToc();initCopy();initLightbox();initSearch()};
d.readyState==='loading'?d.addEventListener('DOMContentLoaded',boot):boot();
})();
