// A local, non-interactive overlay also sits above the track dialog.
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const live=new Set(), tau=Math.PI*2
  function burst(x,y){
    if(reduce.matches)return
    if(live.size>=5)live.values().next().value()
    const node=document.createElement('div')
    node.setAttribute('aria-hidden','true')
    const size=Math.min(174,innerWidth*.426),ratio=Math.min(2,devicePixelRatio||1)
    node.style.cssText='position:fixed;pointer-events:none;user-select:none;overflow:visible;inset:auto;margin:0;padding:0;border:0;background:transparent;z-index:2147483647;width:'+size+'px;height:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px'
    if(node.showPopover)node.setAttribute('popover','manual')
    document.body.append(node)
    if(node.showPopover)node.showPopover()
    const clear=()=>{node.remove();live.delete(clear)}
    live.add(clear)
    function layer(){
      const c=document.createElement('canvas')
      c.width=c.height=Math.round(size*ratio)
      c.style.cssText='width:100%;height:100%;position:absolute;inset:0;pointer-events:none'
      node.append(c)
      const g=c.getContext('2d')
      g.scale(c.width/300,c.height/300);g.translate(150,150)
      return g
    }
    function halo(g,r,w,color){
      const f=g.createRadialGradient(0,0,r-w,0,0,r+w)
      f.addColorStop(0,'#ff00a800');f.addColorStop(.5,color);f.addColorStop(1,'#ff00b400')
      g.fillStyle=f;g.fillRect(-150,-150,300,300)
    }
    function rim(g,r,w,c){
      g.beginPath();g.arc(0,0,r,0,tau);g.strokeStyle=c;g.lineWidth=w;g.stroke()
    }
    const wave=layer(),echo=layer(),rays=layer(),core=layer()
    halo(wave,90,19,'#ff0ab594');halo(wave,90,6,'#ff26da')
    const grad=wave.createRadialGradient(0,0,76,0,0,126)
    for(const [p,c] of [[0,'#ff6ad600'],[.25,'#fff4ff'],[.4,'#ffdcff'],[.62,'#ff38c9bd'],[1,'#ff079800']])grad.addColorStop(p,c)
    wave.rotate(Math.random()*tau)
    for(let i=0;i<208;i++){
      const a=tau*i/208
      const h=5+Math.random()*5+Math.pow(Math.abs(Math.sin(4*a+.6)*Math.cos(7*a)),3)*24
      wave.fillStyle=grad;wave.fillRect(-.82,-90-h,1.64,h+3+h*.26)
      wave.rotate(tau/208)
    }
    rim(wave,90,2.2,'#fffaff');rim(wave,87,.85,'#ffbbed')
    halo(echo,88,10,'#ff00ada6');rim(echo,88,1.5,'#fff4ff')
    for(let i=0;i<14;i++){
      rays.rotate(tau/14+Math.random()*.16)
      const len=66+Math.random()*76
      rays.beginPath();rays.moveTo(-1.9,-38);rays.lineTo(0,-len);rays.lineTo(1.9,-38)
      rays.fillStyle='#fff6ff';rays.shadowColor='#ff00a5';rays.shadowBlur=7;rays.fill()
      rays.fillRect(8,-len+10,2,2)
    }
    const light=core.createRadialGradient(0,0,0,0,0,66)
    light.addColorStop(0,'white');light.addColorStop(.14,'#fff9ff');light.addColorStop(.4,'#ff6cdecc');light.addColorStop(1,'#ff008800')
    core.fillStyle=light;core.fillRect(-70,-70,140,140)
    core.rotate(-.22);core.fillStyle='white'
    for(let i=0;i<4;i++){
      core.rotate(tau/4);core.beginPath();core.moveTo(-5,0);core.lineTo(0,i%2?70:41);core.lineTo(5,0);core.fill()
    }
    function pulse(g,duration,delay,scale,angle){
      return g.canvas.animate([
        {transform:'scale(.09)',opacity:0},
        {transform:'scale('+scale*.52+')',opacity:g === core ? 0.6 : 0.9,offset:.19},
        {transform:'scale('+scale*.82+') rotate('+angle*.6+'deg)',opacity:g === core ? 0.36 : 0.7,offset:.52},
        {transform:'scale('+scale+') rotate('+angle+'deg)',opacity:0}
      ],{duration,delay,fill:'both',easing:'cubic-bezier(.19,.54,.42,1)'})
    }
    pulse(core,180,0,.8,8);pulse(rays,320,0,1,3)
    pulse(wave,590,0,1.07,19)
    pulse(echo,530,108,.85,-8).onfinish=clear
  }
  let down
  window.addEventListener('pointerdown',e=>{down=e.isPrimary?{x:e.clientX,y:e.clientY}:null},{passive:true,capture:true})
  window.addEventListener('pointercancel',()=>{down=null},{passive:true})
  window.addEventListener('click',e=>{
    if(e.button!==0||!e.detail||!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>12)return
    down=null
    burst(e.clientX,e.clientY)
  })
})()
