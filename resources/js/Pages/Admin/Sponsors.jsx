import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

/**
 * Страница управления спонсорами конференции
 */
export default function Sponsors({ sponsors }) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Категории спонсоров
  const sponsorCategories = [
    { id: 'general', name: 'Генеральный спонсор' },
    { id: 'gold', name: 'Золотой спонсор' },
    { id: 'silver', name: 'Серебряный спонсор' },
    { id: 'bronze', name: 'Бронзовый спонсор' },
    { id: 'partner', name: 'Партнер' },
    { id: 'info', name: 'Информационный партнер' }
  ];
  
  // Обработчик поиска
  const handleSearch = (e) => {
    e.preventDefault();
    // В реальном приложении здесь будет запрос к серверу
    console.log('Поиск:', searchQuery);
  };

  return (
    <AdminLayout title="Управление спонсорами">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">Спонсоры конференции</h2>
            <p className="mt-1 text-sm text-gray-500">
              Управление спонсорами и партнерами конференции
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              href="/admin/sponsors/create"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg
                className="-ml-1 mr-2 h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Добавить спонсора
            </Link>
          </div>
        </div>
      </div>

      {/* Поиск */}
      <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
        <form onSubmit={handleSearch}>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-grow">
              <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                Поиск спонсоров
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="search"
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Название компании, категория..."
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg
                  className="-ml-1 mr-2 h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                Поиск
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Список спонсоров по категориям */}
      {sponsorCategories.map((category) => (
        <div key={category.id} className="mb-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">{category.name}</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors && 
             sponsors.filter(sponsor => sponsor.category === category.id).length > 0 ? (
              sponsors
                .filter(sponsor => sponsor.category === category.id)
                .map((sponsor) => (
                  <div key={sponsor.id} className="bg-white overflow-hidden shadow-sm rounded-lg">
                    <div className="p-6">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-16 w-16">
                          {sponsor.logo ? (
                            <img
                              className="h-16 w-16 object-contain"
                              src={sponsor.logo}
                              alt={sponsor.name}
                            />
                          ) : (
                            <div className="h-16 w-16 bg-gray-200 flex items-center justify-center text-gray-500">
                              <svg
                                className="h-8 w-8"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium text-gray-900">{sponsor.name}</h4>
                          <p className="text-sm text-gray-500">{sponsor.website}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-gray-900">Контактное лицо:</h5>
                        <p className="mt-1 text-sm text-gray-600">{sponsor.contactPerson}</p>
                        <p className="text-sm text-gray-600">{sponsor.email}</p>
                        <p className="text-sm text-gray-600">{sponsor.phone}</p>
                      </div>
                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-gray-900">Статус оплаты:</h5>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            sponsor.paymentStatus === 'paid'
                              ? 'bg-green-100 text-green-800'
                              : sponsor.paymentStatus === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {sponsor.paymentStatus === 'paid'
                            ? 'Оплачено'
                            : sponsor.paymentStatus === 'pending'
                            ? 'Ожидает оплаты'
                            : 'Не оплачено'}
                        </span>
                      </div>
                      <div className="mt-4 flex justify-end space-x-3">
                        <Link
                          href={`/admin/sponsors/${sponsor.id}/edit`}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          Редактировать
                        </Link>
                        <button
                          type="button"
                          className="inline-flex items-center px-3 py-1.5 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                          onClick={() => {
                            if (confirm('Вы уверены, что хотите удалить этого спонсора?')) {
                              // Здесь будет логика удаления
                              console.log('Удаление спонсора:', sponsor.id);
                            }
                          }}
                        >
                          Удалить
                        </button>
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <div className="col-span-full bg-white shadow-sm rounded-lg p-6 text-center text-gray-500">
                Спонсоры в категории "{category.name}" не найдены
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Форма добавления спонсора (скрыта по умолчанию) */}
      <div className="hidden mt-8 bg-white shadow-sm rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Добавить нового спонсора</h3>
        <form>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-4">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Название компании
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                Категория спонсора
              </label>
              <div className="mt-1">
                <select
                  id="category"
                  name="category"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                >
                  {sponsorCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="website" className="block text-sm font-medium text-gray-700">
                Веб-сайт
              </label>
              <div className="mt-1">
                <input
                  type="url"
                  name="website"
                  id="website"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="logo" className="block text-sm font-medium text-gray-700">
                Логотип
              </label>
              <div className="mt-1 flex items-center">
                <span className="h-12 w-12 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
                  <svg
                    className="h-6 w-6 text-gray-300"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </span>
                <input
                  type="file"
                  name="logo"
                  id="logo"
                  accept="image/*"
                  className="ml-5 bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Рекомендуемый размер: 300x300 пикселей, формат PNG или SVG с прозрачным фоном
              </p>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700">
                Контактное лицо
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="contactPerson"
                  id="contactPerson"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                Должность
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="position"
                  id="position"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="mt-1">
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Телефон
              </label>
              <div className="mt-1">
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
              </div>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Описание компании
              </label>
              <div className="mt-1">
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                ></textarea>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Краткое описание компании для размещения на сайте
              </p>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="paymentStatus" className="block text-sm font-medium text-gray-700">
                Статус оплаты
              </label>
              <div className="mt-1">
                <select
                  id="paymentStatus"
                  name="paymentStatus"
                  className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                >
                  <option value="paid">Оплачено</option>
                  <option value="pending">Ожидает оплаты</option>
                  <option value="unpaid">Не оплачено</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-6 flex justify-end">
              <button
                type="button"
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-3"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Сохранить
              </button>
            </div>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
