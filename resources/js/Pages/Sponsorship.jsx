import React from 'react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Страница со спонсорскими пакетами
 */
export default function Sponsorship() {
  // Спонсорские пакеты
  const sponsorshipPackages = [
    {
      id: 'platinum',
      name: 'Платиновый спонсор',
      price: '5 000 000 тенге',
      benefits: [
        'Статус "Платиновый спонсор" конференции',
        'Размещение логотипа на всех рекламных материалах конференции',
        'Размещение логотипа на главной странице сайта конференции',
        'Размещение рекламного баннера в главном зале конференции',
        'Выставочная площадь 12 кв.м.',
        'Выступление представителя компании на пленарном заседании (15 минут)',
        'Включение рекламных материалов в пакет участника',
        'Размещение информации о компании в программе конференции (1 страница)',
        '5 бесплатных регистраций для представителей компании',
        'Участие в пресс-конференции',
        'Размещение логотипа на бейджах участников',
        'Упоминание в пресс-релизах конференции',
        'Доступ к базе участников конференции (с их согласия)'
      ]
    },
    {
      id: 'gold',
      name: 'Золотой спонсор',
      price: '3 000 000 тенге',
      benefits: [
        'Статус "Золотой спонсор" конференции',
        'Размещение логотипа на всех рекламных материалах конференции',
        'Размещение логотипа на сайте конференции',
        'Выставочная площадь 8 кв.м.',
        'Выступление представителя компании на секционном заседании (10 минут)',
        'Включение рекламных материалов в пакет участника',
        'Размещение информации о компании в программе конференции (1/2 страницы)',
        '3 бесплатных регистрации для представителей компании',
        'Упоминание в пресс-релизах конференции'
      ]
    },
    {
      id: 'silver',
      name: 'Серебряный спонсор',
      price: '1 500 000 тенге',
      benefits: [
        'Статус "Серебряный спонсор" конференции',
        'Размещение логотипа на рекламных материалах конференции',
        'Размещение логотипа на сайте конференции',
        'Выставочная площадь 6 кв.м.',
        'Включение рекламных материалов в пакет участника',
        'Размещение информации о компании в программе конференции (1/4 страницы)',
        '2 бесплатных регистрации для представителей компании'
      ]
    },
    {
      id: 'bronze',
      name: 'Бронзовый спонсор',
      price: '800 000 тенге',
      benefits: [
        'Статус "Бронзовый спонсор" конференции',
        'Размещение логотипа на сайте конференции',
        'Выставочная площадь 4 кв.м.',
        'Включение рекламных материалов в пакет участника',
        'Упоминание компании в программе конференции',
        '1 бесплатная регистрация для представителя компании'
      ]
    }
  ];

  // Специальные спонсорские возможности
  const specialSponsorship = [
    {
      id: 'welcome',
      name: 'Спонсор приветственного фуршета',
      price: '1 200 000 тенге',
      description: 'Эксклюзивная возможность выступить спонсором приветственного фуршета. Включает размещение логотипа на пригласительных билетах, возможность разместить ролл-апы в зоне фуршета, приветственное слово представителя компании.'
    },
    {
      id: 'coffee',
      name: 'Спонсор кофе-брейков',
      price: '800 000 тенге',
      description: 'Размещение логотипа компании в зоне кофе-брейков, брендирование салфеток, возможность разместить рекламные материалы в зоне кофе-брейков.'
    },
    {
      id: 'badge',
      name: 'Спонсор бейджей',
      price: '600 000 тенге',
      description: 'Размещение логотипа компании на бейджах всех участников конференции.'
    },
    {
      id: 'bag',
      name: 'Спонсор сумок участников',
      price: '700 000 тенге',
      description: 'Размещение логотипа компании на сумках, которые получат все участники конференции.'
    },
    {
      id: 'translation',
      name: 'Спонсор синхронного перевода',
      price: '500 000 тенге',
      description: 'Размещение логотипа компании на оборудовании для синхронного перевода, упоминание компании как спонсора синхронного перевода в программе конференции.'
    }
  ];

  return (
    <MainLayout title="Спонсорские пакеты">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Спонсорские пакеты</h1>
        
        {/* Вступительная информация */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="prose max-w-none">
            <p>
              Международная конференция и выставка «Развитие медицинского туризма в Казахстане: перспективы и возможности» 
              предлагает уникальные возможности для компаний, желающих повысить свою узнаваемость и установить деловые 
              контакты в сфере медицинского туризма.
            </p>
            <p>
              Став спонсором конференции, вы получите доступ к целевой аудитории, состоящей из представителей медицинских 
              организаций, туристических компаний, государственных структур и международных экспертов из более чем 45 стран мира.
            </p>
            <p>
              Мы предлагаем различные спонсорские пакеты, которые можно адаптировать под ваши маркетинговые цели и бюджет.
            </p>
          </div>
        </div>
        
        {/* Основные спонсорские пакеты */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Основные спонсорские пакеты</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {sponsorshipPackages.map((pkg) => (
            <div key={pkg.id} className="bg-white shadow-sm rounded-lg overflow-hidden">
              <div className={`px-6 py-4 ${
                pkg.id === 'platinum' ? 'bg-gray-800 text-white' : 
                pkg.id === 'gold' ? 'bg-yellow-500 text-white' : 
                pkg.id === 'silver' ? 'bg-gray-400 text-white' : 
                'bg-yellow-700 text-white'
              }`}>
                <h3 className="text-xl font-semibold">{pkg.name}</h3>
                <p className="text-lg font-bold mt-1">{pkg.price}</p>
              </div>
              <div className="px-6 py-4">
                <ul className="space-y-2">
                  {pkg.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 py-4 bg-gray-50">
                <button className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Стать спонсором
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Специальные спонсорские возможности */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Специальные спонсорские возможности</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {specialSponsorship.map((item) => (
            <div key={item.id} className="bg-white shadow-sm rounded-lg overflow-hidden">
              <div className="px-6 py-4 bg-blue-50">
                <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                <p className="text-blue-600 font-medium mt-1">{item.price}</p>
              </div>
              <div className="px-6 py-4">
                <p className="text-gray-700">{item.description}</p>
              </div>
              <div className="px-6 py-4 bg-gray-50">
                <button className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                  Подробнее
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Индивидуальные спонсорские пакеты */}
        <div className="bg-blue-50 shadow-sm rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Индивидуальные спонсорские пакеты</h2>
          <div className="prose max-w-none">
            <p>
              Мы понимаем, что у каждой компании свои маркетинговые цели и задачи. Поэтому мы готовы разработать 
              индивидуальный спонсорский пакет, который будет соответствовать вашим потребностям и бюджету.
            </p>
            <p>
              Для обсуждения индивидуальных условий спонсорства, пожалуйста, свяжитесь с нами:
            </p>
          </div>
          <div className="mt-4 flex flex-col space-y-2">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <a href="mailto:sponsorship@nncrz.kz" className="text-blue-600 hover:underline">sponsorship@nncrz.kz</a>
            </div>
            <div className="flex items-center">
              <svg className="h-5 w-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="text-gray-700">+7 (7172) 12-34-56</span>
            </div>
          </div>
        </div>
        
        {/* Форма запроса спонсорского пакета */}
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Запрос спонсорского пакета</h2>
          
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
                <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                  Компания *
                </label>
                <input
                  type="text"
                  name="company"
                  id="company"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Телефон *
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="mb-6">
              <label htmlFor="package" className="block text-sm font-medium text-gray-700">
                Интересующий спонсорский пакет *
              </label>
              <select
                id="package"
                name="package"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                required
              >
                <option value="">Выберите пакет</option>
                <option value="platinum">Платиновый спонсор</option>
                <option value="gold">Золотой спонсор</option>
                <option value="silver">Серебряный спонсор</option>
                <option value="bronze">Бронзовый спонсор</option>
                <option value="welcome">Спонсор приветственного фуршета</option>
                <option value="coffee">Спонсор кофе-брейков</option>
                <option value="badge">Спонсор бейджей</option>
                <option value="bag">Спонсор сумок участников</option>
                <option value="translation">Спонсор синхронного перевода</option>
                <option value="custom">Индивидуальный пакет</option>
              </select>
            </div>
            
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Дополнительная информация
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              ></textarea>
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Отправить запрос
              </button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
