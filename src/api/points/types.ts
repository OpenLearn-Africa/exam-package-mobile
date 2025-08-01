export interface ConvertResponseData {
  point_converted: number;
  point_value: number;
  transaction_id: string;
  pointTransaction_id: string;
}

export interface GetBreakdownResponseData {
  breakdown: Record<string, number>;
  point_value: number;
  minimum_conversion: number;
  conversation_rate: number | string;
}

export interface ConvertPointPayload {
  amount: number;
  txnPin: string;
}
