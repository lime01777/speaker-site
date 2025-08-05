<?php

namespace Database\Seeders;

use App\Models\Participant;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class ParticipantSeeder extends Seeder
{
    /**
     * Заполнение базы данных тестовыми участниками конференции.
     */
    public function run(): void
    {
        // Убедимся, что директория для документов участников существует
        Storage::disk('public')->makeDirectory('participants/documents');
        
        // Создаем участников
        $participants = [
            [
                'first_name' => 'Иван',
                'last_name' => 'Иванов',
                'email' => 'ivanov@example.com',
                'phone' => '+7 (701) 123-45-67',
                'organization' => 'Клиника "Здоровье"',
                'position' => 'Главный врач',
                'city' => 'Астана',
                'country' => 'Казахстан',
                'category' => 'doctor',
                'participation_type' => 'offline',
                'participation_city' => 'astana',
                'document_file' => null,
                'additional_info' => 'Интересуют вопросы международной аккредитации медицинских учреждений',
                'registration_date' => '2025-05-15',
                'payment_status' => 'paid',
                'payment_amount' => 50000,
                'payment_date' => '2025-05-20',
                'is_speaker' => false,
                'is_foreign' => false,
            ],
            [
                'first_name' => 'Анна',
                'last_name' => 'Петрова',
                'email' => 'petrova@example.com',
                'phone' => '+7 (702) 234-56-78',
                'organization' => 'Медицинский центр',
                'position' => 'Директор',
                'city' => 'Алматы',
                'country' => 'Казахстан',
                'category' => 'manager',
                'participation_type' => 'offline',
                'participation_city' => 'almaty',
                'document_file' => null,
                'additional_info' => 'Заинтересована в налаживании партнерских отношений с зарубежными клиниками',
                'registration_date' => '2025-05-14',
                'payment_status' => 'pending',
                'payment_amount' => 40000,
                'payment_date' => null,
                'is_speaker' => false,
                'is_foreign' => false,
            ],
            [
                'first_name' => 'John',
                'last_name' => 'Smith',
                'email' => 'smith@example.com',
                'phone' => '+1 (555) 123-4567',
                'organization' => 'International Health',
                'position' => 'Medical Tourism Manager',
                'city' => 'New York',
                'country' => 'USA',
                'category' => 'specialist',
                'participation_type' => 'online',
                'participation_city' => null,
                'document_file' => null,
                'additional_info' => 'Looking for partnership opportunities with Kazakhstan medical institutions',
                'registration_date' => '2025-05-13',
                'payment_status' => 'unpaid',
                'payment_amount' => 20000,
                'payment_date' => null,
                'is_speaker' => false,
                'is_foreign' => true,
            ],
            [
                'first_name' => 'Мария',
                'last_name' => 'Сидорова',
                'email' => 'sidorova@example.com',
                'phone' => '+7 (705) 345-67-89',
                'organization' => 'Медицинский университет',
                'position' => 'Студент',
                'city' => 'Караганда',
                'country' => 'Казахстан',
                'category' => 'student',
                'participation_type' => 'offline',
                'participation_city' => 'astana',
                'document_file' => null,
                'additional_info' => 'Пишу дипломную работу по теме медицинского туризма',
                'registration_date' => '2025-06-01',
                'payment_status' => 'paid',
                'payment_amount' => 15000,
                'payment_date' => '2025-06-05',
                'is_speaker' => false,
                'is_foreign' => false,
            ],
            [
                'first_name' => 'Александр',
                'last_name' => 'Новиков',
                'email' => 'novikov@example.com',
                'phone' => '+7 (707) 456-78-90',
                'organization' => 'Туристическое агентство "МедТур"',
                'position' => 'Менеджер по медицинскому туризму',
                'city' => 'Астана',
                'country' => 'Казахстан',
                'category' => 'specialist',
                'participation_type' => 'offline',
                'participation_city' => 'astana',
                'document_file' => null,
                'additional_info' => 'Опыт организации медицинских туров в Южную Корею и Турцию',
                'registration_date' => '2025-06-10',
                'payment_status' => 'paid',
                'payment_amount' => 40000,
                'payment_date' => '2025-06-15',
                'is_speaker' => false,
                'is_foreign' => false,
            ],
            [
                'first_name' => 'Elena',
                'last_name' => 'Popova',
                'email' => 'popova@example.com',
                'phone' => '+7 (495) 123-45-67',
                'organization' => 'Moscow Medical Center',
                'position' => 'Head of International Department',
                'city' => 'Moscow',
                'country' => 'Russia',
                'category' => 'specialist',
                'participation_type' => 'offline',
                'participation_city' => 'astana',
                'document_file' => null,
                'additional_info' => 'Interested in cooperation with Kazakhstan medical institutions',
                'registration_date' => '2025-06-20',
                'payment_status' => 'paid',
                'payment_amount' => 40000,
                'payment_date' => '2025-06-25',
                'is_speaker' => false,
                'is_foreign' => true,
            ],
            [
                'first_name' => 'Mehmet',
                'last_name' => 'Yilmaz',
                'email' => 'yilmaz@example.com',
                'phone' => '+90 212 123 4567',
                'organization' => 'Istanbul Health Tourism Association',
                'position' => 'Director',
                'city' => 'Istanbul',
                'country' => 'Turkey',
                'category' => 'specialist',
                'participation_type' => 'offline',
                'participation_city' => 'almaty',
                'document_file' => null,
                'additional_info' => 'Would like to share Turkish experience in medical tourism development',
                'registration_date' => '2025-07-01',
                'payment_status' => 'paid',
                'payment_amount' => 40000,
                'payment_date' => '2025-07-05',
                'is_speaker' => false,
                'is_foreign' => true,
            ],
        ];
        
        foreach ($participants as $participantData) {
            Participant::create($participantData);
        }
    }
}
