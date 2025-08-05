<?php

namespace Database\Seeders;

use App\Models\Speaker;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class SpeakerSeeder extends Seeder
{
    /**
     * Заполнение базы данных тестовыми спикерами.
     */
    public function run(): void
    {
        // Убедимся, что директория для фото спикеров существует
        Storage::disk('public')->makeDirectory('speakers');
        
        // Создаем спикеров
        $speakers = [
            [
                'name' => 'Иванов Иван Иванович',
                'position' => 'Профессор, д.м.н.',
                'organization' => 'Казахский медицинский университет',
                'bio' => 'Ведущий специалист в области медицинского туризма с 20-летним опытом работы. Автор более 50 научных работ.',
                'photo' => null, // В реальном проекте здесь будет путь к фото
                'presentation_file' => null,
                'event_date' => '2025-10-13',
                'event_time' => '10:00',
                'city' => 'astana',
                'is_keynote' => true,
                'is_international' => false,
                'email' => 'ivanov@example.com',
                'phone' => '+7 (701) 123-45-67',
                'website' => 'https://example.com/ivanov',
                'linkedin' => 'https://linkedin.com/in/ivanov',
                'twitter' => '@ivanov',
            ],
            [
                'name' => 'Ким Сунг Ву',
                'position' => 'Директор по международному сотрудничеству',
                'organization' => 'Seoul Medical Group',
                'bio' => 'Эксперт в области развития медицинского туризма в Южной Корее. Координатор международных проектов.',
                'photo' => null,
                'presentation_file' => null,
                'event_date' => '2025-10-13',
                'event_time' => '11:30',
                'city' => 'astana',
                'is_keynote' => false,
                'is_international' => true,
                'email' => 'kim@seoulmedical.kr',
                'phone' => '+82 2 123 4567',
                'website' => 'https://seoulmedical.kr',
                'linkedin' => 'https://linkedin.com/in/kimsungwu',
                'twitter' => '@kimsungwu',
            ],
            [
                'name' => 'Джонсон Роберт',
                'position' => 'Консультант по медицинскому туризму',
                'organization' => 'International Medical Travel Association',
                'bio' => 'Международный эксперт по маркетингу медицинских услуг. Консультант правительств 12 стран по вопросам развития медицинского туризма.',
                'photo' => null,
                'presentation_file' => null,
                'event_date' => '2025-10-14',
                'event_time' => '09:30',
                'city' => 'almaty',
                'is_keynote' => true,
                'is_international' => true,
                'email' => 'johnson@imta.org',
                'phone' => '+1 (555) 123-4567',
                'website' => 'https://imta.org/experts/johnson',
                'linkedin' => 'https://linkedin.com/in/robertjohnson',
                'twitter' => '@rjohnson_imta',
            ],
            [
                'name' => 'Петрова Анна Сергеевна',
                'position' => 'Заместитель директора',
                'organization' => 'Национальный центр развития здравоохранения',
                'bio' => 'Специалист по стратегическому планированию в здравоохранении. Руководитель проектов по развитию экспорта медицинских услуг.',
                'photo' => null,
                'presentation_file' => null,
                'event_date' => '2025-10-14',
                'event_time' => '11:00',
                'city' => 'almaty',
                'is_keynote' => false,
                'is_international' => false,
                'email' => 'petrova@nrchd.kz',
                'phone' => '+7 (702) 234-56-78',
                'website' => 'https://nrchd.kz',
                'linkedin' => 'https://linkedin.com/in/annapetrova',
                'twitter' => '@petrova_nrchd',
            ],
            [
                'name' => 'Мехмет Озтюрк',
                'position' => 'Руководитель ассоциации медицинского туризма',
                'organization' => 'Turkish Healthcare Tourism Association',
                'bio' => 'Эксперт в области развития медицинского туризма в Турции. Автор книги "Медицинский туризм: опыт Турции".',
                'photo' => null,
                'presentation_file' => null,
                'event_date' => '2025-10-15',
                'event_time' => '10:00',
                'city' => 'astana',
                'is_keynote' => false,
                'is_international' => true,
                'email' => 'mehmet@thta.tr',
                'phone' => '+90 212 123 4567',
                'website' => 'https://thta.tr',
                'linkedin' => 'https://linkedin.com/in/mehmetozturk',
                'twitter' => '@mehmet_thta',
            ],
        ];
        
        foreach ($speakers as $speakerData) {
            Speaker::create($speakerData);
        }
    }
}
