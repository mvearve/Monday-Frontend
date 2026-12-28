export type Brand = {
  id: string
  name: string
  image: string
  url: string
}

export const brands: Brand[] = [
  { id: 'porsche', name: 'Porsche', image: '/media/cars/iconic/porsche-911-gt3-rs.jpg', url: 'https://www.porsche.com/international/' },
  { id: 'mercedes', name: 'Mercedes-Benz', image: '/media/cars/iconic/mercedes-amg-gt-black-series.jpg', url: 'https://www.mercedes-benz.com/en/' },
  { id: 'bmw', name: 'BMW', image: '/media/cars/iconic/bmw-m4-csl.jpg', url: 'https://www.bmw.com/en/index.html' },
  { id: 'ferrari', name: 'Ferrari', image: '/media/cars/ferrari-296-gtb.jpg', url: 'https://www.ferrari.com/en-EN' },
  { id: 'lamborghini', name: 'Lamborghini', image: '/media/cars/iconic/lamborghini-revuelto.jpg', url: 'https://www.lamborghini.com/en-en' },
  { id: 'mclaren', name: 'McLaren', image: '/media/cars/iconic/mclaren-750s.jpg', url: 'https://www.mclaren.com/cars/gl_en' },
]
