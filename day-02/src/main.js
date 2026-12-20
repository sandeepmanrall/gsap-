import './style.css'
import { gsap } from "gsap"

//callback functions
//onStart ,onComplete, onUpdate,onReturn

gsap.to(".box", {
    x: 500,
    duration: 2,
    onStart: () => {
        console.log("Animation shuru ho gayi!");

    },
    onComplete: () => {
        console.log("Animation khatam! Ab button show karo ya alert dikhao.");
    }
});

