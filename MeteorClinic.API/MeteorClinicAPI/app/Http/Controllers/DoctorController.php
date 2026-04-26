<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class DoctorController extends Controller
{
    public function index()
    {
        $doctors = Doctor::with('user')->where('is_available', true)->get();
        return response()->json($doctors);
    }

    public function show(Doctor $doctor)
    {
        $doctor->load('user', 'workingHours');
        return response()->json($doctor);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string',
            'specialization' => 'required|string',
            'bio' => 'nullable|string',
            'consultation_fee' => 'required|numeric|min:0',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'phone' => $request->phone,
            'role' => 'doctor',
        ]);

        $doctor = Doctor::create([
            'user_id' => $user->id,
            'specialization' => $request->specialization,
            'bio' => $request->bio,
            'consultation_fee' => $request->consultation_fee,
        ]);

        return response()->json([
            'message' => 'تم اضافة الدكتور بنجاح',
            'doctor' => $doctor->load('user')
        ], 201);
    }

    public function update(Request $request, Doctor $doctor)
    {
        $request->validate([
            'specialization' => 'required|string',
            'bio' => 'nullable|string',
            'consultation_fee' => 'required|numeric|min:0',
            'is_available' => 'boolean',
        ]);

        $doctor->update($request->only([
            'specialization', 'bio', 'consultation_fee', 'is_available'
        ]));

        if ($request->has('name') || $request->has('phone')) {
            $doctor->user->update($request->only(['name', 'phone']));
        }

        return response()->json([
            'message' => 'تم تحديث بيانات الدكتور بنجاح',
            'doctor' => $doctor->load('user')
        ]);
    }
}