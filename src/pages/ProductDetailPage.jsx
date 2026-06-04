import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';

// Импортируем Swiper React компоненты и стили
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination as SwiperPagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ProductDetailPage = () => {
  const { id } = useParams(); // Получаем динамический ID из URL
  const navigate = useNavigate();
  
  const { 
    currentProduct, 
    loading, 
    error, 
    fetchProductById 
  } = useProductStore();

  // Загружаем данные конкретного товара при изменении ID
  useEffect(() => {
    fetchProductById(id);
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', fontSize: '20px', marginTop: '50px' }}>⏳ Загрузка информации о товаре...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>❌ Ошибка: {error}</div>;
  if (!currentProduct) return null;

  // Повторяем расчет цены со скидкой
  const discountedPrice = (currentProduct.price * (1 - currentProduct.discountPercentage / 100)).toFixed(2);

  return (
    <div style={{ padding: '20px 0' }}>
      {/* Кнопка назад */}
      <button 
        onClick={() => navigate('/')} 
        style={{
          padding: '10px 20px',
          backgroundColor: '#f0f0f0',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '30px',
          fontSize: '16px'
        }}
      >
        ⬅️ Назад к каталогу
      </button>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Левая колонка: Слайдер картинок */}
        <div style={{ flex: '1 1 450px', maxWidth: '500px', minWidth: '300px' }}>
          {currentProduct.images && currentProduct.images.length > 0 ? (
            <Swiper
              modules={[Navigation, SwiperPagination]}
              spaceBetween={10}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              style={{
                width: '100%',
                height: '400px',
                backgroundColor: '#f9f9f9',
                borderRadius: '8px',
                overflow: 'hidden'
              }}
            >
              {currentProduct.images.map((imgUrl, index) => (
                <SwiperSlide key={index} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <img 
                    src={imgUrl} 
                    alt={`${currentProduct.title} - ${index + 1}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <p>Изображения отсутствуют</p>
          )}
        </div>

        {/* Правая колонка: Информация */}
        <div style={{ flex: '2 1 400px' }}>
          <h2 style={{ fontSize: '32px', margin: '0 0 10px 0', color: '#333' }}>{currentProduct.title}</h2>
          <p style={{ color: '#777', fontSize: '14px', marginBottom: '20px' }}>Категория: {currentProduct.category} | Бренд: {currentProduct.brand || 'Низвестен'}</p>
          
          <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#444', marginBottom: '30px' }}>
            {currentProduct.description}
          </p>

          {/* Прайс-бокс */}
          <div style={{ 
            backgroundColor: '#f5f5f5', 
            padding: '20px', 
            borderRadius: '8px', 
            display: 'inline-block',
            minWidth: '250px' 
          }}>
            <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Цена со скидкой:</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '15px' }}>
              <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#e53935' }}>
                ${discountedPrice}
              </span>
              <span style={{ fontSize: '18px', textDecoration: 'line-through', color: '#999' }}>
                ${currentProduct.price}
              </span>
            </div>

            <div style={{ 
              fontSize: '12px', 
              color: '#fff', 
              backgroundColor: '#e53935', 
              padding: '4px 8px', 
              borderRadius: '4px',
              display: 'inline-block',
              marginBottom: '15px'
            }}>
              Экономия {currentProduct.discountPercentage}%
            </div>

            <div style={{ 
              fontSize: '15px', 
              fontWeight: '500', 
              color: currentProduct.stock > 0 ? '#2e7d32' : '#c62828' 
            }}>
              {currentProduct.stock > 0 ? ` На складе: ${currentProduct.stock} шт.` : '❌ Нет в наличии'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;