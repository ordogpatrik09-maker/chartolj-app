// Lefedettség: betölti az appot, nyelvet vált, sok képernyőt/modalt megnyit, és listázza a DOM-ban maradt magyar szövegeket.
const { chromium, devices } = require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root='/home/claude/chartolj-app';const lang=process.argv[2]||'en';const deep=process.argv[3]==='deep';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';fs.readFile(path.join(root,p),(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{'Content-Type':p.endsWith('.js')?'text/javascript':p.endsWith('.html')?'text/html':'application/octet-stream'});r.end(d);});}).listen(8770);
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext(process.argv[4]==='pc'?{viewport:{width:1440,height:900}}:{...devices['Pixel 7']});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());
 await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=r.request().url(); if(/cdn|jsdelivr|unpkg|cdnjs|fonts/.test(u)) return r.continue(); return r.abort();});
 await p.goto('http://localhost:8770/');await p.waitForTimeout(2500);
 await p.evaluate(l=>setLanguage(l),lang);await p.waitForTimeout(2500);
 if(deep){ const r=await p.evaluate(async()=>{ const opened=[]; const fns=Object.keys(window).filter(k=>/^(open|show|render)[A-Z]/.test(k)&&typeof window[k]==='function'&&window[k].length===0&&!/Logout|Delete|Reset|Checkout|Purchase|Install|Share|Export|Import|Camera|Mic|Voice|Print|Download|Notification|Fullscreen/i.test(k));
   for(const f of fns){ try{ const r=window[f](); if(r&&r.then) await Promise.race([r,new Promise(s=>setTimeout(s,300))]); opened.push(f);}catch(e){} }
   return opened.length; }); console.log('opened fns',r); await p.waitForTimeout(1500); }
 const res=await p.evaluate(()=>{const out=new Map();const ACC=/[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]/;const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){const pe=n.parentElement;if(!pe||/SCRIPT|STYLE|TEXTAREA/.test(pe.tagName))continue;const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t&&ACC.test(t))out.set(t,(out.get(t)||0)+1);}
  document.querySelectorAll('[title],[placeholder],[aria-label],[alt]').forEach(e=>['title','placeholder','aria-label','alt'].forEach(a=>{const v=e.getAttribute(a);if(v&&ACC.test(v))out.set('@'+a+':'+v,1);}));
  return [...out.keys()];});
 fs.writeFileSync('/tmp/claude-0/i18ntools/residual_'+lang+'.json',JSON.stringify(res,null,1));
 console.log('residual',res.length,'errors',errs.slice(0,5));
 if(process.argv[5]==='back'){ await p.evaluate(()=>setLanguage('hu'));await p.waitForTimeout(800); console.log('back:',await p.evaluate(()=>[document.documentElement.lang,document.body.textContent.includes('Stratégiai kalkulátorok'),document.body.textContent.includes('Strategy calculators'),document.body.textContent.includes('Kelly-kritérium kalkulátor')])); }
 await b.close();srv.close();
})();
