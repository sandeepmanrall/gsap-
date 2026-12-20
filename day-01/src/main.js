import './style.css'
import { gsap } from "gsap"

import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

// gsap.to(".box", {
//   x: 700,
//   duration: 2,
// })

// gsap.from(".box", {
//   x: 700,
//   duration: 2,
// })

// gsap.fromTo(".box", {
//   x: 700,
// },
//   {
//     x: 300,
//     duration: 5,
//     delay: 1,

//   })

// gsap.set(".box", {
//   x: 700,
//   opacity: 0,
// })

// gsap.to(".box", {
//   y: 200,
//   opacity: 1,

// })

//repeat , yoyo , easeing



gsap.set(".box", {
    x: -300,

})

gsap.to(".box", {
    x: 1400,
    duration: 10,
    // repeat: 1,
    // ease: "power1.inOut",
    ease: CustomEase.create("custom", "M0,0 C0.026,0.051 0.231,0.842 0.289,0.945 0.386,1.115 0.344,0.177 0.498,0.246 0.624,0.302 0.828,1 1,1 "),

    // yoyo:true,

})
