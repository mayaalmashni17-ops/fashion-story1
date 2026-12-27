# تشغيل Fashion Story على Docker — Node.js 20

## المتطلبات
- Docker Desktop (Windows/macOS) أو Docker Engine وDocker Compose v2 (Linux).
- لا تحتاج تثبيت Node.js أو PostgreSQL على الجهاز عند تشغيل الحاويات.
- نسخة Node المثبتة في Dockerfile و.nvmrc و.node-version وإعدادات Render هي 20.20.2.
- PostgreSQL 18 في حاوية مستقلة، ودون نشر منفذ قاعدة البيانات على المضيف.
- Node.js 20 انتهى دعمه الأمني الرسمي؛ يستخدم هنا لتلبية متطلبات المشروع الجامعي. استخدم إصدارًا مدعومًا للإنتاج عند إمكان ذلك.

## 1. إعداد المتغيرات السرية محليًا

من داخل مجلد fashion-story، انسخ الملف .env.docker.example إلى .env.docker.

PowerShell:
```powershell
Copy-Item .env.docker.example .env.docker
```

macOS/Linux:
```bash
cp .env.docker.example .env.docker
```

إذا لم يكن Node.js مثبتًا، شغّل الأمر التالي مرتين للحصول على قيمتين عشوائيتين مختلفتين:
```bash
docker run --rm node:20.20.2-bookworm-slim node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

ضع القيمة الأولى في POSTGRES_PASSWORD والثانية في AUTH_SECRET داخل .env.docker. استخدم قيماً سداسية عشرية كما في الأمر أعلاه، لتكون كلمة مرور قاعدة البيانات صالحة داخل رابط الاتصال دون ترميز خاص. لا تشارك الملف أو ترفعه إلى GitHub.

## 2. البناء والتشغيل

```bash
docker compose --env-file .env.docker up --build -d
docker compose --env-file .env.docker ps
docker compose --env-file .env.docker logs -f app
```

- افتح http://localhost:3000
- فحص قاعدة البيانات: http://localhost:3000/healthz
- تسجيل الدخول: http://localhost:3000/login
- تنشئ التهيئة المخطط chiestyle وتحمّل منتجات المتجر تلقائيًا؛ سجل حسابًا تجريبيًا جديدًا.
- تحقق من إصدار Node داخل الحاوية:
```bash
docker compose --env-file .env.docker exec app node -v
```

يفترض أن يظهر v20.20.2.

## 3. التوقف وحفظ البيانات

```bash
docker compose --env-file .env.docker down
```

يحافظ الأمر على البيانات داخل volume المسمى fashion-story_fashion_pgdata. لا تستخدم down -v إلا إذا كنت تقصد حذف بيانات قاعدة Docker المحلية. عند تغيير POSTGRES_PASSWORD بعد تهيئة القاعدة، يجب تحديث كلمة مرور الدور في PostgreSQL بصورة آمنة؛ المتغير يحدد كلمة المرور عند التهيئة الأولى فقط.

## 4. علاقة Docker بـ Render

Docker Compose يشغّل قاعدة مستقلة محلية. لا يتصل بقاعدة next1 المنشورة ولا يحذف بياناتها. بقي ملفا render.yaml وrender.maya.yaml موجودين مع أسماء متغيرات البيئة وروابط المشروع. ملف Render خاص بطريقة النشر الأصلية Native Node؛ Docker لا يفرض تغيير Runtime الخاص بالخدمة المنشورة. للتحديث إلى Node 20 على Render، تُستخدم قيمة NODE_VERSION=20.20.2 في Blueprint، ولا يستلزم ذلك تغيير قاعدة البيانات أو رابط الموقع.

- الموقع: https://fashion-story-j1ky.onrender.com/
- GitHub: https://github.com/mayaalmashni17-ops/fashion-story1
- Render: https://dashboard.render.com/web/srv-dcnnavcipgvc73d43jpg

## 5. تشغيل محلي بدون Docker

استخدم Node.js 20.20.2؛ انسخ .env.example إلى .env.local وأدخل رابط قاعدة PostgreSQL المحلية وAUTH_SECRET عشوائيًا. ثم:
```bash
npm ci --include=dev
npm run db:setup
npm run dev
```

تستخدم التهيئة process.loadEnvFile في Node.js 20 لتحميل .env.local إذا وجد، دون الاعتماد على خيار CLI الخاص بالإصدارات الأحدث.

## نتائج التحقق لهذا الإصدار

- تم تنفيذ الاختبارات تحت Node.js v20.20.2 فعليًا.
- نجح تثبيت الاعتماديات من package-lock.json، وفحص TypeScript، وبناء Next.js 16.5.3 للإنتاج.
- نجحت اختبارات الوحدة الستة و11 فحص HTTP لنسخة الإنتاج مع PostgreSQL 18، بما فيها /healthz وحماية لوحة الحساب.
- نجحت تهيئة قاعدة PostgreSQL مرتين وتحميل .env.local الاختياري.
- تم تحليل ملفات YAML والتأكد من صحة بنيتها. لا يتوفر Docker Engine في بيئة الاختبار، لذلك لم تُبنَ أو تُشغّل الحاويات فعليًا في هذه البيئة؛ نفّذ أوامر القسم 2 للتحقق منها على جهازك.
