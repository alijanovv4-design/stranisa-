import React, { useEffect } from 'react';
import { useProductStore } from '../store/useProductStore';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { 
    products, 
    loading, 
    error, 
    total, 
    currentPage, 
    sortBy, 
    fetchProducts, 
    setCurrentPage, 
    setSort 
  } = useProductStore();

  const LIMIT = 12;
  const totalPages = Math.ceil(total / LIMIT);

  // Загружаем данные при монтировании компонента
  useEffect(() => {
    fetchProducts();
  }, []);

  // Хэндлер изменения сортировки
  const handleSortChange = (e) => {
    const value = e.target.value;
    if (value === 'title') setSort('title', 'asc');
    if (value === 'price_asc') setSort('price', 'asc');
    if (value === 'price_desc') setSort('price', 'desc');
    if (value === 'stock') setSort('stock', 'desc');
  };

  // Обработка состояний загрузки и ошибки
  if (loading) return <div style={{ textAlign: 'center', fontSize: '20px', marginTop: '50px' }}>⏳ Загрузка товаров...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>❌ Ошибка: {error}</div>;

  return (
    <div>
      {/* Панель управления (Сортировка) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>Найдено товаров: {total}</div>
        
        <div>
          <label htmlFor="sort" style={{ marginRight: '10px' }}>Сортировать по:</label>
          <select 
            id="sort" 
            value={`${sortBy}${useProductStore.getState().order === 'desc' ? '_desc' : ''}`} 
            onChange={handleSortChange}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            <option value="title">Названию (А-Я)</option>
            <option value="price_asc">Цене (дешевле)</option>
            <option value="price_desc">Цене (дороже)</option>
            <option value="stock">Количеству на складе</option>
          </select>
        </div>
      </div>

      {/* Сетка товаров */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Блок пагинации */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginBottom: '50px' }}>
        <button 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          style={{ padding: '10px 20px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
        >
          ⬅️ Назад
        </button>
        
        <span>Страница {currentPage} из {totalPages || 1}</span>
        
        <button 
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          style={{ padding: '10px 20px', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
        >
          Вперед ➡️
        </button>
      </div>
    </div>
  );
};

export default HomePage;