'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Heart, CreditCard, User, Mail, Phone, MessageSquare, Check, Loader2 } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { projects } from '@/lib/data'
import { formatCurrency, cn } from '@/lib/utils'
import PaymentForm from './PaymentForm'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

const donationSchema = z.object({
  projectId: z.string().min(1, 'Proje seçiniz'),
  amount: z.number().min(10, 'Minimum 10 TL bağış yapabilirsiniz'),
  donationType: z.enum(['one-time', 'monthly']),
  fullName: z.string().min(2, 'Ad soyad gerekli'),
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  phone: z.string().optional(),
  message: z.string().optional(),
  isAnonymous: z.boolean(),
  onBehalfOf: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, 'Koşulları kabul etmelisiniz'),
})

type DonationFormData = z.infer<typeof donationSchema>

const presetAmounts = [100, 250, 500, 1000, 2500, 5000]

interface DonationFormProps {
  initialProject?: string
  initialAmount?: number
}

export default function DonationForm({ initialProject, initialAmount }: DonationFormProps) {
  const [step, setStep] = useState(1)
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      projectId: initialProject || '',
      amount: initialAmount || 100,
      donationType: 'one-time',
      fullName: '',
      email: '',
      phone: '',
      message: '',
      isAnonymous: false,
      onBehalfOf: '',
      acceptTerms: false,
    },
  })

  const selectedProject = watch('projectId')
  const selectedAmount = watch('amount')
  const donationType = watch('donationType')

  const handleProjectSelect = (projectId: string) => {
    setValue('projectId', projectId)
    const project = projects.find(p => p.id === projectId)
    if (project && project.price > 0) {
      setValue('amount', project.price)
    }
  }

  const handleAmountSelect = (amount: number) => {
    setValue('amount', amount)
  }

  const onSubmit = async (data: DonationFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/stripe/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: data.amount,
          donationType: data.donationType,
          projectId: data.projectId,
          email: data.email,
        }),
      })

      const result = await response.json()

      if (result.clientSecret) {
        setClientSecret(result.clientSecret)
        setStep(3)
      }
    } catch (error) {
      console.error('Payment error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true)
    setStep(4)
  }

  if (paymentSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          Teşekkür Ederiz!
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-2">
          Bağışınız başarıyla alındı.
        </p>
        <p className="text-slate-600 dark:text-slate-400">
          Onay e-postası kısa süre içinde adresinize gönderilecektir.
        </p>
      </motion.div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-12">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors',
                step >= s
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              )}
            >
              {step > s ? <Check className="w-5 h-5" /> : s}
            </div>
            {s < 3 && (
              <div
                className={cn(
                  'w-16 md:w-24 h-1 mx-2',
                  step > s ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-700'
                )}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1: Project & Amount Selection */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Bağış Türü ve Miktar
            </h2>

            {/* Project Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Proje Seçin
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => handleProjectSelect(project.id)}
                    className={cn(
                      'p-4 rounded-xl border-2 text-left transition-all',
                      selectedProject === project.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700'
                    )}
                  >
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">
                      {project.title}
                    </p>
                    {project.price > 0 && (
                      <p className="text-xs text-primary-600 dark:text-primary-400 mt-1">
                        {formatCurrency(project.price)}
                      </p>
                    )}
                  </button>
                ))}
              </div>
              {errors.projectId && (
                <p className="text-red-500 text-sm mt-2">{errors.projectId.message}</p>
              )}
            </div>

            {/* Amount Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Bağış Miktarı
              </label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-4">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handleAmountSelect(amount)}
                    className={cn(
                      'py-3 px-4 rounded-xl border-2 font-semibold transition-all',
                      selectedAmount === amount
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary-300 dark:hover:border-primary-700'
                    )}
                  >
                    {amount} ₺
                  </button>
                ))}
              </div>
              <input
                type="number"
                placeholder="Özel miktar girin"
                {...register('amount', { valueAsNumber: true })}
                className="input-field"
              />
              {errors.amount && (
                <p className="text-red-500 text-sm mt-2">{errors.amount.message}</p>
              )}
            </div>

            {/* Donation Type */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                Bağış Türü
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setValue('donationType', 'one-time')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-center transition-all',
                    donationType === 'one-time'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                      : 'border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700'
                  )}
                >
                  <Heart className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
                  <p className="font-semibold text-slate-900 dark:text-white">Tek Seferlik</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Bir kerelik bağış yapın
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setValue('donationType', 'monthly')}
                  className={cn(
                    'p-4 rounded-xl border-2 text-center transition-all',
                    donationType === 'monthly'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                      : 'border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700'
                  )}
                >
                  <CreditCard className="w-6 h-6 mx-auto mb-2 text-primary-600 dark:text-primary-400" />
                  <p className="font-semibold text-slate-900 dark:text-white">Aylık</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Her ay otomatik bağış
                  </p>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              disabled={!selectedProject || !selectedAmount}
              className="btn-primary w-full py-4"
            >
              Devam Et
            </button>
          </motion.div>
        )}

        {/* Step 2: Personal Information */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Kişisel Bilgiler
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Ad Soyad *
                </label>
                <input
                  type="text"
                  {...register('fullName')}
                  placeholder="Adınız ve Soyadınız"
                  className="input-field"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  E-posta *
                </label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="ornek@email.com"
                  className="input-field"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Telefon (İsteğe bağlı)
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  placeholder="0 (5XX) XXX XX XX"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Mesajınız (İsteğe bağlı)
                </label>
                <textarea
                  {...register('message')}
                  rows={3}
                  placeholder="Bağışınızla ilgili bir mesaj bırakmak ister misiniz?"
                  className="input-field resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Adına Bağış (İsteğe bağlı)
                </label>
                <input
                  type="text"
                  {...register('onBehalfOf')}
                  placeholder="Bağışı kimin adına yapmak istiyorsunuz?"
                  className="input-field"
                />
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register('isAnonymous')}
                    className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-slate-700 dark:text-slate-300">
                    Anonim olarak bağış yapmak istiyorum
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register('acceptTerms')}
                    className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500 mt-0.5"
                  />
                  <span className="text-slate-700 dark:text-slate-300 text-sm">
                    <a href="/kullanim-kosullari" className="text-primary-600 dark:text-primary-400 hover:underline">
                      Kullanım koşullarını
                    </a>
                    {' '}ve{' '}
                    <a href="/gizlilik-politikasi" className="text-primary-600 dark:text-primary-400 hover:underline">
                      gizlilik politikasını
                    </a>
                    {' '}kabul ediyorum *
                  </span>
                </label>
                {errors.acceptTerms && (
                  <p className="text-red-500 text-sm">{errors.acceptTerms.message}</p>
                )}
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-secondary flex-1 py-4"
              >
                Geri
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-1 py-4"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Yükleniyor...
                  </>
                ) : (
                  <>
                    Ödemeye Geç
                    <CreditCard className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && clientSecret && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Ödeme Bilgileri
            </h2>

            {/* Order Summary */}
            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Bağış Özeti</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Proje</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {projects.find(p => p.id === selectedProject)?.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Bağış Türü</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {donationType === 'one-time' ? 'Tek Seferlik' : 'Aylık'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span className="font-semibold text-slate-900 dark:text-white">Toplam</span>
                  <span className="font-bold text-primary-600 dark:text-primary-400 text-lg">
                    {formatCurrency(selectedAmount)}
                  </span>
                </div>
              </div>
            </div>

            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <PaymentForm
                amount={selectedAmount}
                onSuccess={handlePaymentSuccess}
                onBack={() => setStep(2)}
              />
            </Elements>
          </motion.div>
        )}
      </form>
    </div>
  )
}
