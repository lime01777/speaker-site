<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProgramEvent;
use App\Models\Speaker;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Контроллер для управления программой конференции
 */
class ProgramController extends Controller
{
    /**
     * Отображение программы конференции
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request)
    {
        // Получение параметров фильтрации
        $city = $request->input('city', 'all');
        $day = $request->input('day', null);
        $section = $request->input('section', 'all');
        
        // Запрос к базе данных с фильтрацией
        $query = ProgramEvent::with('speakers');
        
        // Фильтр по городу
        if ($city !== 'all') {
            $query->where('city', $city);
        }
        
        // Фильтр по дню
        if ($day) {
            $query->whereDate('day', $day);
        }
        
        // Фильтр по секции
        if ($section !== 'all') {
            $query->where('section', $section);
        }
        
        // Получение событий программы, сгруппированных по дням
        $events = $query->orderBy('day')
                       ->orderBy('start_time')
                       ->orderBy('order')
                       ->get();
        
        // Группировка событий по дням
        $groupedEvents = $events->groupBy(function ($event) {
            return $event->day->format('Y-m-d');
        })->map(function ($dayEvents) {
            return $dayEvents->map(function ($event) {
                return [
                    'id' => $event->id,
                    'title' => $event->title,
                    'description' => $event->description,
                    'city' => $event->city,
                    'cityText' => $event->city_text,
                    'day' => $event->day->format('Y-m-d'),
                    'startTime' => $event->start_time,
                    'endTime' => $event->end_time,
                    'timeRange' => $event->time_range,
                    'section' => $event->section,
                    'sectionText' => $event->section_text,
                    'location' => $event->location,
                    'isBreak' => $event->is_break,
                    'isRegistration' => $event->is_registration,
                    'isCoffeeBreak' => $event->is_coffee_break,
                    'isLunch' => $event->is_lunch,
                    'isKeynote' => $event->is_keynote,
                    'order' => $event->order,
                    'speakers' => $event->speakers->map(function ($speaker) {
                        return [
                            'id' => $speaker->id,
                            'name' => $speaker->name,
                            'position' => $speaker->position,
                            'organization' => $speaker->organization,
                            'photoUrl' => $speaker->photo_url,
                        ];
                    }),
                ];
            });
        });
        
        // Получение уникальных дней для фильтра
        $days = ProgramEvent::select('day')
                           ->distinct()
                           ->orderBy('day')
                           ->get()
                           ->map(function ($event) {
                               return $event->day->format('Y-m-d');
                           });
        
        // Получение уникальных секций для фильтра
        $sections = ProgramEvent::select('section')
                               ->distinct()
                               ->whereNotNull('section')
                               ->orderBy('section')
                               ->get()
                               ->pluck('section');
        
        // Логирование действия
        Log::info('Администратор просмотрел программу конференции', [
            'filters' => [
                'city' => $city,
                'day' => $day,
                'section' => $section,
            ],
        ]);
        
        return Inertia::render('Admin/Program', [
            'program' => $groupedEvents,
            'days' => $days,
            'sections' => $sections,
            'filters' => [
                'city' => $city,
                'day' => $day,
                'section' => $section,
            ],
        ]);
    }

    /**
     * Отображение формы создания нового события программы
     *
     * @return \Inertia\Response
     */
    public function create()
    {
        // Получение списка спикеров для выбора
        $speakers = Speaker::select('id', 'name', 'organization')
                          ->orderBy('name')
                          ->get();
        
        return Inertia::render('Admin/ProgramEventForm', [
            'isEditing' => false,
            'speakers' => $speakers,
            'sectionOptions' => $this->getSectionOptions(),
        ]);
    }

    /**
     * Сохранение нового события программы
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        // Валидация данных
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'city' => 'required|in:astana,almaty',
            'day' => 'required|date',
            'start_time' => 'required|string|max:10',
            'end_time' => 'required|string|max:10',
            'section' => 'nullable|string|max:100',
            'location' => 'nullable|string|max:255',
            'is_break' => 'boolean',
            'is_registration' => 'boolean',
            'is_coffee_break' => 'boolean',
            'is_lunch' => 'boolean',
            'is_keynote' => 'boolean',
            'order' => 'integer',
            'speaker_ids' => 'nullable|array',
            'speaker_ids.*' => 'exists:speakers,id',
        ]);
        
        // Создание события программы
        $programEvent = ProgramEvent::create($validated);
        
        // Привязка спикеров к событию
        if (isset($validated['speaker_ids']) && is_array($validated['speaker_ids'])) {
            $programEvent->speakers()->attach($validated['speaker_ids']);
        }
        
        // Логирование действия
        Log::info('Администратор создал новое событие программы', [
            'event_id' => $programEvent->id,
            'event_title' => $programEvent->title,
            'event_day' => $programEvent->day->format('Y-m-d'),
        ]);
        
        return redirect()->route('admin.program.index')
                         ->with('success', 'Событие программы успешно добавлено');
    }

    /**
     * Отображение формы редактирования события программы
     *
     * @param  \App\Models\ProgramEvent  $programEvent
     * @return \Inertia\Response
     */
    public function edit(ProgramEvent $programEvent)
    {
        // Получение списка спикеров для выбора
        $speakers = Speaker::select('id', 'name', 'organization')
                          ->orderBy('name')
                          ->get();
        
        // Получение ID спикеров, привязанных к событию
        $speakerIds = $programEvent->speakers()->pluck('id')->toArray();
        
        return Inertia::render('Admin/ProgramEventForm', [
            'isEditing' => true,
            'programEvent' => [
                'id' => $programEvent->id,
                'title' => $programEvent->title,
                'description' => $programEvent->description,
                'city' => $programEvent->city,
                'day' => $programEvent->day->format('Y-m-d'),
                'startTime' => $programEvent->start_time,
                'endTime' => $programEvent->end_time,
                'section' => $programEvent->section,
                'location' => $programEvent->location,
                'isBreak' => $programEvent->is_break,
                'isRegistration' => $programEvent->is_registration,
                'isCoffeeBreak' => $programEvent->is_coffee_break,
                'isLunch' => $programEvent->is_lunch,
                'isKeynote' => $programEvent->is_keynote,
                'order' => $programEvent->order,
                'speakerIds' => $speakerIds,
            ],
            'speakers' => $speakers,
            'sectionOptions' => $this->getSectionOptions(),
        ]);
    }

    /**
     * Обновление данных события программы
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\ProgramEvent  $programEvent
     * @return \Illuminate\Http\RedirectResponse
     */
    public function update(Request $request, ProgramEvent $programEvent)
    {
        // Валидация данных
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'city' => 'required|in:astana,almaty',
            'day' => 'required|date',
            'start_time' => 'required|string|max:10',
            'end_time' => 'required|string|max:10',
            'section' => 'nullable|string|max:100',
            'location' => 'nullable|string|max:255',
            'is_break' => 'boolean',
            'is_registration' => 'boolean',
            'is_coffee_break' => 'boolean',
            'is_lunch' => 'boolean',
            'is_keynote' => 'boolean',
            'order' => 'integer',
            'speaker_ids' => 'nullable|array',
            'speaker_ids.*' => 'exists:speakers,id',
        ]);
        
        // Обновление события программы
        $programEvent->update($validated);
        
        // Обновление привязки спикеров к событию
        if (isset($validated['speaker_ids'])) {
            $programEvent->speakers()->sync($validated['speaker_ids']);
        } else {
            $programEvent->speakers()->detach();
        }
        
        // Логирование действия
        Log::info('Администратор обновил событие программы', [
            'event_id' => $programEvent->id,
            'event_title' => $programEvent->title,
        ]);
        
        return redirect()->route('admin.program.index')
                         ->with('success', 'Событие программы успешно обновлено');
    }

    /**
     * Удаление события программы
     *
     * @param  \App\Models\ProgramEvent  $programEvent
     * @return \Illuminate\Http\RedirectResponse
     */
    public function destroy(ProgramEvent $programEvent)
    {
        // Сохранение данных для логирования
        $eventData = [
            'id' => $programEvent->id,
            'title' => $programEvent->title,
            'day' => $programEvent->day->format('Y-m-d'),
        ];
        
        // Удаление события программы (мягкое удаление благодаря SoftDeletes)
        $programEvent->delete();
        
        // Логирование действия
        Log::info('Администратор удалил событие программы', $eventData);
        
        return redirect()->route('admin.program.index')
                         ->with('success', 'Событие программы успешно удалено');
    }

    /**
     * Получение списка опций для секций
     *
     * @return array
     */
    private function getSectionOptions()
    {
        return [
            'plenary' => 'Пленарное заседание',
            'section1' => 'Секция 1: Развитие медицинского туризма',
            'section2' => 'Секция 2: Международное сотрудничество',
            'section3' => 'Секция 3: Инновации в медицине',
            'workshop' => 'Мастер-класс',
            'roundtable' => 'Круглый стол',
            'exhibition' => 'Выставка',
        ];
    }
}
