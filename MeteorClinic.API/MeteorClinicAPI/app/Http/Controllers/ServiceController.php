<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index()
    {
        $services = Service::where('is_active', true)->get();
        return response()->json($services);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'duration' => 'nullable|string',
        ]);

        $service = Service::create($request->all());
        return response()->json([
            'message' => 'تم اضافة الخدمة بنجاح',
            'service' => $service
        ], 201);
    }

    public function update(Request $request, Service $service)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'duration' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $service->update($request->all());
        return response()->json([
            'message' => 'تم تحديث الخدمة بنجاح',
            'service' => $service
        ]);
    }

    public function destroy(Service $service)
    {
        $service->delete();
        return response()->json(['message' => 'تم حذف الخدمة بنجاح']);
    }
}