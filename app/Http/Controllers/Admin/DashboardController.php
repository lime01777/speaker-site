<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Participant;
use App\Models\Speaker;
use App\Models\Sponsor;
use App\Models\ProgramEvent;
use App\Models\Setting;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Контроллер для дашборда административной панели
 */
class DashboardController extends Controller
{
    /**
     * Отображение дашборда с основной статистикой
     *
     * @return \Inertia\Response
     */
    public function index()
    {
        // Получаем общее количество участников
        $totalParticipants = Participant::count();
        
        // Получаем количество новых участников за последние 7 дней
        $participantsChange = Participant::where('registration_date', '>=', Carbon::now()->subDays(7))->count();
        
        // Получаем количество иностранных участников
        $foreignParticipants = Participant::where('is_foreign', true)->count();
        
        // Получаем количество новых иностранных участников за последние 7 дней
        $foreignParticipantsChange = Participant::where('is_foreign', true)
            ->where('registration_date', '>=', Carbon::now()->subDays(7))
            ->count();
        
        // Получаем общее количество спикеров
        $speakers = Speaker::count();
        
        // Получаем количество новых спикеров за последние 7 дней
        $speakersChange = Speaker::where('created_at', '>=', Carbon::now()->subDays(7))->count();
        
        // Получаем общее количество спонсоров
        $sponsors = Sponsor::count();
        
        // Получаем количество новых спонсоров за последние 7 дней
        $sponsorsChange = Sponsor::where('created_at', '>=', Carbon::now()->subDays(7))->count();
        
        // Получаем последние регистрации участников
        $recentRegistrations = Participant::orderBy('registration_date', 'desc')
            ->take(5)
            ->get()
            ->map(function ($participant) {
                return [
                    'id' => $participant->id,
                    'name' => $participant->first_name . ' ' . $participant->last_name,
                    'email' => $participant->email,
                    'organization' => $participant->organization,
                    'date' => $participant->registration_date,
                ];
            });
        
        // Получаем статистику по категориям участников
        $participantsByCategory = Participant::select('category', DB::raw('count(*) as count'))
            ->groupBy('category')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->category => $item->count];
            });
        
        // Получаем статистику по типам участия
        $participantsByType = Participant::select('participation_type', DB::raw('count(*) as count'))
            ->groupBy('participation_type')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->participation_type => $item->count];
            });
        
        // Получаем статистику по городам проведения
        $participantsByCity = Participant::select('participation_city', DB::raw('count(*) as count'))
            ->whereNotNull('participation_city')
            ->groupBy('participation_city')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->participation_city => $item->count];
            });
        
        // Получаем статистику по статусам оплаты
        $participantsByPaymentStatus = Participant::select('payment_status', DB::raw('count(*) as count'))
            ->groupBy('payment_status')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->payment_status => $item->count];
            });
        
        // Получаем статистику регистраций по дням за последние 30 дней
        $registrationsByDay = Participant::select(DB::raw('DATE(registration_date) as date'), DB::raw('count(*) as count'))
            ->where('registration_date', '>=', Carbon::now()->subDays(30))
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->mapWithKeys(function ($item) {
                return [$item->date => $item->count];
            });
        
        // Получаем статистику по программе
        $programStats = [
            'total' => ProgramEvent::count(),
            'astana' => ProgramEvent::where('city', 'astana')->count(),
            'almaty' => ProgramEvent::where('city', 'almaty')->count(),
            'keynotes' => ProgramEvent::where('is_keynote', true)->count(),
        ];
        
        // Логирование действия
        Log::info('Администратор просмотрел дашборд');
        
        // Формируем статистику для передачи в представление
        $stats = [
            'totalParticipants' => $totalParticipants,
            'participantsChange' => $participantsChange,
            'foreignParticipants' => $foreignParticipants,
            'foreignParticipantsChange' => $foreignParticipantsChange,
            'speakers' => $speakers,
            'speakersChange' => $speakersChange,
            'sponsors' => $sponsors,
            'sponsorsChange' => $sponsorsChange,
            'recentRegistrations' => $recentRegistrations,
            'participantsByCategory' => $participantsByCategory,
            'participantsByType' => $participantsByType,
            'participantsByCity' => $participantsByCity,
            'participantsByPaymentStatus' => $participantsByPaymentStatus,
            'registrationsByDay' => $registrationsByDay,
            'programStats' => $programStats,
        ];
        
        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats
        ]);
    }
}
