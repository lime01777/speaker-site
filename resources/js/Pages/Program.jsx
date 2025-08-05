import React, { useState } from 'react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Страница с программой мероприятия
 */
export default function Program() {
  // Состояние для фильтрации программы
  const [activeDay, setActiveDay] = useState('day1');
  const [activeCity, setActiveCity] = useState('astana');
  const [activeTrack, setActiveTrack] = useState('all');

  // Данные о программе мероприятия
  const programData = {
    day1: {
      date: '13 октября 2025',
      city: 'astana',
      tracks: {
        plenary: {
          name: 'Пленарное заседание',
          venue: 'Главный зал, Президентский центр РК',
          sessions: [
            {
              time: '09:00 - 10:00',
              title: 'Регистрация участников',
              description: 'Регистрация, приветственный кофе, знакомство с выставкой'
            },
            {
              time: '10:00 - 10:30',
              title: 'Официальное открытие конференции',
              description: 'Приветственное слово от организаторов и официальных лиц',
              speakers: ['Министр здравоохранения РК', 'Директор ННЦРЗ']
            },
            {
              time: '10:30 - 11:15',
              title: 'Стратегия развития медицинского туризма в Казахстане до 2030 года',
              description: 'Презентация государственной стратегии и ключевых направлений развития',
              speakers: ['Заместитель Министра здравоохранения РК']
            },
            {
              time: '11:15 - 12:00',
              title: 'Международный опыт развития медицинского туризма: уроки для Казахстана',
              description: 'Анализ успешных кейсов и практик в области медицинского туризма',
              speakers: ['John Smith, CEO, International Medical Tourism Association']
            },
            {
              time: '12:00 - 13:00',
              title: 'Обед',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '13:00 - 14:30',
              title: 'Панельная дискуссия: Барьеры и возможности для развития медицинского туризма в Казахстане',
              description: 'Обсуждение ключевых вызовов и перспектив развития отрасли',
              speakers: [
                'Модератор: Амангельды Сапарбаев, Директор ННЦРЗ',
                'Представитель Министерства туризма РК',
                'Представитель Ассоциации клиник Казахстана',
                'Международный эксперт по медицинскому туризму'
              ]
            },
            {
              time: '14:30 - 15:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '15:00 - 16:30',
              title: 'Презентации ведущих клиник Казахстана',
              description: 'Презентации медицинских услуг и возможностей для иностранных пациентов',
              speakers: ['Представители 5 ведущих клиник Казахстана']
            },
            {
              time: '16:30 - 17:30',
              title: 'Подведение итогов первого дня',
              description: 'Обсуждение ключевых выводов и рекомендаций'
            },
            {
              time: '19:00 - 21:00',
              title: 'Приветственный фуршет',
              description: 'Для всех участников конференции (по пригласительным билетам)'
            }
          ]
        },
        track1: {
          name: 'Секция 1: Маркетинг в медицинском туризме',
          venue: 'Зал А, Президентский центр РК',
          sessions: [
            {
              time: '13:00 - 14:30',
              title: 'Стратегии продвижения медицинских услуг на международном рынке',
              description: 'Эффективные маркетинговые инструменты для привлечения иностранных пациентов',
              speakers: ['Мария Ким, Seoul Medical Center', 'Маркетолог международной клиники']
            },
            {
              time: '14:30 - 15:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '15:00 - 16:30',
              title: 'Цифровой маркетинг в медицинском туризме',
              description: 'Использование социальных сетей, SEO и контент-маркетинга для привлечения пациентов',
              speakers: ['Эксперт по цифровому маркетингу в здравоохранении']
            }
          ]
        },
        track2: {
          name: 'Секция 2: Качество и безопасность в медицинском туризме',
          venue: 'Зал Б, Президентский центр РК',
          sessions: [
            {
              time: '13:00 - 14:30',
              title: 'Международная аккредитация медицинских организаций',
              description: 'Стандарты JCI, ISO и другие системы обеспечения качества',
              speakers: ['Sarah Johnson, Medical Tourism Consultant']
            },
            {
              time: '14:30 - 15:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '15:00 - 16:30',
              title: 'Управление рисками и обеспечение безопасности иностранных пациентов',
              description: 'Протоколы безопасности, юридические аспекты, страхование',
              speakers: ['Эксперт по медицинскому праву', 'Представитель страховой компании']
            }
          ]
        }
      }
    },
    day2: {
      date: '14 октября 2025',
      city: 'astana',
      tracks: {
        plenary: {
          name: 'Пленарное заседание',
          venue: 'Главный зал, Президентский центр РК',
          sessions: [
            {
              time: '09:00 - 09:30',
              title: 'Открытие второго дня конференции',
              description: 'Обзор программы дня'
            },
            {
              time: '09:30 - 11:00',
              title: 'Инновационные технологии в медицине как драйвер медицинского туризма',
              description: 'Презентация передовых медицинских технологий и их роль в привлечении пациентов',
              speakers: ['Ведущие специалисты в области медицинских технологий']
            },
            {
              time: '11:00 - 11:30',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '11:30 - 13:00',
              title: 'Роль государства в развитии медицинского туризма',
              description: 'Государственная поддержка, регулирование и стимулирование отрасли',
              speakers: ['Представители государственных органов из разных стран']
            },
            {
              time: '13:00 - 14:00',
              title: 'Обед',
              description: 'Нетворкинг, посещение выставки'
            }
          ]
        },
        track1: {
          name: 'Секция 3: Инфраструктура медицинского туризма',
          venue: 'Зал А, Президентский центр РК',
          sessions: [
            {
              time: '14:00 - 15:30',
              title: 'Создание экосистемы медицинского туризма',
              description: 'Взаимодействие клиник, туроператоров, гостиниц и транспортных компаний',
              speakers: ['Эксперты в области организации медицинского туризма']
            },
            {
              time: '15:30 - 16:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '16:00 - 17:30',
              title: 'Инвестиции в инфраструктуру медицинского туризма',
              description: 'Привлечение инвестиций, государственно-частное партнерство, бизнес-модели',
              speakers: ['Представители инвестиционных фондов', 'Эксперты в области ГЧП']
            }
          ]
        },
        track2: {
          name: 'Секция 4: Пациентский опыт и сервис',
          venue: 'Зал Б, Президентский центр РК',
          sessions: [
            {
              time: '14:00 - 15:30',
              title: 'Культурные аспекты обслуживания иностранных пациентов',
              description: 'Межкультурная коммуникация, адаптация сервиса под потребности разных групп пациентов',
              speakers: ['Эксперты по межкультурной коммуникации в медицине']
            },
            {
              time: '15:30 - 16:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '16:00 - 17:30',
              title: 'Цифровые решения для улучшения пациентского опыта',
              description: 'Телемедицина, мобильные приложения, системы поддержки пациентов',
              speakers: ['Разработчики цифровых решений для здравоохранения']
            }
          ]
        }
      }
    },
    day3: {
      date: '15 октября 2025',
      city: 'astana',
      tracks: {
        plenary: {
          name: 'Пленарное заседание',
          venue: 'Главный зал, Президентский центр РК',
          sessions: [
            {
              time: '09:00 - 10:30',
              title: 'Мастер-класс: Разработка стратегии развития медицинского туризма для клиники',
              description: 'Практический мастер-класс по созданию стратегии выхода на международный рынок',
              speakers: ['Международные эксперты по стратегическому планированию']
            },
            {
              time: '10:30 - 11:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '11:00 - 12:30',
              title: 'Круглый стол: Сотрудничество стран Центральной Азии в области медицинского туризма',
              description: 'Обсуждение возможностей для регионального сотрудничества',
              speakers: ['Представители стран Центральной Азии']
            },
            {
              time: '12:30 - 13:30',
              title: 'Обед',
              description: 'Нетворкинг, посещение выставки'
            },
            {
              time: '13:30 - 15:00',
              title: 'Презентация результатов работы секций',
              description: 'Подведение итогов работы тематических секций'
            },
            {
              time: '15:00 - 16:00',
              title: 'Церемония закрытия конференции в Астане',
              description: 'Подведение итогов, принятие резолюции, награждение участников'
            }
          ]
        }
      }
    },
    day4: {
      date: '16 октября 2025',
      city: 'almaty',
      tracks: {
        plenary: {
          name: 'Пленарное заседание',
          venue: 'Конференц-центр, Алматы',
          sessions: [
            {
              time: '09:00 - 10:00',
              title: 'Регистрация участников',
              description: 'Регистрация, приветственный кофе'
            },
            {
              time: '10:00 - 10:30',
              title: 'Открытие конференции в Алматы',
              description: 'Приветственное слово от организаторов и официальных лиц'
            },
            {
              time: '10:30 - 12:00',
              title: 'Медицинский туризм в Алматы: текущее состояние и перспективы',
              description: 'Презентация потенциала Алматы как центра медицинского туризма',
              speakers: ['Представители администрации города', 'Руководители медицинских организаций Алматы']
            },
            {
              time: '12:00 - 13:00',
              title: 'Обед',
              description: 'Нетворкинг'
            },
            {
              time: '13:00 - 14:30',
              title: 'Панельная дискуссия: Развитие санаторно-курортного лечения в Казахстане',
              description: 'Обсуждение потенциала и перспектив развития санаторно-курортной отрасли',
              speakers: ['Эксперты в области курортологии', 'Представители санаториев Казахстана']
            },
            {
              time: '14:30 - 15:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг'
            },
            {
              time: '15:00 - 16:30',
              title: 'Презентации медицинских организаций Алматы',
              description: 'Презентация услуг и возможностей для медицинского туризма',
              speakers: ['Представители медицинских организаций Алматы']
            }
          ]
        }
      }
    },
    day5: {
      date: '17 октября 2025',
      city: 'almaty',
      tracks: {
        plenary: {
          name: 'Пленарное заседание',
          venue: 'Конференц-центр, Алматы',
          sessions: [
            {
              time: '09:00 - 10:30',
              title: 'Мастер-класс: Маркетинг медицинских услуг для иностранных пациентов',
              description: 'Практические инструменты и стратегии продвижения',
              speakers: ['Эксперты по маркетингу в здравоохранении']
            },
            {
              time: '10:30 - 11:00',
              title: 'Кофе-брейк',
              description: 'Нетворкинг'
            },
            {
              time: '11:00 - 12:30',
              title: 'B2B-встречи между представителями медицинских организаций и туристических компаний',
              description: 'Установление деловых контактов и партнерских отношений'
            },
            {
              time: '12:30 - 13:30',
              title: 'Обед',
              description: 'Нетворкинг'
            },
            {
              time: '13:30 - 15:00',
              title: 'Подведение итогов конференции',
              description: 'Обсуждение результатов, принятие итоговой резолюции'
            },
            {
              time: '15:00 - 16:00',
              title: 'Церемония закрытия конференции',
              description: 'Заключительное слово организаторов, награждение участников'
            }
          ]
        }
      }
    }
  };

  // Список дней конференции для фильтрации
  const days = [
    { id: 'day1', name: '13 октября', city: 'astana' },
    { id: 'day2', name: '14 октября', city: 'astana' },
    { id: 'day3', name: '15 октября', city: 'astana' },
    { id: 'day4', name: '16 октября', city: 'almaty' },
    { id: 'day5', name: '17 октября', city: 'almaty' }
  ];

  // Список городов для фильтрации
  const cities = [
    { id: 'astana', name: 'Астана' },
    { id: 'almaty', name: 'Алматы' }
  ];

  // Получение активного дня программы
  const activeProgram = programData[activeDay] || {};
  
  // Получение треков для активного дня
  const tracks = activeProgram.tracks || {};

  // Фильтрация дней по выбранному городу
  const filteredDays = days.filter(day => activeCity === 'all' || day.city === activeCity);

  return (
    <MainLayout title="Программа">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Программа конференции</h1>
        
        {/* Фильтры программы */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="city-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Город
              </label>
              <select
                id="city-filter"
                value={activeCity}
                onChange={(e) => {
                  setActiveCity(e.target.value);
                  // Если выбран город, выбираем первый день в этом городе
                  if (e.target.value !== 'all') {
                    const firstDayInCity = days.find(day => day.city === e.target.value)?.id;
                    if (firstDayInCity) setActiveDay(firstDayInCity);
                  }
                }}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="all">Все города</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="track-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Секция
              </label>
              <select
                id="track-filter"
                value={activeTrack}
                onChange={(e) => setActiveTrack(e.target.value)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                <option value="all">Все секции</option>
                {Object.entries(tracks).map(([id, track]) => (
                  <option key={id} value={id}>
                    {track.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        {/* Навигация по дням */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-4 overflow-x-auto">
              {filteredDays.map((day) => (
                <button
                  key={day.id}
                  onClick={() => setActiveDay(day.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeDay === day.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {day.name}
                  <span className="ml-2 text-xs text-gray-500">
                    {programData[day.id]?.city === 'astana' ? '(Астана)' : '(Алматы)'}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        {/* Программа дня */}
        <div className="bg-white shadow-sm rounded-lg overflow-hidden mb-8">
          <div className="px-6 py-4 bg-gray-50">
            <h2 className="text-xl font-semibold text-gray-900">
              Программа на {activeProgram.date} - {activeProgram.city === 'astana' ? 'Астана' : 'Алматы'}
            </h2>
          </div>
          
          <div className="p-6">
            {Object.entries(tracks).map(([trackId, track]) => {
              // Если выбран конкретный трек и это не он, пропускаем
              if (activeTrack !== 'all' && activeTrack !== trackId) return null;
              
              return (
                <div key={trackId} className="mb-8 last:mb-0">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{track.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{track.venue}</p>
                  
                  <div className="space-y-4">
                    {track.sessions.map((session, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                          <div className="md:w-1/6 font-medium text-gray-900 mb-2 md:mb-0">
                            {session.time}
                          </div>
                          <div className="md:w-5/6">
                            <h4 className="text-lg font-medium text-gray-900">{session.title}</h4>
                            <p className="text-gray-700 mt-1">{session.description}</p>
                            {session.speakers && session.speakers.length > 0 && (
                              <div className="mt-2">
                                <p className="text-sm font-medium text-gray-700">Спикеры:</p>
                                <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                                  {session.speakers.map((speaker, idx) => (
                                    <li key={idx}>{speaker}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Скачать программу */}
        <div className="flex justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Скачать полную программу (PDF)
          </a>
        </div>
      </div>
    </MainLayout>
  );
}
