// офлайн-робота, постійне сховище, екран не гасне під час відпочинку, підказка встановлення
(()=>{
  // нова версія вмикається сама: одразу після відкриття або коли згорнеш застосунок, але не посеред тренування
  const SW=navigator.serviceWorker;if(SW){const had=!!SW.controller,t0=Date.now();let fresh=false,reg=null,seen=t0;
    const busy=()=>{try{return !!JSON.parse(localStorage.getItem('zal.v1')||'{}').docs?.draft}catch{return true}};
    const go=()=>{if(fresh&&!busy()){fresh=false;location.reload()}};
    addEventListener('load',()=>SW.register('sw.js',{updateViaCache:'none'}).then(r=>{reg=r;if(had)return r.update()}).catch(()=>{}));
    SW.addEventListener('controllerchange',()=>{if(!had)return;fresh=true;if(document.hidden||Date.now()-seen<15000)go()});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)go();else{seen=Date.now();reg?.update().catch(()=>{})}})}
  const app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
  if(app)navigator.storage?.persist?.().catch(()=>{});
  const T=document.getElementById('timer');let lock=null,ask=false;
  const wake=async()=>{const on=!T.hidden&&document.visibilityState==='visible';
    if(on&&!lock&&!ask){ask=true;try{const l=await navigator.wakeLock?.request('screen');if(l){lock=l;l.addEventListener('release',()=>{lock=null})}}catch{}ask=false;if(T.hidden&&lock)lock.release()}
    else if(!on&&lock)lock.release()};
  new MutationObserver(wake).observe(T,{attributes:true,attributeFilter:['hidden']});document.addEventListener('visibilitychange',wake);
  if(!app){const b=document.createElement('section');b.className='inst';b.setAttribute('aria-label','Встановлення');
    b.innerHTML='<b>Постав на екран телефона</b><ol><li>Відкрий цю сторінку в Safari й натисни «Поділитися».</li><li>Вибери «На початковий екран». Якщо є перемикач про вебпрограму, лиши його увімкненим.</li><li>Натисни «Додати» й заходь уже з іконки.</li></ol><p>Записуй тренування лише там: записи з цієї вкладки в застосунок не переходять.</p>';
    document.querySelector('header').after(b)}
})();
