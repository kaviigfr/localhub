<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Listing;
use App\Models\Gig;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        if (!auth()->user()->hasRole('admin')) {
            abort(403, 'Access denied.');
        }

        return Inertia::render('Admin/Dashboard', [
            'users'    => User::with('roles')->latest()->get(),
            'listings' => Listing::with('user')->latest()->get(),
            'gigs'     => Gig::with('user')->latest()->get(),
            'stats'    => [
                'total_users'    => User::count(),
                'total_listings' => Listing::count(),
                'total_gigs'     => Gig::count(),
            ]
        ]);
    }

    public function deleteUser(User $user)
    {
        if (!auth()->user()->hasRole('admin')) abort(403);
        $user->delete();
        return back()->with('success', 'User deleted!');
    }

    public function deleteListing(Listing $listing)
    {
        if (!auth()->user()->hasRole('admin')) abort(403);
        $listing->delete();
        return back()->with('success', 'Listing deleted!');
    }

    public function deleteGig(Gig $gig)
    {
        if (!auth()->user()->hasRole('admin')) abort(403);
        $gig->delete();
        return back()->with('success', 'Gig deleted!');
    }

    public function assignRole(User $user, string $role)
    {
        if (!auth()->user()->hasRole('admin')) abort(403);
        $user->syncRoles([$role]);
        return back()->with('success', 'Role updated!');
    }
}