export const DEFAULT_USD_TO_IDR = 16000;

export function idrToUsd(amountIdr: number, usdToIdr = DEFAULT_USD_TO_IDR): number {
  const rate = usdToIdr > 0 ? usdToIdr : DEFAULT_USD_TO_IDR;
  return amountIdr / rate;
}

export function formatLocaleNumber(value: number, isEn: boolean): string {
  return Math.round(value).toLocaleString(isEn ? "en-US" : "id-ID");
}

export function formatMoney(
  amountIdr: number,
  isEn: boolean,
  usdToIdr = DEFAULT_USD_TO_IDR
): string {
  if (isEn) {
    const usd = idrToUsd(amountIdr, usdToIdr);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usd);
  }
  return `Rp ${Math.round(amountIdr).toLocaleString("id-ID")}`;
}

export function formatRpm(
  rpmIdr: number,
  isEn: boolean,
  usdToIdr = DEFAULT_USD_TO_IDR
): string {
  if (isEn) {
    const usd = idrToUsd(rpmIdr, usdToIdr);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(usd);
  }
  return `Rp ${Math.round(rpmIdr).toLocaleString("id-ID")}`;
}

export function formatMoneyPrecise(
  amountIdr: number,
  isEn: boolean,
  usdToIdr = DEFAULT_USD_TO_IDR
): string {
  if (isEn) {
    const usd = idrToUsd(amountIdr, usdToIdr);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(usd);
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: amountIdr < 100 && amountIdr > 0 ? 2 : 0,
  }).format(amountIdr);
}

export function idrToDisplayInput(
  amountIdr: number,
  isEn: boolean,
  usdToIdr = DEFAULT_USD_TO_IDR,
  decimals = 0
): number {
  if (!isEn) {
    return Math.round(amountIdr);
  }
  const usd = idrToUsd(amountIdr, usdToIdr);
  const factor = Math.pow(10, decimals);
  return Math.round(usd * factor) / factor;
}

export function displayInputToIdr(
  inputValue: number,
  isEn: boolean,
  usdToIdr = DEFAULT_USD_TO_IDR
): number {
  const safeVal = Number.isFinite(inputValue) ? inputValue : 0;
  if (!isEn) {
    return safeVal;
  }
  const rate = usdToIdr > 0 ? usdToIdr : DEFAULT_USD_TO_IDR;
  return Math.round(safeVal * rate);
}
