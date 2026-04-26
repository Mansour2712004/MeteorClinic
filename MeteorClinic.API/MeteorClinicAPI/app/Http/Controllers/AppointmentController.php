<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Doctor;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;

class AppointmentController extends Controller
{
    public function index()
    {
        $user = JWTAuth::user();

        if ($user->role === 'admin') {
            $appointments = Appointment::with(['doctor.user', 'patient', 'service'])->get();
        } elseif ($user->role === 'doctor') {
            $doctor = Doctor::where('user_id', $user->id)->first();
            $appointments = Appointment::with(['patient', 'service'])
                ->where('doctor_id', $doctor->id)->get();
        } else {
            $appointments = Appointment::with(['doctor.user', 'service'])
                ->where('patient_id', $user->id)->get();
        }

        return response()->json($appointments);
    }

    public function store(Request $request)
    {
        $request->validate([
            'doctor_id'        => 'required|exists:doctors,id',
            'service_id'       => 'nullable|exists:services,id',
            'appointment_date' => 'required|date|after_or_equal:today',
            'appointment_time' => 'required',
            'notes'            => 'nullable|string',
        ]);

        $user = JWTAuth::user();

        $exists = Appointment::where('doctor_id', $request->doctor_id)
            ->where('appointment_date', $request->appointment_date)
            ->where('appointment_time', $request->appointment_time)
            ->whereIn('status', ['pending', 'confirmed'])
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'هذا الموعد محجوز بالفعل'], 422);
        }

        $appointment = Appointment::create([
            'doctor_id'        => $request->doctor_id,
            'patient_id'       => $user->id,
            'service_id'       => $request->service_id,
            'appointment_date' => $request->appointment_date,
            'appointment_time' => $request->appointment_time,
            'notes'            => $request->notes,
            'status'           => 'pending',
        ]);

        return response()->json([
            'message'     => 'تم حجز الموعد بنجاح',
            'appointment' => $appointment->load(['doctor.user', 'patient', 'service'])
        ], 201);
    }

    public function updateStatus(Request $request, Appointment $appointment)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,cancelled,completed'
        ]);

        $user = JWTAuth::user();

        if ($user->role !== 'admin') {
            return response()->json(['message' => 'غير مصرح'], 403);
        }

        $appointment->update(['status' => $request->status]);

        return response()->json([
            'message'     => 'تم تحديث حالة الموعد بنجاح',
            'appointment' => $appointment
        ]);
    }

    public function destroy(Appointment $appointment)
    {
        $user = JWTAuth::user();

        if ($user->role !== 'admin' && $appointment->patient_id !== $user->id) {
            return response()->json(['message' => 'غير مصرح'], 403);
        }

        $appointment->delete();

        return response()->json(['message' => 'تم حذف الموعد بنجاح']);
    }
}