import React, { useEffect, useRef, useState } from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import TrustedBy from './component/TrustedBy'
import Services from './component/Services'
import OurWork from './component/OurWork'
import Teams from './component/Teams'
import ContectUs from './component/ContectUs'
import { Toaster } from 'react-hot-toast'
import Footer from './component/Footer'
const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
  const outlineRef = useRef(null)
  const dotRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const position = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const handleMouse = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    document.addEventListener('mousemove', handleMouse)
    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1
      position.current.y += (mouse.current.y - position.current.y) * 0.1
      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = ` translate3d(${mouse.current.x - 6}px,${mouse.current.y - 6}px ,0)`
        outlineRef.current.style.transform = ` translate3d(${position.current.x - 20}px,${position.current.y - 20}px , 0)`
      }
      requestAnimationFrame(animate)
    }
    animate()
    return () => {
      document.addEventListener('mousemove', handleMouse)
    }
  })
  return (
    <div className='dark:bg-black relative'>
      <Toaster />
      <Navbar theme={theme} setThem={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Teams />
      <ContectUs />
      <Footer theme={theme} />
      {/* Custom cursor Ring */}
      <div ref={outlineRef} className='fixed h-10 w-10 top-0 left-0 border border-primary pointer-events-none rounded-full z-50' style={{ transition: 'transform 0.1s ease-out' }}
      ></div>
      <div ref={dotRef} className='fixed h-3 w-3 top-0 left-0 border bg-primary pointer-events-none rounded-full z-50'
      ></div>

    </div>
  )
}

export default App