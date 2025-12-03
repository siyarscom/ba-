export interface Project {
  id: string
  slug: string
  title: string
  description: string
  longDescription?: string
  image: string
  price: number
  minPrice?: number
  maxPrice?: number
  category: ProjectCategory
  progress?: number
  goal?: number
  raised?: number
  features?: string[]
  faq?: FAQ[]
}

export type ProjectCategory =
  | 'kurban'
  | 'su-kuyusu'
  | 'iftar'
  | 'kuran'
  | 'ekmek'
  | 'kis-paketi'
  | 'kumanya'
  | 'zekat'
  | 'genel'

export interface FAQ {
  question: string
  answer: string
}

export interface DonationFormData {
  projectId: string
  projectTitle: string
  amount: number
  donationType: 'one-time' | 'monthly'
  fullName: string
  email: string
  phone?: string
  message?: string
  isAnonymous: boolean
  onBehalfOf?: string
  acceptTerms: boolean
}

export interface PaymentIntent {
  clientSecret: string
  paymentIntentId: string
}

export interface BankAccount {
  bank: string
  currency: string
  iban: string
  accountName: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export interface Statistic {
  value: number
  suffix?: string
  label: string
  icon: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface HeroSlide {
  id: number
  title: string
  subtitle: string
  image: string
  buttonText: string
  buttonLink: string
}
