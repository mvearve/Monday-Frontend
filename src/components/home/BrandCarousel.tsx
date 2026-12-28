import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { brands } from '@/data/showroom'

gsap.registerPlugin(useGSAP)

export function BrandCarousel() {
  const section = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const activeIndexRef = useRef(2)

  useGSAP(() => {
    const element = rail.current
    if (!element) return
    const cards = gsap.utils.toArray<HTMLElement>('.brand-card', element)
    const visuals = cards.map((card) => card.querySelector<HTMLElement>('.brand-card-visual'))
    const images = cards.map((card) => card.querySelector('img'))
    const endSpace = element.querySelector<HTMLElement>('.brand-rail-end-space')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const syncEndSpace = () => {
      if (!endSpace || !cards[0]) return
      const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0
      const space = Math.max(0, (element.clientWidth - cards[0].offsetWidth) / 2 - gap - 12)
      endSpace.style.flexBasis = `${space}px`
      endSpace.style.width = `${space}px`
    }

    const centerCard = (index: number) => {
      const card = cards[index]
      if (!card) return
      const railBounds = element.getBoundingClientRect()
      const cardBounds = card.getBoundingClientRect()
      const cardCenter = element.scrollLeft + cardBounds.left - railBounds.left + cardBounds.width / 2
      element.scrollLeft = gsap.utils.clamp(0, element.scrollWidth - element.clientWidth, cardCenter - element.clientWidth / 2)
    }

    const updateDepth = () => {
      const bounds = element.getBoundingClientRect()
      const center = bounds.left + element.clientWidth / 2
      const radius = Math.max(element.clientWidth * .72, 1)
      cards.forEach((card, index) => {
        const cardBounds = card.getBoundingClientRect()
        const distance = gsap.utils.clamp(-1.35, 1.35, (cardBounds.left + cardBounds.width / 2 - center) / radius)
        const depth = Math.abs(distance)
        if (visuals[index]) {
          gsap.set(visuals[index], {
            rotationY: -distance * 19,
            z: 34 - depth * 150,
            scale: 1 - depth * .13,
            opacity: 1 - Math.max(0, depth - .35) * .34,
            transformOrigin: '50% 50%',
          })
        }
        if (images[index]) gsap.set(images[index], { x: distance * -10, scale: 1.055 + depth * .025 })
      })
    }

    const scheduleUpdate = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        updateDepth()
        frame = 0
      })
    }

    syncEndSpace()
    const initialFrame = requestAnimationFrame(() => {
      centerCard(activeIndexRef.current)
      if (!reducedMotion) updateDepth()
    })

    if (reducedMotion) {
      gsap.set(visuals, { clearProps: 'transform,opacity' })
      return () => cancelAnimationFrame(initialFrame)
    }

    element.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    const resizeObserver = new ResizeObserver(() => {
      syncEndSpace()
      centerCard(activeIndexRef.current)
      scheduleUpdate()
    })
    resizeObserver.observe(element)

    return () => {
      cancelAnimationFrame(initialFrame)
      if (frame) cancelAnimationFrame(frame)
      element.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      resizeObserver.disconnect()
    }
  }, { scope: section, dependencies: [] })

  return (
    <section id="brands" ref={section} className="home-section brand-section" aria-labelledby="brands-title">
      <div className="section-heading">
        <div className="section-title-wrap">
          <h2 id="brands-title">Which one are you taking?</h2>
        </div>
        <p className="section-description">Six brands, six very different ways to have fun behind the wheel.</p>
      </div>
      <div className="brand-rail" ref={rail} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Browse car brands">
        {brands.map((brand) => (
          <article className="brand-card" key={brand.id} role="group" aria-roledescription="slide" aria-label={brand.name}>
            <div className="brand-card-visual">
              <a href={brand.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the official ${brand.name} website`}>
                <img src={brand.image} alt={`${brand.name} sports car`} width="440" height="500" loading="lazy" decoding="async" />
                <span className="brand-card-shade" aria-hidden="true" />
                <div className="brand-card-copy">
                  <h3>{brand.name}</h3>
                  <span className="brand-card-visit">MEET THE BRAND</span>
                </div>
              </a>
            </div>
          </article>
        ))}
        <div className="brand-rail-end-space" aria-hidden="true" />
      </div>
    </section>
  )
}
