<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function show($id)
    {
        return User::select('id', 'first_name', 'middle_name', 'last_name', 'position', 'email')
            ->findOrFail($id);
    }
}
