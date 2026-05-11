<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class CurrencyController extends Controller
{
    public function convert(Request $request)
    {
        $amount   = $request->amount;
        $from     = $request->from ?? 'USD';
        $to       = $request->to ?? 'LKR';
        $apiKey   = env('EXCHANGE_RATE_API_KEY');

        $response = Http::get("https://v6.exchangerate-api.com/v6/{$apiKey}/pair/{$from}/{$to}/{$amount}");

        if ($response->successful()) {
            $data = $response->json();
            return response()->json([
                'success'        => true,
                'from'           => $from,
                'to'             => $to,
                'amount'         => $amount,
                'converted'      => round($data['conversion_result'], 2),
                'rate'           => $data['conversion_rate'],
            ]);
        }

        return response()->json(['success' => false, 'message' => 'Conversion failed'], 500);
    }
}