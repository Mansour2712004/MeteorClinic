# MeteorClinic - Backend API

API نظام إدارة عيادة طبية مبني بـ Laravel 12 و JWT Authentication

## 🚀 التقنيات المستخدمة

- **Laravel 12**
- **MySQL** عبر XAMPP
- **JWT Auth** - tymon/jwt-auth
- **RESTful API**

## ✨ الـ Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | تسجيل حساب جديد |
| POST | /api/auth/login | تسجيل الدخول |
| POST | /api/auth/logout | تسجيل الخروج |
| GET | /api/auth/me | بيانات المستخدم الحالي |

### Doctors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/doctors | عرض كل الأطباء |
| GET | /api/doctors/{id} | عرض طبيب محدد |
| POST | /api/doctors | إضافة طبيب (Admin) |

### Appointments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/appointments | عرض المواعيد |
| POST | /api/appointments | حجز موعد |
| PATCH | /api/appointments/{id}/status | تحديث حالة الموعد |
| DELETE | /api/appointments/{id} | حذف موعد |

### Services
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/services | عرض الخدمات |
| POST | /api/services | إضافة خدمة (Admin) |

## ⚙️ تشغيل المشروع

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan serve
```

الـ API هتشتغل على: http://127.0.0.1:8000

## 🔗 Frontend Repository

https://github.com/Mansour2712004/MeteorClinic

## 👤 بيانات الدخول للتجربة

| الدور | البريد | كلمة المرور |
|-------|--------|-------------|
| Admin | admin@meteorclinic.com | Admin@1234 |