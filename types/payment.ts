export interface PaymentGatewayRequest {
  order_id: string;
  amount: number;
  response_url: string;
  customer_details: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  };
  billing_address: {
    address: string;
    street: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  };
  currency: string;
  transaction_note: string;
  product_name: string;
  latitude?: string;
  longitude?: string;
  udf1?: string;
  udf2?: string;
  udf3?: string;
  cart_items?: Array<{
    sku: string;
    reward_id: string;
    offer_id: string;
    product_name: string;
    brand: string;
    image: string;
    amount: string;
    quantity: number;
    denomination_type: string;
    denomination_min: string;
    denomination_max: string;
    customer_discounts: string;
  }>;
}

export interface PaymentGatewayResponse {
  status: number;
  message: string;
  data: {
    response_code: number;
    subStatus: string;
    customer_details: {
      first_name: string;
      last_name: string;
      email: string;
      phone: string;
    };
    billing_address: {
      address: string;
      street: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    };
    currency: string;
    transaction_note: string;
    product_name: string;
    udf1: string | null;
    udf2: string | null;
    udf3: string | null;
    order_id: string;
    amount: number;
    transaction_id: string;
    response_url: string;
    timestamp: string;
    link_expired_at: string;
    redirect_url: string;
  };
}

export interface PaymentVerificationRequest {
  order_id: string;
}

export interface PaymentVerificationResponse {
  status: number;
  message: string;
  data: {
    response_code: number;
    ref_id: string;
    subStatus: string;
    txn_message: string;
    transaction_id: string;
    utr: string;
    amount: number;
    customer_details: {
      first_name: string;
      last_name: string;
      email: string;
      phone: string;
    };
    billing_address: {
      address: string;
      street: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    };
    currency: string;
    payment_mode: string;
    card_type: string | null;
    card_no: string | null;
    transaction_note: string;
    product_name: string;
    udf1: string | null;
    udf2: string | null;
    udf3: string | null;
  };
}

export interface OrderDetails {
  order_id: string;
  reference_no: string;
  amount: number;
  currency: string;
  customer: {
    name: string;
    contact: string;
    email: string;
  };
  items: Array<{
    reward_id: string;
    denomination: number;
    quantity: number;
    brand: string;
    product_name: string;
    image: string;
  }>;
  cart_items?: Array<{
    sku: string;
    reward_id: string;
    offer_id: string;
    product_name: string;
    brand: string;
    image: string;
    amount: string;
    quantity: number;
    denomination_type: string;
    denomination_min: string;
    denomination_max: string;
    customer_discounts: string;
  }>;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'payment_verified';
  created_at: string;
  payment_id?: string;
}

export interface PaymentCallbackData {
  CUSTOMER?: string;
  CUSTOMERPHONE?: string;
  CUSTOMEREMAIL?: string;
  TRANSACTIONTIME?: string;
  ORDER_ID?: string;
  APTRANSACTIONID?: string;
  AMOUNT?: string;
  MODE?: string;
  STATUS?: string;
}
