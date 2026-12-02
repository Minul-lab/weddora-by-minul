import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '@/lib/stripe';
import { getServerSession } from '@/lib/core/getsession';



export async function POST() {
    const Vendorsession = await getServerSession()
  try {
    if (!Vendorsession?.user || (Vendorsession.user.accountType || Vendorsession.user.role) !== "vendor") {
      return NextResponse.json({ error: "Only vendors can upgrade their plan." }, { status: 403 })
    }

    const priceId = process.env.STRIPE_PREMIUM_PRICE_ID
    if (!priceId) {
      return NextResponse.json({ error: "The Premium plan is not configured." }, { status: 500 })
    }

    const headersList = await headers()
    const origin = headersList.get('origin') || process.env.BETTER_AUTH_URL || "http://localhost:3000"
    const price = await stripe.prices.retrieve(priceId)
    const checkoutMode = price.recurring ? "subscription" : "payment"

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: process.env.STRIPE_PREMIUM_PRICE_ID,
          quantity: 1,
        },
      ],
      mode: checkoutMode,
      customer_email: Vendorsession.user.email,
      metadata:{
        userId: Vendorsession.user.id
      },
      ...(price.recurring
        ? { subscription_data: { metadata: { userId: Vendorsession.user.id } } }
        : {}),
      
      success_url: `${origin}/dashboard/vendor/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: 'weddora__001',
    });
    return NextResponse.redirect(session.url as string, 303)
  } catch (err: unknown) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Something went wrong",
      },
      {
        status:
          typeof err === "object" &&
          err !== null &&
          "statusCode" in err &&
          typeof err.statusCode === "number"
            ? err.statusCode
            : 500,
      }
    );
    }}
