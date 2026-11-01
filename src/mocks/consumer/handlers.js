// Stand-ins for the customer calls the backend doesn't have yet (PENDING in
// src/lib/api/consumer.js). Everything else goes to the live API.
import { respond } from '../util';

// Areas Wheez delivers to, until the API can check an address.
const COVERAGE = ['Lekki', 'Victoria Island', 'Ikoyi', 'Ajah', 'Ikeja', 'Yaba', 'Surulere', 'Maryland'];

export async function checkCoverage(address) {
  const covered = COVERAGE.some((c) => String(address || '').includes(c));
  return respond({ covered }, 900);
}

export const joinWaitlist = (payload) => respond({ ok: true, ...payload });

// Replacements the store can offer for an unavailable item: [name, price in naira].
export const issueOptions = () =>
  respond({
    options: [
      ['Beef', 1500],
      ['Goat meat', 2500],
      ['Turkey', 2050],
    ],
  });

export const respondToIssue = (orderNo, choice) => respond({ ok: true, orderNo, ...choice }, 400);

// Transfer details for a top-up when the replacement costs more.
export const requestTopup = (orderNo, amount) =>
  respond({ acct: '9012482184', ref: String(orderNo) + '-T1', amount, secondsLeft: 600 }, 400);

export const confirmTopup = (orderNo, amount) => respond({ status: 'received', orderNo, amount }, 3000);

export const sendIssueMessage = () =>
  respond({ reply: 'Noted. Tap your choice above so we can update the order.' }, 1400);

export const cancelPaidOrder = (orderNo) => respond({ ok: true, orderNo }, 400);

export const reportProblem = (orderNo) => respond({ caseId: '#' + orderNo + '-C1', status: 'open' });
