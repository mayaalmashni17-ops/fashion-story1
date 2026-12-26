# تقرير مراجعة المشروع ومطابقته لدورة Next.js Learn

**المشروع:** chiestyle (Fashion Story) — متجر ملابس تعليمي باللغة العربية، جاهز لمستودع fashion-story.

## المصدر التعليمي

- القالب الرسمي: https://github.com/vercel/next-learn/tree/bb2558441a6673ab76c89914c25018bffa27a2ba/dashboard/starter-example
- النسخة الأصلية غير المخصصة الموجودة في تاريخ مشروع المتجر: https://github.com/omar-m-alkhateeb-tech/maya/tree/e91f609d7c6d4e18dafaa6b002dbd43f623258e8
- بصمة شجرة القالب الأصلية: `eb252510d9653e509fb1123ae4bec1ebeef66022`.
- تمت مطابقة بصمات العناصر الثلاثة عشر الموجودة مباشرةً في جذر القالب (بما فيها شجرتا app وpublic) مع المصدر الرسمي؛ وهي تضم 48 ملفًا. النسخة المسلّمة هي النسخة المخصصة للمتجر بعد إكمال الدروس، وليست القالب الابتدائي غير المكتمل.

## المشاكل التي عولجت مقارنةً بالنسخة المرفقة

| المشكلة | المعالجة |
|---|---|
| النسخة الأولية كانت مشروع create-next-app عامًا وليست نسخة مكتملة من Acme | استخدام القاعدة الموثقة من Acme وبنية app وapp/ui وapp/lib ولوحة الحساب. |
| ملف Prisma المستورد كان فارغًا، ويوجد تعريف اتصال مكرر | اعتماد PostgreSQL وواجهة postgres ذات استعلامات SQL المعلّمة، وفق طريقة الدرس السادس والسابع بدل ORM. |
| وجود روابط /shop و/dashboard و/login دون الصفحات المطلوبة | تطبيق المتجر وتفاصيل المنتجات والحقيبة والدخول والحساب والفواتير والطلبات وبيانات المستخدم. |
| ملف auth.cinfig.ts باسمه غير الصحيح، دون تطبيق NextAuth الكامل | auth.config.ts وauth.ts وproxy.ts وroute.ts والمصادقة بواسطة Credentials وZod وbcrypt وuseActionState. |
| كلمات مرور تجريبية ثابتة وملف بيئة مرفق | عدم تضمين حساب افتراضي بكلمة مرور عامة، وتخزين تجزئة كلمات المرور فقط في قاعدة البيانات، واستبعاد .env. |
| صور تشير إلى صفحة Unsplash بدل ملف صورة | 18 صورة منتجات محلية وصورة حملة، باستخدام next/image. |
| إعدادات نشر غير مكتملة | Blueprint مستقل لواجهة Render وقاعدة PostgreSQL داخل نفس المنطقة، مع توليد AUTH_SECRET وربط DATABASE_URL واختبار /healthz. |
| مسار تحميل المنتجات يؤثر في حالة HTTP للمنتجات غير الموجودة | مجموعة (catalog) تحافظ على Streaming لصفحة المتجر، بينما تعيد تفاصيل المنتج المفقود 404. |
| إعادة ظهور ملف تعريف الارتباط للجلسة عند الخروج | منع Proxy من تعديل ملفات الجلسة عند فحصها؛ تملك إجراءات المصادقة وحدها صلاحية كتابة ملفات Auth.js، مع استمرار فحص المسارات والجلسة. |
| معالجة أخطاء التسجيل والحقيبة | رسالة خطأ واضحة عند فشل تسجيل الحساب، والتحقق من بنية مرجع الحقيبة والعناصر المحفوظة. |

## خريطة الوحدات

| الوحدة | الكود المطلوب لدراسة المشروع |
|---|---|
| 1 — Getting Started | package.json, pnpm-lock.yaml, package-lock.json |
| 2 — CSS Styling | app/ui/global.css, app/ui/home.module.css, tailwind.config.ts, clsx |
| 3 — Optimizing Fonts and Images | app/ui/fonts.ts, app/page.tsx, app/ui/products.tsx, public |
| 4 — Creating Layouts and Pages | app/layout.tsx, app/dashboard/layout.tsx, app/dashboard/(overview)/page.tsx, app/shop/(catalog)/page.tsx |
| 5 — Navigating Between Pages | app/ui/dashboard/nav-links.tsx, app/ui/dashboard/sidenav.tsx, Link, usePathname |
| 6 — Setting Up Your Database | scripts/seed.mjs, scripts/products.mjs, app/lib/db.ts, app/seed/route.ts, app/query/route.ts, render.yaml |
| 7 — Fetching Data | app/lib/data.ts, Server Components, SQL, Promise.all |
| 8 — Static and Dynamic Rendering | app/sizes/page.tsx (static)؛ المتجر والحساب (dynamic)؛ connection() |
| 9 — Streaming | app/dashboard/(overview)/loading.tsx, app/shop/(catalog)/loading.tsx, Suspense, app/ui/skeletons.tsx |
| 10 — Adding Search and Pagination | app/ui/search.tsx, app/ui/invoices/pagination.tsx, app/lib/data.ts (LIMIT/OFFSET وILIKE) |
| 14 — Adding Authentication | auth.config.ts, auth.ts, proxy.ts, app/login/page.tsx, app/ui/login-form.tsx, app/lib/actions.ts, app/api/auth/[...nextauth]/route.ts |

## ما يجب التمييز بينه وبين القالب

- تستخدم الدورة الأصلية لوحة بيانات مالية لشركة Acme. هنا تُعرض فواتير الطلبات والبطاقات وإجمالي مشتريات صاحب الحساب. الواجهة والبيانات تُخصص لمتجر الملابس (chiestyle)، مع استخدام أنماط ملفات الدروس ومكوّناتها.
- تستخدم أمثلة الدورة Vercel لقاعدة البيانات والنشر؛ نزود المشروع بإعدادات Render كما طلب المستخدم.
- هذا المشروع تعليمي: لا توجد مدفوعات حقيقية أو شحن ولا إدارة مخزون. لا توجد صلاحية مدير لكافة العملاء؛ كل مستخدم يرى بياناته فقط.
- Next.js 16 يستخدم proxy.ts؛ هذا هو الاسم المستخدم في إصدار الدرس الحالي بدل middleware.ts في الإصدارات الأقدم.
- لم يُنشر المستودع أو موقع Render الجديد بعد. يشرح README.md خطوات النشر؛ راجع خطة Render قبل تطبيقها.
- ملف ZIP يحتوي على المصدر فقط؛ npm ci يعيد تثبيت الاعتماديات. إذا كان ملف البيئة في النسخة السابقة يحتوي بيانات اتصال أو سرًا صالحًا، يوصى بتدوير القيم وعدم نشر الملف.



## نتائج الاختبارات الفعلية — 26 ديسمبر 2026

أُجريت الاختبارات على نسخة الإنتاج المبنية باستخدام Node.js 24 وNext.js 16.5.3، مع قاعدة PostgreSQL محلية مؤقتة ومتصفح Chromium اختباري. لم تُستخدم قاعدة بيانات المستخدم ولا تُنشر حسابات أو طلبات الاختبار.

| الاختبار | النتيجة |
|---|---|
| npm ci --include=dev | ناجح |
| npm test | 6/6 اختبارات وحدة ناجحة |
| npm run typecheck | ناجح |
| npm run build | ناجح؛ المسارات الديناميكية والثابتة كما هو متوقع |
| npm audit --omit=dev | صفر ثغرات مُبلّغ عنها في نتيجة الفحص في وقت الاختبار، وليس ضمانًا مطلقًا للأمان |
| PostgreSQL والتهيئة المتكررة | ناجح؛ 18 منتجًا بعد تشغيل التهيئة مرتين |
| /healthz | HTTP 200 ونتيجة ok: true |
| فتح الصفحات العامة | ناجح |
| حماية لوحة الحساب دون جلسة | ناجح |
| صفحة منتج غير موجود ومسارات التدريب في الإنتاج | HTTP 404 |
| ترقيم صفحات المتجر | 8 منتجات لكل صفحة؛ ناجح |
| البحث المتأخر في المتجر | ناجح |
| إنشاء الحساب ثم العودة إلى الصفحة المحمية المطلوبة | ناجح |
| المقاس والحقيبة وتأكيد الطلب | ناجح |
| عرض الفاتورة من PostgreSQL | ناجح |
| إحصاءات لوحة Acme | ناجح |
| تسجيل الخروج وإزالة الجلسة وحماية الحساب | ناجح |
| كلمة مرور خاطئة (مع رسالة الخطأ) | تم رفضها كما هو متوقع |
| تسجيل الدخول بكلمة المرور الصحيحة | ناجح |
| عرض المتجر عند عرض شاشة 390px | ناجح دون تمرير أفقي |
| npm run smoke (اختبار HTTP) | ناجح |

أُنجزت 16 نقطة اختبار تكامل، إضافة إلى 6 اختبارات الوحدة، ولم تُسجل أخطاء JavaScript في أحداث pageerror للمتصفح أثناء مسار الاستخدام المختبر. تم تحليل render.yaml محليًا والتحقق من تطابق مرجع قاعدة البيانات والمنطقة. **يبقى النشر الفعلي والتحقق من الخدمة وقاعدة بيانات Render خطوة مستقلة**؛ لم تُنشأ موارد جديدة أو يُرفع ملف ZIP إلى GitHub في هذه المرحلة.
