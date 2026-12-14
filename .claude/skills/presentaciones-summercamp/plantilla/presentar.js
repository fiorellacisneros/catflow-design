const s=[...document.querySelectorAll('.slide')];const q=new URLSearchParams(location.search);
let i=Math.max(0,(+q.get('s')||1)-1);
if(!matchMedia('print').matches){document.body.classList.add('present');
 const fit=()=>document.body.style.setProperty('--z',Math.min(innerWidth/1920,innerHeight/1080));
 const show=n=>{i=Math.min(s.length-1,Math.max(0,n));s.forEach((e,k)=>e.classList.toggle('on',k===i))};
 addEventListener('resize',fit);fit();show(i);
 addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key))show(i+1);if(['ArrowLeft','PageUp'].includes(e.key))show(i-1);if(e.key==='f')document.documentElement.requestFullscreen()});
 addEventListener('click',()=>show(i+1));
 addEventListener('beforeprint',()=>document.body.classList.remove('present'));
 addEventListener('afterprint',()=>document.body.classList.add('present'));}
