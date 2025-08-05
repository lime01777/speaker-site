<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * Модель спикера конференции
 */
class Speaker extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Атрибуты, которые можно массово назначать.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'position',
        'organization',
        'topic',
        'bio',
        'photo_path',
        'presentation_path',
        'event_date',
        'event_time',
        'city',
        'is_keynote',
        'is_international',
        'country',
        'email',
        'phone',
        'social_links',
    ];

    /**
     * Атрибуты, которые должны быть приведены к типам.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'event_date' => 'date',
        'is_keynote' => 'boolean',
        'is_international' => 'boolean',
        'social_links' => 'array',
    ];

    /**
     * Получить полный URL к фотографии спикера.
     *
     * @return string|null
     */
    public function getPhotoUrlAttribute()
    {
        if (!$this->photo_path) {
            return null;
        }
        
        return asset('storage/' . $this->photo_path);
    }

    /**
     * Получить полный URL к презентации спикера.
     *
     * @return string|null
     */
    public function getPresentationUrlAttribute()
    {
        if (!$this->presentation_path) {
            return null;
        }
        
        return asset('storage/' . $this->presentation_path);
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
     * Связь с программой конференции.
     *
     * @return \Illuminate\Database\Eloquent\Relations\BelongsToMany
     */
    public function programEvents()
    {
        return $this->belongsToMany(ProgramEvent::class, 'program_event_speaker');
    }

    /**
     * Локальный скоуп для фильтрации ключевых спикеров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeKeynote($query)
    {
        return $query->where('is_keynote', true);
    }

    /**
     * Локальный скоуп для фильтрации международных спикеров.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeInternational($query)
    {
        return $query->where('is_international', true);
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
     * Локальный скоуп для фильтрации по дате выступления.
     *
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param string $date
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeByEventDate($query, $date)
    {
        return $query->whereDate('event_date', $date);
    }
}
