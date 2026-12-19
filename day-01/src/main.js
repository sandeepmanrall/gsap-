import './style.css'
import { gsap } from "gsap"

gsap.to(".box", {
  x: 700,
  duration: 2,
})

gsap.from(".box", {
  x: 700,
  duration: 2,
})

gsap.fromTo(".box", {
  x: 700,
},
  {
    x: 300,
    duration: 5,
    delay: 1,

  })

gsap.set(".box", {
  x: 700,
  opacity: 0,
})

gsap.to(".box", {
  y: 200,
  opacity: 1,

})