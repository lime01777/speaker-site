<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Sponsor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

/**
 * Контроллер для управления спонсорами конференции
 */
class SponsorController extends Controller
{
    /**
     * Отображение списка спонсоров
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Inertia\Response
     */
    public function index(Request $request)
    {
        // Получение параметров фильтрации
        $category = $request->input('category', 'all');
        $paymentStatus = $request->input('payment_status', 'all');
        $search = $request->input('search', '');
        
        // Запрос к базе данных с фильтрацией
        $query = Sponsor::query();
        
        // Фильтр по категории
        if ($category !== 'all') {
            $query->where('category', $category);
        }
        
        // Фильтр по статусу оплаты
        if ($paymentStatus !== 'all') {
            $query->where('payment_status', $paymentStatus);
        }
        
        // Поиск по названию или контактному лицу
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('contact_person', 'like', "%{$search}%");
            });
        }
        
        // Получение спонсоров с пагинацией
        $sponsors = $query->orderBy('category')
                         ->orderBy('name')
                         ->paginate(10)
                         ->withQueryString()
                         ->through(function ($sponsor) {
                             return [
                                 'id' => $sponsor->id,
                                 'name' => $sponsor->name,
                                 'category' => $sponsor->category,
                                 'categoryText' => $sponsor->category_text,
                                 'website' => $sponsor->website,
                                 'contactPerson' => $sponsor->contact_person,
                                 'email' => $sponsor->email,
                                 'phone' => $sponsor->phone,
                                 'paymentStatus' => $sponsor->payment_status,
                                 'paymentStatusText' => $sponsor->payment_status_text,
                                 'paymentAmount' => $sponsor->payment_amount,
                                 'isActive' => $sponsor->is_active,
                                 'logoUrl' => $sponsor->logo_url,
                             ];
                         });
        
        // Логирование действия
        Log::info('Администратор просмотрел список спонсоров', [
            'filters' => [
                'category' => $category,
                'payment_status' => $paymentStatus,
                'search' => $search,
            ],
            'total' => $sponsors->total(),
        ]);
        
        // Статистика для отображения на странице
        $stats = [
            'total' => Sponsor::count(),
            'active' => Sponsor::where('is_active', true)->count(),
            'paid' => Sponsor::where('payment_status', 'paid')->count(),
            'byCategory' => [
                'general' => Sponsor::where('category', 'general')->count(),
                'gold' => Sponsor::where('category', 'gold')->count(),
                'silver' => Sponsor::where('category', 'silver')->count(),
                'bronze' => Sponsor::where('category', 'bronze')->count(),
                'partner' => Sponsor::where('category', 'partner')->count(),
                'info_partner' => Sponsor::where('category', 'info_partner')->count(),
            ],
        ];
        
        return Inertia::render('Admin/Sponsors', [
            'sponsors' => $sponsors,
            'stats' => $stats,
            'filters' => [
                'category' => $category,
                'paymentStatus' => $paymentStatus,
                'search' => $search,
            ],
        ]);
    }

    /**
     * Отображение формы создания нового спонсора
     *
     * @return \Inertia\Response
     */
    public function create()
    {
        return Inertia::render('Admin/SponsorForm', [
            'isEditing' => false,
        ]);
    }

    /**
     * Сохранение нового спонсора
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function store(Request $request)
    {
        // Валидация данных
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|in:general,gold,silver,bronze,partner,info_partner',
            'website' => 'nullable|url|max:255',
            'description' => 'nullable|string',
            'logo' => 'nullable|image|max:5120', // Максимум 5MB
            'contact_person' => 'nullable|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'payment_status' => 'required|in:unpaid,pending,paid',
            'payment_amount' => 'nullable|numeric',
            'payment_date' => 'nullable|date',
            'contract_number' => 'nullable|string|max:100',
            'contract_date' => 'nullable|date',
            'contract' => 'nullable|file|max:10240', // Максимум 10MB
            'is_active' => 'boolean',
        ]);
        
        // Обработка загрузки логотипа
        if ($request->hasFile('logo')) {
            $path = $request->file('logo')->store('sponsors/logos', 'public');
            $validated['logo_path'] = $path;
        }
        
        // Обработка загрузки контракта
        if ($request->hasFile('contract')) {
            $path = $request->file('contract')->store('sponsors/contracts', 'public');
            $validated['contract_path'] = $path;
        }
        
        // Создание спонсора
        $sponsor = Sponsor::create($validated);
        
        // Логирование действия
        Log::info('Администратор создал нового спонсора', [
            'sponsor_id' => $sponsor->id,
            'sponsor_name' => $sponsor->name,
            'sponsor_category' => $sponsor->category,
        ]);
        
        return redirect()->route('admin.sponsors.index')
                         ->with('success', 'Спонсор успешно добавлен');
    }

    /**
     * Отображение формы редактирования спонсора
     *
     * @param  \App\Models\Sponsor  $sponsor
     * @return \Inertia\Response
     */
    public function edit(Sponsor $sponsor)
    {
        return Inertia::render('Admin/SponsorForm', [
            'isEditing' => true,
            'sponsor' => [
                'id' => $sponsor->id,
                'name' => $sponsor->name,
                'category' => $sponsor->category,
                'website' => $sponsor->website,
                'description' => $sponsor->description,
                'logoUrl' => $sponsor->logo_url,
                'contactPerson' => $sponsor->contact_person,
                'email' => $sponsor->email,
                'phone' => $sponsor->phone,
                'paymentStatus' => $sponsor->payment_status,
                'paymentAmount' => $sponsor->payment_amount,
                'paymentDate' => $sponsor->payment_date ? $sponsor->payment_date->format('Y-m-d') : null,
                'contractNumber' => $sponsor->contract_number,
                'contractDate' => $sponsor->contract_date ? $sponsor->contract_date->format('Y-m-d') : null,
                'contractUrl' => $sponsor->contract_url,
                'isActive' => $sponsor->is_active,
            ],
        ]);
    }

    /**
     * Обновление данных спонсора
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Sponsor  $sponsor
     * @return \Illuminate\Http\RedirectResponse
     */
    public function update(Request $request, Sponsor $sponsor)
    {
        // Валидация данных
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|in:general,gold,silver,bronze,partner,info_partner',
            'website' => 'nullable|url|max:255',
            'description' => 'nullable|string',
            'logo' => 'nullable|image|max:5120', // Максимум 5MB
            'contact_person' => 'nullable|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'payment_status' => 'required|in:unpaid,pending,paid',
            'payment_amount' => 'nullable|numeric',
            'payment_date' => 'nullable|date',
            'contract_number' => 'nullable|string|max:100',
            'contract_date' => 'nullable|date',
            'contract' => 'nullable|file|max:10240', // Максимум 10MB
            'is_active' => 'boolean',
        ]);
        
        // Обработка загрузки логотипа
        if ($request->hasFile('logo')) {
            // Удаление старого логотипа, если он существует
            if ($sponsor->logo_path) {
                Storage::disk('public')->delete($sponsor->logo_path);
            }
            
            $path = $request->file('logo')->store('sponsors/logos', 'public');
            $validated['logo_path'] = $path;
        }
        
        // Обработка загрузки контракта
        if ($request->hasFile('contract')) {
            // Удаление старого контракта, если он существует
            if ($sponsor->contract_path) {
                Storage::disk('public')->delete($sponsor->contract_path);
            }
            
            $path = $request->file('contract')->store('sponsors/contracts', 'public');
            $validated['contract_path'] = $path;
        }
        
        // Обновление спонсора
        $sponsor->update($validated);
        
        // Логирование действия
        Log::info('Администратор обновил данные спонсора', [
            'sponsor_id' => $sponsor->id,
            'sponsor_name' => $sponsor->name,
        ]);
        
        return redirect()->route('admin.sponsors.index')
                         ->with('success', 'Данные спонсора успешно обновлены');
    }

    /**
     * Удаление спонсора
     *
     * @param  \App\Models\Sponsor  $sponsor
     * @return \Illuminate\Http\RedirectResponse
     */
    public function destroy(Sponsor $sponsor)
    {
        // Сохранение данных для логирования
        $sponsorData = [
            'id' => $sponsor->id,
            'name' => $sponsor->name,
            'category' => $sponsor->category,
        ];
        
        // Удаление логотипа, если он существует
        if ($sponsor->logo_path) {
            Storage::disk('public')->delete($sponsor->logo_path);
        }
        
        // Удаление контракта, если он существует
        if ($sponsor->contract_path) {
            Storage::disk('public')->delete($sponsor->contract_path);
        }
        
        // Удаление спонсора (мягкое удаление благодаря SoftDeletes)
        $sponsor->delete();
        
        // Логирование действия
        Log::info('Администратор удалил спонсора', $sponsorData);
        
        return redirect()->route('admin.sponsors.index')
                         ->with('success', 'Спонсор успешно удален');
    }
}
