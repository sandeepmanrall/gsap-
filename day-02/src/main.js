import './style.css'
import { gsap } from "gsap"

//callback functions
//onStart ,onComplete, onUpdate,onReturn

// gsap.to(".box", {
//     x: 500,
//     duration: 2,
//     onStart: () => {
//         console.log("Animation shuru ho gayi!");

//     },
//     onComplete: () => {
//         console.log("Animation khatam! Ab button show karo ya alert dikhao.");
//     }
// });


//stagger
//shortcut method
// gsap.to(".box", {
//     x: 500,
//     duration: 1,
//     ease:"power2.out",
//     stagger:-0.1


// })


// gsap.to(".box", {
//     x: 500,
//     duration: 1,
//     ease:"power2.out",
//     delay:0.1,
//     stagger:{
//         each:0.2,
//         from:"random"
//     }


// })


gsap.from("h1 span", {
    yPercent: 100,
    opacity: 0,
    duration: 1,
    ease: "expo.out",
    stagger: {
        each: 0.2,
        from: "start",
    }

})
