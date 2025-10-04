import { PAYSTACK_PUBLIC_KEY, PAYSTACK_SECRET_KEY } from '@env';

export const paystackConfig = {
  publicKey: PAYSTACK_PUBLIC_KEY,
  secretKey: PAYSTACK_SECRET_KEY,
};

// Paystack service functions will be implemented here
export const paystackService = {
  // Initialize payment
  initializePayment: async (amount: number, email: string) => {
    // Implementation will be added later
    console.log('Initialize payment:', { amount, email });
  },

  // Verify payment
  verifyPayment: async (reference: string) => {
    // Implementation will be added later
    console.log('Verify payment:', reference);
  },
};
