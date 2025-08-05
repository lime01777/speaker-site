<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('participants', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // ФИО участника
            $table->string('email')->unique(); // Email (уникальный)
            $table->string('phone')->nullable(); // Телефон
            $table->string('organization')->nullable(); // Организация
            $table->string('position')->nullable(); // Должность
            $table->enum('category', ['doctor', 'manager', 'specialist', 'student', 'other'])->default('other'); // Категория участника
            $table->enum('participation_type', ['online', 'offline'])->default('offline'); // Тип участия
            $table->enum('city', ['astana', 'almaty'])->nullable(); // Город проведения
            $table->enum('payment_status', ['unpaid', 'pending', 'paid'])->default('unpaid'); // Статус оплаты
            $table->decimal('payment_amount', 10, 2)->nullable(); // Сумма оплаты
            $table->string('payment_method')->nullable(); // Метод оплаты
            $table->timestamp('payment_date')->nullable(); // Дата оплаты
            $table->string('country')->default('Kazakhstan'); // Страна
            $table->boolean('is_foreign')->default(false); // Иностранный участник
            $table->text('additional_info')->nullable(); // Дополнительная информация
            $table->string('document_path')->nullable(); // Путь к загруженному документу
            $table->timestamps();
            $table->softDeletes(); // Мягкое удаление
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('participants');
    }
};
