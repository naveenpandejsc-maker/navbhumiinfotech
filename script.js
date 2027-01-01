(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const cfg = window.DEVELOPER || {};
  document.querySelectorAll('[data-config]').forEach(el => {
    const value = cfg[el.dataset.config];
    if (typeof value === 'string') el.textContent = value;
  });
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent = new Date().getFullYear());
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email || '') && !/example\.(com|org|net)$/i.test(cfg.email);
  document.querySelectorAll('[data-email]').forEach(el=>{
    el.textContent = cfg.email || '[Support email]';
    if (hasEmail) el.href = 'mailto:' + cfg.email;
    else {el.removeAttribute('href');el.title='Replace the sample email in assets/config.js';}
  });
  const menu = document.querySelector('.menu'), nav = document.querySelector('.nav');
  if(menu && nav) {
    const setOpen = open => {nav.classList.toggle('open',open); menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';};
    menu.addEventListener('click',()=>setOpen(menu.getAttribute('aria-expanded')!=='true'));
    nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setOpen(false);menu.focus();}});
  }
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  filters.forEach(button=>button.addEventListener('click',()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.querySelectorAll('[data-platform]').forEach(card=>{
      card.hidden=button.dataset.filter!=='all'&&!card.dataset.platform.split(' ').includes(button.dataset.filter);
    });
  }));
  const form = document.querySelector('[data-email-form]');
  if(form) {
    const app = form.querySelector('[name=app]');
    if(app){
      const preselect = new URLSearchParams(location.search).get('app');
      if(Array.from(app.options).some(option=>option.value===preselect))app.value=preselect;
    }
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const status=document.querySelector('#form-status');
      if(!hasEmail){status.textContent='This template is not configured yet. Set the public support email in assets/config.js before sending.';return;}
      const data=new FormData(form);
      const subject=(data.get('topic')||'App support')+(data.get('app')?' — '+data.get('app'):'');
      const body=['Name: '+data.get('name'),'Reply email: '+data.get('email'),data.get('app')?'App: '+data.get('app'):'',data.get('device')?'Device / app version: '+data.get('device'):'','',data.get('message')].filter(Boolean).join('\n');
      status.textContent='Opening your email app. Review and send the prepared message there.';
      location.href='mailto:'+cfg.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    });
  }
})();
