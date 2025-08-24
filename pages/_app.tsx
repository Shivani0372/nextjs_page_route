import type { AppProps } from "next/app";
import "bootstrap/dist/css/bootstrap.min.css";
import { CartProvider } from "../context/cartContext"; 

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <main className="container my-4">
        <Component {...pageProps} />
      </main>
    </CartProvider>
  );
}
