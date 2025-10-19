function breakText() {
  
  let h1 = document.querySelector("h1")
  let h1Text = h1.textContent
  let splitText = h1Text.split("")
  //console.log(splitText)
  
  let space = ""
  let halfValue = Math.floor(splitText.length/2)
  splitText.forEach((wrd, idx) => {
    if (idx < halfValue) {
      space = space + `<span class="start">${wrd}</span>`;
    } else {
      space = space + `<span class="end">${wrd}</span>`;
    }
    //console.log(wrd)
  });
  console.log(space)
  h1.innerHTML = space;
}
breakText();


gsap.from(".start", {
  y: 100,
  duration: 1,
  stagger: 0.2,
  opacity: 0
})

gsap.from(".end", {
  y: 100,
  duration: 1,
  stagger: -0.2,
  opacity: 0
})