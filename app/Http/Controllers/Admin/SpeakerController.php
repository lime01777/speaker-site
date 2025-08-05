<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Speaker;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Контроллер для управления спикерами конференции
 */
class SpeakerController extends Controller
{
    /**
     * Отображение списка спикеров
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request)
    {
        // Получение параметров фильтрации
        $isKeynote = $request->boolean('is_keynote', false);
        $isInternational = $request->boolean('is_international', false);
        $city = $request->input('city', 'all');
        $search = $request->input('search', '');
        
        // Запрос к базе данных с фильтрацией
        $query = Speaker::query();
        
        // Фильтр по ключевым спикерам
        if ($isKeynote) {
            $query->where('is_keynote', true);
        }
        
        // Фильтр по международным спикерам
        if ($isInternational) {
            $query->where('is_international', true);
        }
        
        // Фильтр по городу
        if ($city !== 'all') {
            $query->where('city', $city);
        }
        
        // Поиск по имени, организации или теме
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('organization', 'like', "%{$search}%")
                  ->orWhere('topic', 'like', "%{$search}%");
            });
        }
        
        // Получение спикеров с пагинацией
        $speakers = $query->orderBy('name')
                         ->paginate(10)
                         ->withQueryString()
                         ->through(function ($speaker) {
                             return [
                                 'id' => $speaker->id,
                                 'name' => $speaker->name,
                                 'position' => $speaker->position,
                                 'organization' => $speaker->organization,
                                 'topic' => $speaker->topic,
                                 'city' => $speaker->city,
                                 'cityText' => $speaker->city_text,
                                 'isKeynote' => $speaker->is_keynote,
                                 'isInternational' => $speaker->is_international,
                                 'country' => $speaker->country,
                                 'photoUrl' => $speaker->photo_url,
                                 'eventDate' => $speaker->event_date ? $speaker->event_date->format('Y-m-d') : null,
                             ];
                         });
        
        // Логирование действия
        Log::info('Администратор просмотрел список спикеров', [
            'filters' => [
                'is_keynote' => $isKeynote,
                'is_international' => $isInternational,
                'city' => $city,
                'search' => $search,
            ],
            'total' => $speakers->total(),
        ]);
        
        // Статистика для отображения на странице
        $stats = [
            'total' => Speaker::count(),
            'keynote' => Speaker::where('is_keynote', true)->count(),
            'international' => Speaker::where('is_international', true)->count(),
            'byCity' => [
                'astana' => Speaker::where('city', 'astana')->count(),
                'almaty' => Speaker::where('city', 'almaty')->count(),
            ],
        ];
        
        return Inertia::render('Admin/Speakers', [
            'speakers' => $speakers,
            'stats' => $stats,
            'filters' => [
                'isKeynote' => $isKeynote,
                'isInternational' => $isInternational,
                'city' => $city,
                'search' => $search,
            ],
        ]);
    }

    /**
     * Отображение формы создания нового спикера
     *
     * @return \Inertia\Response
     */
    public function create()
    {
        return Inertia::render('Admin/SpeakerForm', [
            'isEditing' => false,
        ]);
    }

    /**
     * Сохранение нового спикера
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        // Валидация данных
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'nullable|string|max:255',
            'organization' => 'nullable|string|max:255',
            'topic' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
            'photo' => 'nullable|image|max:5120', // Максимум 5MB
            'presentation' => 'nullable|file|max:20480', // Максимум 20MB
            'event_date' => 'nullable|date',
            'event_time' => 'nullable|string|max:50',
            'city' => 'nullable|in:astana,almaty',
            'is_keynote' => 'boolean',
            'is_international' => 'boolean',
            'country' => 'nullable|string|max:100',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'social_links' => 'nullable|array',
        ]);
        
        // Обработка загрузки фото
        if ($request->hasFile('photo')) {
            $path = $request->file('photo')->store('speakers/photos', 'public');
            $validated['photo_path'] = $path;
        }
        
        // Обработка загрузки презентации
        if ($request->hasFile('presentation')) {
            $path = $request->file('presentation')->store('speakers/presentations', 'public');
            $validated['presentation_path'] = $path;
        }
        
        // Создание спикера
        $speaker = Speaker::create($validated);
        
        // Логирование действия
        Log::info('Администратор создал нового спикера', [
            'speaker_id' => $speaker->id,
            'speaker_name' => $speaker->name,
        ]);
        
        return redirect()->route('admin.speakers.index')
                         ->with('success', 'Спикер успешно добавлен');
    }

    /**
     * Отображение формы редактирования спикера
     *
     * @param  \App\Models\Speaker  $speaker
     * @return \Inertia\Response
     */
    public function edit(Speaker $speaker)
    {
        return Inertia::render('Admin/SpeakerForm', [
            'isEditing' => true,
            'speaker' => [
                'id' => $speaker->id,
                'name' => $speaker->name,
                'position' => $speaker->position,
                'organization' => $speaker->organization,
                'topic' => $speaker->topic,
                'bio' => $speaker->bio,
                'photoUrl' => $speaker->photo_url,
                'presentationUrl' => $speaker->presentation_url,
                'eventDate' => $speaker->event_date ? $speaker->event_date->format('Y-m-d') : null,
                'eventTime' => $speaker->event_time,
                'city' => $speaker->city,
                'isKeynote' => $speaker->is_keynote,
                'isInternational' => $speaker->is_international,
                'country' => $speaker->country,
                'email' => $speaker->email,
                'phone' => $speaker->phone,
                'socialLinks' => $speaker->social_links,
            ],
        ]);
    }

    /**
     * Обновление данных спикера
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Speaker  $speaker
     * @return \Illuminate\Http\RedirectResponse
     */
    public function update(Request $request, Speaker $speaker)
    {
        // Валидация данных
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'nullable|string|max:255',
            'organization' => 'nullable|string|max:255',
            'topic' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
            'photo' => 'nullable|image|max:5120', // Максимум 5MB
            'presentation' => 'nullable|file|max:20480', // Максимум 20MB
            'event_date' => 'nullable|date',
            'event_time' => 'nullable|string|max:50',
            'city' => 'nullable|in:astana,almaty',
            'is_keynote' => 'boolean',
            'is_international' => 'boolean',
            'country' => 'nullable|string|max:100',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'social_links' => 'nullable|array',
        ]);
        
        // Обработка загрузки фото
        if ($request->hasFile('photo')) {
            // Удаление старого фото, если оно существует
            if ($speaker->photo_path) {
                Storage::disk('public')->delete($speaker->photo_path);
            }
            
            $path = $request->file('photo')->store('speakers/photos', 'public');
            $validated['photo_path'] = $path;
        }
        
        // Обработка загрузки презентации
        if ($request->hasFile('presentation')) {
            // Удаление старой презентации, если она существует
            if ($speaker->presentation_path) {
                Storage::disk('public')->delete($speaker->presentation_path);
            }
            
            $path = $request->file('presentation')->store('speakers/presentations', 'public');
            $validated['presentation_path'] = $path;
        }
        
        // Обновление спикера
        $speaker->update($validated);
        
        // Логирование действия
        Log::info('Администратор обновил данные спикера', [
            'speaker_id' => $speaker->id,
            'speaker_name' => $speaker->name,
        ]);
        
        return redirect()->route('admin.speakers.index')
                         ->with('success', 'Данные спикера успешно обновлены');
    }

    /**
     * Удаление спикера
     *
     * @param  \App\Models\Speaker  $speaker
     * @return \Illuminate\Http\RedirectResponse
     */
    public function destroy(Speaker $speaker)
    {
        // Сохранение данных для логирования
        $speakerData = [
            'id' => $speaker->id,
            'name' => $speaker->name,
        ];
        
        // Удаление фото, если оно существует
        if ($speaker->photo_path) {
            Storage::disk('public')->delete($speaker->photo_path);
        }
        
        // Удаление презентации, если она существует
        if ($speaker->presentation_path) {
            Storage::disk('public')->delete($speaker->presentation_path);
        }
        
        // Удаление спикера (мягкое удаление благодаря SoftDeletes)
        $speaker->delete();
        
        // Логирование действия
        Log::info('Администратор удалил спикера', $speakerData);
        
        return redirect()->route('admin.speakers.index')
                         ->with('success', 'Спикер успешно удален');
    }
}
