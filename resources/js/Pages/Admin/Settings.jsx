import React, { useState } from 'react';
import AdminLayout from '../../Layouts/AdminLayout';

/**
 * Страница настроек административной панели
 */
export default function Settings({ settings }) {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    siteName: settings?.siteName || 'Международная конференция по медицинскому туризму',
    siteDescription: settings?.siteDescription || 'Развитие медицинского туризма в Казахстане: перспективы и возможности',
    conferenceStartDate: settings?.conferenceStartDate || '2025-10-13',
    conferenceEndDate: settings?.conferenceEndDate || '2025-10-17',
    registrationEndDate: settings?.registrationEndDate || '2025-09-30',
    earlyBirdEndDate: settings?.earlyBirdEndDate || '2025-07-31',
    emailNotifications: settings?.emailNotifications || true,
    adminEmail: settings?.adminEmail || 'admin@medtourism.kz',
    telegramBotToken: settings?.telegramBotToken || '',
    googleMapsApiKey: settings?.googleMapsApiKey || '',
    astanaVenue: settings?.astanaVenue || 'Rixos President Astana',
    almatyVenue: settings?.almatyVenue || 'The Ritz-Carlton Almaty',
    defaultLanguage: settings?.defaultLanguage || 'ru',
  });

  // Обработчик изменения полей формы
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    // В реальном приложении здесь будет запрос к серверу для сохранения настроек
    console.log('Сохранение настроек:', formData);
    // Показать уведомление об успешном сохранении
    alert('Настройки успешно сохранены');
  };

  return (
    <AdminLayout title="Настройки">
      <div className="mb-8">
        <h2 className="text-lg font-medium text-gray-900">Настройки системы</h2>
        <p className="mt-1 text-sm text-gray-500">
          Управление основными параметрами сайта и конференции
        </p>
      </div>

      {/* Вкладки настроек */}
      <div className="mb-6">
        <div className="sm:hidden">
          <label htmlFor="settings-tabs" className="sr-only">
            Выберите раздел настроек
          </label>
          <select
            id="settings-tabs"
            name="settings-tabs"
            className="block w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
          >
            <option value="general">Общие настройки</option>
            <option value="dates">Даты и сроки</option>
            <option value="notifications">Уведомления</option>
            <option value="integrations">Интеграции</option>
            <option value="locations">Места проведения</option>
          </select>
        </div>
        <div className="hidden sm:block">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('general')}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === 'general'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Общие настройки
              </button>
              <button
                onClick={() => setActiveTab('dates')}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === 'dates'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Даты и сроки
              </button>
              <button
                onClick={() => setActiveTab('notifications')}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === 'notifications'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Уведомления
              </button>
              <button
                onClick={() => setActiveTab('integrations')}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === 'integrations'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Интеграции
              </button>
              <button
                onClick={() => setActiveTab('locations')}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === 'locations'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                Места проведения
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Форма настроек */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <form onSubmit={handleSubmit}>
          {/* Общие настройки */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div>
                <label htmlFor="siteName" className="block text-sm font-medium text-gray-700">
                  Название сайта
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="siteName"
                    id="siteName"
                    value={formData.siteName}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="siteDescription" className="block text-sm font-medium text-gray-700">
                  Описание сайта
                </label>
                <div className="mt-1">
                  <textarea
                    id="siteDescription"
                    name="siteDescription"
                    rows={3}
                    value={formData.siteDescription}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  ></textarea>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Краткое описание для мета-тегов и SEO
                </p>
              </div>

              <div>
                <label htmlFor="defaultLanguage" className="block text-sm font-medium text-gray-700">
                  Язык по умолчанию
                </label>
                <div className="mt-1">
                  <select
                    id="defaultLanguage"
                    name="defaultLanguage"
                    value={formData.defaultLanguage}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="ru">Русский</option>
                    <option value="kk">Казахский</option>
                    <option value="en">Английский</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Даты и сроки */}
          {activeTab === 'dates' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                <div className="sm:col-span-3">
                  <label htmlFor="conferenceStartDate" className="block text-sm font-medium text-gray-700">
                    Дата начала конференции
                  </label>
                  <div className="mt-1">
                    <input
                      type="date"
                      name="conferenceStartDate"
                      id="conferenceStartDate"
                      value={formData.conferenceStartDate}
                      onChange={handleChange}
                      className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="conferenceEndDate" className="block text-sm font-medium text-gray-700">
                    Дата окончания конференции
                  </label>
                  <div className="mt-1">
                    <input
                      type="date"
                      name="conferenceEndDate"
                      id="conferenceEndDate"
                      value={formData.conferenceEndDate}
                      onChange={handleChange}
                      className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="registrationEndDate" className="block text-sm font-medium text-gray-700">
                    Дата окончания регистрации
                  </label>
                  <div className="mt-1">
                    <input
                      type="date"
                      name="registrationEndDate"
                      id="registrationEndDate"
                      value={formData.registrationEndDate}
                      onChange={handleChange}
                      className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label htmlFor="earlyBirdEndDate" className="block text-sm font-medium text-gray-700">
                    Дата окончания раннего бронирования
                  </label>
                  <div className="mt-1">
                    <input
                      type="date"
                      name="earlyBirdEndDate"
                      id="earlyBirdEndDate"
                      value={formData.earlyBirdEndDate}
                      onChange={handleChange}
                      className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Уведомления */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="emailNotifications"
                    name="emailNotifications"
                    type="checkbox"
                    checked={formData.emailNotifications}
                    onChange={handleChange}
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="emailNotifications" className="font-medium text-gray-700">
                    Email уведомления
                  </label>
                  <p className="text-gray-500">
                    Отправлять уведомления о новых регистрациях на email администратора
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-700">
                  Email администратора
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    name="adminEmail"
                    id="adminEmail"
                    value={formData.adminEmail}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  На этот адрес будут приходить уведомления о новых регистрациях
                </p>
              </div>
            </div>
          )}

          {/* Интеграции */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div>
                <label htmlFor="telegramBotToken" className="block text-sm font-medium text-gray-700">
                  Токен Telegram бота
                </label>
                <div className="mt-1">
                  <input
                    type="password"
                    name="telegramBotToken"
                    id="telegramBotToken"
                    value={formData.telegramBotToken}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Токен для интеграции с Telegram ботом (получите у @BotFather)
                </p>
              </div>

              <div>
                <label htmlFor="googleMapsApiKey" className="block text-sm font-medium text-gray-700">
                  API ключ Google Maps
                </label>
                <div className="mt-1">
                  <input
                    type="password"
                    name="googleMapsApiKey"
                    id="googleMapsApiKey"
                    value={formData.googleMapsApiKey}
                    onChange={handleChange}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Ключ для интеграции с Google Maps на странице контактов
                </p>
              </div>
            </div>
          )}

          {/* Места проведения */}
          {activeTab === 'locations' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-medium text-gray-900 mb-4">Астана</h3>
                <div>
                  <label htmlFor="astanaVenue" className="block text-sm font-medium text-gray-700">
                    Место проведения
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="astanaVenue"
                      id="astanaVenue"
                      value={formData.astanaVenue}
                      onChange={handleChange}
                      className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-base font-medium text-gray-900 mb-4">Алматы</h3>
                <div>
                  <label htmlFor="almatyVenue" className="block text-sm font-medium text-gray-700">
                    Место проведения
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="almatyVenue"
                      id="almatyVenue"
                      value={formData.almatyVenue}
                      onChange={handleChange}
                      className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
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
        </form>
      </div>
    </AdminLayout>
  );
}
