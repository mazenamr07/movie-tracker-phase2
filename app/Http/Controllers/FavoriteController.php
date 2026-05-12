<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'tmdb_id' => ['required', 'integer', 'min:1'],
        ]);

        $favorite = Favorite::firstOrCreate([
            'user_id' => auth()->id(),
            'tmdb_id' => $request->input('tmdb_id'),
        ], [
            'added_at' => now(),
        ]);

        return response()->json([
            'success' => true,
            'favorite' => $favorite,
        ]);
    }

    public function destroy($tmdbId)
    {
        Favorite::where('user_id', auth()->id())
            ->where('tmdb_id', $tmdbId)
            ->delete();

        return response()->json([
            'success' => true,
        ]);
    }
}
