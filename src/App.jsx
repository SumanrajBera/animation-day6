import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import React, { useRef } from 'react'

const App = () => {
  const boxRef = useRef(null)
  const containerRef = useRef(null)

  useGSAP(() => {
    gsap.to(boxRef.current, {
      x: 1200,
      duration: 1,
      delay: 0.6
    })
  }, {scope: containerRef.current})

  return (
    <div ref={containerRef}>
      <div ref={boxRef} className="box"></div>
    </div>
  )
}

export default App