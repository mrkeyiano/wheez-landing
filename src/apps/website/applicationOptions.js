// Option labels shown on the vendor and rider application forms, mapped to the
// values the API accepts (see the request bodies of POST /v1/public/applications/*).

export const BUSINESS_TYPES = {
  'Restaurant / food spot': 'restaurant',
  'Supermarket / grocery': 'grocery',
  Pharmacy: 'pharmacy',
  Bakery: 'bakery',
  'Drinks / liquor store': 'drinks',
  Other: 'other',
};

// What each business type can sell (business.sells is free text, so labels are sent as-is).
export const BUSINESS_CATEGORIES = {
  'Restaurant / food spot': ['Nigerian', 'Grills & suya', 'Fast food', 'Pastries & small chops', 'Continental', 'Healthy', 'Drinks'],
  'Supermarket / grocery': ['Fresh produce', 'Pantry staples', 'Frozen', 'Drinks', 'Household', 'Baby care', 'Toiletries'],
  Pharmacy: ['Prescription medicines', 'OTC medicines', 'Vitamins', 'Personal care', 'Baby care', 'Medical devices'],
  Bakery: ['Bread', 'Cakes', 'Pastries', 'Small chops', 'Drinks'],
  'Drinks / liquor store': ['Soft drinks', 'Juice', 'Water', 'Wine', 'Spirits', 'Beer'],
  Other: ['Flowers', 'Gifts', 'Electronics', 'Fashion', 'Other'],
};

export const BRANCHES = { 1: '1', '2–5': '2-5', '6+': '6+' };
export const PREP_TIMES = { 'Under 15 min': '<15', '15–30 min': '15-30', '30–45 min': '30-45', '45+ min': '45+' };
export const CONTACT_ROLES = { Owner: 'owner', Manager: 'manager', Other: 'other' };
export const ORDER_CHANNELS = { 'Vendor app push notification': 'push', Email: 'email', WhatsApp: 'whatsapp' };
export const ID_TYPES = {
  NIN: 'nin',
  'International passport': 'passport',
  "Driver's licence": 'drivers_licence',
  "Voter's card": 'voters_card',
};
export const ACCOUNT_TYPES = { 'Business account': 'business', 'Personal account of owner': 'personal' };
export const PAYOUT_FREQUENCIES = { Daily: 'daily', Weekly: 'weekly' };

export const VEHICLES = { Motorbike: 'motorbike', Car: 'car', Van: 'van', Bicycle: 'bicycle' };
export const OWNERSHIP = { 'I own it': 'own', 'Hire purchase': 'hire_purchase', 'Company / fleet': 'company' };
export const EXPERIENCE = { 'New to delivery': 'new', 'Under 1 year': '<1y', '1–3 years': '1-3y', '3+ years': '3y+' };

// The contact form's "I am" chips. The API has no "other", so those go in as customer.
export const CONTACT_IAM = { Customer: 'customer', Vendor: 'vendor', Rider: 'rider', Other: 'customer' };
