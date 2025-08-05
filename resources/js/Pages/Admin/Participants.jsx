import React, { useState } from 'react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Link } from '@inertiajs/react';

/**
 * Страница управления участниками конференции
 */
export default function Participants({ participants }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState('all');
  const [selectedParticipationType, setSelectedParticipationType] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [participantToDelete, setParticipantToDelete] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    position: '',
    category: 'doctor',
    participationType: 'offline',
    city: 'astana',
    paymentStatus: 'unpaid'
  });

  // Обработчик изменения полей формы
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    // В реальном приложении здесь будет запрос к серверу для сохранения данных
    console.log('Сохранение участника:', formData);
    // Скрыть форму после отправки
    setShowAddForm(false);
    // Сбросить форму
    setFormData({
      name: '',
      email: '',
      phone: '',
      organization: '',
      position: '',
      category: 'doctor',
      participationType: 'offline',
      city: 'astana',
      paymentStatus: 'unpaid'
    });
  };

  // Обработчик удаления участника
  const handleDelete = () => {
    if (participantToDelete) {
      // В реальном приложении здесь будет запрос к серверу для удаления
      console.log('Удаление участника:', participantToDelete);
      // Закрыть диалог подтверждения
      setShowDeleteConfirm(false);
      setParticipantToDelete(null);
    }
  };

  // Фильтрация участников
  const filteredParticipants = participants?.filter(participant => {
    // Поиск по имени, email, организации
    const matchesSearch = searchTerm === '' || 
      participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      participant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      participant.organization.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Фильтр по категории
    const matchesCategory = selectedCategory === 'all' || participant.category === selectedCategory;
    
    // Фильтр по статусу оплаты
    const matchesPayment = selectedPaymentStatus === 'all' || participant.paymentStatus === selectedPaymentStatus;
    
    // Фильтр по типу участия
    const matchesType = selectedParticipationType === 'all' || participant.participationType === selectedParticipationType;
    
    return matchesSearch && matchesCategory && matchesPayment && matchesType;
  }) || [];

  // Категории участников для фильтра
  const categories = [
    { value: 'all', label: 'Все категории' },
    { value: 'doctor', label: 'Врачи' },
    { value: 'manager', label: 'Руководители' },
    { value: 'specialist', label: 'Специалисты' },
    { value: 'student', label: 'Студенты' },
    { value: 'other', label: 'Другие' }
  ];

  // Статусы оплаты для фильтра
  const paymentStatuses = [
    { value: 'all', label: 'Все статусы' },
    { value: 'paid', label: 'Оплачено' },
    { value: 'pending', label: 'В обработке' },
    { value: 'unpaid', label: 'Не оплачено' }
  ];

  // Типы участия для фильтра
  const participationTypes = [
    { value: 'all', label: 'Все типы' },
    { value: 'offline', label: 'Офлайн' },
    { value: 'online', label: 'Онлайн' }
  ];

  return (
    <AdminLayout title="Участники">
      <div className="mb-8">
        <h2 className="text-lg font-medium text-gray-900">Управление участниками конференции</h2>
        <p className="mt-1 text-sm text-gray-500">
          Просмотр, добавление, редактирование и удаление участников
        </p>
      </div>

      {/* Панель поиска и фильтров */}
      <div className="bg-white shadow-sm rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
          {/* Поиск */}
          <div className="sm:col-span-6 md:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
              Поиск
            </label>
            <div className="mt-1">
              <input
                type="text"
                name="search"
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Имя, email или организация"
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              />
            </div>
          </div>

          {/* Фильтр по категории */}
          <div className="sm:col-span-6 md:col-span-1">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Категория
            </label>
            <div className="mt-1">
              <select
                id="category"
                name="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Фильтр по статусу оплаты */}
          <div className="sm:col-span-6 md:col-span-1">
            <label htmlFor="paymentStatus" className="block text-sm font-medium text-gray-700">
              Статус оплаты
            </label>
            <div className="mt-1">
              <select
                id="paymentStatus"
                name="paymentStatus"
                value={selectedPaymentStatus}
                onChange={(e) => setSelectedPaymentStatus(e.target.value)}
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              >
                {paymentStatuses.map(status => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Фильтр по типу участия */}
          <div className="sm:col-span-6 md:col-span-1">
            <label htmlFor="participationType" className="block text-sm font-medium text-gray-700">
              Тип участия
            </label>
            <div className="mt-1">
              <select
                id="participationType"
                name="participationType"
                value={selectedParticipationType}
                onChange={(e) => setSelectedParticipationType(e.target.value)}
                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              >
                {participationTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Кнопка добавления */}
          <div className="sm:col-span-6 md:col-span-1 flex items-end">
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 w-full justify-center"
            >
              Добавить
            </button>
          </div>
        </div>
      </div>

      {/* Таблица участников */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Участник
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакты
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Категория
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Тип участия
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус оплаты
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата регистрации
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredParticipants.length > 0 ? (
                filteredParticipants.map((participant) => (
                  <tr key={participant.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{participant.name}</div>
                          <div className="text-sm text-gray-500">{participant.organization}</div>
                          <div className="text-sm text-gray-500">{participant.position}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{participant.email}</div>
                      <div className="text-sm text-gray-500">{participant.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {categories.find(cat => cat.value === participant.category)?.label || participant.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {participant.participationType === 'offline' ? 'Офлайн' : 'Онлайн'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        participant.paymentStatus === 'paid' 
                          ? 'bg-green-100 text-green-800' 
                          : participant.paymentStatus === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}>
                        {participant.paymentStatus === 'paid' 
                          ? 'Оплачено' 
                          : participant.paymentStatus === 'pending'
                            ? 'В обработке'
                            : 'Не оплачено'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {participant.registrationDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        type="button"
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        Редактировать
                      </button>
                      <button
                        type="button"
                        className="text-red-600 hover:text-red-900"
                        onClick={() => {
                          setParticipantToDelete(participant);
                          setShowDeleteConfirm(true);
                        }}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                    Участники не найдены
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Форма добавления участника */}
      {showAddForm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-screen overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Добавление нового участника</h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="px-6 py-4 space-y-6">
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  {/* ФИО */}
                  <div className="sm:col-span-6">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                      ФИО
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-3">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <div className="mt-1">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  {/* Телефон */}
                  <div className="sm:col-span-3">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Телефон
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  {/* Организация */}
                  <div className="sm:col-span-3">
                    <label htmlFor="organization" className="block text-sm font-medium text-gray-700">
                      Организация
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="organization"
                        id="organization"
                        required
                        value={formData.organization}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  {/* Должность */}
                  <div className="sm:col-span-3">
                    <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                      Должность
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="position"
                        id="position"
                        required
                        value={formData.position}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  {/* Категория */}
                  <div className="sm:col-span-2">
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                      Категория
                    </label>
                    <div className="mt-1">
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="doctor">Врач</option>
                        <option value="manager">Руководитель</option>
                        <option value="specialist">Специалист</option>
                        <option value="student">Студент</option>
                        <option value="other">Другое</option>
                      </select>
                    </div>
                  </div>

                  {/* Тип участия */}
                  <div className="sm:col-span-2">
                    <label htmlFor="participationType" className="block text-sm font-medium text-gray-700">
                      Тип участия
                    </label>
                    <div className="mt-1">
                      <select
                        id="participationType"
                        name="participationType"
                        value={formData.participationType}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="offline">Офлайн</option>
                        <option value="online">Онлайн</option>
                      </select>
                    </div>
                  </div>

                  {/* Город */}
                  <div className="sm:col-span-2">
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                      Город
                    </label>
                    <div className="mt-1">
                      <select
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="astana">Астана</option>
                        <option value="almaty">Алматы</option>
                      </select>
                    </div>
                  </div>

                  {/* Статус оплаты */}
                  <div className="sm:col-span-3">
                    <label htmlFor="paymentStatus" className="block text-sm font-medium text-gray-700">
                      Статус оплаты
                    </label>
                    <div className="mt-1">
                      <select
                        id="paymentStatus"
                        name="paymentStatus"
                        value={formData.paymentStatus}
                        onChange={handleChange}
                        className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="unpaid">Не оплачено</option>
                        <option value="pending">В обработке</option>
                        <option value="paid">Оплачено</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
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
        </div>
      )}

      {/* Диалог подтверждения удаления */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="px-6 py-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Подтверждение удаления</h3>
              <p className="text-sm text-gray-500">
                Вы действительно хотите удалить участника "{participantToDelete?.name}"? Это действие нельзя отменить.
              </p>
            </div>
            <div className="px-6 py-4 bg-gray-50 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setParticipantToDelete(null);
                }}
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-3"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
