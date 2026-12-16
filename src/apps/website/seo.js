// Search titles and descriptions for every page of the marketing site: the one source for
// both the HTML baked at build (scripts/pages-postbuild.mjs) and the in-app navigation
// (logic.js keeps <title>, description, social tags and canonical in step).
// Titles: what people search first, brand last, under ~60 characters.
// Descriptions: ~150 characters, plain claims the site makes elsewhere.
export const SITE = 'https://wheez.co';

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'Cheaper Food, Grocery & Pharmacy Delivery in Lagos | Wheez',
    desc: 'Order food, groceries and pharmacy essentials in Lagos from the places you already use, for less. Same cart, same restaurant, fees included.',
  },
  how: {
    path: '/how-it-works/',
    title: 'How Wheez Works: Pay Less for the Same Order in Lagos',
    desc: 'Bring the cart you built on another app, see the full price with fees up front, pay securely and track your rider live across Lagos.',
  },
  sell: {
    path: '/sell/',
    title: 'Sell on Wheez: Restaurants, Stores & Pharmacies in Lagos',
    desc: 'List your restaurant, supermarket or pharmacy on Wheez and take orders from customers across Lagos. See how selling on Wheez works.',
  },
  apply: {
    path: '/sell/apply/',
    title: 'Apply to Sell on Wheez | Lagos Restaurants & Stores',
    desc: 'Apply to sell your food, groceries or pharmacy products on Wheez in Lagos. It takes about 10 minutes, and you can save and finish later.',
  },
  riders: {
    path: '/riders/',
    title: 'Delivery Rider Jobs in Lagos | Ride with Wheez',
    desc: 'Deliver food, grocery and pharmacy orders across Lagos with Wheez. See how riding with Wheez works and apply.',
  },
  rideApply: {
    path: '/riders/apply/',
    title: 'Apply to Ride with Wheez | Delivery Rider Jobs in Lagos',
    desc: 'Apply to become a Wheez delivery rider in Lagos and deliver food, grocery and pharmacy orders.',
  },
  status: {
    path: '/status/',
    title: 'Check Your Application Status | Wheez',
    desc: 'Check the status of your Wheez vendor or rider application.',
    noindex: true,
  },
  about: {
    path: '/about/',
    title: 'About Wheez | Food, Grocery & Pharmacy Delivery in Lagos',
    desc: 'Wheez is an independent food, grocery and pharmacy ordering service in Lagos, by Sendrail Technologies Ltd. Same cart, smaller bill.',
  },
  faq: {
    path: '/faq/',
    title: 'Wheez FAQ: Ordering, Fees, Refunds & Delivery in Lagos',
    desc: 'Answers to common questions about ordering on Wheez in Lagos: prices and fees, payments, refunds, delivery, selling and riding.',
  },
  contact: {
    path: '/contact/',
    title: 'Contact Wheez | Customer, Vendor & Rider Support in Lagos',
    desc: 'Get in touch with the Wheez team in Lagos about an order, selling on Wheez or riding with us.',
  },
};

// Legal pages, by the name the site shows and its URL slug.
export const LEGAL_SEO = {
  'Terms of Service': { slug: 'terms', title: 'Terms of Service | Wheez', desc: 'The terms that apply when you order, sell or ride with Wheez in Lagos.' },
  'Privacy Policy': { slug: 'privacy', title: 'Privacy Policy | Wheez', desc: 'How Wheez collects, uses and protects your personal data.' },
  'Refund Policy': { slug: 'refunds', title: 'Refund Policy | Wheez', desc: 'When and how Wheez refunds an order, and how to ask for a refund.' },
  'Vendor Terms': { slug: 'vendor-terms', title: 'Vendor Terms | Wheez', desc: 'The terms for restaurants, stores and pharmacies that sell on Wheez.' },
  'Rider Terms': { slug: 'rider-terms', title: 'Rider Terms | Wheez', desc: 'The terms for riders who deliver Wheez orders in Lagos.' },
};

export const WAITLIST_SEO = {
  path: '/waitlist/',
  title: 'Join the Wheez Waitlist | Cheaper Food Delivery in Lagos',
  desc: 'Get early access to Wheez: food, groceries and pharmacy in Lagos from the places you already order from, for less. Join the waitlist.',
};
