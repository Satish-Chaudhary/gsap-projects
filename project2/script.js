let full = document.querySelector(".full");
let nav = document.querySelector(".nav i");
let menu = document.querySelector(".full i");

let tl = gsap.timeline();

nav.addEventListener("click", () => {
  tl.to(full, {
    right: 0,
    duration: 0.5
  })
  tl.from(".full h4", {
    x: 100,
    duration: 0.3,
    stagger: 0.2
  })
  tl.from(".full i", {
    opacity:0
    
  })
});
menu.addEventListener("click", () => {
  tl.to(".full h4", {
    x: 100,
    duration: 0.4,
    stagger:-0.1
  })
  tl.to(full, {
    right: "-50%",
    duration: 0.4
  })
});
/*
//  TIMELINE PROPERTIES 

tl.play()
tl.pause()
tl.reverse()
*/