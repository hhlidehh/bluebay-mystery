// The browser owns one loop. Instrument controls never take ownership of the page.
export function waves(){
  const audio=document.createElement('audio')
  audio.id='waves'
  audio.preload='none'
  audio.loop=true
  audio.src='assets/waves.mp3'
  audio.volume=0
  document.body.append(audio)
  let target=0,frame=0,starting=false
  function fade(){
    const diff=target-audio.volume
    audio.volume=Math.abs(diff)<.025?target:audio.volume+Math.sign(diff)*.025
    if(audio.volume!==target)frame=requestAnimationFrame(fade)
    else if(!target)audio.pause()
  }
  function sync(volume,muted=false){
    audio.muted=muted
    if(volume===target&&(!volume||!audio.paused||starting))return
    target=volume
    cancelAnimationFrame(frame)
    if(volume&&audio.paused&&!starting){
      starting=true
      audio.play().catch(()=>{}).finally(()=>{starting=false;if(!target)audio.pause()})
    }
    fade()
  }
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);audio.pause();target=0})
  return sync
}
