<?php

namespace App\Http\Controllers;

use App\Models\Listing;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ListingController extends Controller
{
    public function index(Request $request)
    {
        $query = Listing::with('user')->latest();

        if ($request->search) {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                ->orWhere('location', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->category) {
            $query->where('category', $request->category);
        }

        return Inertia::render('Listings/Index', [
            'listings' => $query->get(),
            'filters'  => $request->only(['search', 'category']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Listings/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'price'       => 'required|numeric|min:0',
            'category'    => 'required|string',
            'location'    => 'required|string',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('listings', 'public');
        }

        Listing::create([
            'user_id'     => auth()->id(),
            'title'       => $request->title,
            'description' => $request->description,
            'price'       => $request->price,
            'category'    => $request->category,
            'location'    => $request->location,
            'image'       => $imagePath,
        ]);

        return redirect()->route('listings.index')->with('success', 'Listing created successfully!');
    }

    public function show(Listing $listing)
    {
        return Inertia::render('Listings/Show', ['listing' => $listing->load('user')]);
    }

        public function destroy(Listing $listing)
    {
        if (auth()->id() !== $listing->user_id && !auth()->user()->hasRole('admin')) {
            abort(403);
        }
        $listing->delete();
        return redirect()->route('listings.index')->with('success', 'Listing deleted!');
    }
}