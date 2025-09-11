<?php

use Illuminate\Support\Facades\Route;

use Illuminate\Support\Facades\Storage;

Route::get('/', function () {
   return view('welcome');
});

Route::get('/storage/{path}', function ($path) {
    $fullPath = 'public/' . $path;

    \Log::info('Requested file path: ' . $fullPath); // Debug log

    if (!Storage::disk('public')->exists($path)) {
        \Log::error('File not found: ' . $fullPath);
        return response('File not found', 404)
            ->header('Access-Control-Allow-Origin', 'https://chronos-phi-six.vercel.app')
            ->header('Access-Control-Allow-Methods', 'GET, OPTIONS')
            ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

    $filePath = Storage::disk('public')->path($path);
    $headers = [
        'Access-Control-Allow-Origin' => 'https://chronos-phi-six.vercel.app',
        'Access-Control-Allow-Methods' => 'GET, OPTIONS',
        'Access-Control-Allow-Headers' => 'Content-Type, Authorization',
    ];

    return response()->file($filePath, $headers);
})->where('path', '.*')->middleware(['admin.storage', 'cors']);