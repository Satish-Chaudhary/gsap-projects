function page1Animation() {
  let tl = gsap.timeline();
  gsap.set(".main-part1 button", {
    opacity: 1,
  });

  tl.from(".navbar li, .navbar button,.navbar h1 ", {
    y: -30,
    duration: 0.3,
    opacity: 0,
    delay: 0.3,
    stagger: 0.2,
  });
  tl.from(
    ".main-part1 h1",
    {
      x: -300,
      duration: 0.3,
      opacity: 0,
    },
    "-=0.3"
  );
  tl.from(".main-part1 p", {
    x: -200,
    opacity: 0,
    duration: 0.3,
  });
  tl.from(
    ".main-part1 button",
    {
      opacity: 0,
      duration: 0.3,
    },
    "-=0.0.5"
  );
  tl.from(
    ".main-part2 img",
    {
      opacity: 0,
      duration: 0.2,
      x: 200,
    },
    "-=0.5"
  );
  tl.from(".imageBar .left ", {
    y: 30,
    duration: 0.3,
    opacity: 0,
    stagger: 0.2,
  });
  tl.from(
    ".imageBar .right",
    {
      y: 30,
      duration: 0.3,
      opacity: 0,
      stagger: -0.2,
    },
    "-=0.9"
  );
}
page1Animation();

function page2Animation(){
  let tl2 = gsap.timeline({
  scrollTrigger:{
    trigger:".container2",
    scroller:"body",
    markers:true,
    start:"top 50%",
    end:"top -30%",
    scrub:1
  }
});

tl2.from(".services h1",{
  x:-200,
  opacity:0,
  duration:1,
})
tl2.from(".services p",{
  x:200,
  opacity:0,
  duration:1,
})
tl2.from(".cards.white.left",{
  x:-100,
  opacity:0,
  duration:1,
},"first")
tl2.from(".cards.black.right",{
  x:100,
  opacity:0,
  duration:1,
},"first")
tl2.from(".cards.black.left",{
  x:-100,
  opacity:0,
  duration:1,
},"second")
tl2.from(".cards.white.right",{
  x:100,
  opacity:0,
  duration:1,
},"second")
}

page2Animation();