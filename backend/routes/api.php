
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'application' => 'FitEA',
        'message' => 'API funcionando correctamente',
        'version' => '1.0.0',
    ]);
});
