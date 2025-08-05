<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Модель участника конференции
 */
class Participant extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Атрибуты, которые можно массово назначать.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
        'organization',
        'position',
        'category',
        'participation_type',
        'city',
        'payment_status',
        'payment_amount',
        'payment_method',
        'payment_date',
        'country',
        'is_foreign',
        'additional_info',
        'document_path',
    ];

    /**
     * Атрибуты, которые должны быть приведены к типам.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_foreign' => 'boolean',
        'payment_date' => 'datetime',
        'payment_amount' => 'decimal:2',
    ];

    /**
     * Получить полный URL к документу участника.
     *
     * @return string|null
     */
    public function getDocumentUrlAttribute()
    {
        if (!$this->document_path) {
            return null;
        }
        
        return asset('storage/' . $this->document_path);
    }

    /**
     * Получить статус оплаты в читаемом формате.
     *
     * @return string
     */
    public function getPaymentStatusTextAttribute()
    {
        return [
            'unpaid' => 'Не оплачено',
            'pending' => 'В обработке',
            'paid' => 'Оплачено',
        ][$this->payment_status] ?? 'Неизвестно';
    }

    /**
     * Получить категорию участника в читаемом формате.
     *
     * @return string
     */
    public function getCategoryTextAttribute()
    {
        return [
            'doctor' => 'Врач',
            'manager' => 'Руководитель',
            'specialist' => 'Специалист',
            'student' => 'Студент',
            'other' => 'Другое',
        ][$this->category] ?? 'Неизвестно';
    }

    /**
     * Получить тип участия в читаемом формате.
     *
     * @return string
     */
    public function getParticipationTypeTextAttribute()
    {
        return [
            'online' => 'Онлайн',
            'offline' => 'Офлайн',
        ][$this->participation_type] ?? 'Неизвестно';
    }

    /**
     * Получить город проведения в читаемом формате.
     *
     * @return string|null
     */
    public function getCityTextAttribute()
    {
        if (!$this->city) {
            return null;
        }
        
        return [
            'astana' => 'Астана',
            'almaty' => 'Алматы',
        ][$this->city] ?? 'Неизвестно';
    }

    /**
     * Локальный скоуп для фильтрации иностранных участников.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeForeign($query)
    {
        return $query->where('is_foreign', true);
    }

    /**
     * Локальный скоуп для фильтрации по категории.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $category
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Локальный скоуп для фильтрации по статусу оплаты.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $status
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByPaymentStatus($query, $status)
    {
        return $query->where('payment_status', $status);
    }

    /**
     * Локальный скоуп для фильтрации по типу участия.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $type
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByParticipationType($query, $type)
    {
        return $query->where('participation_type', $type);
    }

    /**
     * Локальный скоуп для фильтрации по городу проведения.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $city
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByCity($query, $city)
    {
        return $query->where('city', $city);
    }
}
