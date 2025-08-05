<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Модель настроек сайта
 */
class Setting extends Model
{
    use HasFactory;

    /**
     * Атрибуты, которые можно массово назначать.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'key',
        'value',
        'type',
        'group',
    ];

    /**
     * Получить значение настройки с учетом типа данных.
     *
     * @return mixed
     */
    public function getTypedValueAttribute()
    {
        switch ($this->type) {
            case 'boolean':
                return (bool) $this->value;
            case 'integer':
                return (int) $this->value;
            case 'float':
                return (float) $this->value;
            case 'array':
            case 'json':
                return json_decode($this->value, true);
            case 'date':
                return \Carbon\Carbon::parse($this->value);
            default:
                return $this->value;
        }
    }

    /**
     * Получить настройку по ключу.
     *
     * @param string $key
     * @param mixed $default
     * @return mixed
     */
    public static function get($key, $default = null)
    {
        $setting = self::where('key', $key)->first();
        
        if (!$setting) {
            return $default;
        }
        
        return $setting->typed_value;
    }

    /**
     * Установить значение настройки.
     *
     * @param string $key
     * @param mixed $value
     * @param string $type
     * @param string $group
     * @return \App\Models\Setting
     */
    public static function set($key, $value, $type = 'string', $group = 'general')
    {
        // Преобразование значения в строку в зависимости от типа
        if ($type === 'array' || $type === 'json') {
            $value = json_encode($value);
        } elseif ($type === 'boolean') {
            $value = $value ? '1' : '0';
        } elseif ($type === 'date' && $value instanceof \DateTime) {
            $value = $value->format('Y-m-d H:i:s');
        } else {
            $value = (string) $value;
        }

        // Обновление или создание настройки
        return self::updateOrCreate(
            ['key' => $key],
            [
                'value' => $value,
                'type' => $type,
                'group' => $group,
            ]
        );
    }

    /**
     * Получить все настройки в виде ассоциативного массива.
     *
     * @param string|null $group
     * @return array
     */
    public static function getAllSettings($group = null)
    {
        $query = self::query();
        
        if ($group) {
            $query->where('group', $group);
        }
        
        $settings = $query->get();
        
        $result = [];
        foreach ($settings as $setting) {
            $result[$setting->key] = $setting->typed_value;
        }
        
        return $result;
    }

    /**
     * Получить все настройки сгруппированные по группам.
     *
     * @return array
     */
    public static function getGroupedSettings()
    {
        $settings = self::all();
        
        $result = [];
        foreach ($settings as $setting) {
            $result[$setting->group][$setting->key] = $setting->typed_value;
        }
        
        return $result;
    }
}
