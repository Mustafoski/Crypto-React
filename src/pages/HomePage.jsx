import CoinCard from '../components/CoinCard';
import LimitSelector from '../components/LimitSelector';
import FilterInput from '../components/FilterInput';
import SortSelector from '../components/SortSelector';

import Spinner from '../components/Spinner';

const HomePage = ({
  coins,
  filter,
  setFilter,
  limit,
  setLimit,
  sortBy,
  setSortBy,
  loading,
  error,
}) => {
  const filteredCoins = coins
    .filter((coin) => {
      return (
        coin.name.toLowerCase().includes(filter.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(filter.toLowerCase())
      );
    })
    .slice()
    .sort((a, b) => {
      switch (sortBy) {
        case 'market_cap_desc':
          return b.market_cap - a.market_cap;
        case 'market_cap_asc':
          return a.market_cap - b.market_cap;
        case 'volume_desc':
          return b.total_volume - a.total_volume;
        case 'volume_asc':
          return a.total_volume - b.total_volume;
        case 'price_desc':
          return b.current_price - a.current_price;
        case 'price_asc':
          return a.current_price - b.current_price;
        default:
          return 0;
      }
    });
  return (
    <div className='p-4'>
      <h1 className='text-3xl font-bold mb-4'>Crypto Dash</h1>
      <div className='top-controls'>
        <FilterInput filter={filter} onFilterChange={setFilter} />
        <LimitSelector limit={limit} onLimitChange={setLimit} />
        <SortSelector sortBy={sortBy} onSortChange={setSortBy} />
      </div>
      {loading && (
        <p>
          <Spinner color='white' />
        </p>
      )}
      {error && <div className='text-red-500'>Error: {error}</div>}
      {!loading && !error && filteredCoins.length > 0 && (
        <main className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {filteredCoins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
        </main>
      )}
      {!loading && !error && filteredCoins.length === 0 && (
        <p>No coins match your filter.</p>
      )}
    </div>
  );
};

export default HomePage;
