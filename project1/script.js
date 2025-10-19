let main = document.querySelector(".main");
let cursor = document.querySelector(".cursor");
let img = document.querySelector(".image");

main.addEventListener("mousemove",(pos)=>{
  gsap.to(cursor,{
    x:pos.x,
    y:pos.y,
    duration:0.7
  })
});

img.addEventListener("mouseenter",()=>{
  cursor.innerHTML= "View more";
  gsap.to(cursor,{
    scale:2,
    backgroundColor:"#ffffff8a"
  })
} )
img.addEventListener("mouseleave",()=>{
  cursor.innerHTML= "";
  gsap.to(cursor,{
    scale:1,
    backgroundColor:"fff"
  })
} )






