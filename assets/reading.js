// Keep wide equations legible and center them within the text column.
(() => {
  const links = Array.from(document.querySelectorAll('.outline a'))
  const headings = links.map(a => document.getElementById(a.hash.slice(1)))
  let active, scheduled
  function locate(){
    scheduled=false
    const i=headings.reduce((last,h,i)=> h && h.getBoundingClientRect().top<window.innerHeight*.28?i:last,0)
    if(active===i)return
    links.forEach((a,j)=>j===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
    active=i
  }
  function sizeMath(){
    const math=document.querySelectorAll('.katex-display>.katex')
    for (const item of math) item.style.removeProperty('font-size')
    const sizes=[...math].map(item=>{
      const span=item.querySelector('.katex-html')
      const width=span?span.scrollWidth:item.scrollWidth
      const ratio=(item.parentElement.clientWidth-6)/width
      if(ratio<1)return Math.max(13,parseFloat(getComputedStyle(item).fontSize)*ratio)
    })
    math.forEach((item,i)=>{if(sizes[i])item.style.fontSize=sizes[i]+'px'})
    locate()
  }
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(locate)}},{passive:true})
  addEventListener('resize',sizeMath)
  document.fonts.ready.then(sizeMath)
  sizeMath()
})()
