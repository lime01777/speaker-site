<?php

namespace App\Providers;

use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Listeners\SendEmailVerificationNotification;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Event;

class EventServiceProvider extends ServiceProvider
{
    /**
     * События и их слушатели для приложения.
     *
     * @var array<class-string, array<int, class-string>>
     */
    protected $listen = [
        Registered::class => [
            SendEmailVerificationNotification::class,
        ],
    ];

    /**
     * Регистрация любых событий для вашего приложения.
     */
    public function boot(): void
    {
        //
    }

    /**
     * Определяет, должны ли автоматически обнаруживаться события и слушатели.
     */
    public function shouldDiscoverEvents(): bool
    {
        return false;
    }
}
