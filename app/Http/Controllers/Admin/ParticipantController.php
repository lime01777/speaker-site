<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Participant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Контроллер для управления участниками конференции
 */
class ParticipantController extends Controller
{
    /**
     * Отображение списка участников
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request)
    {
        // Получение параметров фильтрации
        $category = $request->input('category', 'all');
        $paymentStatus = $request->input('payment_status', 'all');
        $participationType = $request->input('participation_type', 'all');
        $search = $request->input('search', '');
        
        // Запрос к базе данных с фильтрацией
        $query = Participant::query();
        
        // Фильтр по категории
        if ($category !== 'all') {
            $query->where('category', $category);
        }
        
        // Фильтр по статусу оплаты
        if ($paymentStatus !== 'all') {
            $query->where('payment_status', $paymentStatus);
        }
        
        // Фильтр по типу участия
        if ($participationType !== 'all') {
            $query->where('participation_type', $participationType);
        }
        
        // Поиск по имени, email или организации
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('organization', 'like', "%{$search}%");
            });
        }
        
        // Получение участников с пагинацией
        $participants = $query->orderBy('created_at', 'desc')
                             ->paginate(10)
                             ->withQueryString()
                             ->through(function ($participant) {
                                 return [
                                     'id' => $participant->id,
                                     'name' => $participant->name,
                                     'email' => $participant->email,
                                     'phone' => $participant->phone,
                                     'organization' => $participant->organization,
                                     'position' => $participant->position,
                                     'category' => $participant->category,
                                     'categoryText' => $participant->category_text,
                                     'participationType' => $participant->participation_type,
                                     'participationTypeText' => $participant->participation_type_text,
                                     'city' => $participant->city,
                                     'cityText' => $participant->city_text,
                                     'paymentStatus' => $participant->payment_status,
                                     'paymentStatusText' => $participant->payment_status_text,
                                     'isForeign' => $participant->is_foreign,
                                     'country' => $participant->country,
                                     'registrationDate' => $participant->created_at->format('Y-m-d'),
                                     'documentUrl' => $participant->document_url,
                                 ];
                             });
        
        // Логирование действия
        Log::info('Администратор просмотрел список участников', [
            'filters' => [
                'category' => $category,
                'payment_status' => $paymentStatus,
                'participation_type' => $participationType,
                'search' => $search,
            ],
            'total' => $participants->total(),
        ]);
        
        // Статистика для отображения на странице
        $stats = [
            'total' => Participant::count(),
            'foreign' => Participant::where('is_foreign', true)->count(),
            'paid' => Participant::where('payment_status', 'paid')->count(),
            'pending' => Participant::where('payment_status', 'pending')->count(),
            'unpaid' => Participant::where('payment_status', 'unpaid')->count(),
            'online' => Participant::where('participation_type', 'online')->count(),
            'offline' => Participant::where('participation_type', 'offline')->count(),
            'byCategory' => [
                'doctor' => Participant::where('category', 'doctor')->count(),
                'manager' => Participant::where('category', 'manager')->count(),
                'specialist' => Participant::where('category', 'specialist')->count(),
                'student' => Participant::where('category', 'student')->count(),
                'other' => Participant::where('category', 'other')->count(),
            ],
        ];
        
        return Inertia::render('Admin/Participants', [
            'participants' => $participants,
            'stats' => $stats,
            'filters' => [
                'category' => $category,
                'paymentStatus' => $paymentStatus,
                'participationType' => $participationType,
                'search' => $search,
            ],
        ]);
    }

    /**
     * Отображение формы создания нового участника
     *
     * @return \Inertia\Response
     */
    public function create()
    {
        return Inertia::render('Admin/ParticipantForm', [
            'isEditing' => false,
        ]);
    }

    /**
     * Сохранение нового участника
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        // Валидация данных
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:participants,email',
            'phone' => 'nullable|string|max:20',
            'organization' => 'nullable|string|max:255',
            'position' => 'nullable|string|max:255',
            'category' => 'required|in:doctor,manager,specialist,student,other',
            'participation_type' => 'required|in:online,offline',
            'city' => 'nullable|in:astana,almaty',
            'payment_status' => 'required|in:unpaid,pending,paid',
            'payment_amount' => 'nullable|numeric',
            'payment_method' => 'nullable|string|max:100',
            'payment_date' => 'nullable|date',
            'country' => 'nullable|string|max:100',
            'is_foreign' => 'boolean',
            'additional_info' => 'nullable|string',
            'document' => 'nullable|file|max:10240', // Максимум 10MB
        ]);
        
        // Обработка загрузки документа
        if ($request->hasFile('document')) {
            $path = $request->file('document')->store('participants/documents', 'public');
            $validated['document_path'] = $path;
        }
        
        // Создание участника
        $participant = Participant::create($validated);
        
        // Логирование действия
        Log::info('Администратор создал нового участника', [
            'participant_id' => $participant->id,
            'participant_name' => $participant->name,
            'participant_email' => $participant->email,
        ]);
        
        return redirect()->route('admin.participants.index')
                         ->with('success', 'Участник успешно добавлен');
    }

    /**
     * Отображение формы редактирования участника
     *
     * @param  \App\Models\Participant  $participant
     * @return \Inertia\Response
     */
    public function edit(Participant $participant)
    {
        return Inertia::render('Admin/ParticipantForm', [
            'isEditing' => true,
            'participant' => [
                'id' => $participant->id,
                'name' => $participant->name,
                'email' => $participant->email,
                'phone' => $participant->phone,
                'organization' => $participant->organization,
                'position' => $participant->position,
                'category' => $participant->category,
                'participation_type' => $participant->participation_type,
                'city' => $participant->city,
                'payment_status' => $participant->payment_status,
                'payment_amount' => $participant->payment_amount,
                'payment_method' => $participant->payment_method,
                'payment_date' => $participant->payment_date ? $participant->payment_date->format('Y-m-d') : null,
                'country' => $participant->country,
                'is_foreign' => $participant->is_foreign,
                'additional_info' => $participant->additional_info,
                'document_url' => $participant->document_url,
            ],
        ]);
    }

    /**
     * Обновление данных участника
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Participant  $participant
     * @return \Illuminate\Http\RedirectResponse
     */
    public function update(Request $request, Participant $participant)
    {
        // Валидация данных
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:participants,email,' . $participant->id,
            'phone' => 'nullable|string|max:20',
            'organization' => 'nullable|string|max:255',
            'position' => 'nullable|string|max:255',
            'category' => 'required|in:doctor,manager,specialist,student,other',
            'participation_type' => 'required|in:online,offline',
            'city' => 'nullable|in:astana,almaty',
            'payment_status' => 'required|in:unpaid,pending,paid',
            'payment_amount' => 'nullable|numeric',
            'payment_method' => 'nullable|string|max:100',
            'payment_date' => 'nullable|date',
            'country' => 'nullable|string|max:100',
            'is_foreign' => 'boolean',
            'additional_info' => 'nullable|string',
            'document' => 'nullable|file|max:10240', // Максимум 10MB
        ]);
        
        // Обработка загрузки документа
        if ($request->hasFile('document')) {
            // Удаление старого документа, если он существует
            if ($participant->document_path) {
                Storage::disk('public')->delete($participant->document_path);
            }
            
            $path = $request->file('document')->store('participants/documents', 'public');
            $validated['document_path'] = $path;
        }
        
        // Обновление участника
        $participant->update($validated);
        
        // Логирование действия
        Log::info('Администратор обновил данные участника', [
            'participant_id' => $participant->id,
            'participant_name' => $participant->name,
            'participant_email' => $participant->email,
        ]);
        
        return redirect()->route('admin.participants.index')
                         ->with('success', 'Данные участника успешно обновлены');
    }

    /**
     * Удаление участника
     *
     * @param  \App\Models\Participant  $participant
     * @return \Illuminate\Http\RedirectResponse
     */
    public function destroy(Participant $participant)
    {
        // Сохранение данных для логирования
        $participantData = [
            'id' => $participant->id,
            'name' => $participant->name,
            'email' => $participant->email,
        ];
        
        // Удаление документа, если он существует
        if ($participant->document_path) {
            Storage::disk('public')->delete($participant->document_path);
        }
        
        // Удаление участника (мягкое удаление благодаря SoftDeletes)
        $participant->delete();
        
        // Логирование действия
        Log::info('Администратор удалил участника', $participantData);
        
        return redirect()->route('admin.participants.index')
                         ->with('success', 'Участник успешно удален');
    }

    /**
     * Экспорт списка участников в Excel
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Symfony\Component\HttpFoundation\BinaryFileResponse
     */
    public function export(Request $request)
    {
        // В реальном приложении здесь будет логика экспорта в Excel
        // Например, с использованием пакета maatwebsite/excel
        
        // Логирование действия
        Log::info('Администратор экспортировал список участников');
        
        return response()->json([
            'message' => 'Функция экспорта будет доступна в следующей версии',
        ]);
    }
}
