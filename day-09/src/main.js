import './style.css'
import { gsap } from "gsap"

const tl = gsap.timeline({ paused: true })
const play = document.querySelector(".play")
const pause = document.querySelector(".pause")
const reverse = document.querySelector(".reverse")
const reset = document.querySelector(".reset")

// for mutiple animation

tl.to(".box", {
  x: 500,
  duration: 2,
  ease: "expo.inOut"

})

play.addEventListener("click", () => {
  tl.play()
})
pause.addEventListener("click", () => {
  tl.pause()
})

reverse.addEventListener("click", () => {
  tl.reverse()
})

reset.addEventListener("click", () => {
  tl.pause(1)
})

// for single animation

const anim = gsap.to(".box", {
  x: 500,
  duration: 2,
  ease: "expo.inOut",
  paused: true,

})

 play.addEventListener("click", () => {
  anim.play()
})



