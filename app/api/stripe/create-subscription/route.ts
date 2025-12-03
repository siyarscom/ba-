import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, email, name, projectId } = body

    if (!amount || amount < 10) {
      return NextResponse.json(
        { error: 'Minimum 10 TL bağış yapabilirsiniz' },
        { status: 400 }
      )
    }

    // Create or retrieve customer
    const customers = await stripe.customers.list({
      email,
      limit: 1,
    })

    let customer: Stripe.Customer

    if (customers.data.length > 0) {
      customer = customers.data[0]
    } else {
      customer = await stripe.customers.create({
        email,
        name,
        metadata: {
          source: 'ecirvakti_website',
        },
      })
    }

    // Create a price for this subscription amount
    const price = await stripe.prices.create({
      unit_amount: Math.round(amount * 100),
      currency: 'try',
      recurring: { interval: 'month' },
      product_data: {
        name: `Aylık Bağış - ${amount} TL`,
        metadata: {
          projectId,
        },
      },
    })

    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: price.id }],
      payment_behavior: 'default_incomplete',
      payment_settings: {
        save_default_payment_method: 'on_subscription',
      },
      expand: ['latest_invoice.payment_intent'],
      metadata: {
        projectId,
      },
    })

    const invoice = subscription.latest_invoice as Stripe.Invoice
    const paymentIntent = invoice.payment_intent as Stripe.PaymentIntent

    return NextResponse.json({
      subscriptionId: subscription.id,
      clientSecret: paymentIntent.client_secret,
    })
  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json(
      { error: 'Abonelik oluşturulurken bir hata oluştu' },
      { status: 500 }
    )
  }
}
