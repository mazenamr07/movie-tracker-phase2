<?php

namespace App\Http\Controllers;

use App\Models\Watchlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WatchlistController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'tmdb_id' => 'required|integer',
        ]);

        $watchlist = Watchlist::firstOrCreate([
            'user_id' => Auth::id(),
            'tmdb_id' => $request->tmdb_id,
        ]);

        return response()->json(['success' => true, 'watchlist' => $watchlist]);
    }

    public function destroy($tmdbId)
    {
        Watchlist::where('user_id', Auth::id())
            ->where('tmdb_id', $tmdbId)
            ->delete();

        return response()->json(['success' => true]);
    }
}