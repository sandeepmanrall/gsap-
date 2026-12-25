import React from 'react'

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  const boxRef = useRef([])

  useGSAP(() => {
    gsap.to(boxRef.current, {
      x: 500,
      duration: 1,

    })
  })

  return (
    <div>
      <div ref={(el) => { boxRef.current[0] = el }} className="box">
        <div ref={(el) => { boxRef.current[1] = el }} className="box"></div>
      </div>
    </div>
  )
}

export default App
