import bootstrapData from './bootstrap.json';
import applications from './applications.json';
import { delay, fail, respond, mockToken } from '../util';

// Mock answers for src/lib/api/website.js. Timings and results match the design.

const local = (phone) =>
  String(phone || '')
    .replace(/\D/g, '')
    .replace(/^234/, '')
    .replace(/^0/, '');
const created = new Map(); // applications submitted in this browser session -> status

export function bootstrap() {
  return respond(bootstrapData, 0);
}

export async function requestPhoneOtp({ phone }) {
  if (applications.appliedPhones.includes(local(phone))) {
    return fail("Looks like you've already applied with this number. Check your status.", {
      status: 409,
      code: 'already_applied',
      ms: 300,
    });
  }
  return respond({ challengeId: mockToken('challenge'), resendInSec: 60 }, 300);
}

export async function verifyPhoneOtp({ code }) {
  if (!/^\d{6}$/.test(code) || code === '000000') {
    return fail("That code isn't right. Check the SMS and try again.", {
      status: 422,
      code: 'invalid_code',
      ms: 400,
    });
  }
  return respond({ verified: true, verificationToken: mockToken('phone') }, 400);
}

export async function resolveBankAccount({ accountNumber, nameHint }) {
  await delay(1100);
  if (String(accountNumber).startsWith('000')) {
    return fail('Account not found. Check the number and bank.', {
      status: 404,
      code: 'account_not_found',
      ms: 0,
    });
  }
  // The real API returns the name on the account; the mock echoes the applicant's name.
  return { accountName: nameHint || 'ACCOUNT HOLDER' };
}

export async function submitVendorApplication(payload, { simulateNetworkFailure } = {}) {
  await delay(1400);
  if (simulateNetworkFailure)
    return fail('Network error. Check your connection and try again.', { code: 'network', ms: 0 });
  const cac = String(payload.data?.documents?.cacNo || '');
  if (applications.appliedCacNumbers.some((n) => cac.includes(n))) {
    return fail('An application already exists for this business.', {
      status: 409,
      code: 'duplicate',
      ms: 0,
    });
  }
  const applicationId = 'WZV-' + (480000 + Math.floor(Math.random() * 99999));
  created.set(applicationId, 'review');
  return { applicationId, status: 'review' };
}

export async function sendResumeLink() {
  return respond({ sent: true }, 400);
}

export async function submitRiderApplication() {
  await delay(1300);
  const applicationId = 'WZR-' + (210000 + Math.floor(Math.random() * 89999));
  created.set(applicationId, 'review');
  return { applicationId, status: 'review' };
}

export async function requestStatusOtp() {
  return respond({ challengeId: mockToken('challenge') }, 300);
}

export async function verifyStatusOtp({ query, code }) {
  if (!/^\d{6}$/.test(code) || code === '000000') {
    return fail("That code isn't right. Check the SMS and try again.", {
      status: 422,
      code: 'invalid_code',
      ms: 400,
    });
  }
  const q = String(query).trim().toUpperCase();
  const status =
    applications.statuses[q] ||
    created.get(q) ||
    (/^\d{10,11}$/.test(q) || /^WZV-\d{6}$/.test(q) ? 'review' : 'none');
  const applicationId = /^WZ[VR]-\d{6}$/.test(q) ? q : status === 'none' ? null : 'WZV-482913';
  return respond({ status, applicationId, statusToken: mockToken('applicant') }, 400);
}

export async function reuploadDocument() {
  return respond({ status: 'review' }, 600);
}

export async function sendContactMessage() {
  return respond({ received: true }, 500);
}

export async function subscribeNewsletter() {
  return respond({ subscribed: true }, 400);
}
