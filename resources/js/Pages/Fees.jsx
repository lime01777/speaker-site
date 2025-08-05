import React from 'react';
import { Link } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Страница с информацией о регистрационных взносах
 */
export default function Fees() {
  return (
    <MainLayout title="Регистрационные взносы">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Регистрационные взносы</h1>
        
        {/* Таблица с регистрационными взносами */}
        <div className="bg-white shadow-sm rounded-lg overflow-hidden mb-8">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Категория участия
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ранняя регистрация<br />(до 1 июля 2025)
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Стандартная регистрация<br />(до 1 октября 2025)
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Поздняя регистрация<br />(после 1 октября 2025)
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Делегаты из Казахстана
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  50 000 тенге
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  70 000 тенге
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  90 000 тенге
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Иностранные делегаты
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  300 USD
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  400 USD
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  500 USD
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Студенты и резиденты
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  25 000 тенге
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  35 000 тенге
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  45 000 тенге
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Онлайн-участие
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  20 000 тенге / 100 USD
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  30 000 тенге / 150 USD
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  40 000 тенге / 200 USD
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Что включено в регистрационный взнос */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Что включено в регистрационный взнос</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Офлайн-участие:</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Доступ ко всем сессиям конференции</li>
                <li>Материалы конференции</li>
                <li>Сертификат участника</li>
                <li>Кофе-брейки и обеды</li>
                <li>Приветственный фуршет</li>
                <li>Доступ к выставке</li>
                <li>Доступ к записям выступлений после конференции</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Онлайн-участие:</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Доступ к онлайн-трансляции всех сессий</li>
                <li>Электронные материалы конференции</li>
                <li>Электронный сертификат участника</li>
                <li>Возможность задавать вопросы спикерам онлайн</li>
                <li>Доступ к записям выступлений после конференции</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Способы оплаты */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Способы оплаты</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Банковский перевод (для участников из Казахстана):</h3>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-700 mb-1">Получатель: РГП на ПХВ «ННЦРЗ имени Салидат Каирбековой» МЗ РК</p>
                <p className="text-sm text-gray-700 mb-1">БИН: 123456789012</p>
                <p className="text-sm text-gray-700 mb-1">ИИК: KZ123456789012345678</p>
                <p className="text-sm text-gray-700 mb-1">БИК: ABCDEFGH</p>
                <p className="text-sm text-gray-700 mb-1">Банк: АО "Народный Банк Казахстана"</p>
                <p className="text-sm text-gray-700">Назначение платежа: Регистрационный взнос за участие в конференции "Развитие медицинского туризма в Казахстане", ФИО участника</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Банковский перевод (для иностранных участников):</h3>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-700 mb-1">Beneficiary: National Research Center for Health Development</p>
                <p className="text-sm text-gray-700 mb-1">Account number: 123456789012345678</p>
                <p className="text-sm text-gray-700 mb-1">IBAN: KZ123456789012345678</p>
                <p className="text-sm text-gray-700 mb-1">SWIFT code: ABCDEFGH</p>
                <p className="text-sm text-gray-700 mb-1">Bank: Halyk Bank of Kazakhstan</p>
                <p className="text-sm text-gray-700">Payment purpose: Registration fee for "Development of Medical Tourism in Kazakhstan" conference, participant's full name</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Важная информация:</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>После оплаты регистрационного взноса, пожалуйста, отправьте копию платежного документа на email: <a href="mailto:conference@nncrz.kz" className="text-blue-600 hover:underline">conference@nncrz.kz</a></li>
                <li>В теме письма укажите: "Оплата регистрационного взноса - ФИО"</li>
                <li>Регистрация считается завершенной только после получения подтверждения оплаты</li>
                <li>Счет-фактура и акт выполненных работ будут предоставлены во время конференции или отправлены по почте</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Политика возврата */}
        <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Политика возврата</h2>
          
          <div className="prose max-w-none text-gray-700">
            <p>В случае отмены участия в конференции:</p>
            <ul>
              <li>При отмене до 1 сентября 2025 года - возврат 80% от суммы регистрационного взноса</li>
              <li>При отмене до 1 октября 2025 года - возврат 50% от суммы регистрационного взноса</li>
              <li>При отмене после 1 октября 2025 года - регистрационный взнос не возвращается</li>
            </ul>
            <p>Для оформления возврата необходимо отправить письменное заявление на email: <a href="mailto:conference@nncrz.kz" className="text-blue-600 hover:underline">conference@nncrz.kz</a></p>
            <p>В случае отмены конференции по инициативе организаторов, регистрационный взнос возвращается в полном объеме.</p>
          </div>
        </div>

        {/* Контакты для вопросов */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Остались вопросы?</h2>
          <p className="text-gray-700 mb-4">
            Если у вас возникли вопросы по оплате регистрационного взноса или вам требуется дополнительная информация, 
            пожалуйста, свяжитесь с нами:
          </p>
          <div className="flex flex-col space-y-2">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <a href="mailto:conference@nncrz.kz" className="text-blue-600 hover:underline">conference@nncrz.kz</a>
            </div>
            <div className="flex items-center">
              <svg className="h-5 w-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="text-gray-700">+7 (7172) 12-34-56</span>
            </div>
          </div>
          <div className="mt-6">
            <Link
              href={route('contacts')}
              className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Перейти на страницу контактов
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
