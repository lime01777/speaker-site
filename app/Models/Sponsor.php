<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Модель спонсора конференции
 */
class Sponsor extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Атрибуты, которые можно массово назначать.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'category',
        'website',
        'description',
        'logo_path',
        'contact_person',
        'email',
        'phone',
        'payment_status',
        'payment_amount',
        'payment_date',
        'contract_number',
        'contract_date',
        'contract_path',
        'is_active',
    ];

    /**
     * Атрибуты, которые должны быть приведены к типам.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'payment_date' => 'datetime',
        'contract_date' => 'date',
        'payment_amount' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    /**
     * Получить полный URL к логотипу спонсора.
     *
     * @return string|null
     */
    public function getLogoUrlAttribute()
    {
        if (!$this->logo_path) {
            return null;
        }
        
        return asset('storage/' . $this->logo_path);
    }

    /**
     * Получить полный URL к контракту спонсора.
     *
     * @return string|null
     */
    public function getContractUrlAttribute()
    {
        if (!$this->contract_path) {
            return null;
        }
        
        return asset('storage/' . $this->contract_path);
    }

    /**
     * Получить категорию спонсора в читаемом формате.
     *
     * @return string
     */
    public function getCategoryTextAttribute()
    {
        return [
            'general' => 'Генеральный спонсор',
            'gold' => 'Золотой спонсор',
            'silver' => 'Серебряный спонсор',
            'bronze' => 'Бронзовый спонсор',
            'partner' => 'Партнер',
            'info_partner' => 'Информационный партнер',
        ][$this->category] ?? 'Неизвестно';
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
     * Локальный скоуп для фильтрации по категории спонсора.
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
     * Локальный скоуп для фильтрации активных спонсоров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Локальный скоуп для фильтрации генеральных спонсоров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeGeneral($query)
    {
        return $query->where('category', 'general');
    }

    /**
     * Локальный скоуп для фильтрации золотых спонсоров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeGold($query)
    {
        return $query->where('category', 'gold');
    }

    /**
     * Локальный скоуп для фильтрации серебряных спонсоров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeSilver($query)
    {
        return $query->where('category', 'silver');
    }

    /**
     * Локальный скоуп для фильтрации бронзовых спонсоров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeBronze($query)
    {
        return $query->where('category', 'bronze');
    }

    /**
     * Локальный скоуп для фильтрации партнеров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopePartner($query)
    {
        return $query->where('category', 'partner');
    }

    /**
     * Локальный скоуп для фильтрации информационных партнеров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeInfoPartner($query)
    {
        return $query->where('category', 'info_partner');
    }
}
