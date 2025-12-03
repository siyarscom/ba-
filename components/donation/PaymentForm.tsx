'use client'

import { useState } from 'react'
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { motion } from 'framer-motion'
import { Loader2, Lock, CreditCard, ShieldCheck } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface PaymentFormProps {
  amount: number
  onSuccess: () => void
  onBack: () => void
}

export default function PaymentForm({ amount, onSuccess, onBack }: PaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    setIsLoading(true)
    setErrorMessage(null)

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/bagis/basarili`,
      },
      redirect: 'if_required',
    })

    if (error) {
      setErrorMessage(error.message || 'Bir hata oluştu')
      setIsLoading(false)
    } else {
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Security Badge */}
      <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-6">
        <ShieldCheck className="w-5 h-5 text-green-500" />
        <span>256-bit SSL ile korunan güvenli ödeme</span>
      </div>

      {/* Stripe Payment Element */}
      <div className="mb-6">
        <PaymentElement
          options={{
            layout: 'tabs',
          }}
        />
      </div>

      {errorMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl mb-6"
        >
          {errorMessage}
        </motion.div>
      )}

      {/* Security Info */}
      <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-slate-900 dark:text-white mb-1">Güvenli Ödeme</p>
            <p className="text-slate-600 dark:text-slate-400">
              Ödeme bilgileriniz Stripe altyapısı ile güvenle işlenmektedir. Kart bilgileriniz sunucularımızda saklanmaz.
            </p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={onBack}
          disabled={isLoading}
          className="btn-secondary flex-1 py-4"
        >
          Geri
        </button>
        <button
          type="submit"
          disabled={!stripe || isLoading}
          className="btn-accent flex-1 py-4"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              İşleniyor...
            </>
          ) : (
            <>
              <CreditCard className="w-5 h-5 mr-2" />
              {formatCurrency(amount)} Öde
            </>
          )}
        </button>
      </div>

      {/* Accepted Cards */}
      <div className="mt-6 text-center">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Kabul edilen kartlar</p>
        <div className="flex justify-center gap-2">
          <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">VISA</div>
          <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">MC</div>
          <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">AMEX</div>
        </div>
      </div>
    </form>
  )
}
