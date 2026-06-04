import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { id, title, description, thumbnail, price, stock, discountPercentage } = product;

  // Расчет цены со скидкой (округляем до 2 знаков после запятой)
  const discountedPrice = (price * (1 - discountPercentage / 100)).toFixed(2);

  return (
    <div 
      onClick={() => navigate(`/product/${id}`)}
      style={{
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'between',
        backgroundColor: '#fff'
      }}
      className="product-card"
    >
      <img 
        src={thumbnail} 
        alt={title} 
        style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '12px' }}
      />
      
      <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#333' }}>{title}</h3>
      
      <p style={{ 
        fontSize: '14px', 
        color: '#666', 
        flexGrow: 1, 
        display: '-webkit-box', 
        WebkitLineClamp: 2, 
        WebkitBoxOrient: 'vertical', 
        overflow: 'hidden' 
      }}>
        {description}
      </p>

      <div style={{ marginTop: '15px' }}>
        {/* Блок цен */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#e53935' }}>
            ${discountedPrice}
          </span>
          <span style={{ fontSize: '14px', textDecoration: 'line-through', color: '#999' }}>
            ${price}
          </span>
          <span style={{ fontSize: '12px', color: '#fff', backgroundColor: '#e53935', padding: '2px 6px', borderRadius: '4px' }}>
            -{discountPercentage}%
          </span>
        </div>

        {/* Склад */}
        <div style={{ fontSize: '13px', color: stock > 0 ? '#2e7d32' : '#c62828' }}>
          {stock > 0 ? `В наличии: ${stock} шт.` : 'Нет в наличии'}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;