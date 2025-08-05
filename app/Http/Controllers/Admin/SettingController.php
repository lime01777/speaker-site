<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Контроллер для управления настройками сайта
 */
class SettingController extends Controller
{
    /**
     * Отображение страницы настроек
     *
     * @return \Inertia\Response
     */
    public function index()
    {
        // Получение всех настроек
        $settings = Setting::getAllSettings();
        
        // Если настройки еще не созданы, устанавливаем значения по умолчанию
        if (empty($settings)) {
            $this->setDefaultSettings();
            $settings = Setting::getAllSettings();
        }
        
        // Логирование действия
        Log::info('Администратор просмотрел настройки сайта');
        
        return Inertia::render('Admin/Settings', [
            'settings' => $settings
        ]);
    }

    /**
     * Обновление настроек сайта
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function update(Request $request)
    {
        // Валидация данных
        $validated = $request->validate([
            'siteName' => 'required|string|max:255',
            'siteDescription' => 'required|string',
            'conferenceStartDate' => 'required|date',
            'conferenceEndDate' => 'required|date|after_or_equal:conferenceStartDate',
            'registrationEndDate' => 'required|date|before_or_equal:conferenceEndDate',
            'earlyBirdEndDate' => 'required|date|before_or_equal:registrationEndDate',
            'emailNotifications' => 'boolean',
            'adminEmail' => 'required|email',
            'telegramBotToken' => 'nullable|string',
            'googleMapsApiKey' => 'nullable|string',
            'astanaVenue' => 'required|string|max:255',
            'almatyVenue' => 'required|string|max:255',
            'defaultLanguage' => 'required|in:ru,kk,en',
        ]);
        
        // Обновление настроек
        foreach ($validated as $key => $value) {
            $type = 'string';
            
            if (is_bool($value)) {
                $type = 'boolean';
            } elseif (in_array($key, ['conferenceStartDate', 'conferenceEndDate', 'registrationEndDate', 'earlyBirdEndDate'])) {
                $type = 'date';
            }
            
            $group = 'general';
            
            if (in_array($key, ['conferenceStartDate', 'conferenceEndDate', 'registrationEndDate', 'earlyBirdEndDate'])) {
                $group = 'dates';
            } elseif (in_array($key, ['emailNotifications', 'adminEmail'])) {
                $group = 'notifications';
            } elseif (in_array($key, ['telegramBotToken', 'googleMapsApiKey'])) {
                $group = 'integrations';
            } elseif (in_array($key, ['astanaVenue', 'almatyVenue'])) {
                $group = 'locations';
            }
            
            Setting::set($key, $value, $type, $group);
        }
        
        // Логирование действия
        Log::info('Администратор обновил настройки сайта', [
            'updated_keys' => array_keys($validated)
        ]);
        
        return redirect()->route('admin.settings.index')
                         ->with('success', 'Настройки успешно обновлены');
    }

    /**
     * Установка настроек по умолчанию
     *
     * @return void
     */
    private function setDefaultSettings()
    {
        $defaultSettings = [
            // Общие настройки
            'siteName' => [
                'value' => 'Международная конференция по медицинскому туризму',
                'type' => 'string',
                'group' => 'general'
            ],
            'siteDescription' => [
                'value' => 'Развитие медицинского туризма в Казахстане: перспективы и возможности',
                'type' => 'string',
                'group' => 'general'
            ],
            'defaultLanguage' => [
                'value' => 'ru',
                'type' => 'string',
                'group' => 'general'
            ],
            
            // Даты и сроки
            'conferenceStartDate' => [
                'value' => '2025-10-13',
                'type' => 'date',
                'group' => 'dates'
            ],
            'conferenceEndDate' => [
                'value' => '2025-10-17',
                'type' => 'date',
                'group' => 'dates'
            ],
            'registrationEndDate' => [
                'value' => '2025-09-30',
                'type' => 'date',
                'group' => 'dates'
            ],
            'earlyBirdEndDate' => [
                'value' => '2025-07-31',
                'type' => 'date',
                'group' => 'dates'
            ],
            
            // Уведомления
            'emailNotifications' => [
                'value' => true,
                'type' => 'boolean',
                'group' => 'notifications'
            ],
            'adminEmail' => [
                'value' => 'admin@medtourism.kz',
                'type' => 'string',
                'group' => 'notifications'
            ],
            
            // Интеграции
            'telegramBotToken' => [
                'value' => '',
                'type' => 'string',
                'group' => 'integrations'
            ],
            'googleMapsApiKey' => [
                'value' => '',
                'type' => 'string',
                'group' => 'integrations'
            ],
            
            // Места проведения
            'astanaVenue' => [
                'value' => 'Rixos President Astana',
                'type' => 'string',
                'group' => 'locations'
            ],
            'almatyVenue' => [
                'value' => 'The Ritz-Carlton Almaty',
                'type' => 'string',
                'group' => 'locations'
            ],
        ];
        
        foreach ($defaultSettings as $key => $setting) {
            Setting::set($key, $setting['value'], $setting['type'], $setting['group']);
        }
        
        // Логирование действия
        Log::info('Установлены настройки по умолчанию');
    }
}
