import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ClosingSection() {
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const element = section.current
    if (!element) return

    const root = document.documentElement
    const themeReset = ScrollTrigger.create({
      trigger: element,
      start: 'top 90%',
      onEnter: () => root.classList.remove('garage-dark'),
      onEnterBack: () => root.classList.remove('garage-dark'),
      onLeaveBack: () => root.classList.add('garage-dark'),
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => themeReset.kill()

    gsap.from('.closing-copy > *, .closing-index', {
      y: 28,
      autoAlpha: 0,
      duration: .9,
      stagger: .12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 76%',
        once: true,
      },
    })
  }, { scope: section })

  return (
    <>
      <section className="closing-section" ref={section} aria-labelledby="closing-title">
        <div className="closing-index">A different perspective</div>
        <div className="closing-copy">
          <h2 id="closing-title">Performance is<br />more than numbers.</h2>
          <p className="closing-description">
            Specs are cool. The drive hits different.
          </p>
        </div>
        <div className="closing-bottom">
          <span>MONDAY JOURNAL</span>
          <span>Machines, considered.</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#home">MONDAY</a>
        <div className="footer-note">An independent study of automotive design and engineering.</div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home">Back to top</a>
          <a href="#brands">Brands</a>
          <a href="#garage">The garage</a>
          <a href="https://github.com/mvearve" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} MONDAY</span>
          <span>Made for the love of machines.</span>
        </div>
      </footer>
    </>
  )
}
