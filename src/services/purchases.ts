import { PRICES } from '../constants';
import { useAppStore } from '../store/useAppStore';

export type PlanId = typeof PRICES.monthly.id | typeof PRICES.yearly.id;

export interface PurchaseResult {
  ok: boolean;
  cancelled?: boolean;
  error?: string;
}

/**
 * The only thing screens know about billing. To ship for real, write a
 * RevenueCat implementation of this interface (Purchases.purchasePackage,
 * restorePurchases, getCustomerInfo) and swap it in at the bottom of this file.
 */
export interface PurchasesService {
  isPro(): Promise<boolean>;
  purchase(plan: PlanId): Promise<PurchaseResult>;
  restore(): Promise<PurchaseResult>;
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Local mock: succeeds after a short delay and flips the persisted `isPro` flag. */
export const mockPurchases: PurchasesService = {
  async isPro() {
    return useAppStore.getState().isPro;
  },
  async purchase() {
    await wait(700);
    useAppStore.getState().setPro(true);
    return { ok: true };
  },
  async restore() {
    await wait(500);
    const pro = useAppStore.getState().isPro;
    return pro ? { ok: true } : { ok: false, error: 'No purchases to restore on this device.' };
  },
};

export const purchases: PurchasesService = mockPurchases;
