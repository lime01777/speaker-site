import React from 'react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Страница "Спикеры и партнеры"
 * @param {Object} props - Свойства компонента
 * @param {Array} props.speakers - Список спикеров
 * @param {Object} props.partners - Объект с категориями партнеров
 */
export default function Speakers({ speakers = [], partners = {} }) {
  // Примеры спикеров (заглушки)
  const demoSpeakers = [
    {
      id: 1,
      name: 'Амангельды Сапарбаев',
      position: 'Директор Национального научного центра развития здравоохранения',
      country: 'Казахстан',
      photo: '/images/speakers/speaker1.jpg',
      description: 'Эксперт в области организации здравоохранения с 20-летним опытом работы. Автор более 100 научных публикаций.'
    },
    {
      id: 2,
      name: 'Елена Смирнова',
      position: 'Президент Ассоциации медицинского туризма',
      country: 'Россия',
      photo: '/images/speakers/speaker2.jpg',
      description: 'Специалист по развитию международных отношений в сфере медицинского туризма. Консультант ведущих клиник.'
    },
    {
      id: 3,
      name: 'John Smith',
      position: 'CEO, International Medical Tourism Association',
      country: 'США',
      photo: '/images/speakers/speaker3.jpg',
      description: 'Международный эксперт по медицинскому туризму с опытом работы в более чем 30 странах.'
    },
    {
      id: 4,
      name: 'Мария Ким',
      position: 'Руководитель отдела международного сотрудничества, Seoul Medical Center',
      country: 'Южная Корея',
      photo: '/images/speakers/speaker4.jpg',
      description: 'Специалист по привлечению иностранных пациентов и организации медицинского обслуживания.'
    },
    {
      id: 5,
      name: 'Александр Петров',
      position: 'Заместитель министра здравоохранения',
      country: 'Казахстан',
      photo: '/images/speakers/speaker5.jpg',
      description: 'Курирует вопросы международного сотрудничества и развития медицинского туризма в Казахстане.'
    },
    {
      id: 6,
      name: 'Sarah Johnson',
      position: 'Medical Tourism Consultant',
      country: 'Великобритания',
      photo: '/images/speakers/speaker6.jpg',
      description: 'Консультант по вопросам качества и безопасности в медицинском туризме.'
    }
  ];

  // Примеры партнеров (заглушки)
  const demoPartners = {
    organizers: [
      { id: 1, name: 'ННЦРЗ имени Салидат Каирбековой', logo: '/images/partners/partner1.jpg' },
      { id: 2, name: 'Ассоциация организаторов в сфере охраны здоровья', logo: '/images/partners/partner2.jpg' },
      { id: 3, name: 'DeConsilior', logo: '/images/partners/partner3.jpg' }
    ],
    general: [
      { id: 4, name: 'Министерство здравоохранения РК', logo: '/images/partners/partner4.jpg' },
      { id: 5, name: 'Национальная палата здравоохранения', logo: '/images/partners/partner5.jpg' }
    ],
    sponsors: [
      { id: 6, name: 'MedTech Kazakhstan', logo: '/images/partners/partner6.jpg' },
      { id: 7, name: 'Фармацевтическая компания "Здоровье"', logo: '/images/partners/partner7.jpg' },
      { id: 8, name: 'Medical Group International', logo: '/images/partners/partner8.jpg' }
    ],
    partners: [
      { id: 9, name: 'Ассоциация клиник Казахстана', logo: '/images/partners/partner9.jpg' },
      { id: 10, name: 'Туристическая ассоциация РК', logo: '/images/partners/partner10.jpg' }
    ],
    infoPartners: [
      { id: 11, name: 'Медицинский портал MedInfo.kz', logo: '/images/partners/partner11.jpg' },
      { id: 12, name: 'Журнал "Здравоохранение Казахстана"', logo: '/images/partners/partner12.jpg' }
    ]
  };

  // Используем переданные данные или демо-данные
  const displaySpeakers = speakers.length > 0 ? speakers : demoSpeakers;
  const displayPartners = Object.keys(partners).length > 0 ? partners : demoPartners;

  return (
    <MainLayout title="Спикеры и партнеры">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Спикеры */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Спикеры конференции</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displaySpeakers.map((speaker) => (
              <div key={speaker.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  {speaker.photo ? (
                    <img 
                      src={speaker.photo} 
                      alt={speaker.name} 
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-gray-500">Фото спикера</div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{speaker.name}</h3>
                  <p className="text-blue-600 mt-1">{speaker.position}</p>
                  <p className="text-gray-600 mt-1">{speaker.country}</p>
                  <p className="text-gray-700 mt-4">{speaker.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Организаторы */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Организаторы</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayPartners.organizers.map((partner) => (
              <div key={partner.id} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="h-32 flex items-center justify-center">
                  {partner.logo ? (
                    <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="max-h-full max-w-full"
                    />
                  ) : (
                    <div className="bg-gray-200 h-24 w-48 rounded flex items-center justify-center text-gray-500">
                      Логотип
                    </div>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">{partner.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Генеральные спонсоры */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Генеральные спонсоры</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayPartners.general.map((partner) => (
              <div key={partner.id} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="h-32 flex items-center justify-center">
                  {partner.logo ? (
                    <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="max-h-full max-w-full"
                    />
                  ) : (
                    <div className="bg-gray-200 h-24 w-48 rounded flex items-center justify-center text-gray-500">
                      Логотип
                    </div>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">{partner.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Спонсоры-участники */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Спонсоры-участники</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayPartners.sponsors.map((partner) => (
              <div key={partner.id} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="h-24 flex items-center justify-center">
                  {partner.logo ? (
                    <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="max-h-full max-w-full"
                    />
                  ) : (
                    <div className="bg-gray-200 h-16 w-32 rounded flex items-center justify-center text-gray-500">
                      Логотип
                    </div>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">{partner.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Партнеры */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Партнеры</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {displayPartners.partners.map((partner) => (
              <div key={partner.id} className="bg-white p-4 rounded-lg shadow-sm text-center">
                <div className="h-20 flex items-center justify-center">
                  {partner.logo ? (
                    <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="max-h-full max-w-full"
                    />
                  ) : (
                    <div className="bg-gray-200 h-16 w-28 rounded flex items-center justify-center text-gray-500">
                      Логотип
                    </div>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-medium text-gray-900">{partner.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Информационные партнеры */}
        <section className="py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Информационные партнеры</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {displayPartners.infoPartners.map((partner) => (
              <div key={partner.id} className="bg-white p-4 rounded-lg shadow-sm text-center">
                <div className="h-20 flex items-center justify-center">
                  {partner.logo ? (
                    <img 
                      src={partner.logo} 
                      alt={partner.name} 
                      className="max-h-full max-w-full"
                    />
                  ) : (
                    <div className="bg-gray-200 h-16 w-28 rounded flex items-center justify-center text-gray-500">
                      Логотип
                    </div>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-medium text-gray-900">{partner.name}</h3>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
