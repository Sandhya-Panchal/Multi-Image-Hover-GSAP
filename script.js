let elem=document.querySelectorAll('.elem');


elem.forEach(function(val){
   val.addEventListener("mouseenter",function(){
   val.childNodes[3].style.opacity=1;
    congo.play();
   })
   
   val.addEventListener("mouseleave",function(){
    val.childNodes[3].style.opacity=0;
   })

   val.addEventListener("mousemove",function(dets){
         val.childNodes[3].style.left = dets.x+"px";
   })
})


























// let elem1=document.querySelector('#elem1');
// console.log(elem1);
// let img=document.querySelector('#elem1 img');
// console.log(img);

// elem1.addEventListener('mousemove',function(dets){
//             img.style.left=dets.x+"px";
//             img.style.top=dets.y+"px";
// })
// elem1.addEventListener('mouseenter',function(){
//      img.style.opacity=1;
// })
// elem1.addEventListener('mouseleave',function(){
//     img.style.opacity=0;
// })

