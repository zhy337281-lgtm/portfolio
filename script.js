function setLang(lang){
 if(!['en','zh','ja'].includes(lang))lang='en';
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[lang]||el.dataset.en;});
 if(lang==='ja')document.querySelectorAll('[data-person-name]').forEach(el=>{
  el.replaceChildren();
  [['鄒','スウ'],['浩楊','コウヨウ']].forEach(([name,reading],index)=>{
   if(index)el.append(document.createTextNode(' '));
   const ruby=document.createElement('ruby'),rt=document.createElement('rt');
   ruby.append(document.createTextNode(name));rt.textContent=reading;ruby.append(rt);el.append(ruby);
  });
 });
 keepJapanesePhrases(document);
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 try{localStorage.setItem('portfolio-language',lang);}catch{}
}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>setLang(el.dataset.lang)));
const menu=document.querySelector('.menu-toggle'),links=document.querySelector('.nav-links');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));links.classList.toggle('open',open);});
document.querySelectorAll('.nav-link').forEach(el=>el.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
try{setLang(localStorage.getItem('portfolio-language')||'en');}catch{setLang('en');}

// Keep navigation accessibility labels in sync with the selected language.
const originalSetLang = setLang;
setLang = function(lang) {
 originalSetLang(lang);
 const current = document.documentElement.lang === 'zh-CN' ? 'zh' : document.documentElement.lang;
 const labels = {en:['Main navigation','Language','Toggle navigation'],zh:['主导航','语言','切换导航菜单'],ja:['メインナビゲーション','言語','メニューを切り替え']};
 const values = labels[current] || labels.en;
 document.querySelector('nav').setAttribute('aria-label',values[0]);
 document.querySelector('.languages').setAttribute('aria-label',values[1]);
 menu.setAttribute('aria-label',values[2]);
};
setLang(document.documentElement.lang === 'zh-CN' ? 'zh' : document.documentElement.lang);
const desktop = window.matchMedia('(min-width: 701px)');
desktop.addEventListener('change', () => {
 links.classList.remove('open');
 menu.setAttribute('aria-expanded','false');
});

// Keep Japanese phrase boundaries intact without forcing a narrow-screen overflow.
function keepJapanesePhrases(scope) {
 const description = scope.querySelector('.hero-description');
 if (!description || document.documentElement.lang !== 'ja') return;
 description.replaceChildren(...['技術革新の背後にある','ビジネスと経済価値を','探究する。'].map(text => {
  const span = document.createElement('span');
  span.className = 'ja-phrase'; span.textContent = text; return span;
 }));
}

// Measure each translation at the actual column width and reserve the largest slot.
// Recalculate on viewport/font changes, not on language switches.
function stabilizeHero() {
 const hero = document.querySelector('.hero-copy');
 if (!hero) return;
 const selectors = ['.eyebrow','h1','.subtitle','.hero-description','.buttons'];
 const heights = selectors.map(() => 0);
 for (const lang of ['en','zh','ja']) {
  const clone = hero.cloneNode(true);
  clone.classList.add('hero-copy-measure'); clone.setAttribute('aria-hidden','true');
  clone.setAttribute('inert',''); clone.lang = lang === 'zh' ? 'zh-CN' : lang;
  clone.style.width = hero.getBoundingClientRect().width + 'px';
  clone.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset[lang]; });
  selectors.forEach(selector => { clone.querySelector(selector).style.minHeight = ''; });
  if (lang === 'ja') {
   const name = clone.querySelector('h1'); name.replaceChildren();
   [['鄒','スウ'],['浩楊','コウヨウ']].forEach(([text,reading]) => {
    const ruby = document.createElement('ruby'), rt = document.createElement('rt');
    ruby.textContent = text; rt.textContent = reading; ruby.append(rt); name.append(ruby);
   });
   const description = clone.querySelector('.hero-description');
   description.replaceChildren(...['技術革新の背後にある','ビジネスと経済価値を','探究する。'].map(text => {
    const span = document.createElement('span'); span.className='ja-phrase'; span.textContent=text; return span;
   }));
  }
  document.body.append(clone);
  selectors.forEach((selector,i) => { heights[i] = Math.max(heights[i],clone.querySelector(selector).getBoundingClientRect().height); });
  clone.remove();
 }
 selectors.forEach((selector,i) => { hero.querySelector(selector).style.minHeight = Math.ceil(heights[i]) + 'px'; });
}
let heroResize;
window.addEventListener('resize', () => { clearTimeout(heroResize); heroResize=setTimeout(stabilizeHero,100); });
stabilizeHero();
document.fonts.ready.then(stabilizeHero);
