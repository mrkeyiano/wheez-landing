import { respond } from '../util';

// Stand-ins for website calls the backend has no endpoint for yet
// (the `pending` list in src/lib/api/website.js).

export async function sendResumeLink() {
  return respond({ sent: true }, 400);
}

export async function subscribeNewsletter() {
  return respond({ subscribed: true }, 400);
}
