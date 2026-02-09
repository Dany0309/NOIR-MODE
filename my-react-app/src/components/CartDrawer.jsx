import React from 'react';
import '../styles/App.css';

const CartDrawer = ({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  totalPrice,
}) => {
  const tax = Math.round(totalPrice * 0.05);

  return (
    <>
      <div
        className={`nm-overlay ${isOpen ? 'nm-overlay--visible' : ''}`}
        onClick={onClose}
      />
      <aside className={`cart ${isOpen ? 'cart--open' : ''}`}>
        <div className="cart__header">
          <h2>Корзина</h2>
          <button className="cart__close" onClick={onClose}>
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart__empty">
            <div className="cart__empty-icon" />
            <h3>Ваша корзина пуста</h3>
            <p>Добавьте несколько вещей, чтобы продолжить оформление.</p>
            <button className="nm-btn nm-btn--dark" onClick={onClose}>
              ← Вернуться к товарам
            </button>
          </div>
        ) : (
          <>
            <div className="cart__items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="cart-item__img"
                  />
                  <div className="cart-item__info">
                    <p className="cart-item__title">{item.title}</p>
                    <p className="cart-item__brand">{item.brand}</p>
                    <span className="cart-item__price">
                      {item.price.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                  <button
                    className="cart-item__remove"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="cart__footer">
              <div className="cart__row">
                <span>Итого</span>
                <span className="cart__value">
                  {totalPrice.toLocaleString('ru-RU')} ₽
                </span>
              </div>
              <div className="cart__row cart__row--muted">
                <span>Налог 5%</span>
                <span className="cart__value">
                  {tax.toLocaleString('ru-RU')} ₽
                </span>
              </div>
              <button className="nm-btn nm-btn--accent nm-btn--full">
                Оформить заказ →
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;