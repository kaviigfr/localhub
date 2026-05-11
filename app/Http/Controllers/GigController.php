<?php

namespace App\Http\Controllers;

use App\Models\Gig;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GigController extends Controller
{
        public function index(Request $request)
    {
        $query = Gig::with('user')->latest();

        if ($request->search) {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                ->orWhere('location', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->category) {
            $query->where('category', $request->category);
        }

        return Inertia::render('Gigs/Index', [
            'gigs'    => $query->get(),
            'filters' => $request->only(['search', 'category']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Gigs/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'price'       => 'required|numeric|min:0',
            'category'    => 'required|string',
            'location'    => 'required|string',
            'portfolio'   => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:4096',
        ]);

        $portfolioPath = null;
        if ($request->hasFile('portfolio')) {
            $portfolioPath = $request->file('portfolio')->store('portfolios', 'public');
        }

        Gig::create([
            'user_id'     => auth()->id(),
            'title'       => $request->title,
            'description' => $request->description,
            'price'       => $request->price,
            'category'    => $request->category,
            'location'    => $request->location,
            'portfolio'   => $portfolioPath,
        ]);

        return redirect()->route('gigs.index')->with('success', 'Gig posted successfully!');
    }

    public function show(Gig $gig)
    {
        return Inertia::render('Gigs/Show', ['gig' => $gig->load('user')]);
    }

    public function destroy(Gig $gig)
    {
        if (auth()->id() !== $gig->user_id && !auth()->user()->hasRole('admin')) {
            abort(403);
        }
        $gig->delete();
        return redirect()->route('gigs.index')->with('success', 'Gig deleted!');
    }

}