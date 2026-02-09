import React from 'react';
import '../styles/App.css';

const ProductCard = ({ product, onAddToCart, inCart }) => {
  const { title, brand, price, imageUrl, tag } = product;

  return (
    <article className="product-card">
      {tag && (
        <span className={`product-card__tag product-card__tag--${tag.toLowerCase()}`}>
          {tag}
        </span>
      )}

      <div className="product-card__image-wrap">
        <img src={imageUrl}  className="product-card__image" />
      </div>

      <div className="product-card__info">
        <div>
          <h3 className="product-card__brand">{brand}</h3>
          <p className="product-card__title">{title}</p>
        </div>

        <div className="product-card__bottom">
          <span className="product-card__price">
            {price.toLocaleString('ru-RU')} ₽
          </span>
          <button
            className={`product-card__btn ${
              inCart ? 'product-card__btn--in-cart' : ''
            }`}
            onClick={() => onAddToCart(product)}
          >
            {inCart ? 'В корзине' : 'В корзину'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;