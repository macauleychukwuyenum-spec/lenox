export type ListingCategory = 'land' | 'sale' | 'rent'
export type PropertyCategory = 'land' | 'house'
export type TransactionType = 'sale' | 'rent'
export type PropertyType = 'Residential' | 'Commercial' | 'Land'
export type Availability = 'available' | 'coming-soon'
export type RentalPeriod = 'year' | 'month'

export interface Property {
  id: string
  title: string
  category: PropertyCategory
  transaction: TransactionType
  location: string
  address: string
  price: number
  pricePeriod?: RentalPeriod
  description: string
  images: string[]
  specifications: {
    type: PropertyType
    landSizeSqm?: number
    bedrooms?: number
    bathrooms?: number
  }
  availability: Availability
  featured: boolean
  isDemo: boolean
}

export const categories: { id: ListingCategory; title: string; description: string; image: string; path: string }[] = [
  { id: 'land', title: 'Lands for Sale', description: 'Explore plots for residential and future development plans.', image: '/assets/land_for_sale.jpeg', path: '/properties/lands-for-sale' },
  { id: 'sale', title: 'Houses for Sale', description: 'Discover residential homes and explore ownership options.', image: '/assets/sale1.jpg', path: '/properties/houses-for-sale' },
  { id: 'rent', title: 'Houses for Rent', description: 'Explore rental homes for your next move.', image: '/assets/rent.jpg', path: '/properties/houses-for-rent' },
]

// Fictional demonstrations. Replace only with approved, verified business data.
export const properties: Property[] = [
  {
    id: 'cedar-bungalow', title: 'Cedar Court Bungalow', category: 'house', transaction: 'sale',
    location: 'Kwale', address: '12 Cedar Court, Kwale', price: 48000000,
    description: 'A sample three-bedroom bungalow with a generous living area and private parking.',
    images: ['/assets/sale2.jpg'], specifications: { type: 'Residential', bedrooms: 3, bathrooms: 3 },
    availability: 'available', featured: true, isDemo: true,
  },
  {
    id: 'olive-residence', title: 'Olive Residence', category: 'house', transaction: 'sale',
    location: 'Isieke', address: '8 Olive Park, Isieke', price: 75000000,
    description: 'A sample four-bedroom residence with spacious rooms and a landscaped compound.',
    images: [], specifications: { type: 'Residential', bedrooms: 4, bathrooms: 4 },
    availability: 'available', featured: true, isDemo: true,
  },
  {
    id: 'meadow-plot', title: 'Meadow Residential Plot', category: 'land', transaction: 'sale',
    location: 'Abbi', address: 'Plot 4, Meadow Layout, Abbi', price: 8500000,
    description: 'A sample residential plot for exploring future building plans.',
    images: ['/assets/land_for_sale.jpeg'], specifications: { type: 'Land', landSizeSqm: 600 },
    availability: 'available', featured: true, isDemo: true,
  },
  {
    id: 'market-plot', title: 'Market Road Plot', category: 'land', transaction: 'sale',
    location: 'Ossissa', address: 'Plot 7, Market Road Extension, Ossissa', price: 12500000,
    description: 'A sample larger plot illustrating a roadside development opportunity.',
    images: [], specifications: { type: 'Land', landSizeSqm: 900 },
    availability: 'available', featured: false, isDemo: true,
  },
  {
    id: 'palm-apartment', title: 'Palm Court Apartment', category: 'house', transaction: 'rent',
    location: 'Kwale', address: '3 Palm Court, Kwale', price: 1200000, pricePeriod: 'year',
    description: 'A sample two-bedroom rental apartment with comfortable living space.',
    images: ['/assets/rent.jpg'], specifications: { type: 'Residential', bedrooms: 2, bathrooms: 2 },
    availability: 'available', featured: true, isDemo: true,
  },
  {
    id: 'grove-studio', title: 'Grove Studio', category: 'house', transaction: 'rent',
    location: 'Umusadege', address: '6 Grove Lane, Umusadege', price: 420000, pricePeriod: 'year',
    description: 'A sample compact one-bedroom rental with a private entrance.',
    images: [], specifications: { type: 'Residential', bedrooms: 1, bathrooms: 1 },
    availability: 'available', featured: false, isDemo: true,
  },
]

export const listingCategory = (property: Property): ListingCategory =>
  property.category === 'land' ? 'land' : property.transaction

export const listingPath = (category: ListingCategory | 'all') =>
  category === 'all' ? '/properties' : categories.find(item => item.id === category)!.path

export const categoryTitle = (category: ListingCategory) => categories.find(item => item.id === category)!.title
export const formatPrice = (price: number) => `₦${new Intl.NumberFormat('en-NG').format(price)}`
export const priceSuffix = (property: Property) => property.pricePeriod ? `/ ${property.pricePeriod}` : ''
