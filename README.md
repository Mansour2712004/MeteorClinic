# MeteorClinic

نظام إدارة عيادة طبية متكامل

## 🚀 التقنيات المستخدمة

| Frontend     | Backend     |
| ------------ | ----------- |
| Next.js 16   | Laravel 12  |
| TypeScript   | MySQL       |
| Tailwind CSS | JWT Auth    |
| Axios        | RESTful API |

## ✨ المميزات

- تسجيل دخول وتسجيل حساب جديد
- لوحة تحكم مع إحصائيات
- إدارة الأطباء (إضافة - عرض)
- حجز المواعيد مع اختيار الخدمة
- إدارة المواعيد (تأكيد حضور - إلغاء - حذف)
- إدارة الخدمات (إضافة - عرض)
- واجهة عربية RTL بالكامل
- صلاحيات مختلفة (Admin - Doctor - Patient)

## 📁 هيكل المشروع

MeteorClinic/
├── MeteorClinic.API/ # Laravel Backend
└── MeteorClinic FrontEnd/ # Next.js Frontend

## ⚙️ تشغيل المشروع

### Backend

```bash
cd MeteorClinic.API/MeteorClinicAPI
composer install
cp .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan serve
```

### Frontend

```bash
cd "MeteorClinic FrontEnd/meteorclinic"
npm install
npm run dev
```

## 👤 بيانات الدخول للتجربة

| الدور | البريد                 | كلمة المرور |
| ----- | ---------------------- | ----------- |
| Admin | admin@meteorclinic.com | Admin@1234  |
