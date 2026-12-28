import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const vehicles = [
  {
    brand: 'PORSCHE',
    model: '911 GT3 RS',
    image: '/media/cars/racing/porsche-911-gt3-rs-track.jpg',
    description: 'Built for the track. Always ready to go.',
    className: 'selected-machine--porsche',
  },
  {
    brand: 'FERRARI',
    model: '296 GTB',
    image: '/media/cars/racing/ferrari-296-gtb-track.jpg',
    description: 'A little wild. A lot of fun.',
    className: 'selected-machine--ferrari',
  },
  {
    brand: 'McLAREN',
    model: '750S',
    image: '/media/cars/racing/mclaren-750s-track.png',
    description: 'Made to make every corner count.',
    className: 'selected-machine--mclaren',
  },
]

export function SelectedMachines() {
  const section = useRef<HTMLElement>(null)

  useGSAP(() => {
    const root = document.documentElement
    const themeTrigger = ScrollTrigger.create({
      trigger: '.selected-machines-heading h2',
      start: 'bottom top',
      onEnter: () => root.classList.add('garage-dark'),
      onEnterBack: () => root.classList.add('garage-dark'),
      onLeaveBack: () => root.classList.remove('garage-dark'),
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => themeTrigger.kill()

    gsap.from('.selected-machines-heading, .selected-machine', {
      y: 32,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.14,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section.current,
        start: 'top 78%',
        once: true,
      },
    })
  }, { scope: section })

  return (
    <section
      id="selected-machines"
      ref={section}
      className="home-section selected-machines"
      aria-labelledby="selected-machines-title"
    >
      <div className="selected-machines-heading">
        <h2 id="selected-machines-title">The ones we'd take out.</h2>
        <p className="selected-machines-intro">
          Three cars. Three different moods. Pick your kind of fun.
        </p>
      </div>

      <div className="selected-machines-grid">
        {vehicles.map((vehicle) => (
          <article className={`selected-machine ${vehicle.className}`} key={vehicle.model}>
            <div className="selected-machine-image">
              <img src={vehicle.image} alt={`${vehicle.brand} ${vehicle.model} on track`} loading="lazy" decoding="async" />
            </div>
            <div className="selected-machine-meta">
              <p>{vehicle.brand}</p>
              <h3>{vehicle.model}</h3>
              <span className="selected-machine-description">{vehicle.description}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
