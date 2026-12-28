
import { useCallback, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { BrandCarousel } from '@/components/home/BrandCarousel'
import { SelectedMachines } from '@/components/home/SelectedMachines'
import { BenchmarkSection } from '@/components/home/BenchmarkSection'
import { ClosingSection } from '@/components/home/ClosingSection'
import './App.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function App() {
  const root = useRef<HTMLElement>(null)
  const firstVideo = useRef<HTMLVideoElement>(null)
  const secondVideo = useRef<HTMLVideoElement>(null)
  const [activeVideo, setActiveVideo] = useState(0)
  const transitionLock = useRef(false)

  useGSAP(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } })

    intro
      .from('.site-header > *', {
        y: reducedMotion ? 0 : -22,
        opacity: 0,
        filter: reducedMotion ? 'none' : 'blur(8px)',
        duration: reducedMotion ? 0.2 : 1.15,
        clearProps: 'filter',
      })
      .from('.hero-copy h1', {
        yPercent: reducedMotion ? 0 : 115,
        opacity: 0,
        filter: reducedMotion ? 'none' : 'blur(10px)',
        duration: reducedMotion ? 0.2 : 1.35,
        ease: 'power4.out',
        clearProps: 'filter',
      }, '-=0.45')
      .from('.discover-button', {
        y: reducedMotion ? 0 : 18,
        opacity: 0,
        duration: reducedMotion ? 0.2 : 0.9,
        ease: 'power3.out',
      }, '-=0.65')

    if (reducedMotion) return

    gsap.fromTo('.hero-video--0',
      { scale: 1.075 },
      { scale: 1.025, duration: 2.8, ease: 'power2.out' },
    )

    gsap.from('.brand-section .section-heading, .brand-card', {
      autoAlpha: 0,
      y: 24,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.brand-section',
        start: 'top 82%',
        once: true,
      },
    })
  }, { scope: root })

  const handleVideoTime = useCallback((index: number) => {
    const current = index === 0 ? firstVideo.current : secondVideo.current
    if (!current || index !== activeVideo || transitionLock.current || !Number.isFinite(current.duration)) return
    if (current.duration - current.currentTime > 1.35) return

    const nextIndex = index === 0 ? 1 : 0
    const next = nextIndex === 0 ? firstVideo.current : secondVideo.current
    if (!next) return

    transitionLock.current = true
    next.currentTime = 0
    void next.play().catch(() => {
      transitionLock.current = false
    })

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.to(current, { opacity: 0, duration: reducedMotion ? 0.15 : 1.25, ease: 'power2.inOut' })
    gsap.to(next, {
      opacity: 1,
      duration: reducedMotion ? 0.15 : 1.25,
      ease: 'power2.inOut',
      onComplete: () => {
        current.pause()
        current.currentTime = 0
        setActiveVideo(nextIndex)
        transitionLock.current = false
      },
    })
  }, [activeVideo])

  const handleDiscover = () => {
    document.querySelector('#brands')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <main ref={root} className="showroom">
      <section id="home" className="hero" aria-label="Monday featured vehicle">
        <div className="hero-media" aria-hidden="true">
          <video
            ref={firstVideo}
            className="hero-video hero-video--0"
            src="/media/porsche.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onTimeUpdate={() => handleVideoTime(0)}
            onEnded={() => handleVideoTime(0)}
          />
          <video
            ref={secondVideo}
            className="hero-video hero-video--1"
            src="/media/porsche.mp4"
            muted
            playsInline
            preload="auto"
            onTimeUpdate={() => handleVideoTime(1)}
            onEnded={() => handleVideoTime(1)}
          />
          <div className="hero-shade" />
        </div>

        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Monday home">MONDAY</a>
          <a className="mobile-mark" href="#home" aria-label="Monday home">
            <img src="/media/sunday-logo.png" alt="" />
          </a>
        </header>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">THE ART OF PERFORMANCE</p>
            <h1>Carbon GT2 RS</h1>
          </div>
          <button
            className="discover-button"
            type="button"
            onClick={handleDiscover}
            aria-controls="brands"
          >
            Browse brands
          </button>
        </div>

        <div className="hero-progress" aria-hidden="true"><span /></div>
      </section>

      <div className="home-content">
        <BrandCarousel />
        <SelectedMachines />
        <BenchmarkSection />
        <ClosingSection />
      </div>
    </main>
  )
}

export default App

