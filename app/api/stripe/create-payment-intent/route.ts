import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, donationType, projectId, email } = body

    if (!amount || amount < 10) {
      return NextResponse.json(
        { error: 'Minimum 10 TL bağış yapabilirsiniz' },
        { status: 400 }
      )
    }

    // Convert TRY to kuruş (cents equivalent)
    const amountInKurus = Math.round(amount * 100)

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInKurus,
      currency: 'try',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        projectId,
        donationType,
        email,
      },
      receipt_email: email,
      description: `Ecir Vakti Bağışı - ${donationType === 'monthly' ? 'Aylık' : 'Tek Seferlik'}`,
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    console.error('Stripe error:', error)
    return NextResponse.json(
      { error: 'Ödeme oluşturulurken bir hata oluştu' },
      { status: 500 }
    )
  }
}
