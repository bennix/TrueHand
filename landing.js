const $=id=>document.getElementById(id)
const poses=[
 ['pearl','指尖捏合','Pearl','拇指和食指捏住一颗青绿色小珠'],
 ['coin','夹持硬币','Coin','指尖夹住一枚硬币'],
 ['pen','三指握笔','Pen','三指握住细笔'],
 ['victory','胜利手势','victory','食指和中指伸展的 V 手势'],
 ['palm','掌心纹理','palm','手掌与指节的褶皱'],
 ['hand','手背舒展','','张开的手背与静脉']
]
let index=0
function change(amount){
 index=(index+amount+poses.length)%poses.length
 const [file,title,key,description]=poses[index]
 const src='assets/'+file+'.webp'
 const img=new Image()
 img.onload=()=>{
  if(file!==poses[index][0])return
  $('subject').src=src
  $('subject').alt=description
  $('number').textContent='0'+(index+1)
  $('callout').style.opacity=index?0:1
  $('label').textContent=title
  $('pose').href='app/'+(key?'#'+key:'')
  document.querySelector('.line i').style.transform='translateX('+index*100+'%)'
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('subject').animate([{opacity:.25,transform:'translateX(14px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})
 }
 img.src=src
}
$('next').onclick=()=>change(1)
$('prev').onclick=()=>change(-1)
const dialog=document.querySelector('dialog'),movie=document.querySelector('video')
document.querySelector('.play').onclick=e=>{
 if(!dialog.showModal)return
 e.preventDefault();dialog.showModal();movie.play().catch(()=>{})
}
$('close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>movie.pause()
window.onkeydown=e=>{
 if(dialog.open)return
 if(e.key==='ArrowRight')change(1)
 if(e.key==='ArrowLeft')change(-1)
}
