<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show()
    {
        $user = auth()->user();

        $watchlist = $user->watchlist()->orderBy('added_at', 'desc')->get();
        $reviews = $user->reviews()->with('user:id,username')->orderBy('created_at', 'desc')->get();

        // Check if it's an AJAX request or API call
        if (request()->expectsJson() || request()->is('api/*')) {
            return response()->json([
                'user' => $user,
                'reviews' => $reviews,
                'watchlist' => $watchlist,
            ]);
        }

        return view('profile', compact('user', 'watchlist', 'reviews'));
    }
}
