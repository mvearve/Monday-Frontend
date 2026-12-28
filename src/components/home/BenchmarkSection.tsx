import { useEffect, useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { createPortal } from 'react-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Vehicle = {
  id: string
  brand: string
  model: string
  year: string
  month: string
  image: string
  power: string
  torque: string
  topSpeed: string
  acceleration: string
  engine: string
  displacement: string
  drivetrain: string
  transmission: string
  weight: string
  source: string
  note?: string
}

const vehicles: Vehicle[] = [
  { id: 'porsche-911-gt3-rs', brand: 'PORSCHE', model: '911 GT3 RS', year: '2022', month: 'AUGUST', image: '/media/cars/racing/porsche-911-gt3-rs-track.jpg', power: '525 PS', torque: '465 Nm', topSpeed: '296 km/h', acceleration: '3.2 s', engine: 'Naturally aspirated flat-six', displacement: '3,996 cc', drivetrain: 'Rear-wheel drive', transmission: '7-speed PDK', weight: '1,450 kg (DIN)', source: 'https://www.porsche.com/pap/_indonesia_/models/911/911-gt3-rs/911-gt3-rs/' },
  { id: 'ferrari-296-gtb', brand: 'FERRARI', model: '296 GTB', year: '2021', month: 'JUNE', image: '/media/cars/racing/ferrari-296-gtb-track.jpg', power: '830 cv', torque: '740 Nm', topSpeed: '>330 km/h', acceleration: '2.9 s', engine: '120° twin-turbo V6 + e-motor', displacement: '2,992 cc', drivetrain: 'Rear-wheel drive', transmission: '8-speed F1 DCT', weight: '1,470 kg (dry)', source: 'https://cdn.ferrari.com/cms/network/media/pdf/CS_296_GTB_final_gbr.pdf', note: '830 cv is combined system output.' },
  { id: 'mclaren-750s', brand: 'McLAREN', model: '750S', year: '2023', month: 'APRIL', image: '/media/cars/racing/mclaren-750s-track.png', power: '750 PS', torque: '800 Nm', topSpeed: '332 km/h', acceleration: '2.8 s', engine: 'Twin-turbo V8', displacement: '3,994 cc', drivetrain: 'Rear-wheel drive', transmission: '7-speed SSG', weight: '1,277 kg (dry)', source: 'https://www.mclaren.com/cars/gl_en/750s' },
  { id: 'mercedes-amg-gt-black-series', brand: 'MERCEDES-AMG', model: 'GT Black Series', year: '2020', month: 'JULY', image: '/media/cars/iconic/mercedes-amg-gt-black-series.jpg', power: '730 hp', torque: '800 Nm', topSpeed: '325 km/h', acceleration: '3.2 s', engine: 'Twin-turbo V8 flat-plane crank', displacement: '3,982 cc', drivetrain: 'Rear-wheel drive', transmission: '7-speed dual-clutch', weight: '1,615 kg (DIN)', source: 'https://www.mercedes-amg.com/' },
  { id: 'bmw-m4-csl', brand: 'BMW M', model: 'M4 CSL', year: '2022', month: 'MAY', image: '/media/cars/iconic/bmw-m4-csl.jpg', power: '550 hp', torque: '650 Nm', topSpeed: '307 km/h', acceleration: '3.7 s', engine: 'Twin-turbo inline-six', displacement: '2,993 cc', drivetrain: 'Rear-wheel drive', transmission: '8-speed M Steptronic', weight: '1,625 kg (DIN)', source: 'https://www.bmw.com/' },
  { id: 'ferrari-sf90-stradale', brand: 'FERRARI', model: 'SF90 Stradale', year: '2019', month: 'MAY', image: '/media/cars/iconic/ferrari-sf90-stradale.jpg', power: '1,000 cv', torque: '800 Nm', topSpeed: '340 km/h', acceleration: '2.5 s', engine: 'Twin-turbo V8 + three e-motors', displacement: '3,990 cc', drivetrain: 'All-wheel drive', transmission: '8-speed F1 DCT', weight: '1,570 kg (dry)', source: 'https://cdn.ferrari.com/cms/network/media/pdf/pr_ferrari_sf90_stradale_gbr.pdf' },
  { id: 'lamborghini-revuelto', brand: 'LAMBORGHINI', model: 'Revuelto', year: '2023', month: 'MARCH', image: '/media/cars/iconic/lamborghini-revuelto.jpg', power: '1,015 CV', torque: '725 Nm', topSpeed: '>350 km/h', acceleration: '2.5 s', engine: 'Naturally aspirated V12 + three e-motors', displacement: '6,498.5 cc', drivetrain: 'All-wheel drive', transmission: '8-speed dual-clutch', weight: '1,772 kg (dry)', source: 'https://www.lamborghini.com/en-en/models/revuelto-models/revuelto', note: 'Torque shown is combustion-engine peak.' },
  { id: 'lamborghini-huracan-evo', brand: 'LAMBORGHINI', model: 'Huracán EVO', year: '2019', month: 'JANUARY', image: '/media/cars/lamborghini-huracan-evo.jpg', power: '640 CV', torque: '600 Nm', topSpeed: '>325 km/h', acceleration: '2.9 s', engine: 'Naturally aspirated V10', displacement: '5,204 cc', drivetrain: 'All-wheel drive', transmission: '7-speed dual-clutch', weight: '1,422 kg (dry)', source: 'https://www.lamborghini.com/history/huracan-evo' },
  { id: 'ferrari-f40', brand: 'FERRARI', model: 'F40', year: '1987', month: 'JULY', image: '/media/cars/iconic/ferrari-f40.jpg', power: '478 hp', torque: '577 Nm', topSpeed: '324 km/h', acceleration: '4.1 s', engine: 'Twin-turbo V8', displacement: '2,936 cc', drivetrain: 'Rear-wheel drive', transmission: '5-speed manual', weight: '1,100 kg (dry)', source: 'https://www.ferrari.com/', note: 'Period figures vary by market and test standard.' },
  { id: 'mclaren-f1', brand: 'McLAREN', model: 'F1', year: '1992', month: 'MAY', image: '/media/cars/iconic/mclaren-f1.jpg', power: '627 hp', torque: '650 Nm', topSpeed: '386 km/h', acceleration: '3.2 s', engine: 'Naturally aspirated V12', displacement: '6,064 cc', drivetrain: 'Rear-wheel drive', transmission: '6-speed manual', weight: '1,140 kg (dry)', source: 'https://www.mclaren.com/' },
  { id: 'mercedes-300sl', brand: 'MERCEDES-BENZ', model: '300 SL Gullwing', year: '1954', month: 'FEBRUARY', image: '/media/cars/iconic/mercedes-300sl-gullwing.jpg', power: '215 PS', torque: '275 Nm', topSpeed: '245 km/h', acceleration: '9.3 s', engine: 'Naturally aspirated inline-six', displacement: '2,996 cc', drivetrain: 'Rear-wheel drive', transmission: '4-speed manual', weight: '1,295 kg (approx.)', source: 'https://www.mercedes-benz.com/', note: 'Period performance varies by specification.' },
  { id: 'bmw-m3-e30', brand: 'BMW M', model: 'M3 E30', year: '1986', month: 'MARCH', image: '/media/cars/iconic/bmw-m3-e30.jpg', power: '200 PS', torque: '240 Nm', topSpeed: '235 km/h', acceleration: '6.7 s', engine: 'Naturally aspirated inline-four', displacement: '2,302 cc', drivetrain: 'Rear-wheel drive', transmission: '5-speed manual', weight: '1,200 kg (approx.)', source: 'https://www.bmw-m.com/' },
  { id: 'lamborghini-countach', brand: 'LAMBORGHINI', model: 'Countach LP5000 QV', year: '1985', month: 'JANUARY', image: '/media/cars/iconic/lamborghini-countach.jpg', power: '455 PS', torque: '500 Nm', topSpeed: '295 km/h', acceleration: '4.9 s', engine: 'Naturally aspirated V12', displacement: '5,167 cc', drivetrain: 'Rear-wheel drive', transmission: '5-speed manual', weight: '1,490 kg (approx.)', source: 'https://www.lamborghini.com/', note: 'LP5000 QV reference figures.' },
]

const brandLabels: Record<string, string> = {
  PORSCHE: 'Porsche',
  FERRARI: 'Ferrari',
  McLAREN: 'McLaren',
  'MERCEDES-AMG': 'Mercedes-AMG',
  'BMW M': 'BMW M',
  LAMBORGHINI: 'Lamborghini',
  'MERCEDES-BENZ': 'Mercedes-Benz',
}

const metrics = [
  { label: 'Top speed', value: (v: Vehicle) => v.topSpeed },
  { label: '0–100 km/h', value: (v: Vehicle) => v.acceleration },
  { label: 'Power', value: (v: Vehicle) => v.power },
  { label: 'Torque', value: (v: Vehicle) => v.torque },
]

export function BenchmarkSection() {
  const section = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = useState('porsche-911-gt3-rs')
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const selected = vehicles.find((vehicle) => vehicle.id === selectedId) ?? vehicles[0]
  const available = useMemo(() => vehicles.filter((vehicle) => (vehicle.brand + ' ' + vehicle.model).toLowerCase().includes(query.toLowerCase())), [query])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const panel = menuRef.current
    if (panel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(panel, { autoAlpha: 0, y: 24, scale: .985, filter: 'blur(10px)' }, { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: .7, ease: 'power3.out', clearProps: 'transform,filter' })
      gsap.fromTo(panel.querySelectorAll('.garage-option'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45, stagger: .035, delay: .12, ease: 'power3.out', clearProps: 'transform' })
    }
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen, query])

  useGSAP(() => {
    const element = section.current
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      gsap.from('.garage-heading, .garage-visual, .garage-data', {
        y: 34, autoAlpha: 0, duration: 1.05, stagger: .14, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 78%', once: true },
      })
      gsap.from('.garage-visual-image', {
        scale: 1.06, duration: 1.25, ease: 'power3.out',
        scrollTrigger: { trigger: '.garage-visual', start: 'top 82%', once: true },
      })
    }
    return () => {
      document.documentElement.classList.remove('garage-dark')
    }
  }, { scope: section })

  const chooseCar = (id: string) => {
    setSelectedId(id)
    setMenuOpen(false)
    setQuery('')
  }

  return (
    <section id="garage" ref={section} className="garage-section" aria-labelledby="garage-title">
      <div className="garage-inner">
        <header className="garage-heading">
          <h2 id="garage-title">Under the skin.</h2>
          <p>Engineering details and performance figures from each machine.</p>
        </header>

        <div className="garage-visual">
          <div className="garage-visual-image">
            <img key={selected.id} className="garage-car-image" src={selected.image} alt={selected.brand + ' ' + selected.model} />
            <div className="garage-image-shade" />
            <div className="garage-brand-mark" aria-label={selected.brand}>{selected.brand}</div>
            <div className="garage-car-title"><span>{selected.brand}</span><h3>{selected.model}</h3></div>
          </div>
          <aside className="garage-date-rail" aria-label={'Release date ' + selected.month + ' ' + selected.year}>
            <span>{selected.month}</span>
            <strong>{selected.year}</strong>
          </aside>
        </div>

        <div className="garage-picker">
          <div><strong>Select a vehicle</strong></div>
          <button type="button" className="garage-picker-trigger" onClick={() => setMenuOpen(true)} aria-haspopup="dialog">
            <span>{selected.brand} {selected.model}</span><span>Change vehicle</span>
          </button>
        </div>

        <div className="garage-data">
          <div className="garage-data-head"><h3>Performance</h3></div>
          <div className="garage-metrics" aria-label="Performance statistics">
            {metrics.map((metric) => <article className="garage-metric" key={metric.label}>
              <span className="garage-metric-label">{metric.label}</span>
              <strong>{metric.value(selected)}</strong>
            </article>)}
          </div>
          <div className="garage-specs" aria-label="Engineering specifications">
            {[
              ['Engine', selected.engine],
              ['Displacement', selected.displacement],
              ['Drivetrain', selected.drivetrain],
              ['Transmission', selected.transmission],
              ['Weight', selected.weight],
            ].map(([label, value]) => <div className="garage-spec-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </div>
          {selected.note && <p className="garage-note">{selected.note}</p>}
          <div className="garage-data-footer"><span>Manufacturer reference · 2020</span><a href={selected.source} target="_blank" rel="noreferrer">Source</a></div>
        </div>

        {menuOpen && createPortal(<div className="garage-menu-backdrop" onClick={() => setMenuOpen(false)}>
          <div className="garage-menu" ref={menuRef} role="dialog" aria-modal="true" aria-labelledby="garage-menu-title" onClick={(event) => event.stopPropagation()}>
            <div className="garage-menu-head"><div><h3 id="garage-menu-title">Select a model</h3></div><button type="button" onClick={() => setMenuOpen(false)} aria-label="Close vehicle selector">×</button></div>
            <label className="garage-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search brand or model" autoFocus /></label>
            <div className="garage-options">
              {available.map((vehicle) => <button type="button" className={'garage-option ' + (vehicle.id === selected.id ? 'is-selected' : '')} key={vehicle.id} onClick={() => chooseCar(vehicle.id)} aria-pressed={vehicle.id === selected.id}>
                <img src={vehicle.image} alt="" loading="lazy" /><span className="garage-option-brand">{brandLabels[vehicle.brand] ?? vehicle.brand}</span><strong>{vehicle.model}</strong><span className="garage-option-power">{vehicle.power}</span>
              </button>)}
              {!available.length && <p className="garage-empty">No vehicles found.</p>}
            </div>
          </div>
        </div>, document.body)}
      </div>
    </section>
  )
}
