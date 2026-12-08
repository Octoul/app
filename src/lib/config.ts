export const config = {
  network: process.env.NEXT_PUBLIC_STELLAR_NETWORK ?? "testnet",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5173",
};
