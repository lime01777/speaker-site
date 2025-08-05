import React from 'react';

/**
 * Компонент для отображения счетчика зарегистрированных участников
 * @param {Object} props - Свойства компонента
 * @param {number} props.total - Общее количество участников
 * @param {Object} props.categories - Объект с категориями участников и их количеством
 */
export default function ParticipantsCounter({ total, categories }) {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-center mb-6">Зарегистрированные участники</h2>
      
      {/* Общее количество участников */}
      <div className="flex justify-center mb-6">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-5xl font-bold text-blue-600">{total}</div>
          <div className="text-gray-600 mt-2">Всего участников</div>
        </div>
      </div>
      
      {/* Категории участников */}
      {categories && Object.keys(categories).length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {Object.entries(categories).map(([key, value]) => (
            <div key={key} className="bg-white rounded-lg shadow p-4 text-center">
              <div className="text-3xl font-bold text-blue-600">{value}</div>
              <div className="text-gray-600 mt-2">{getCategoryName(key)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Получает название категории на основе ключа
 * @param {string} key - Ключ категории
 * @returns {string} - Название категории
 */
function getCategoryName(key) {
  const categories = {
    'foreign': 'Иностранных делегатов',
    'local': 'Специалистов из РК',
    'organizations': 'Медорганизаций',
    'online': 'Онлайн участников',
    'offline': 'Офлайн участников',
    'astana': 'Участников в Астане',
    'almaty': 'Участников в Алматы'
  };
  
  return categories[key] || key;
}
