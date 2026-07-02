import { useEffect, useMemo, useState } from 'react';

export const useProductRevenue = (urls) => {
  const [sales, setSales] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    Promise.all(urls.map((url) => fetch(url).then((response) => response.json())))
      .then((branches) => {
        if (!cancelled) {
          setSales(branches.flat());
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Failed to load revenue data.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [urls]);

  const products = useMemo(() => {
    const totals = new Map();
    for (const sale of sales) {
      totals.set(sale.product, (totals.get(sale.product) || 0) + sale.revenue);
    }
    return Array.from(totals, ([product, revenue]) => ({ product, revenue })).sort((a, b) =>
      a.product.localeCompare(b.product)
    );
  }, [sales]);

  return { products, error, isLoading };
};
