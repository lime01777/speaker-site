<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Заполнение базы данных настройками сайта по умолчанию.
     */
    public function run(): void
    {
        $settings = [
            // Общие настройки сайта
            [
                'key' => 'site_name',
                'value' => 'Международная конференция и выставка «Развитие медицинского туризма в Казахстане: перспективы и возможности»',
                'type' => 'string',
                'group' => 'general',
            ],
            [
                'key' => 'site_description',
                'value' => 'Международная конференция и выставка, посвященная развитию медицинского туризма в Казахстане',
                'type' => 'string',
                'group' => 'general',
            ],
            [
                'key' => 'default_language',
                'value' => 'ru',
                'type' => 'string',
                'group' => 'general',
            ],
            
            // Настройки конференции
            [
                'key' => 'conference_start_date',
                'value' => '2025-10-13',
                'type' => 'date',
                'group' => 'conference',
            ],
            [
                'key' => 'conference_end_date',
                'value' => '2025-10-17',
                'type' => 'date',
                'group' => 'conference',
            ],
            [
                'key' => 'registration_end_date',
                'value' => '2025-09-30',
                'type' => 'date',
                'group' => 'conference',
            ],
            [
                'key' => 'early_bird_end_date',
                'value' => '2025-07-31',
                'type' => 'date',
                'group' => 'conference',
            ],
            [
                'key' => 'astana_venue',
                'value' => 'Rixos President Astana',
                'type' => 'string',
                'group' => 'conference',
            ],
            [
                'key' => 'almaty_venue',
                'value' => 'The Ritz-Carlton Almaty',
                'type' => 'string',
                'group' => 'conference',
            ],
            
            // Настройки уведомлений
            [
                'key' => 'email_notifications',
                'value' => 'true',
                'type' => 'boolean',
                'group' => 'notifications',
            ],
            [
                'key' => 'admin_email',
                'value' => 'admin@medtourism.kz',
                'type' => 'string',
                'group' => 'notifications',
            ],
            
            // Настройки API
            [
                'key' => 'telegram_bot_token',
                'value' => '',
                'type' => 'string',
                'group' => 'api',
            ],
            [
                'key' => 'google_maps_api_key',
                'value' => '',
                'type' => 'string',
                'group' => 'api',
            ],
            
            // Настройки регистрационных взносов
            [
                'key' => 'fee_doctor_early',
                'value' => '50000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_doctor_regular',
                'value' => '70000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_specialist_early',
                'value' => '40000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_specialist_regular',
                'value' => '60000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_student_early',
                'value' => '15000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_student_regular',
                'value' => '25000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_online_early',
                'value' => '20000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            [
                'key' => 'fee_online_regular',
                'value' => '30000',
                'type' => 'integer',
                'group' => 'fees',
            ],
            
            // Счетчики участников
            [
                'key' => 'counter_total_participants',
                'value' => '97',
                'type' => 'integer',
                'group' => 'counters',
            ],
            [
                'key' => 'counter_foreign_participants',
                'value' => '23',
                'type' => 'integer',
                'group' => 'counters',
            ],
            [
                'key' => 'counter_speakers',
                'value' => '15',
                'type' => 'integer',
                'group' => 'counters',
            ],
            [
                'key' => 'counter_sponsors',
                'value' => '8',
                'type' => 'integer',
                'group' => 'counters',
            ],
        ];
        
        foreach ($settings as $settingData) {
            Setting::create($settingData);
        }
    }
}
