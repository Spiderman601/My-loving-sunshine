function showAppIfUnlocked(){
  if(sessionStorage.getItem('sunshine_unlocked')==='true'){
    const lock=document.getElementById('lock-screen');
    const app=document.getElementById('app');
    if(lock&&app){lock.style.display='none';app.style.display='block';}
    return true;
  }
  return false;
}

function tryUnlock(){
  const val=document.getElementById('pwd').value;
  const err=document.getElementById('pwd-error');
  if(val==='suha1220'){
    sessionStorage.setItem('sunshine_unlocked','true');
    const lock=document.getElementById('lock-screen');
    const app=document.getElementById('app');
    if(lock&&app){lock.style.display='none';app.style.display='block';}
  } else {
    err.innerText='Wrong password — try again';
    setTimeout(()=>err.innerText='',2000);
  }
}

document.addEventListener('DOMContentLoaded',()=>{
  showAppIfUnlocked();
  const unlock=document.getElementById('unlock');
  if(unlock) unlock.addEventListener('click',tryUnlock);
  const pwd=document.getElementById('pwd');
  if(pwd) pwd.addEventListener('keyup',e=>{if(e.key==='Enter')tryUnlock();});

  const play=document.getElementById('play');
  const bg=document.getElementById('bg');
  if(play&&bg){
    play.addEventListener('click',()=>{
      if(bg.paused){bg.play();play.innerText='Pause Music';}
      else{bg.pause();play.innerText='Play Music';}
    });
  }
});
