import { useEffect, useState } from "react";
import axios from "axios";

const PRODUCTS_API_URL =
  import.meta.env.VITE_PRODUCTS_API_URL || "https://fakestoreapi.com/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(PRODUCTS_API_URL, {
          signal: controller.signal,
        });
        setProducts(response.data);
      } catch {
        if (!controller.signal.aborted) {
          setError("We couldn’t load products right now. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, []);

  return { products, loading, error };
}

export { PRODUCTS_API_URL };
