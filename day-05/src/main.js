import './style.css'
import { gsap } from "gsap";


import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

//splittext plugin

const titleSplit = new SplitText(".title h1", {
  type: "chars,words",
  mask: "words" // Har letter ke neeche invisible window
});

const lineSplit = new SplitText(".para p", {
  type: "chars,words,lines",
  mask: "lines" // Har letter ke neeche invisible window
})

const tl = gsap.timeline()

tl.from(titleSplit.words, {
  yPercent: 100,
  duration: 1,
  ease: "expo.Out",
  stagger: {
    each: 0.2,
    from: "start"
  },


}).from(lineSplit.lines, {
  yPercent: 100,
  duration: 1,
  ease: "expo.Out",
  stagger: {
    each: 0.6,
    from: "start"
  },
}, )


