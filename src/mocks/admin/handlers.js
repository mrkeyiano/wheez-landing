// Answers for admin calls the backend has no endpoint for yet (PENDING in
// src/lib/api/admin.js). The dashboard updates optimistically; these acknowledge.
import { respond } from '../util';

const ok = (extra = {}) => respond({ ok: true, ...extra }, 250);

export const applyIssueFallback = () => ok();
export const settleDispute = () => ok();
export const reopenStore = () => ok();
export const renewStoreDocument = () => ok();
export const remindStoreDocument = () => ok();
export const retryStorePayout = () => ok({ status: 'Paid' });
export const resendApplicationLogin = () => ok();
export const reconnectPartner = () => ok({ status: 'Connected' });
export const testWebhook = () => ok({ latencyMs: 182 });
export const rotateKeys = () => ok();
