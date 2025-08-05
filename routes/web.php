<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ParticipantController;
use App\Http\Controllers\Admin\SpeakerController;
use App\Http\Controllers\Admin\SponsorController;
use App\Http\Controllers\Admin\ProgramController;
use App\Http\Controllers\Admin\SettingController;

// Публичные маршруты сайта
Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/speakers', function () {
    return Inertia::render('Speakers');
})->name('speakers');

Route::get('/registration', function () {
    return Inertia::render('Registration');
})->name('registration');

Route::get('/fees', function () {
    return Inertia::render('Fees');
})->name('fees');

Route::get('/program', function () {
    return Inertia::render('Program');
})->name('program');

Route::get('/contacts', function () {
    return Inertia::render('Contacts');
})->name('contacts');

// Маршруты админ-панели (требуют аутентификации)
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    // Дашборд
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
    
    // Участники
    Route::resource('participants', ParticipantController::class);
    Route::get('participants/export', [ParticipantController::class, 'export'])->name('participants.export');
    
    // Спикеры
    Route::resource('speakers', SpeakerController::class);
    
    // Спонсоры
    Route::resource('sponsors', SponsorController::class);
    
    // Программа
    Route::resource('program', ProgramController::class);
    
    // Настройки
    Route::get('/settings', [SettingController::class, 'index'])->name('settings.index');
    Route::post('/settings', [SettingController::class, 'update'])->name('settings.update');
});

// Маршрут для переключения языка
Route::get('language/{locale}', function ($locale) {
    if (in_array($locale, ['ru', 'kk', 'en'])) {
        session()->put('locale', $locale);
    }
    return redirect()->back();
})->name('language.switch');
