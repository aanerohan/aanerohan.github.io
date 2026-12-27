const D={"normBins":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.01,0,0.01,0.09,0.23,0.29,0.26,0.09,0.02,0,0,0,0],[0,0,0.01,0.02,0.11,0.18,0.28,0.22,0.13,0.05,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"hist":[[41016,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,8,16,50,81,138,162,222,219,266,316,252,149,99,40,20,84,7930,80622,261457,732004,1839164,4051185,7520577,11631700,17433297,25513284,37111660,56353597,92779367,122154473,150712004,176017229,207337717,225267918,141016835,56686437,22008525,8884215,3854558,1955405,922245,463851,246729,143458,87304,63728,39283,19973,11487,7565,3819,1109,538,213,70,34,12,4,2,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,22,1066,927,1202,2103,5463,16976,43825,90868,162259,322541,789088,2004279,4587990,9502881,17528067,28092881,39251100,49893345,57249174,56813239,46280291,30693162,19580412,13613348,9887311,7312239,5583820,4526207,3792180,3268114,2933212,2741002,2679982,2722565,2884978,3108519,3403501,3715799,4008140,4263774,4451105,4597511,4683431,4788044,4862803,4962951,5102337,5185822,5054712,4662107,3989280,3269893,2571189,2016160,1554687,1161308,825733,573383,371150,239312,135963,67991,40324,20131,9441,3926,682,97,26,7,2,0,0,0,0,0,0,0,0,0,0,0]],"belowEps":0.22426048610528462,"drift":[{"seen":[[0,0,0],[8,0.00013484745866014974,0.00019993889012648037],[16,0.00022225205866146768,0.00029201233946304965],[50,0.00039652294474024595,0.0004855944580276141],[100,0.00048760721474122885,0.0005902651584920814]],"unseen":[[0,0,0],[8,0.00000856565910752244,0.00020335305351263066],[16,0.000026809840262104762,0.0003118404259791836],[50,0.00007602407411335365,0.0005905736207351467],[100,0.00010001641377262036,0.0007353374497350445]]}],"rewards":[[[[0.346875,0.39375000000000004,0.534375,0.6375,0.46562499999999996,0.575,0.459375,0.459375,0.396875,0.28125],[0.36875,0.384375,0.46875,0.6031249999999999,0.53125,0.6,0.478125,0.478125,0.4625,0.49375]]],[[[0.165625,0.22499999999999998,0.346875,0.453125,0.26249999999999996,0.35,0.246875,0.225,0.190625,0.0625],[0.165625,0.246875,0.365625,0.415625,0.29375,0.396875,0.275,0.26875,0.2375,0.23125]]],[[[0.140625,0.0125,0,0,0,0,0,0,0,0],[0.171875,0.05625,0.025,0,0,0,0,0,0,0]]]],"sampled":[{"name":"Unsampled","rows":202423,"median":1.326156962022651e-10,"bins":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,22,811,926,1202,2102,5206,15949,39732,81885,151928,310769,772772,1980772,4560664,9457167,17451231,27987264,39089395,49648814,56917698,56421024,45862593,30280968,19173915,13199155,9456254,6853466,5085254,3959006,3129177,2476834,1975944,1581997,1269990,1016702,823834,665889,547159,457819,383941,319815,257405,206865,167465,135439,107330,84249,62618,44592,28932,18798,15420,10842,3657,1031,352,153,70,23,14,1,1,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]},{"name":"Sampled","rows":45621,"median":1.7328420653939247e-7,"bins":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,1,2,10,32,92,168,315,678,1585,4223,10873,24190,50922,99943,171880,258449,337856,390006,403432,403024,411486,430174,458242,498531,567159,662940,791222,957170,1158904,1409873,1705690,2060956,2442366,2855955,3257624,3623895,3943741,4193468,4390415,4515690,4652374,4755201,4878483,5039583,5141174,5025766,4643309,3973859,3259051,2567532,2015129,1554330,1160952,823529,568488,366454,236666,134632,67583,40251,20113,9431,3923,680,96,26,7,2,0,0,0,0,0,0,0,0,0,0,0]}]};
const $=id=>document.getElementById(id)
const teal='#007369',orange='#b54620',blue='#38629c',ink='#293c42',pale='#7d9391'
const sup=x=>[...String(x)].map(i=>'⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789-'.indexOf(i)]).join('')
const pow=x=>'10'+sup(x),percent=(x,d=2)=>(100*x).toFixed(d)+'%'
function tag(t,attr,str=''){return '<'+t+' '+Object.entries(attr).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+str+'</'+t+'>'}
const line=(x1,y1,x2,y2,c='#d8e0d9',width=1,dash='')=>tag('line',{x1,y1,x2,y2,stroke:c,'stroke-width':width,'stroke-dasharray':dash})
const dot=(x,y,c,r=4)=>tag('circle',{cx:x,cy:y,r,fill:c,stroke:'#fff','stroke-width':1.5})
const rect=(x,y,w,h,c,op=1)=>tag('rect',{x,y,width:w,height:Math.max(0,h),fill:c,opacity:op})
const tx=(x,y,s,a='middle',c='',size=0)=>tag('text',{x,y,'text-anchor':a,style:(c?'fill:'+c+';font-weight:600;':'')+(size?'font-size:'+size+'px':'')},s)
const path=(pts,c,stroke=2.2)=>tag('polyline',{points:pts.map(p=>p.join(',')).join(' '),fill:'none',stroke:c,'stroke-width':stroke,'stroke-linejoin':'round','stroke-linecap':'round'})
const lin=(a,b,c,d)=>v=>c+(v-a)*(d-c)/(b-a)
const field=(name,sel)=>$(name).querySelector('.'+sel)
const info=(name,s)=>field(name,'readout').innerHTML=s
const legend=(k,l)=>field(k,'legend').innerHTML=l.map(([name,c])=>'<span style="--c:'+c+'">'+name+'</span>').join('')
const visual=(k,w,h,s)=>field(k,'visual').innerHTML=tag('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':$(k).querySelector('strong').textContent},s)
const W=k=>Math.max(235,Math.round(field(k,'visual').clientWidth))
const plot=(k,ymin,ymax,ylabels,xmin,xmax,xlabels,h=211,L=39,R=20)=>{
 let w=W(k),x=lin(xmin,xmax,L,w-R),y=lin(ymin,ymax,h-31,15),s=''
 for (let [v,l] of ylabels)s+=line(L,y(v),w-R,y(v))+tx(L-7,y(v)+4,l,'end')
 for (let [v,l] of xlabels)s+=tx(x(v),h-9,l)
 return {w,h,x,y,s,L,R,finish:add=>visual(k,w,h,s+add)}
}
const seq=(m,n)=>Array.from({length:n-m+1},(_,i)=>m+i)
function slider(k,id,name,min,max,step,value){
 field(k,'controls').insertAdjacentHTML('beforeend','<label>'+name+'<output id="'+id+'out" for="'+id+'"></output><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>')
 $(id).addEventListener('input',()=>draw[k]())
}
function val(id,fmt){
 let v=+$(id).value;$(id+'out').textContent=fmt(v);return v
}
const draw={}
if($('scale')){
slider('scale','ep','Adam ε',-15,-5,1,-8)
slider('scale','mag','RMS gradient rᵢ',-16,-4,'any',-8)
const magnitude=exponent=>{
 const [m,n]=(10**exponent).toExponential(3).split('e').map(Number)
 return (m===1?'':m+' × ')+pow(n)
}
$('scale').querySelector('.controls').insertAdjacentHTML('afterend','<div class="scale-actions"><button type="button" id="equalize">Set rᵢ = ε</button><button type="button" id="reset-scale">Reset</button></div>')
$('equalize').onclick=()=>{$('mag').value=$('ep').value;draw.scale()}
$('reset-scale').onclick=()=>{$('mag').value=$('ep').value=-8;draw.scale()}
const retained=a=>a>.99995?'>99.99%':a<1e-5?magnitude(Math.log10(100*a))+'%':Number((100*a).toPrecision(4))+'%'
draw.scale=()=>{
 const e=val('ep',pow),g=val('mag',magnitude),xs=(W('scale')<420?[-16,-13,-10,-7,-4]:[-16,-14,-12,-10,-8,-6,-4]).map(v=>[v,pow(v)])
 $('mag').setAttribute('aria-valuetext',(10**g).toExponential(3))
 $('ep').setAttribute('aria-valuetext','10 to the power '+e)
 const {x,y,finish}=plot('scale',0,1,[0,.25,.5,.75,1].map(v=>[v,percent(v,0)]),-16,-4,xs,210,41,21)
 const f=v=>1/(1+10**(e-v)),a=f(g),pct=retained(a)
 const left=g>=-10,dx=left?-10:10
 finish(line(x(e),y(1),x(e),y(0),blue,1.5,'4 3')+path(seq(0,240).map(i=>[x(-16+i/20),y(f(-16+i/20))]),teal,2.6)+dot(x(e),y(.5),blue,4)+line(x(g),y(0),x(g),y(a),orange,1.5)+dot(x(g),y(a),orange,5.5)+tx(x(g)+dx,y(a)+(a<.2||left&&a<.85?-12:19),pct,left?'end':'start',orange,13))
 field('scale','visual').querySelector('svg').setAttribute('aria-label','Fraction of the update retained versus RMS gradient. At rᵢ = '+magnitude(g)+' and ε = '+pow(e)+', '+pct+' remains.')
 field('scale','readout').textContent=pct+' of the update retained'
}
}
if($('norms')){
 const counts=D.normBins || D.norm.map(values=>{
  const bins=Array(32).fill(0)
  values.forEach(v=>bins[Math.floor(v*100)-10]++)
  if(bins.reduce((a,b)=>a+b,0)!==values.length)throw Error('Gradient norm outside histogram range')
  return bins.map(n=>n/values.length)
 })
 draw.norms=()=>{
  const ticks=(W('norms')<440?[.1,.2,.3,.4]:[.1,.15,.2,.25,.3,.35,.4]).map(v=>[v,v.toFixed(2)])
  const {x,y,finish}=plot('norms',0,.30,[0,.1,.2,.3].map(v=>[v,percent(v,0)]),.1,.42,ticks,238,46,21)
  let s=''
  counts.forEach((values,j)=>values.forEach((v,i)=>{
   if(!v)return
   const l=.1+i*.01,r=l+.01
   const title=(j?'RL':'SFT')+' · '+l.toFixed(2)+'–'+r.toFixed(2)+' · '+percent(v,0)+' of steps'
   s+='<g><title>'+title+'</title>'+rect(x(l)+.6,y(v),x(r)-x(l)-1.2,y(0)-y(v),[blue,teal][j],.88)+'</g>'
  }))
  finish(s+tx(x(.192),y(.25)+4,'RL','start',teal)+tx(x(.315),y(.25)+4,'SFT','end',blue))
  field('norms','visual').querySelector('svg').setAttribute('aria-label','Fraction of steps per 0.01 of global gradient norm. SFT averages 0.345 and RL averages 0.166.')
 }
}
for (let k of ['hist','split']){
 if(!$(k))continue
 const [body,emb]=D.hist,N=body.reduce((a,b,i)=>a+b+emb[i],0),a=body.map((v,i)=>(v+emb[i])/N)
 const top=Math.ceil(Math.max(...a)*20)/20
 if(k==='split')legend(k,[['Tied vocabulary matrix',orange],['Rest of model',blue]])
 draw[k]=()=>{
  const ticks=(W(k)<440?[-15,-12,-8,-5,-2]:[-15,-13,-11,-9,-8,-7,-5,-3]).map(v=>[v,pow(v)])
  const {x,y,finish}=plot(k,0,top,seq(0,3).map(i=>[top*i/3,percent(top*i/3,0)]),-15,-2,ticks,238,46,21)
  let s=''
  a.forEach((v,i)=>{
   const l=x(-15+i/8),b=body[i]/N,width=x(-15+(i+1)/8)-l
   if(k==='hist')s+=rect(l,y(v),width+.2,y(0)-y(v),teal)
   else s+=rect(l,y(b),width+.2,y(0)-y(b),blue)+rect(l,y(v),width+.2,y(b)-y(v),orange)
  })
  finish(s+line(x(-8),y(0),x(-8),y(top),ink,1.4,'4 3')+tx(x(-8)-4,y(top)+11,'ε','end',ink))
  if(k==='hist')field(k,'visual').querySelector('svg').setAttribute('aria-label','At RL step 100, '+percent(D.belowEps,1)+' of parameters have RMS gradients below epsilon.')
  else info(k,'Of the coordinates in the vocabulary matrix, <strong>83.0%</strong> lie below the dashed line.')
 }
}
if($('sampled')){
 const k='sampled',groups=D.sampled,colors=[orange,blue]
 legend(k,groups.map((d,i)=>[d.name+' ('+d.rows.toLocaleString('en-US')+' rows)',colors[i]]))
 draw[k]=()=>{
  const ticks=(W(k)<440?[-15,-12,-8,-5,-2]:[-15,-13,-11,-9,-8,-7,-5,-3]).map(v=>[v,pow(v)])
  const {x,y,finish,w}=plot(k,0,.15,[0,.05,.10,.15].map(v=>[v,percent(v,0)]),-15,-2,ticks,243,42,20)
  let s=''
  groups.forEach((group,j)=>{
   const N=group.bins.reduce((a,b)=>a+b,0),pts=[]
   group.bins.forEach((n,i)=>{
    const a=x(-15+i/8),b=x(-15+(i+1)/8),v=n/N
    pts.push([a,y(v)],[b,y(v)])
    s+=tag('rect',{x:a,y:y(v),width:b-a,height:y(0)-y(v),fill:colors[j],opacity:.19},
      tag('title',{},group.name+' · '+percent(v,2)+' of parameters in this bin'))
   })
   s+=path(pts,colors[j],1.9)
  })
  s+=line(x(-8),y(0),x(-8),y(.15),ink,1.4,'4 3')+tx(x(-8)+6,y(.15)+15,'ε = 10⁻⁸','start',ink)
  finish(s)
  field(k,'visual').querySelector('svg').setAttribute('aria-label','RMS gradient below epsilon in 99.0% of unsampled-row parameters and 12.0% of sampled-row parameters.')
 }
}
if($('outer')){
let chosen=0,adv=1
field('outer','controls').innerHTML='<div class="options">'+['Paris','Lyon','London','Banana'].map((name,i)=>'<button data-i="'+i+'">'+name+'</button>').join('')+'</div><button id="adv">Advantage +1</button>'
$('outer').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{chosen=+b.dataset.i;draw.outer()})
$('adv').onclick=()=>{adv=-adv;draw.outer()}
draw.outer=()=>{
 const weights=[.8,.15,.049,.001],hidden=[1,-.5,.25],tokens=['Paris','Lyon','London','Banana']
 const gradient='<math aria-label="Output contribution to the gradient of J t with respect to W"><mo>(</mo><msubsup><mo>∇</mo><mi>W</mi><mtext>out</mtext></msubsup><msub><mi>J</mi><mi>t</mi></msub><mo>)</mo></math>'
 let s='<div class="heat"><span class="shared-label">Shared hₜ</span>'+hidden.map(h=>'<span class="shared-value">'+String(h).replace('-','−')+'</span>').join('')+'<span>Token</span><span>p</span><span class="gradient-label">Gradient coordinates '+gradient+'</span>'
 weights.forEach((p,i)=>{
  s+='<span class="'+(chosen===i?'target':'')+'">'+tokens[i]+(chosen===i?' ●':'')+'</span><span>'+percent(p,1)+'</span>'
  for(let h of hidden){
   let a=adv*((chosen===i?1:0)-p)*h,opacity=.07+.86*Math.sqrt(Math.abs(a))
   s+='<span style="background:rgba('+(a>0?'0,115,105':'181,70,32')+','+opacity+');color:'+(opacity>.62?'white':ink)+'">'+(a>0?'+':'−')+Number(Math.abs(a).toPrecision(3))+'</span>'
  }
 })
 field('outer','visual').innerHTML=s+'</div>'
 $('adv').textContent='Advantage '+(adv>0?'+1':'−1')
 $('outer').querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===chosen)))
 info('outer','For '+tokens[chosen]+', the magnitude of the coefficient is <strong>'+(1-weights[chosen]).toFixed(3)+'</strong>. The other three magnitudes add up to the same value.')
}
}
if($('amplification')){
 const k='amplification',gain=r=>(r+1e-8)/(r+1e-15)
 const number=n=>Number(n.toPrecision(4)).toLocaleString('en-US',{maximumFractionDigits:3})
 const magnitude=e=>{
  const [m,n]=(10**e).toExponential(2).split('e').map(Number)
  return (m===1?'':m+' × ')+pow(n)
 }
 slider(k,'probe-rms','Running RMS gradient',-15,-2,.01,-11)
 draw[k]=()=>{
  const narrow=W(k)<480
  const ticks=(narrow?[-15,-12,-9,-6,-3]:[-15,-13,-12,-11,-10,-9,-8,-7,-5,-3]).map(v=>[v,pow(v)])
  const levels=['1×','10×','100×','1,000×','10,000×','100k×','1M×','10M×']
  const {x,y,w,finish}=plot(k,0,7,levels.map((v,j)=>[j,v]),-15,-2,ticks,285,55,20)
  const yy=e=>y(Math.log10(gain(10**e)))
  let s=rect(x(-12),y(7),x(-9)-x(-12),y(0)-y(7),teal,.07)
  s+=path(seq(0,520).map(i=>-15+i/40).map(e=>[x(e),yy(e)]),ink,2.2)
  for(const e of [-12,-9]){
   const left=e===-12
   s+=dot(x(e),yy(e),ink,3.5)+tx(x(e)+(left?7:-7),yy(e)+(left?-10:16),number(gain(10**e))+'×',left?'start':'end',ink,11)
  }
  D.sampled.forEach(({median,name},j)=>{
   const a=Math.log10(median),c=j?blue:orange,px=x(a),py=yy(a)
   const anchor=w-px<90&&j?'middle':'start',dx=anchor==='middle'?0:9
   s+=line(px,py,px,y(0),c,1.1,'3 3')+dot(px,py,c,5)
   s+=tx(px+dx,py-27,name+(narrow?'':' median'),anchor,c,12)
   s+=tx(px+dx,py-11,gain(median).toPrecision(3)+'×',anchor,c,12)
  })
  const e=val('probe-rms',magnitude),label=number(gain(10**e))+'×'
  $('probe-rmsout').textContent=magnitude(e)+'  →  '+label
  $('probe-rms').setAttribute('aria-valuetext',magnitude(e)+', update multiplier '+label)
  s+=line(x(e),yy(e),x(e),y(0),teal,1.2,'3 3')+dot(x(e),yy(e),teal,4.5)
  finish(s)
  field(k,'visual').querySelector('svg').setAttribute('aria-label','Single-step multipliers at the Qwen3.5-2B median RMS gradients are 76.4 times for unsampled and 1.06 times for sampled parameters.')
 }
}
if($('displacement')){
 const k='displacement'
 legend(k,[['ε = 10⁻⁸',blue],['ε = 10⁻¹⁵',orange]])
 const means=key=>D.drift[0][key].map(([step],i)=>[step,...[1,2].map(a=>
  D.drift.reduce((total,run)=>total+run[key][i][a],0)/D.drift.length)])
 draw[k]=()=>{
  const w=W(k),stack=w<537,gap=27,pw=stack?w:(w-gap)/2,ph=stack?205:248
  let s=''
  ;['seen','unseen'].forEach((key,j)=>{
   const ox=stack?0:j*(pw+gap),oy=stack?j*(ph+17):0
   const x=lin(0,100,ox+23,ox+pw-18),y=lin(0,8,oy+ph-28,oy+33)
   s+=tx(ox+pw/2,oy+13,j?'Unsampled tokens':'Sampled tokens','middle',ink,13)
   for(const v of [0,2,4,6,8])s+=line(x(0),y(v),x(100),y(v))+tx(x(0)-9,y(v)+4,v,'end')
   for(const t of (pw<310?[0,16,50,100]:[0,8,16,50,100]))s+=tx(x(t),y(0)+19,t)
   const rows=means(key)
   ;[blue,orange].forEach((col,a)=>{
    const points=rows.map(row=>[x(row[0]),y(1e4*row[a+1])])
    s+=path(points,col,2.1)
    rows.forEach((row,i)=>{
     if(!i)return
     const title='Step '+row[0]+' · ε = '+pow(a?-15:-8)+' · '+row[a+1].toExponential(3)
     s+=tag('circle',{cx:points[i][0],cy:points[i][1],r:3.5,fill:col},tag('title',{},title))
    })
   })
  })
  visual(k,w,stack?ph*2+17:ph,s)
  field(k,'visual').querySelector('svg').setAttribute('aria-label','Mean of median displacements across two seeds. At step 100 the smaller epsilon yielded 7.35 times the displacement for unsampled rows and 1.21 times for sampled rows.')
 }
}
if($('coin')){
slider('coin','prior','Starting probability',.1,99.9,.1,1)
slider('coin','step','Logit change in either direction',0,4,.05,1)
legend('coin',[['Lower logit',blue],['Higher logit',orange],['Expected probability',teal]])
draw.coin=()=>{
 const q=val('prior',n=>n.toFixed(1)+'%')/100, d=val('step',n=>'±'+n.toFixed(2))
 const sigmoid=i=>1/(1+Math.exp(-i))
 const z=Math.log(q/(1-q)),a=sigmoid(z-d),b=sigmoid(z+d),avg=(a+b)/2
 const width=Math.max(1.9,d*1.22),ymin=Math.max(0,sigmoid(z-width)-.03*(b-a)),ymax=Math.min(1,sigmoid(z+width)+.03*(b-a))
 const {x,y,finish}=plot('coin',ymin,ymax,seq(0,4).map(i=>{let p=ymin+i*(ymax-ymin)/4;return [p,percent(p,ymax-ymin<.08?2:1)]}),-width,width,[-1,0,1].map(v=>[v*width*.86,v?(v===1?'Higher logit':'Lower logit'):'Start']),233,58,33)
 let s=path(seq(-100,100).map(i=>{let dx=width*i/100;return [x(dx),y(sigmoid(z+dx))]}),ink)
 s+=line(x(-d),y(a),x(d),y(b),teal,1.6,'4 3')+line(x(0),y(q),x(0),y(avg),teal,3)
 s+=dot(x(-d),y(a),blue,5)+dot(x(d),y(b),orange,5)+dot(x(0),y(q),ink,4.5)+dot(x(0),y(avg),teal,5)
 finish(s)
 info('coin','Mean of '+percent(a)+' and '+percent(b)+' = <strong>'+percent(avg)+'</strong> '+(Math.abs(q-avg)<1e-11?'(unchanged).':'('+((avg-q)>0?'+':'−')+(100*Math.abs(avg-q)).toFixed(3)+' percentage points).'))
}
}
if($('rewards')){
 const k='rewards', rates=['2 × 10⁻⁶','5 × 10⁻⁶','10⁻⁵']
 legend(k,[['ε = 10⁻⁸',blue],['ε = 10⁻¹⁵',orange]])
 let rate=0
 const controls=field(k,'controls')
 controls.innerHTML='<span>Learning rate</span><div class="options"></div>'
 rates.forEach((label,i)=>{
  const b=document.createElement('button')
  b.textContent=label
  b.setAttribute('aria-pressed',i===0)
  b.onclick=()=>{
   controls.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
   rate=i
   draw.rewards()
  }
  controls.lastChild.appendChild(b)
 })
 draw.rewards=()=>{
  const runs=D.rewards[rate]
  const ticks=W(k)<430?[10,30,50,70,90,100]:seq(1,10).map(v=>v*10)
  const {x,y,finish}=plot(k,0,.7,seq(0,7).map(v=>[v/10,v*10+'%']),10,100,ticks.map(t=>[t,t]),230,40,19)
  finish([blue,orange].map((color,a)=>{
   const pts=seq(0,9).map(i=>[x(10*(i+1)),y(runs.reduce((sum,r)=>sum+r[a][i],0)/runs.length)])
   return path(pts,color)+pts.map(([xx,yy])=>dot(xx,yy,color,3.8)).join('')
  }).join(''))
 }
}
function redraw(){for(const f of Object.values(draw))f()}
redraw()
window.addEventListener('resize',redraw)

;(() => {
  const root = document.getElementById('projection')
  if (!root) return
  const $ = s => root.querySelector('.proj-' + s)
  const tokens = ['Paris','Lyon','London','Banana']
  const W = [[2,-1,2],[1,-.5,.3],[.5,1,.84],[-3,1,-.72]]
  const h = [1,-.5,.25]
  const z = W.map(row => row.reduce((sum,w,j)=>sum + w*h[j],0))
  const norm = z.reduce((sum,x)=>sum + Math.exp(x),0)
  const p = z.map(x=>Math.exp(x)/norm)
  const num = n => String(+n.toFixed(5)).replace('-','−')
  const pct = n => (n*100).toFixed(1) + '%'
  const spans = values => values.map(v=>'<span>'+num(v)+'</span>').join('')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const play = $('play')
  $('rows').innerHTML = W.map((row,i)=>'<button type="button" aria-label="Follow '+tokens[i]+' with weights '+row.join(', ')+'"><span>'+tokens[i]+'</span>'+spans(row)+'</button>').join('')
  $('h').innerHTML = spans(h)
  $('z').innerHTML = spans(z)
  $('p').innerHTML = p.map(n=>'<span style="--share:'+n+'">'+pct(n)+'</span>').join('')
  const rows = [...$('rows').children], logits = [...$('z').children], probs = [...$('p').children]
  const inputs = [...$('h').children]
  let active = 0, playing = false, paused = false, started = false, visible = false
  let effects = [], run = 0
  function draw(i) {
    active = i
    rows.forEach((row,k)=>{
      row.setAttribute('aria-pressed',String(k===i))
      ;[row,logits[k],probs[k]].forEach(el=>el.classList.toggle('current',k===i))
    })
    $('calc').innerHTML = W[i].map((w,j)=>
      '<div class="proj-pair"><span class="proj-w">'+num(w)+'</span><b>×</b><span class="proj-state">'+num(h[j])+
      '</span><span class="proj-product" style="opacity:0">'+num(w*h[j])+'</span></div><b>'+(j===2?'=':'+')+'</b>'
    ).join('')+'<span class="proj-total proj-logit">'+num(z[i])+'</span>'
    $('alt').textContent=tokens[i]+' has logit '+num(z[i])+' and probability '+pct(p[i])+'.'
  }
  function clear(){
    run++
    effects.forEach(a=>a.cancel())
    effects=[]
    playing=paused=false
    logits.concat(probs).forEach(el=>el.style.opacity=1)
  }
  function rest(i){
    clear()
    draw(i)
    play.textContent=reduce.matches?'Next row':'Replay'
  }
  function motion(el,frames,delay,duration) {
    const a = el.animate(frames,{duration,delay,easing:'cubic-bezier(.35,0,.15,1)',fill:'both'})
    effects.push(a)
    return a
  }
  function travel(el,from,to,delay,duration){
    const a=from.getBoundingClientRect(),b=to.getBoundingClientRect()
    const dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2
    const offset='translate('+dx+'px,'+dy+'px)'
    motion(el,[{transform:offset,opacity:0},{transform:offset,opacity:1,offset:.1},{transform:'translate(0,0)',opacity:1}],delay,duration)
  }
  function animateRow(i,only){
    clear()
    started=true
    if(reduce.matches){rest(i);return}
    const id=run
    playing=true
    play.textContent='Pause'
    draw(i)
    logits.forEach((el,j)=>el.style.opacity=(only?j===i:j>=i)?0:1)
    probs.forEach(el=>el.style.opacity=0)
    const pairs=[...$('calc').querySelectorAll('.proj-pair')]
    pairs.forEach((pair,j)=>{
      const [weight,times,state,product]=pair.children
      const delay=180+j*135
      travel(weight,rows[i].children[j+1],weight,delay,620)
      travel(state,inputs[j],state,delay+60,620)
      motion(times,[{opacity:0},{opacity:1}],delay+450,200)
      motion(product,[{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],1630+j*80,230)
    })
    const total=$('total')
    motion(total,[{opacity:0},{opacity:1}],2170,150)
    const from=total.getBoundingClientRect(),to=logits[i].getBoundingClientRect()
    const dx=to.left+to.width/2-from.left-from.width/2,dy=to.top+to.height/2-from.top-from.height/2
    motion(total,[{transform:'translate(0,0)'},{transform:'translate('+dx+'px,'+dy+'px)'}],2440,480)
    motion(logits[i],[{opacity:0},{opacity:1}],2850,100)
    const last=only||i===rows.length-1
    if(last)probs.forEach(el=>motion(el,[{opacity:0,transform:'translateX(-8px)'},{opacity:1,transform:'translateX(0)'}],3050,420))
    // A shared timeline lets Pause freeze the full row, including the gap before the next one.
    const clock=motion($('calc'),[{opacity:1},{opacity:1}],0,last?3900:3230)
    clock.onfinish=()=>{
      if(id!==run)return
      if(last)rest(i)
      else animateRow(i+1,false)
    }
  }
  function playback(){
    effects.forEach(a=>{
      if(paused||document.hidden||!visible)a.pause()
      else if(a.playState==='paused')a.play()
    })
  }
  rows.forEach((row,i)=>row.onclick=()=>animateRow(i,true))
  play.onclick=()=>{
    if(reduce.matches){started=true;rest((active+1)%rows.length);return}
    if(!playing){animateRow(0,false);return}
    paused=!paused
    play.textContent=paused?'Resume':'Pause'
    playback()
  }
  rest(0)
  if(!reduce.matches)play.textContent='Play'
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    if(!started&&!reduce.matches&&entry.intersectionRatio>=.6)animateRow(0,false)
    playback()
  },{threshold:[0,.6]})
  observer.observe(root)
  document.addEventListener('visibilitychange',playback)
  reduce.addEventListener('change',()=>rest(active))
  let width=root.clientWidth
  new ResizeObserver(()=>{
    if(width===root.clientWidth)return
    width=root.clientWidth
    if(playing)rest(active)
  }).observe(root)
  window.addEventListener('beforeprint',()=>rest(active))
})()
