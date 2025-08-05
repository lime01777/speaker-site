<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Модель события программы конференции
 */
class ProgramEvent extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Атрибуты, которые можно массово назначать.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'description',
        'city',
        'day',
        'start_time',
        'end_time',
        'section',
        'location',
        'is_break',
        'is_registration',
        'is_coffee_break',
        'is_lunch',
        'is_keynote',
        'order',
    ];

    /**
     * Атрибуты, которые должны быть приведены к типам.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'day' => 'date',
        'is_break' => 'boolean',
        'is_registration' => 'boolean',
        'is_coffee_break' => 'boolean',
        'is_lunch' => 'boolean',
        'is_keynote' => 'boolean',
        'order' => 'integer',
    ];

    /**
     * Связь со спикерами.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function speakers()
    {
        return $this->belongsToMany(Speaker::class, 'program_event_speaker');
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
     * Получить секцию в читаемом формате.
     *
     * @return string|null
     */
    public function getSectionTextAttribute()
    {
        if (!$this->section) {
            return null;
        }
        
        return [
            'plenary' => 'Пленарное заседание',
            'section1' => 'Секция 1: Развитие медицинского туризма',
            'section2' => 'Секция 2: Международное сотрудничество',
            'section3' => 'Секция 3: Инновации в медицине',
            'workshop' => 'Мастер-класс',
            'roundtable' => 'Круглый стол',
            'exhibition' => 'Выставка',
        ][$this->section] ?? $this->section;
    }

    /**
     * Получить время проведения в формате "10:00 - 11:30".
     *
     * @return string
     */
    public function getTimeRangeAttribute()
    {
        return $this->start_time . ' - ' . $this->end_time;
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

    /**
     * Локальный скоуп для фильтрации по дню проведения.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $day
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByDay($query, $day)
    {
        return $query->whereDate('day', $day);
    }

    /**
     * Локальный скоуп для фильтрации по секции.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $section
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeBySection($query, $section)
    {
        return $query->where('section', $section);
    }

    /**
     * Локальный скоуп для фильтрации ключевых событий.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeKeynote($query)
    {
        return $query->where('is_keynote', true);
    }

    /**
     * Локальный скоуп для фильтрации перерывов.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeBreaks($query)
    {
        return $query->where(function ($query) {
            $query->where('is_break', true)
                  ->orWhere('is_coffee_break', true)
                  ->orWhere('is_lunch', true)
                  ->orWhere('is_registration', true);
        });
    }

    /**
     * Локальный скоуп для фильтрации основных событий (не перерывов).
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeMainEvents($query)
    {
        return $query->where('is_break', false)
                     ->where('is_coffee_break', false)
                     ->where('is_lunch', false)
                     ->where('is_registration', false);
    }
}
