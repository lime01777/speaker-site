import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

/**
 * Страница управления программой конференции
 */
export default function Program({ programData }) {
  const [activeTab, setActiveTab] = useState('astana');
  const [activeDay, setActiveDay] = useState(1);
  const [editMode, setEditMode] = useState(false);
  
  // Города проведения
  const cities = [
    { id: 'astana', name: 'Астана' },
    { id: 'almaty', name: 'Алматы' }
  ];
  
  // Дни конференции
  const days = [
    { id: 1, date: '13 октября 2025', city: 'astana' },
    { id: 2, date: '14 октября 2025', city: 'astana' },
    { id: 3, date: '16 октября 2025', city: 'almaty' },
    { id: 4, date: '17 октября 2025', city: 'almaty' }
  ];

  // Фильтрация дней по выбранному городу
  const filteredDays = days.filter(day => day.city === activeTab);

  // Обработчик добавления нового события
  const handleAddEvent = () => {
    setEditMode(true);
  };

  // Обработчик загрузки PDF программы
  const handleUploadPDF = () => {
    // Логика загрузки PDF
    console.log('Загрузка PDF программы');
  };

  return (
    <AdminLayout title="Управление программой">
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">Программа конференции</h2>
            <p className="mt-1 text-sm text-gray-500">
              Управление расписанием и мероприятиями конференции
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleUploadPDF}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg
                className="-ml-1 mr-2 h-5 w-5 text-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              Загрузить PDF программы
            </button>
            <button
              onClick={handleAddEvent}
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
              Добавить событие
            </button>
          </div>
        </div>
      </div>

      {/* Переключатель городов */}
      <div className="mb-6">
        <div className="sm:hidden">
          <label htmlFor="city-tabs" className="sr-only">
            Выберите город
          </label>
          <select
            id="city-tabs"
            name="city-tabs"
            className="block w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
          >
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </div>
        <div className="hidden sm:block">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              {cities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => setActiveTab(city.id)}
                  className={`
                    whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                    ${
                      activeTab === city.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  {city.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Переключатель дней */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {filteredDays.map((day) => (
            <button
              key={day.id}
              onClick={() => setActiveDay(day.id)}
              className={`
                px-4 py-2 rounded-md text-sm font-medium
                ${
                  activeDay === day.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              День {day.id - (day.city === 'astana' ? 0 : 2)}: {day.date}
            </button>
          ))}
        </div>
      </div>

      {/* Программа дня */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {activeTab === 'astana' ? 'Астана' : 'Алматы'}, {
              days.find(day => day.id === activeDay)?.date
            }
          </h3>
          
          {/* Временная шкала */}
          <div className="relative">
            {/* Временные метки */}
            <div className="absolute top-0 left-0 w-20 h-full">
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} className="h-24 flex items-start">
                  <span className="text-sm text-gray-500">
                    {String(8 + i).padStart(2, '0')}:00
                  </span>
                </div>
              ))}
            </div>
            
            {/* Секции и события */}
            <div className="ml-20 border-l border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Секция 1 */}
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-base font-medium text-gray-900 mb-2">Секция 1: Пленарное заседание</h4>
                  <div className="space-y-4">
                    <ProgramEvent
                      time="09:00 - 10:30"
                      title="Открытие конференции"
                      speakers={["Иванов И.И.", "Петров П.П."]}
                      description="Приветственное слово от организаторов и почетных гостей"
                      location="Зал 'Астана'"
                      editMode={editMode}
                    />
                    <ProgramEvent
                      time="10:30 - 11:00"
                      title="Кофе-брейк"
                      description="Нетворкинг и общение участников"
                      location="Фойе"
                      editMode={editMode}
                    />
                    <ProgramEvent
                      time="11:00 - 12:30"
                      title="Развитие медицинского туризма в Казахстане"
                      speakers={["Сидоров С.С."]}
                      description="Ключевой доклад о текущем состоянии и перспективах развития медицинского туризма"
                      location="Зал 'Астана'"
                      editMode={editMode}
                    />
                  </div>
                </div>
                
                {/* Секция 2 */}
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-base font-medium text-gray-900 mb-2">Секция 2: Международный опыт</h4>
                  <div className="space-y-4">
                    <ProgramEvent
                      time="11:00 - 12:30"
                      title="Опыт Южной Кореи в развитии медицинского туризма"
                      speakers={["Ким Чен Ву"]}
                      description="Презентация успешных практик и стратегий развития"
                      location="Зал 'Байтерек'"
                      editMode={editMode}
                    />
                    <ProgramEvent
                      time="12:30 - 13:30"
                      title="Обед"
                      description="Обеденный перерыв для участников"
                      location="Ресторан отеля"
                      editMode={editMode}
                    />
                    <ProgramEvent
                      time="13:30 - 15:00"
                      title="Маркетинг медицинских услуг на международном рынке"
                      speakers={["Джонсон Р.", "Смит Т."]}
                      description="Стратегии продвижения медицинских услуг для иностранных пациентов"
                      location="Зал 'Байтерек'"
                      editMode={editMode}
                    />
                  </div>
                </div>
                
                {/* Секция 3 */}
                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-base font-medium text-gray-900 mb-2">Секция 3: Инновации в медицине</h4>
                  <div className="space-y-4">
                    <ProgramEvent
                      time="11:00 - 12:30"
                      title="Цифровизация медицинских услуг"
                      speakers={["Алексеев А.А."]}
                      description="Внедрение цифровых технологий в медицинские учреждения"
                      location="Зал 'Нур-Султан'"
                      editMode={editMode}
                    />
                    <ProgramEvent
                      time="12:30 - 13:30"
                      title="Обед"
                      description="Обеденный перерыв для участников"
                      location="Ресторан отеля"
                      editMode={editMode}
                    />
                    <ProgramEvent
                      time="13:30 - 15:00"
                      title="Телемедицина и удаленные консультации"
                      speakers={["Новиков Н.Н.", "Козлова Е.А."]}
                      description="Возможности и ограничения телемедицины в современных условиях"
                      location="Зал 'Нур-Султан'"
                      editMode={editMode}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Форма добавления/редактирования события (отображается только в режиме редактирования) */}
      {editMode && (
        <div className="mt-8 bg-white shadow-sm rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-gray-900">Добавление события</h3>
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">Закрыть</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <form>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label htmlFor="event-city" className="block text-sm font-medium text-gray-700">
                  Город
                </label>
                <div className="mt-1">
                  <select
                    id="event-city"
                    name="event-city"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    defaultValue={activeTab}
                  >
                    {cities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="event-day" className="block text-sm font-medium text-gray-700">
                  День
                </label>
                <div className="mt-1">
                  <select
                    id="event-day"
                    name="event-day"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                    defaultValue={activeDay}
                  >
                    {filteredDays.map((day) => (
                      <option key={day.id} value={day.id}>
                        День {day.id - (day.city === 'astana' ? 0 : 2)}: {day.date}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="event-start-time" className="block text-sm font-medium text-gray-700">
                  Время начала
                </label>
                <div className="mt-1">
                  <input
                    type="time"
                    name="event-start-time"
                    id="event-start-time"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="event-end-time" className="block text-sm font-medium text-gray-700">
                  Время окончания
                </label>
                <div className="mt-1">
                  <input
                    type="time"
                    name="event-end-time"
                    id="event-end-time"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="event-title" className="block text-sm font-medium text-gray-700">
                  Название события
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="event-title"
                    id="event-title"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="event-description" className="block text-sm font-medium text-gray-700">
                  Описание
                </label>
                <div className="mt-1">
                  <textarea
                    id="event-description"
                    name="event-description"
                    rows={3}
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  ></textarea>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="event-section" className="block text-sm font-medium text-gray-700">
                  Секция
                </label>
                <div className="mt-1">
                  <select
                    id="event-section"
                    name="event-section"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="1">Секция 1: Пленарное заседание</option>
                    <option value="2">Секция 2: Международный опыт</option>
                    <option value="3">Секция 3: Инновации в медицине</option>
                    <option value="new">Создать новую секцию...</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="event-location" className="block text-sm font-medium text-gray-700">
                  Место проведения
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="event-location"
                    id="event-location"
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="event-speakers" className="block text-sm font-medium text-gray-700">
                  Спикеры
                </label>
                <div className="mt-1">
                  <select
                    id="event-speakers"
                    name="event-speakers"
                    multiple
                    className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  >
                    <option value="1">Иванов И.И.</option>
                    <option value="2">Петров П.П.</option>
                    <option value="3">Сидоров С.С.</option>
                    <option value="4">Ким Чен Ву</option>
                    <option value="5">Джонсон Р.</option>
                    <option value="6">Смит Т.</option>
                    <option value="7">Алексеев А.А.</option>
                    <option value="8">Новиков Н.Н.</option>
                    <option value="9">Козлова Е.А.</option>
                  </select>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Удерживайте Ctrl (или Cmd на Mac) для выбора нескольких спикеров
                </p>
              </div>

              <div className="sm:col-span-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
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
      )}
    </AdminLayout>
  );
}

/**
 * Компонент события программы
 */
function ProgramEvent({ time, title, speakers, description, location, editMode }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg relative">
      {editMode && (
        <div className="absolute top-2 right-2 flex space-x-2">
          <button
            type="button"
            className="text-blue-600 hover:text-blue-800"
            title="Редактировать"
          >
            <svg
              className="h-5 w-5"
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
          </button>
          <button
            type="button"
            className="text-red-600 hover:text-red-800"
            title="Удалить"
          >
            <svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      )}
      <div className="text-sm font-medium text-blue-600">{time}</div>
      <h5 className="text-base font-medium text-gray-900 mt-1">{title}</h5>
      {speakers && speakers.length > 0 && (
        <div className="mt-1 text-sm text-gray-600">
          <span className="font-medium">Спикеры:</span> {speakers.join(', ')}
        </div>
      )}
      {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
      {location && (
        <div className="mt-2 flex items-center text-xs text-gray-500">
          <svg
            className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          {location}
        </div>
      )}
    </div>
  );
}
