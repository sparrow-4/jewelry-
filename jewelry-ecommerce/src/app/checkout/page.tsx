'use client';

import { loadStripe } from '@stripe/stripe-js';
import { Button } from '@/components/ui/button';

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function CheckoutPage() {
  const handleClick = async () => {
    // When the customer clicks on the button, redirect them to Checkout.
    const stripe = await stripePromise;
    if (stripe) {
      const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: 'price_1Hh1Yh2eZvKYlo2CiZ4s7sXj', quantity: 1 }],
        mode: 'payment',
        successUrl: 'http://localhost:3000/success',
        cancelUrl: 'http://localhost:3000/cancel',
      });
      // If `redirectToCheckout` fails due to a browser popup blocker, display the localized error message to your customer.
      if (error) {
        console.warn('Error:', error);
      }
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <Button onClick={handleClick}>Checkout</Button>
    </div>
  );
}
