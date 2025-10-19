gsap.to(".navBar",{
    backgroundColor:"#000",
    duration:0.5,
    height:"110px",
    stagger:0.2,
    scrollTrigger:{
        trigger:".navBar",
        scroller:"body",
        // markers:true,
        start:"top -10%",
        end:"top -11%",
        scrub:1
    }
})
gsap.to(".main",{
    backgroundColor:"#000",
    duration:0.5,
    scrollTrigger:{
        trigger:".navBar",
        scroller:"body",
        // markers:true,
        start:"top -10%",
        end:"top -50%",
        scrub:1
    }
})

let cursor = document.querySelector(".cursor");
let cursorBlur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove",(pos)=>{
    cursor.style.left = pos.x + "px";
    cursor.style.top = pos.y + "px";
    cursorBlur.style.left = pos.x - 200 + "px";
    cursorBlur.style.top = pos.y - 200 + "px";
//   gsap.to(cursor,{
//     x:pos.x,
//     y:pos.y,
//     duration:0.2,
//     delay:0.2
//   })
});

