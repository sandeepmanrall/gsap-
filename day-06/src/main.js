import './style.css'
import { gsap } from "gsap"

import { Flip } from "gsap/Flip";
gsap.registerPlugin(Flip);

const smallBox = document.querySelector(".small-box");
const bigBox = document.querySelector(".big-box");

function swapPhotos() {
  const imgA = smallBox.querySelector("img"); // Abhi chhote box wali photo
  const imgB = bigBox.querySelector("img");   // Abhi bade box wali photo

  // 1. Dono ki purani jagah save kar lo
  const state = Flip.getState([imgA, imgB]);

  // 2. Dono ko ek-doosre ke box mein daal do
  bigBox.appendChild(imgA);
  smallBox.appendChild(imgB);

//   3. Smoothly animate kar do
  Flip.from(state, {
    duration: 2,
    ease: "power2.inOut",
    absolute: true
  });
}

// Kisi bhi photo/box par click kar, dono swap ho jayengi!
smallBox.addEventListener("click", swapPhotos);
bigBox.addEventListener("click", swapPhotos);