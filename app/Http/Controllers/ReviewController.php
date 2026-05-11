<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'reviewed_id' => 'required|exists:users,id',
            'rating'      => 'required|integer|min:1|max:5',
            'comment'     => 'required|string|max:500',
            'type'        => 'required|in:listing,gig',
        ]);

        // Prevent duplicate reviews
        $exists = Review::where('reviewer_id', auth()->id())
            ->where('reviewed_id', $request->reviewed_id)
            ->where('type', $request->type)
            ->exists();

        if ($exists) {
            return back()->withErrors(['review' => 'You have already reviewed this user!']);
        }

        Review::create([
            'reviewer_id' => auth()->id(),
            'reviewed_id' => $request->reviewed_id,
            'rating'      => $request->rating,
            'comment'     => $request->comment,
            'type'        => $request->type,
        ]);

        return back()->with('success', 'Review submitted!');
    }

    public function userReviews(User $user)
    {
        $reviews = Review::where('reviewed_id', $user->id)
            ->with('reviewer')
            ->latest()
            ->get();

        $average = $reviews->avg('rating');

        return Inertia::render('Reviews/Index', [
            'reviews'  => $reviews,
            'average'  => round($average, 1),
            'user'     => $user,
        ]);
    }
}