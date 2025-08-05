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
        Schema::create('program_events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('city'); // astana, almaty
            $table->date('day');
            $table->string('start_time');
            $table->string('end_time');
            $table->string('section')->nullable(); // plenary, section1, section2, section3, workshop, roundtable, exhibition
            $table->string('location')->nullable();
            $table->boolean('is_break')->default(false);
            $table->boolean('is_registration')->default(false);
            $table->boolean('is_coffee_break')->default(false);
            $table->boolean('is_lunch')->default(false);
            $table->boolean('is_keynote')->default(false);
            $table->integer('order')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });

        // Создаем связующую таблицу для связи многие-ко-многим между событиями программы и спикерами
        Schema::create('program_event_speaker', function (Blueprint $table) {
            $table->id();
            $table->foreignId('program_event_id')->constrained()->onDelete('cascade');
            $table->foreignId('speaker_id')->constrained()->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('program_event_speaker');
        Schema::dropIfExists('program_events');
    }
};
