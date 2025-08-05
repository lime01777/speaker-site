import React from 'react';
import AdminLayout from '../../Layouts/AdminLayout';

/**
 * Дашборд административной панели
 */
export default function Dashboard({ stats }) {
  return (
    <AdminLayout title="Дашборд">
      <div className="mb-8">
        <h2 className="text-lg font-medium text-gray-900">Статистика конференции</h2>
        <p className="mt-1 text-sm text-gray-500">
          Общая статистика по регистрациям и активности участников
        </p>
      </div>

      {/* Карточки со статистикой */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Всего участников"
          value={stats?.totalParticipants || 0}
          icon={
            <svg
              className="h-6 w-6 text-blue-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          }
          change={stats?.participantsChange || 0}
        />
        <StatCard
          title="Иностранные участники"
          value={stats?.foreignParticipants || 0}
          icon={
            <svg
              className="h-6 w-6 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
          change={stats?.foreignParticipantsChange || 0}
        />
        <StatCard
          title="Спикеры"
          value={stats?.speakers || 0}
          icon={
            <svg
              className="h-6 w-6 text-yellow-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          }
          change={stats?.speakersChange || 0}
        />
        <StatCard
          title="Спонсоры"
          value={stats?.sponsors || 0}
          icon={
            <svg
              className="h-6 w-6 text-purple-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
          change={stats?.sponsorsChange || 0}
        />
      </div>

      {/* Регистрации по дням */}
      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-900">Регистрации по дням</h3>
        <div className="mt-4 bg-white shadow-sm rounded-lg p-6">
          <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">График регистраций по дням будет здесь</p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Последние регистрации */}
        <div>
          <h3 className="text-lg font-medium text-gray-900">Последние регистрации</h3>
          <div className="mt-4 bg-white shadow-sm rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Имя
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Организация
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Дата
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {(stats?.recentRegistrations || []).map((registration, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{registration.name}</div>
                      <div className="text-sm text-gray-500">{registration.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{registration.organization}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {registration.date}
                    </td>
                  </tr>
                ))}
                {(!stats?.recentRegistrations || stats.recentRegistrations.length === 0) && (
                  <tr>
                    <td colSpan="3" className="px-6 py-4 text-center text-sm text-gray-500">
                      Нет данных о регистрациях
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Категории участников */}
        <div>
          <h3 className="text-lg font-medium text-gray-900">Категории участников</h3>
          <div className="mt-4 bg-white shadow-sm rounded-lg p-6">
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Диаграмма категорий участников будет здесь</p>
            </div>
          </div>
        </div>
      </div>

      {/* Быстрые действия */}
      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-900">Быстрые действия</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ActionCard
            title="Экспорт списка участников"
            description="Скачать полный список зарегистрированных участников в формате Excel"
            icon={
              <svg
                className="h-6 w-6 text-green-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            }
            link="/admin/participants/export"
          />
          <ActionCard
            title="Добавить спикера"
            description="Добавить нового спикера в программу конференции"
            icon={
              <svg
                className="h-6 w-6 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            }
            link="/admin/speakers/create"
          />
          <ActionCard
            title="Обновить программу"
            description="Редактировать программу мероприятия"
            icon={
              <svg
                className="h-6 w-6 text-yellow-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            }
            link="/admin/program"
          />
        </div>
      </div>
    </AdminLayout>
  );
}

/**
 * Карточка со статистикой
 */
function StatCard({ title, value, icon, change }) {
  return (
    <div className="bg-white overflow-hidden shadow-sm rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">{icon}</div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd>
                <div className="text-lg font-medium text-gray-900">{value}</div>
              </dd>
            </dl>
          </div>
        </div>
        {change !== 0 && (
          <div className="mt-4">
            <div
              className={`flex items-center text-sm ${
                change > 0 ? 'text-green-600' : 'text-red-600'
              }`}
            >
              <svg
                className={`flex-shrink-0 h-5 w-5 ${change > 0 ? 'text-green-500' : 'text-red-500'}`}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d={
                    change > 0
                      ? 'M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z'
                      : 'M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z'
                  }
                  clipRule="evenodd"
                />
              </svg>
              <span className="ml-1">
                {Math.abs(change)}% {change > 0 ? 'больше' : 'меньше'} чем в прошлом месяце
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Карточка с быстрым действием
 */
function ActionCard({ title, description, icon, link }) {
  return (
    <a
      href={link}
      className="bg-white overflow-hidden shadow-sm rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">{icon}</div>
          <div className="ml-4">
            <h4 className="text-lg font-medium text-gray-900">{title}</h4>
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          </div>
        </div>
      </div>
    </a>
  );
}
