// Cold Return Stories - YouTube Studio scheduled uploader. Run in a studio.youtube.com tab.
// Slots come from queue2.json 'when' (Istanbul time). Uploaded files tracked in localStorage.__ytdone.
(async()=>{
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const wait=async(fn,ms=20000)=>{const t0=Date.now();while(Date.now()-t0<ms){const v=fn();if(v)return v;await sl(300);}return null;};
const vis=e=>e&&e.getBoundingClientRect().width>0;
const MON=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
window.__slot=k=>{const [d,t]=__Q[k].when.split(' ');const [Y,M,D]=d.split('-').map(Number);const [h,m]=t.split(':').map(Number);return new Date(Y,M-1,D,h,m,0);};
window.__pickTime=async(t)=>{const ti=document.querySelector('ytcp-uploads-review #time-of-day-container input');for(let a=0;a<4;a++){let it=[...document.querySelectorAll('tp-yt-paper-item')].find(e=>vis(e)&&e.innerText.trim()===t);if(!it){ti.click();ti.focus();await sl(900);it=[...document.querySelectorAll('tp-yt-paper-item')].find(e=>vis(e)&&e.innerText.trim()===t);}if(it){it.click();await sl(600);if(ti.value===t)return t;}}return 'NOTIME:'+ti.value;};
window.__pickDay=async(mon,day)=>{const rv=document.querySelector('ytcp-uploads-review');const cal=()=>[...document.querySelectorAll('span.calendar-day')].filter(vis);for(let a=0;a<5;a++){if(!cal().length){rv.querySelector('#datepicker-trigger').click();for(let w=0;w<15&&!cal().length;w++)await sl(300);}const c=cal().find(e=>e.textContent.trim()===String(day)&&e.parentElement.parentElement.getAttribute('aria-label')===mon);if(c){c.click();await sl(800);return rv.querySelector('#datepicker-trigger').innerText.trim();}await sl(700);}return 'NODAY';};
window.__one=async(k)=>{
 const closeDlg=async()=>{for(let a=0;a<3;a++){const b=[...document.querySelectorAll('ytcp-button')].find(e=>vis(e)&&(e.innerText||'').trim()==='Kapat');if(!b)break;b.click();await sl(900);}};
 const menuItem=()=>[...document.querySelectorAll('tp-yt-paper-item')].find(e=>vis(e)&&/Video yükle/.test(e.innerText));
 const picker=()=>{const p=document.querySelector('ytcp-uploads-file-picker');return p&&vis(p)&&p.querySelector('input[type=file]');};
 const it=__Q[k];const when=__slot(k);const mon=MON[when.getMonth()]+' '+when.getFullYear();const tstr=String(when.getHours()).padStart(2,'0')+':00';
 let inp=picker();if(!inp)await closeDlg();
 for(let a=0;a<4&&!inp;a++){inp=picker();if(inp)break;let mi=menuItem();if(!mi){const cr=[...document.querySelectorAll('ytcp-button')].find(e=>vis(e)&&(e.innerText||'').trim()==='Oluştur');cr&&cr.click();mi=await wait(menuItem,4000);}if(mi){mi.click();inp=await wait(picker,6000);}if(!inp)await sl(1500);}
 if(!inp)return /Günlük yükleme sınırı/.test(document.body.innerText)?'LIMIT':'MENUFAIL';await sl(800);
 const b=await (await fetch('https://raw.githubusercontent.com/Urthella/algorithm-test-sim/media-tmp/'+it.f)).blob();const f=new File([b],it.f,{type:'video/mp4'});const dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
 const tbs=await wait(()=>{const t=[...document.querySelectorAll('ytcp-uploads-dialog #textbox')];return t.length>=2&&t;},30000);
 await sl(2500);const dtxt=document.body.innerText||'';if(/Günlük yükleme sınırı|daily upload limit/i.test(dtxt)){document.querySelector('ytcp-uploads-dialog #close-button')?.click();return 'LIMIT';}
 if(!tbs)return 'NODETAILS';
 const set=(el,t)=>{el.focus();document.execCommand('selectAll',false,null);document.execCommand('insertText',false,t);};set(tbs[0],it.t);await sl(300);set(tbs[1],it.d);await sl(500);
 (await wait(()=>document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]'),8000)).click();await sl(600);
 for(let i=0;i<3;i++){(await wait(()=>document.querySelector('#next-button'),5000)).click();await sl(1700);}
 const rv=await wait(()=>document.querySelector('ytcp-uploads-review'),8000);
 [...rv.querySelectorAll('p,div,span')].find(e=>e.children.length===0&&(e.textContent||'').trim()==='Planlayın')?.click();await sl(1300);
 await __pickTime(tstr);{const h=[...document.querySelectorAll('*')].find(e=>vis(e)&&e.children.length===0&&(e.textContent||'').trim()==='Herkese açık olarak planla');h?h.click():document.body.click();}await sl(1500);let d=await __pickDay(mon,when.getDate());if(!/\d{4}$/.test(d)){await sl(2000);d=await __pickDay(mon,when.getDate());}await sl(800);
 if(rv.querySelector('#time-of-day-container input').value!==tstr){await __pickTime(tstr);{const h=[...document.querySelectorAll('*')].find(e=>vis(e)&&e.children.length===0&&(e.textContent||'').trim()==='Herkese açık olarak planla');h?h.click():document.body.click();}await sl(800);}
 const tv=rv.querySelector('#time-of-day-container input').value;if(/Gelecekte/.test(rv.innerText)||!/\d{4}$/.test(d)||tv!==tstr)return 'ERRSCHED '+d+' '+tv;
 document.querySelector('#done-button').click();const ok=await wait(()=>{const t=(document.querySelector('ytcp-video-share-dialog')?.innerText||'')+(document.querySelector('ytcp-uploads-still-processing-dialog')?.innerText||'');return t.match(/\d+ (Aralık|Ocak) 202\d \d\d:\d\d/);},40000);
 return 'OK '+(ok?ok[0]:'?');};
window.__run=async(max)=>{const log=m=>{const L=JSON.parse(localStorage.__ytlog||'[]');L.push(new Date().toTimeString().slice(0,8)+' '+m);localStorage.__ytlog=JSON.stringify(L.slice(-300));};
 window.__Q=await (await fetch('https://raw.githubusercontent.com/Urthella/algorithm-test-sim/media-tmp/queue2.json?x='+Date.now())).json();
 const done=new Set(JSON.parse(localStorage.__ytdone||'[]'));const save=()=>localStorage.__ytdone=JSON.stringify([...done]);
 let n=0,fails=0;while(n<max){const PK=g=>(g==='yd'?localStorage.__ydpick:localStorage['__pick_'+g])||'';__Q.forEach(q=>{const pk=PK(q.group||'yd');if(q.vote&&pk&&q.vote!==pk)done.add(q.f);});const k=__Q.findIndex(q=>!done.has(q.f)&&(!q.vote||q.vote===PK(q.group||'yd')));if(k<0)return 'ALLDONE';if(window.__stop)return 'STOPPED';
  if(__slot(k).getTime()<Date.now()+15*60e3){log('SKIPPAST '+__Q[k].f);done.add(__Q[k].f);save();continue;}
  let r;try{r=await __one(k);}catch(e){r='EXC '+e.message;}log(k+' '+__Q[k].f+' '+r);
  if(/^OK/.test(r)){done.add(__Q[k].f);save();n++;fails=0;await sl(1500);continue;}
  if(r==='LIMIT')return 'LIMIT after '+n;
  if(++fails>=3)return 'FAIL '+r+' @'+k;await sl(5000);}
 return 'BATCH '+n;};
localStorage.__ytres='running';window.__stop=false;__run(12).then(r=>{localStorage.__ytres=r;});
})();
'started';
