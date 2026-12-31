(()=>{
const d=document.querySelector('dialog'),large=d.querySelector('img'),caption=d.querySelector('span')
if(typeof d.showModal!=='function')return
document.addEventListener('click', e=>{
 const a=e.target.closest('a.shot')
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 const t=a.querySelector('img')
 large.src=t.currentSrc
 large.alt=t.alt
 caption.textContent=t.alt
 d.showModal()
 const src=a.href,img=new Image()
 img.onload=()=>{if(d.open && large.alt===t.alt)large.src=src}
 img.src=src
})
d.addEventListener('click',e=>{if(e.target.closest('span')===null)d.close()})
})()
