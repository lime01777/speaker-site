import React from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';
import CountdownTimer from '../Components/CountdownTimer';
import ParticipantsCounter from '../Components/ParticipantsCounter';

/**
 * Компонент главной страницы сайта
 * @param {Object} props - Свойства компонента
 * @param {Object} props.participants - Данные о зарегистрированных участниках
 */
export default function Home({ participants }) {
  // Дата начала конференции
  const conferenceStartDate = '2025-10-13';
  
  // Данные для счетчика участников
  const participantsData = participants || {
    total: 0,
    categories: {
      foreign: 0,
      local: 0,
      organizations: 0,
      online: 0,
      offline: 0,
      astana: 0,
      almaty: 0
    }
  };

  return (
    <MainLayout>
      {/* Главный баннер */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
              Международная конференция и выставка
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              «Развитие медицинского туризма в Казахстане: перспективы и возможности»
            </p>
            <div className="mt-8 flex justify-center space-x-4">
              <Link
                href={route('registration')}
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Регистрация
              </Link>
              <Link
                href={route('program')}
                className="inline-flex items-center justify-center px-5 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                Программа
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Информация о датах и местах проведения */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Астана</h3>
              <p className="mt-2 text-gray-600">13–15 октября 2025</p>
              <p className="mt-1 text-gray-600">Президентский центр РК</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900">Алматы</h3>
              <p className="mt-2 text-gray-600">16–17 октября 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Таймер обратного отсчета */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CountdownTimer targetDate={conferenceStartDate} />
        </div>
      </section>

      {/* Счетчик участников */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ParticipantsCounter 
            total={participantsData.total} 
            categories={participantsData.categories} 
          />
        </div>
      </section>

      {/* О мероприятии */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">О мероприятии</h2>
          </div>
          <div className="prose prose-lg mx-auto">
            <p>
              Международная конференция и выставка «Развитие медицинского туризма в Казахстане: перспективы и возможности» — 
              это уникальная платформа для обмена опытом и знаниями в области медицинского туризма.
            </p>
            <p>
              Мероприятие объединит ведущих специалистов из более чем 45 стран мира, представителей 
              медицинских организаций, туристических компаний и государственных структур.
            </p>
            <div className="mt-8 text-center">
              <Link
                href={route('about')}
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50"
              >
                Подробнее о мероприятии
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Организаторы */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Организаторы</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="h-24 flex items-center justify-center">
                {/* Здесь будет логотип */}
                <div className="bg-gray-200 h-16 w-48 rounded flex items-center justify-center text-gray-500">
                  Логотип ННЦРЗ
                </div>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">РГП на ПХВ «ННЦРЗ имени Салидат Каирбековой» МЗ РК</h3>
            </div>
            <div className="text-center">
              <div className="h-24 flex items-center justify-center">
                {/* Здесь будет логотип */}
                <div className="bg-gray-200 h-16 w-48 rounded flex items-center justify-center text-gray-500">
                  Логотип Ассоциации
                </div>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">РОО «Ассоциация организаторов в сфере охраны здоровья»</h3>
            </div>
            <div className="text-center">
              <div className="h-24 flex items-center justify-center">
                {/* Здесь будет логотип */}
                <div className="bg-gray-200 h-16 w-48 rounded flex items-center justify-center text-gray-500">
                  Логотип DeConsilior
                </div>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">DeConsilior</h3>
            </div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600">При поддержке Министерства здравоохранения Республики Казахстан</p>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
