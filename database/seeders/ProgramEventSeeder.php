<?php

namespace Database\Seeders;

use App\Models\ProgramEvent;
use App\Models\Speaker;
use Illuminate\Database\Seeder;

class ProgramEventSeeder extends Seeder
{
    /**
     * Заполнение базы данных тестовыми событиями программы.
     */
    public function run(): void
    {
        // Получаем ID спикеров для связывания с событиями
        $ivanovId = Speaker::where('name', 'Иванов Иван Иванович')->first()->id ?? null;
        $kimId = Speaker::where('name', 'Ким Сунг Ву')->first()->id ?? null;
        $johnsonId = Speaker::where('name', 'Джонсон Роберт')->first()->id ?? null;
        $petrovaId = Speaker::where('name', 'Петрова Анна Сергеевна')->first()->id ?? null;
        $mehmetId = Speaker::where('name', 'Мехмет Озтюрк')->first()->id ?? null;
        
        // Создаем события программы для Астаны (13 октября)
        $events = [
            // День 1 - Астана (13 октября 2025)
            [
                'title' => 'Регистрация участников',
                'description' => null,
                'city' => 'astana',
                'day' => '2025-10-13',
                'start_time' => '09:00',
                'end_time' => '10:00',
                'section' => null,
                'location' => 'Фойе, Rixos President Astana',
                'is_break' => true,
                'is_registration' => true,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 1,
                'speaker_ids' => [],
            ],
            [
                'title' => 'Открытие конференции',
                'description' => 'Приветственное слово организаторов',
                'city' => 'astana',
                'day' => '2025-10-13',
                'start_time' => '10:00',
                'end_time' => '10:30',
                'section' => 'main',
                'location' => 'Главный зал, Rixos President Astana',
                'is_break' => false,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 2,
                'speaker_ids' => [],
            ],
            [
                'title' => 'Перспективы развития медицинского туризма в Казахстане',
                'description' => 'Доклад о текущем состоянии и перспективах развития медицинского туризма в Казахстане',
                'city' => 'astana',
                'day' => '2025-10-13',
                'start_time' => '10:30',
                'end_time' => '11:30',
                'section' => 'main',
                'location' => 'Главный зал, Rixos President Astana',
                'is_break' => false,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => true,
                'order' => 3,
                'speaker_ids' => [$ivanovId],
            ],
            [
                'title' => 'Кофе-брейк',
                'description' => null,
                'city' => 'astana',
                'day' => '2025-10-13',
                'start_time' => '11:30',
                'end_time' => '12:00',
                'section' => null,
                'location' => 'Фойе, Rixos President Astana',
                'is_break' => true,
                'is_registration' => false,
                'is_coffee_break' => true,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 4,
                'speaker_ids' => [],
            ],
            [
                'title' => 'Опыт Южной Кореи в развитии медицинского туризма',
                'description' => 'Презентация успешных практик и стратегий развития медицинского туризма в Южной Корее',
                'city' => 'astana',
                'day' => '2025-10-13',
                'start_time' => '12:00',
                'end_time' => '13:00',
                'section' => 'main',
                'location' => 'Главный зал, Rixos President Astana',
                'is_break' => false,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 5,
                'speaker_ids' => [$kimId],
            ],
            [
                'title' => 'Обед',
                'description' => null,
                'city' => 'astana',
                'day' => '2025-10-13',
                'start_time' => '13:00',
                'end_time' => '14:00',
                'section' => null,
                'location' => 'Ресторан, Rixos President Astana',
                'is_break' => true,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => true,
                'is_keynote' => false,
                'order' => 6,
                'speaker_ids' => [],
            ],
            
            // День 2 - Алматы (14 октября 2025)
            [
                'title' => 'Регистрация участников',
                'description' => null,
                'city' => 'almaty',
                'day' => '2025-10-14',
                'start_time' => '09:00',
                'end_time' => '09:30',
                'section' => null,
                'location' => 'Фойе, The Ritz-Carlton Almaty',
                'is_break' => true,
                'is_registration' => true,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 1,
                'speaker_ids' => [],
            ],
            [
                'title' => 'Маркетинг медицинских услуг на международном рынке',
                'description' => 'Доклад о стратегиях продвижения медицинских услуг для иностранных пациентов',
                'city' => 'almaty',
                'day' => '2025-10-14',
                'start_time' => '09:30',
                'end_time' => '10:30',
                'section' => 'marketing',
                'location' => 'Главный зал, The Ritz-Carlton Almaty',
                'is_break' => false,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => true,
                'order' => 2,
                'speaker_ids' => [$johnsonId],
            ],
            [
                'title' => 'Кофе-брейк',
                'description' => null,
                'city' => 'almaty',
                'day' => '2025-10-14',
                'start_time' => '10:30',
                'end_time' => '11:00',
                'section' => null,
                'location' => 'Фойе, The Ritz-Carlton Almaty',
                'is_break' => true,
                'is_registration' => false,
                'is_coffee_break' => true,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 3,
                'speaker_ids' => [],
            ],
            [
                'title' => 'Стратегия развития экспорта медицинских услуг в Казахстане',
                'description' => 'Презентация национальной стратегии и программ поддержки экспорта медицинских услуг',
                'city' => 'almaty',
                'day' => '2025-10-14',
                'start_time' => '11:00',
                'end_time' => '12:00',
                'section' => 'strategy',
                'location' => 'Главный зал, The Ritz-Carlton Almaty',
                'is_break' => false,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 4,
                'speaker_ids' => [$petrovaId],
            ],
            
            // День 3 - Астана (15 октября 2025)
            [
                'title' => 'Регистрация участников',
                'description' => null,
                'city' => 'astana',
                'day' => '2025-10-15',
                'start_time' => '09:00',
                'end_time' => '10:00',
                'section' => null,
                'location' => 'Фойе, Rixos President Astana',
                'is_break' => true,
                'is_registration' => true,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 1,
                'speaker_ids' => [],
            ],
            [
                'title' => 'Опыт Турции в развитии медицинского туризма',
                'description' => 'Презентация успешных практик и стратегий развития медицинского туризма в Турции',
                'city' => 'astana',
                'day' => '2025-10-15',
                'start_time' => '10:00',
                'end_time' => '11:00',
                'section' => 'international',
                'location' => 'Главный зал, Rixos President Astana',
                'is_break' => false,
                'is_registration' => false,
                'is_coffee_break' => false,
                'is_lunch' => false,
                'is_keynote' => false,
                'order' => 2,
                'speaker_ids' => [$mehmetId],
            ],
        ];
        
        // Создаем события и связываем их со спикерами
        foreach ($events as $eventData) {
            $speakerIds = $eventData['speaker_ids'] ?? [];
            unset($eventData['speaker_ids']);
            
            $event = ProgramEvent::create($eventData);
            
            if (!empty($speakerIds)) {
                $event->speakers()->attach($speakerIds);
            }
        }
    }
}
