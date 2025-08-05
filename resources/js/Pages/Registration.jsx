import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';
import MainLayout from '../Layouts/MainLayout';

/**
 * Страница регистрации участников конференции
 */
export default function Registration() {
  // Категории участников
  const participantCategories = [
    { id: 'delegate', name: 'Делегат' },
    { id: 'speaker', name: 'Спикер' },
    { id: 'sponsor', name: 'Спонсор' },
    { id: 'media', name: 'Представитель СМИ' },
    { id: 'organizer', name: 'Организатор' }
  ];

  // Формы участия
  const participationForms = [
    { id: 'offline', name: 'Офлайн' },
    { id: 'online', name: 'Онлайн' }
  ];

  // Города проведения
  const cities = [
    { id: 'astana', name: 'Астана (13-15 октября 2025)' },
    { id: 'almaty', name: 'Алматы (16-17 октября 2025)' },
    { id: 'both', name: 'Оба города' }
  ];

  // Состояние формы с использованием Inertia useForm
  const { data, setData, post, processing, errors, reset } = useForm({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    position: '',
    country: 'Казахстан',
    city: '',
    category: 'delegate',
    participationForm: 'offline',
    participationCity: 'astana',
    dietaryRequirements: '',
    additionalRequirements: '',
    file: null,
    agreement: false
  });

  // Состояние для отображения сообщения об успешной отправке
  const [submitted, setSubmitted] = useState(false);
  
  // Обработка изменения полей формы
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'checkbox') {
      setData(name, checked);
    } else if (type === 'file') {
      setData(name, files[0]);
    } else {
      setData(name, value);
    }
  };

  // Обработка отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    
    post(route('registration.store'), {
      onSuccess: () => {
        reset();
        setSubmitted(true);
        window.scrollTo(0, 0);
      }
    });
  };

  return (
    <MainLayout title="Регистрация">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Регистрация участников</h1>
        
        {/* Сообщение об успешной отправке */}
        {submitted && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">
                  Ваша заявка на участие успешно отправлена! Мы отправили подтверждение на указанный вами email.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white shadow-sm rounded-lg p-6">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Персональная информация */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Персональная информация</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                      Имя *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      id="firstName"
                      value={data.firstName}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.firstName ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                      Фамилия *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      id="lastName"
                      value={data.lastName}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.lastName ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Контактная информация */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Контактная информация</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={data.email}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.email ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Телефон *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={data.phone}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.phone ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Информация об организации */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Информация об организации</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-gray-700">
                      Организация *
                    </label>
                    <input
                      type="text"
                      name="organization"
                      id="organization"
                      value={data.organization}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.organization ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.organization && (
                      <p className="mt-1 text-sm text-red-600">{errors.organization}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                      Должность *
                    </label>
                    <input
                      type="text"
                      name="position"
                      id="position"
                      value={data.position}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.position ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.position && (
                      <p className="mt-1 text-sm text-red-600">{errors.position}</p>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                      Страна *
                    </label>
                    <input
                      type="text"
                      name="country"
                      id="country"
                      value={data.country}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.country ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.country && (
                      <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                      Город *
                    </label>
                    <input
                      type="text"
                      name="city"
                      id="city"
                      value={data.city}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.city ? 'border-red-500' : ''}`}
                      required
                    />
                    {errors.city && (
                      <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Информация об участии */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Информация об участии</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                      Категория участия *
                    </label>
                    <select
                      name="category"
                      id="category"
                      value={data.category}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.category ? 'border-red-500' : ''}`}
                      required
                    >
                      {participantCategories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="participationForm" className="block text-sm font-medium text-gray-700">
                      Форма участия *
                    </label>
                    <select
                      name="participationForm"
                      id="participationForm"
                      value={data.participationForm}
                      onChange={handleChange}
                      className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.participationForm ? 'border-red-500' : ''}`}
                      required
                    >
                      {participationForms.map((form) => (
                        <option key={form.id} value={form.id}>
                          {form.name}
                        </option>
                      ))}
                    </select>
                    {errors.participationForm && (
                      <p className="mt-1 text-sm text-red-600">{errors.participationForm}</p>
                    )}
                  </div>
                  {data.participationForm === 'offline' && (
                    <div>
                      <label htmlFor="participationCity" className="block text-sm font-medium text-gray-700">
                        Город проведения *
                      </label>
                      <select
                        name="participationCity"
                        id="participationCity"
                        value={data.participationCity}
                        onChange={handleChange}
                        className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 ${errors.participationCity ? 'border-red-500' : ''}`}
                        required={data.participationForm === 'offline'}
                      >
                        {cities.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city.name}
                          </option>
                        ))}
                      </select>
                      {errors.participationCity && (
                        <p className="mt-1 text-sm text-red-600">{errors.participationCity}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Дополнительная информация */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Дополнительная информация</h2>
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="dietaryRequirements" className="block text-sm font-medium text-gray-700">
                      Диетические предпочтения
                    </label>
                    <input
                      type="text"
                      name="dietaryRequirements"
                      id="dietaryRequirements"
                      value={data.dietaryRequirements}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="additionalRequirements" className="block text-sm font-medium text-gray-700">
                      Дополнительные требования или комментарии
                    </label>
                    <textarea
                      name="additionalRequirements"
                      id="additionalRequirements"
                      rows={3}
                      value={data.additionalRequirements}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="file" className="block text-sm font-medium text-gray-700">
                      Загрузить документ (резюме, тезисы и т.д.)
                    </label>
                    <input
                      type="file"
                      name="file"
                      id="file"
                      onChange={handleChange}
                      className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      Максимальный размер файла: 5 МБ. Поддерживаемые форматы: PDF, DOC, DOCX.
                    </p>
                    {errors.file && (
                      <p className="mt-1 text-sm text-red-600">{errors.file}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Согласие на обработку персональных данных */}
              <div>
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="agreement"
                      name="agreement"
                      type="checkbox"
                      checked={data.agreement}
                      onChange={handleChange}
                      className={`h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${errors.agreement ? 'border-red-500' : ''}`}
                      required
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="agreement" className="font-medium text-gray-700">
                      Я согласен на обработку моих персональных данных *
                    </label>
                    <p className="text-gray-500">
                      Нажимая кнопку "Отправить", вы даете согласие на обработку персональных данных в соответствии с Политикой конфиденциальности.
                    </p>
                    {errors.agreement && (
                      <p className="mt-1 text-sm text-red-600">{errors.agreement}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Кнопка отправки */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={processing}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {processing ? 'Отправка...' : 'Отправить заявку'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}
