import React, { useState, useEffect } from 'react';

/**
 * Компонент обратного отсчета до начала конференции
 * @param {Object} props - Свойства компонента
 * @param {string} props.targetDate - Дата начала конференции в формате 'YYYY-MM-DD'
 */
export default function CountdownTimer({ targetDate }) {
  // Состояния для хранения оставшегося времени
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    // Функция для расчета оставшегося времени
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate) - new Date();
      
      // Если дата уже прошла
      if (difference <= 0) {
        setIsExpired(true);
        return;
      }
      
      // Расчет дней, часов, минут и секунд
      setDays(Math.floor(difference / (1000 * 60 * 60 * 24)));
      setHours(Math.floor((difference / (1000 * 60 * 60)) % 24));
      setMinutes(Math.floor((difference / 1000 / 60) % 60));
      setSeconds(Math.floor((difference / 1000) % 60));
    };

    // Инициализация таймера
    calculateTimeLeft();
    
    // Обновление таймера каждую секунду
    const timer = setInterval(calculateTimeLeft, 1000);
    
    // Очистка таймера при размонтировании компонента
    return () => clearInterval(timer);
  }, [targetDate]);

  // Если время истекло, показываем сообщение о начале конференции
  if (isExpired) {
    return (
      <div className="text-center py-8">
        <h2 className="text-2xl font-bold text-blue-600">Конференция началась!</h2>
        <p className="mt-2 text-gray-600">Присоединяйтесь к нам прямо сейчас</p>
      </div>
    );
  }

  // Отображение таймера обратного отсчета
  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-center mb-6">До начала конференции осталось:</h2>
      <div className="grid grid-cols-4 gap-4 max-w-xl mx-auto">
        {/* Дни */}
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-lg shadow-lg p-4 w-full">
            <div className="text-4xl font-bold text-blue-600 text-center">{days}</div>
          </div>
          <div className="text-gray-600 mt-2">дней</div>
        </div>
        
        {/* Часы */}
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-lg shadow-lg p-4 w-full">
            <div className="text-4xl font-bold text-blue-600 text-center">{hours}</div>
          </div>
          <div className="text-gray-600 mt-2">часов</div>
        </div>
        
        {/* Минуты */}
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-lg shadow-lg p-4 w-full">
            <div className="text-4xl font-bold text-blue-600 text-center">{minutes}</div>
          </div>
          <div className="text-gray-600 mt-2">минут</div>
        </div>
        
        {/* Секунды */}
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-lg shadow-lg p-4 w-full">
            <div className="text-4xl font-bold text-blue-600 text-center">{seconds}</div>
          </div>
          <div className="text-gray-600 mt-2">секунд</div>
        </div>
      </div>
    </div>
  );
}
