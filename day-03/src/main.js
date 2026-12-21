import './style.css'
import { gsap } from "gsap"

const tl = gsap.timeline()

const heading = document.querySelector(".counter h1")

let count = 0;

const interval = setInterval(() => {

  count++;
  if (count === 100) {
    clearInterval(interval)
    loaderFunction()

  }



  heading.textContent = `${count}%`;
}, 20)



function loaderFunction() {

  tl.to(".counter h1 ", {
    opacity: 0,
    duration: 1,
  }).to(".counterDiv", {
    yPercent: -100,
    ease: 'power1.out',
  },"-=.8").from(".main img", {
    scale: 1.5,
    ease: 'power1.out',
  },"-=.2").from(".text h1", {
    yPercent: 100,
    duration: 1,
    ease: 'power1.out',
  },"-=.2").from(".text h3", {
    yPercent: 100,
    ease: 'power1.out',
    duration: 1,
  },"-=.2")

}