import { loadStripe, Stripe } from '@stripe/stripe-js';
import { useState } from 'react';
import { useCurrency } from '@/components/common/CurrencyContex'
import { toast } from 'react-toastify';

interface Props {
  productId: string;
  text: string;
  slug: string;
  salePrice: number;
}

const stripePromise: Promise<Stripe | null> = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);

export default function CheckoutButton({ productId, text, slug, salePrice }: Props) {

  const [loading, setLoading] = useState(false);
  const { currencySymbol, convertPrice, currencyCode } = useCurrency();

  const handleClick = async () => {
    setLoading(true);
    const stripe = await stripePromise;

    if (!stripe) {
      console.error('Stripe failed to load.');
      return;
    }
    ;

    //response
    const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', // Ensure the server knows you're sending JSON
      },
      body: JSON.stringify({
        productId: productId, // Send the productId in the body
        slug: slug,
        currencyCode: currencyCode,
        price: convertPrice(salePrice),
      }),
    });


    if (response.status === 200) {
      const session = await response.json();
      // Redirect to Stripe Checkout
      const result = await stripe.redirectToCheckout({
          sessionId: session.id,
      });
      if (result.error) {
          console.error('Error: handle click', result.error.message);
      }
  } else {
      toast.error('Something went wrong. Please try again.');
  }
  };

  return (
    <button className="inline-flex items-center p-2.5 rounded-md bg-black-600 py-2 text-sm  font-medium text-white w-full justify-center" onClick={handleClick}>
      {text}
      {loading && <div className="ml-3 animate-spin rounded-full h-5 w-5 border-b-2 border-white" />}
    </button>
  );
}
