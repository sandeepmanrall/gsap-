import './style.css'
import { gsap } from "gsap"

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
   scrollTrigger: {
    trigger: ".box2",
    start: "top 0%",
    end: "+=1500",
    scrub: true,
    pin: true,

  }
})

tl.from(".box2 img", {
  scale: 0.5,
  ease: "Power2.inOut",
  
}).from(".text h1", {
  fontSize: "64",
  // scale:".5",
 wordSpacing: "40rem",
 
},"<")