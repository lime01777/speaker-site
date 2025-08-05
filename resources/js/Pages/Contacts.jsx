import React from 'react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Страница контактов
 */
export default function Contacts() {
  return (
    <MainLayout title="Контакты">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Контакты</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Контактная информация */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Организационный комитет</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Адрес</h3>
                <p className="text-gray-700 mt-1">
                  010000, Республика Казахстан, г. Астана, ул. Иманова, 13
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900">Телефоны</h3>
                <p className="text-gray-700 mt-1">
                  +7 (7172) 12-34-56<br />
                  +7 (7172) 12-34-57
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900">Email</h3>
                <p className="text-gray-700 mt-1">
                  <a href="mailto:conference@nncrz.kz" className="text-blue-600 hover:underline">conference@nncrz.kz</a><br />
                  <a href="mailto:info@nncrz.kz" className="text-blue-600 hover:underline">info@nncrz.kz</a>
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900">Telegram</h3>
                <p className="text-gray-700 mt-1">
                  <a href="https://t.me/medtourism_kz_bot" className="text-blue-600 hover:underline">@medtourism_kz_bot</a>
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900">Рабочие часы</h3>
                <p className="text-gray-700 mt-1">
                  Понедельник - Пятница: 9:00 - 18:00<br />
                  Суббота, Воскресенье: выходные
                </p>
              </div>
            </div>
            
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Контактные лица</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">По вопросам регистрации</h3>
                  <p className="text-gray-700 mt-1">
                    Айгуль Сериковна<br />
                    <a href="mailto:registration@nncrz.kz" className="text-blue-600 hover:underline">registration@nncrz.kz</a><br />
                    +7 (701) 123-45-67
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900">По вопросам спонсорства</h3>
                  <p className="text-gray-700 mt-1">
                    Марат Кенесович<br />
                    <a href="mailto:sponsorship@nncrz.kz" className="text-blue-600 hover:underline">sponsorship@nncrz.kz</a><br />
                    +7 (701) 234-56-78
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900">По вопросам программы</h3>
                  <p className="text-gray-700 mt-1">
                    Елена Викторовна<br />
                    <a href="mailto:program@nncrz.kz" className="text-blue-600 hover:underline">program@nncrz.kz</a><br />
                    +7 (701) 345-67-89
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Форма обратной связи */}
          <div className="bg-white shadow-sm rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Форма обратной связи</h2>
            
            <form>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Имя и фамилия *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                    Тема *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    required
                  >
                    <option value="">Выберите тему</option>
                    <option value="registration">Регистрация</option>
                    <option value="program">Программа</option>
                    <option value="sponsorship">Спонсорство</option>
                    <option value="accommodation">Проживание</option>
                    <option value="other">Другое</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    Сообщение *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    required
                  ></textarea>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="privacy"
                      name="privacy"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="privacy" className="font-medium text-gray-700">
                      Я согласен на обработку персональных данных *
                    </label>
                  </div>
                </div>
                
                <div>
                  <button
                    type="submit"
                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Отправить
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
        
        {/* Карта */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Как нас найти</h2>
          
          <div className="bg-white shadow-sm rounded-lg overflow-hidden">
            <div className="aspect-w-16 aspect-h-9">
              {/* Здесь будет Google Maps */}
              <div className="w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500">
                Здесь будет интегрирована карта Google Maps
              </div>
            </div>
          </div>
        </div>
        
        {/* Места проведения */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Места проведения конференции</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white shadow-sm rounded-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                  Фото Президентского центра РК
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900">Астана (13-15 октября 2025)</h3>
                <p className="text-gray-700 mt-2">
                  Президентский центр РК<br />
                  Адрес: г. Астана, проспект Мәңгілік Ел, 55
                </p>
              </div>
            </div>
            
            <div className="bg-white shadow-sm rounded-lg overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                  Фото конференц-центра в Алматы
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900">Алматы (16-17 октября 2025)</h3>
                <p className="text-gray-700 mt-2">
                  Конференц-центр<br />
                  Адрес: г. Алматы, проспект Достык, 85
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
