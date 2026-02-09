import React, { useMemo, useState } from 'react';
import './styles/App.css';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import products from './data/products';

const App = () => {
  const [searchValue, setSearchValue] = useState('');
  const [cartOpened, setCartOpened] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    const query = searchValue.toLowerCase();
    return products.filter((product) =>
      `${product.title} ${product.brand} ${product.category}`
        .toLowerCase()
        .includes(query)
    );
  }, [searchValue]);

  return (
    <div className="nm-app">
      <CartDrawer
        isOpen={cartOpened}
        items={cartItems}
        onClose={() => setCartOpened(false)}
        onRemoveItem={handleRemoveFromCart}
        totalPrice={totalPrice}
      />

      <div className="nm-page">
        <Header
          totalPrice={totalPrice}
          onOpenCart={() => setCartOpened(true)}
        />

        <main className="nm-main">
          <HeroSlider />

          <section className="nm-main__top">
            <div>
              <h2 className="nm-section-title">Выбор редакции</h2>
              <p className="nm-section-subtitle">
                Курируем лучшие образы от Saint Laurent, Balenciaga, Off‑White и других брендов.
              </p>
            </div>

            <div className="nm-search">
              <span className="nm-icon nm-icon--search" />
              <input
                type="text"
                placeholder="Поиск по товарам, брендам, категориям"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              {searchValue && (
                <button
                  className="nm-search__clear"
                  onClick={() => setSearchValue('')}
                >
                  ×
                </button>
              )}
            </div>
          </section>

          <section className="nm-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                inCart={cartItems.some((item) => item.id === product.id)}
              />
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;