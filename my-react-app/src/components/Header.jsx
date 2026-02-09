import React from 'react';
import '../styles/App.css';

const Header = ({ totalPrice, onOpenCart }) => {
  return (
    <header className="nm-header">
      <div className="nm-header__left">
        <div className="nm-logo">
          <span className="nm-logo__mark">NM</span>
        </div>
        <div>
          <h1 className="nm-logo__title">NOIR MODE</h1>
          <p className="nm-logo__subtitle">Curated luxury fashion store</p>
        </div>
      </div>

      <nav className="nm-header__nav">
        <button className="nm-header__link">Женщины</button>
        <button className="nm-header__link">Мужчины</button>
        <button className="nm-header__link">Новинки</button>
        <button className="nm-header__link">Sale</button>
      </nav>

      <div className="nm-header__right">
        <button className="nm-header__cart" onClick={onOpenCart}>
          <span className="nm-icon nm-icon--bag" />
          <span className="nm-header__cart-text">
            {totalPrice.toLocaleString('ru-RU')} ₽
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;