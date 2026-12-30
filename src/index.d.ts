/** UK VAT rates (percent). */
export declare const VAT_RATES: {
  readonly standard: 20;
  readonly reduced: 5;
  readonly zero: 0;
};

/** Price including VAT, from a net (ex-VAT) price. */
export declare function addVat(net: number, rate?: number): number;

/** Net (ex-VAT) price, from a gross (inc-VAT) price. */
export declare function removeVat(gross: number, rate?: number): number;

/** The VAT portion of a gross (inc-VAT) price. */
export declare function vatAmount(gross: number, rate?: number): number;

/**
 * UK VAT return filing/payment deadline: 1 calendar month + 7 days
 * after the period end date. Returns a Date (UTC midnight).
 */
export declare function vatDeadline(periodEnd: Date | string | number): Date;
