<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * Политики доступа для приложения.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        // 'App\Models\Model' => 'App\Policies\ModelPolicy',
    ];

    /**
     * Регистрация любых служб аутентификации / авторизации.
     */
    public function boot(): void
    {
        // Регистрация политик
        $this->registerPolicies();

        // Определение прав доступа для администраторов
        Gate::define('admin', function ($user) {
            return $user->is_admin === true;
        });
    }
}
