<?php

namespace Database\Seeders;

use App\Models\Sponsor;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class SponsorSeeder extends Seeder
{
    /**
     * Заполнение базы данных тестовыми спонсорами.
     */
    public function run(): void
    {
        // Убедимся, что директории для логотипов и контрактов существуют
        Storage::disk('public')->makeDirectory('sponsors/logos');
        Storage::disk('public')->makeDirectory('sponsors/contracts');
        
        // Создаем спонсоров
        $sponsors = [
            [
                'name' => 'Национальный медицинский холдинг',
                'category' => 'general',
                'website' => 'https://nmh.kz',
                'description' => 'Крупнейший медицинский холдинг Казахстана, объединяющий ведущие клиники страны.',
                'logo' => null, // В реальном проекте здесь будет путь к логотипу
                'contact_person' => 'Ахметов Арман',
                'email' => 'akhmetov@nmh.kz',
                'phone' => '+7 (717) 123-45-67',
                'payment_status' => 'paid',
                'payment_amount' => 5000000,
                'payment_date' => '2025-05-15',
                'contract_file' => null,
                'contract_number' => 'NMH-2025-001',
                'contract_date' => '2025-04-01',
                'is_active' => true,
            ],
            [
                'name' => 'Medical Tourism Association',
                'category' => 'gold',
                'website' => 'https://medicaltourism.com',
                'description' => 'Международная ассоциация медицинского туризма, объединяющая экспертов и организации из более чем 100 стран.',
                'logo' => null,
                'contact_person' => 'John Smith',
                'email' => 'john@medicaltourism.com',
                'phone' => '+1 (555) 123-4567',
                'payment_status' => 'paid',
                'payment_amount' => 3000000,
                'payment_date' => '2025-05-20',
                'contract_file' => null,
                'contract_number' => 'MTA-2025-001',
                'contract_date' => '2025-04-15',
                'is_active' => true,
            ],
            [
                'name' => 'Клиника "Здоровье"',
                'category' => 'silver',
                'website' => 'https://zdorovie.kz',
                'description' => 'Многопрофильная клиника с современным оборудованием и высококвалифицированными специалистами.',
                'logo' => null,
                'contact_person' => 'Иванова Елена',
                'email' => 'ivanova@zdorovie.kz',
                'phone' => '+7 (727) 234-56-78',
                'payment_status' => 'pending',
                'payment_amount' => 1500000,
                'payment_date' => null,
                'contract_file' => null,
                'contract_number' => 'ZDR-2025-001',
                'contract_date' => '2025-05-01',
                'is_active' => true,
            ],
            [
                'name' => 'Медицинский центр "Авиценна"',
                'category' => 'bronze',
                'website' => 'https://avicenna.kz',
                'description' => 'Специализированный медицинский центр с фокусом на реабилитацию и восстановительное лечение.',
                'logo' => null,
                'contact_person' => 'Сергеев Павел',
                'email' => 'sergeev@avicenna.kz',
                'phone' => '+7 (727) 345-67-89',
                'payment_status' => 'paid',
                'payment_amount' => 800000,
                'payment_date' => '2025-06-01',
                'contract_file' => null,
                'contract_number' => 'AVC-2025-001',
                'contract_date' => '2025-05-10',
                'is_active' => true,
            ],
            [
                'name' => 'Фармацевтическая компания "ФармГрупп"',
                'category' => 'partner',
                'website' => 'https://pharmgroup.kz',
                'description' => 'Ведущий дистрибьютор фармацевтической продукции в Казахстане.',
                'logo' => null,
                'contact_person' => 'Алиев Руслан',
                'email' => 'aliev@pharmgroup.kz',
                'phone' => '+7 (717) 456-78-90',
                'payment_status' => 'unpaid',
                'payment_amount' => 500000,
                'payment_date' => null,
                'contract_file' => null,
                'contract_number' => 'PG-2025-001',
                'contract_date' => '2025-06-01',
                'is_active' => false,
            ],
        ];
        
        foreach ($sponsors as $sponsorData) {
            Sponsor::create($sponsorData);
        }
    }
}
