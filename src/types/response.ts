interface BaseResponse {
  message: string;
  responseCode: number;
}

export interface GetSummaryResponse extends BaseResponse {
  amount: number;
  data: {
    slotId: number;
    professionalId: number;
    commissionPercentage: number;
    currency: string;
    baseAmount: number;
    weekendCharges: number;
    lateNightCharges: number;
    platformCharges: number;
    taxPercentage: number;
    taxAmount: number;
    totalAmount: number;
    intendClientSecretId: string;
    currencySymbol: string;
  };
}
