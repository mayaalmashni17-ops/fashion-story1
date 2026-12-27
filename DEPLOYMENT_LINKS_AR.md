# روابط وإعدادات النشر الفعلي — Fashion Story / chiestyle

تم نشر المشروع على Render بتاريخ 26 ديسمبر 2026. هذه الصفحة تكمل README الأصلي دون حذف محتواه أو روابطه.

## الروابط
- الموقع: https://fashion-story-j1ky.onrender.com/
- المتجر: https://fashion-story-j1ky.onrender.com/shop
- تسجيل الدخول: https://fashion-story-j1ky.onrender.com/login
- لوحة الحساب: https://fashion-story-j1ky.onrender.com/dashboard
- فحص PostgreSQL: https://fashion-story-j1ky.onrender.com/healthz
- GitHub: https://github.com/mayaalmashni17-ops/fashion-story1
- الفرع: main
- النسخة المنشورة: https://github.com/mayaalmashni17-ops/fashion-story1/commit/3e5b114ad6287aa02cd38af8c5854b477b5cbd8b
- إدارة Render: https://dashboard.render.com/web/srv-dcnnavcipgvc73d43jpg
- Blueprint: https://dashboard.render.com/blueprint/exs-dcnna5qvcj2c73e8it5g/sync/exe-dcnna62vcj2c73e8itc0
- خادم PostgreSQL: https://dashboard.render.com/d/dpg-dcgdlrjncjis738gop1g-a
- دورة Next.js: https://nextjs.org/learn
- Adding Authentication: https://nextjs.org/learn/dashboard-app/adding-authentication

## إعدادات النشر
- Workspace: Maya's workspace
- Web Service: fashion-story-j1ky
- Runtime الأصلي عند النشر: Node.js 24, Next.js 16.5.3
- Runtime المهيأ في هذه النسخة: Node.js 20.20.2؛ راجع تحديثات النشر لمعرفة الإصدار الحي.
- Plan: Free
- Region: Virginia
- PostgreSQL: 18؛ الخادم next1، وقاعدة التطبيق المنطقية المستقلة fashion_story_maya.
- Schema: chiestyle
- ملف Blueprint الفعلي: render.maya.yaml
- ملف التهيئة والتشغيل: scripts/start-shared-db.mjs
- Build: npm ci --include=dev && npm test && npm run build
- Start: node scripts/start-shared-db.mjs
- Health Check: /healthz
- Auto Deploy: commit to main

## متغيرات البيئة
- DATABASE_ADMIN_URL: يحقنه Render تلقائيًا من خادم next1 عبر fromDatabase.
- DATABASE_URL: يُنشئه ملف التشغيل وقت التشغيل باستخدام اسم قاعدة التطبيق المستقلة.
- AUTH_SECRET: يولّده Render بشكل آمن.
- AUTH_TRUST_HOST: true
- NODE_VERSION: 20.20.2 (إعداد النسخة الجديدة؛ كان 24 عند النشر الأول)
- NEXT_TELEMETRY_DISABLED: 1
- AUTH_URL: يحدده التطبيق من RENDER_EXTERNAL_URL؛ العنوان المنشور أعلاه.

لم تُنسخ كلمات المرور أو المفاتيح الفعلية، فهي مخزنة في Render، ولم تُحذف أي قيم أو روابط من ملفات المشروع الأصلية. إذا أردت النشر على حساب مختلف، راجع ملف render.maya.yaml لتغيير مرجع next1 بما يناسب قاعدة ذلك الحساب. لا تستخدم render.yaml العام في حساب Maya دون توفر قاعدة PostgreSQL إضافية.

## نتائج التحقق
- النشر على Render بحالة Live؛ فحص /healthz أعاد {"ok":true}.
- تم التحقق من وجود القاعدة المنطقية بجانب القاعدة الأصلية دون حذفها.
- فُتحت الصفحة الرئيسية، وأُعيد توجيه طلب لوحة الفواتير غير المسجل إلى تسجيل الدخول.
- نجح بناء Next.js على Render مع الاختبارات الستة؛ سبق نجاح 16 اختبار تكامل محليًا.
- الخطة المجانية قد تتوقف مؤقتًا عند الخمول. كانت صلاحية خادم PostgreSQL المجاني تنتهي في 14 يناير 2027 بحسب لوحة Render عند النشر.

## Docker
- ملف البناء: Dockerfile
- ملف التشغيل: compose.yaml
- [دليل التشغيل المحلي](DOCKER_GUIDE_AR.md)
