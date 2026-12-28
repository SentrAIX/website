// Embedded Stripe Checkout for AppAIx, next to TestAIx's checkout.mjs and made the same way, at /api/appaix-checkout:
//   GET  ?config=1            -> { publishableKey, prices }              (prices: what Stripe charges now, in cents)
//   POST { plan }             -> { clientSecret }                        (individual or team)
//   GET  ?session_id=cs_...   -> { status, customerEmail }               (the return page asks how it ended)
// After the payment AppAIx finds the subscription by the metadata set here (product = appaix, source = website), makes
// the account for the email that was paid with and emails it. TestAIx ignores product = appaix.
// From the site's environment settings on Netlify, never from this repository:
//   APPAIX_STRIPE_SECRET_KEY        Checkout Sessions: write, Products and Prices: read
//   APPAIX_STRIPE_PUBLISHABLE_KEY
//   APPAIX_PRODUCT_INDIVIDUAL, APPAIX_PRODUCT_TEAM   product ids; a plan costs its product's default price, as in AppAIx

const STRIPE = 'https://api.stripe.com/v1';
const VERSION = '2026-10-28.endive';
const { APPAIX_STRIPE_SECRET_KEY: KEY, APPAIX_STRIPE_PUBLISHABLE_KEY: PUBLIC_KEY } = process.env;
// AppAIx's own name of each plan goes into the metadata.
const PLANS = {
  individual: { product: process.env.APPAIX_PRODUCT_INDIVIDUAL, id: 'individual' },
  team: { product: process.env.APPAIX_PRODUCT_TEAM, id: 'teams' },
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function stripe(path, form) {
  const res = await fetch(`${STRIPE}${path}`, {
    method: form ? 'POST' : 'GET',
    headers: { authorization: `Bearer ${KEY}`, 'stripe-version': VERSION, ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message ?? `Stripe answered ${res.status}`);
  return data;
}

async function priceOf(plan) {
  const p = await stripe(`/products/${encodeURIComponent(PLANS[plan].product)}?expand[]=default_price`);
  const price = p.default_price;
  if (!p.active || !price?.active || !(price.unit_amount > 0) || price.recurring?.interval !== 'month') throw new Error(`product ${p.id} has no monthly default price`);
  return price;
}

export default async (req) => {
  const url = new URL(req.url);
  if (!KEY || !PUBLIC_KEY || !PLANS.individual.product || !PLANS.team.product) return json({ error: 'Checkout is not set up on this site.' }, 503);

  try {
    if (req.method === 'GET' && url.searchParams.get('config')) {
      const [individual, team] = await Promise.all(['individual', 'team'].map(priceOf));
      return json({ publishableKey: PUBLIC_KEY, prices: { individual: individual.unit_amount, team: team.unit_amount } });
    }

    if (req.method === 'GET') {
      const id = url.searchParams.get('session_id') ?? '';
      if (!/^cs_[A-Za-z0-9_]+$/.test(id)) return json({ error: 'Not a checkout session.' }, 400);
      const s = await stripe(`/checkout/sessions/${id}`);
      if (s.metadata?.product !== 'appaix') return json({ error: 'Not a checkout session.' }, 404);
      return json({ status: s.status, customerEmail: s.customer_details?.email ?? null });
    }

    if (req.method === 'POST') {
      const body = await req.json().catch(() => ({}));
      const plan = body.plan === 'team' ? 'team' : 'individual';
      const price = await priceOf(plan);
      const s = await stripe('/checkout/sessions', {
        mode: 'subscription',
        ui_mode: 'embedded_page',
        'line_items[0][price]': price.id,
        'line_items[0][quantity]': '1',
        'managed_payments[enabled]': 'true',
        'name_collection[business][enabled]': 'true',
        'name_collection[business][optional]': 'true',
        'name_collection[individual][enabled]': 'true',
        'name_collection[individual][optional]': 'false',
        'metadata[product]': 'appaix',
        'metadata[source]': 'website',
        'metadata[plan]': PLANS[plan].id,
        'subscription_data[metadata][product]': 'appaix',
        'subscription_data[metadata][source]': 'website',
        'subscription_data[metadata][plan]': PLANS[plan].id,
        // {CHECKOUT_SESSION_ID} is filled in by Stripe
        return_url: `${url.origin}/appaix/subscribe-return?plan=${plan}&session_id={CHECKOUT_SESSION_ID}`,
      });
      return json({ clientSecret: s.client_secret });
    }

    return json({ error: 'Method not allowed.' }, 405);
  } catch (e) {
    console.error('appaix-checkout:', e instanceof Error ? e.message : e);
    return json({ error: 'Checkout could not be started. Please try again, or contact us.' }, 502);
  }
};

export const config = { path: '/api/appaix-checkout' };
