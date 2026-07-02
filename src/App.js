import { useMemo, useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import RevenueTable from './components/RevenueTable';
import { useProductRevenue } from './hooks/useProductRevenue';

const BRANCH_URLS = ['api/branch1.json', 'api/branch2.json', 'api/branch3.json'];

const App = () => {
  const { products, error, isLoading } = useProductRevenue(BRANCH_URLS);
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return products;
    }
    return products.filter((item) => item.product.toLowerCase().includes(query));
  }, [products, search]);

  const totalRevenue = useMemo(
    () => filteredProducts.reduce((sum, item) => sum + item.revenue, 0),
    [filteredProducts]
  );

  return (
    <div className="App">
      <div className="card">
        <div className="card-header">
          <h1>Revenue Aggregator</h1>
          <span className="accent-dot" aria-hidden="true" />
        </div>

        <div className="card-body">
          <SearchBar
            id="product-search"
            label="Filter by product name"
            value={search}
            onChange={setSearch}
            placeholder="Search products..."
          />

          {error && <p className="error" role="alert">{error}</p>}

          {isLoading ? (
            <p className="loading">Loading revenue data...</p>
          ) : (
            <RevenueTable products={filteredProducts} total={totalRevenue} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
