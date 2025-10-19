function wheelAnimation() {
  window.addEventListener("wheel", (e) => {
    if (e.deltaY > 0) {
      gsap.to(".marque", {
        transform: "translateX(-200%)",
        repeat: -1,
        duration: 5,
        ease: "none",
        
      });
      gsap.to(".marque img", {
        rotate: 180,
      });
    } else {
      gsap.to(".marque", {
        transform: "translateX(200%)",
        repeat: -1,
        duration: 5,
        ease: "none",
        
      });
      gsap.to(".marque img", {
        rotate: 0,
      });
    }
  });
}

wheelAnimation();
