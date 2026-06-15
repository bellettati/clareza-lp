import { useEffect } from 'react'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import Pain from './sections/Pain'
import Solution from './sections/Solution'
import Features from './sections/Features'
import AISection from './sections/AISection'
import Security from './sections/Security'
import Pricing from './sections/Pricing'
import Closing from './sections/Closing'
import Footer from './sections/Footer'

export default function App() {
  useEffect(() => {
    const nav = document.getElementById('nav')

    const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 10) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const toggle = document.getElementById('navToggle')
    const onToggle = () => { if (nav) nav.classList.toggle('open') }
    const links = nav ? Array.from(nav.querySelectorAll('.nav-links a')) : []
    const onLink = () => { if (nav) nav.classList.remove('open') }
    if (toggle) toggle.addEventListener('click', onToggle)
    links.forEach((a) => a.addEventListener('click', onLink))

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

    const bars = document.getElementById('phoneBars')
    let bo
    if (bars) {
      bo = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); bo.unobserve(e.target) } })
      }, { threshold: 0.4 })
      bo.observe(bars)
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (toggle) toggle.removeEventListener('click', onToggle)
      links.forEach((a) => a.removeEventListener('click', onLink))
      io.disconnect()
      if (bo) bo.disconnect()
    }
  }, [])

  return (
    <>
      <Nav />
      <Hero />
      <Pain />
      <Solution />
      <Features />
      <AISection />
      <Security />
      <Pricing />
      <Closing />
      <Footer />
    </>
  )
}
