<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Создание тестового пользователя
        User::factory()->create([
            'name' => 'Администратор',
            'email' => 'admin@medtourism.kz',
        ]);
        
        // Запуск сидеров для моделей админ-панели
        $this->call([
            SpeakerSeeder::class,
            SponsorSeeder::class,
            ProgramEventSeeder::class,
            SettingSeeder::class,
            ParticipantSeeder::class,
        ]);
    }
}
