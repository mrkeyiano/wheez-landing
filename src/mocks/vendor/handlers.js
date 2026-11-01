// Stand-ins for vendor calls the backend doesn't have yet (the `pending` list in
// src/lib/api/vendor.js). Everything else goes to the live API.
import { respond } from '../util';

const ok = (extra = {}) => respond({ ok: true, ...extra });

// The login code already identifies the staff member: keep the current token.
export const selectStaff = () => respond(null, 0);
export const logout = () => ok();

// Orders
export const extendPrep = () => ok();
export const handOver = () => ok();
export const reportRider = () => ok();
export const approvePrescription = () => ok();
export const reportItemIssue = () => ok();
export const sendOrderMessage = () => ok();

// Money
export const setPayoutSchedule = () => ok();
export const disputeDeduction = () => ok();

// Inbox: nothing until the backend sends notifications.
export const getInbox = () => respond({ items: [], unread: 0 }, 0);
export const markInboxRead = () => ok();

// Support chat: the design's greeting and canned agent replies.
export const getSupportThread = () => respond({ items: [{ me: false, text: 'Hi. How can we help today?' }] }, 0);
export async function sendSupportMessage(text) {
  const update = /update my store/i.test(text);
  const reply = update
    ? "Sure. Send the new photos here and we'll update within a day."
    : 'Thanks. An agent is looking at this now.';
  return respond({ reply: { me: false, text: reply } }, update ? 1000 : 1100);
}
