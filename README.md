# chiestyle · Fashion Story | متجر ملابس مبني على قالب Acme

**هذه النسخة مصححة وجاهزة للرفع إلى مستودع جديد باسم `fashion-story` والنشر على Render.** لم يُنشأ مستودع أو عنوان Render جديد من الملف نفسه.

متجر تعليمي عربي للنساء والرجال. يحتوي على 18 قطعة، والأسعار بالشيكل. يمكنك اختيار المقاس والكمية وتسجيل طلب تجريبي دون دفع فعلي أو شحن أو حجز مخزون.

## أصل المشروع

بدأت هذه النسخة من [قالب Next.js Learn الرسمي](https://github.com/vercel/next-learn/tree/bb2558441a6673ab76c89914c25018bffa27a2ba/dashboard/starter-example). يعرض [التثبيت الأصلي داخل المستودع](https://github.com/omar-m-alkhateeb-tech/maya/tree/e91f609d7c6d4e18dafaa6b002dbd43f623258e8) الملفات الـ48 كما هي قبل التخصيص. بصمة شجرة Git هي `eb252510d9653e509fb1123ae4bec1ebeef66022`. النسخة في هذا الأرشيف هي تطوير للمتجر المبني على هذا القالب، وليس نسخة مصورة أو قالبًا مستقلاً مشابهًا فقط. حافظنا على بنية الدروس وخصصنا البيانات والألوان والمحتوى لمتجر الملابس.

أمر إنشاء القالب في مجلد جديد، لمن يريد إعادة التجربة من البداية فقط

```sh
npx create-next-app@latest acme --example https://github.com/vercel/next-learn/tree/main/dashboard/starter-example --use-pnpm
```

## تجربة العرض

1. افتح المتجر واختر قسم النساء ثم الصفحة الثانية. ابحث عن «بليزر» وراقب عودة الصفحة إلى 1 في الرابط.
2. اختر المقاس M وأضف قطعتين من بليزر الكتان. يُظهر المتجر 478 شيكلًا. تظل الحقيبة محفوظة في المتصفح.
3. سجّل الدخول أو أنشئ حسابًا جديدًا بكلمة مرور خاصة بالتجربة من ثمانية أحرف على الأقل. بعد العودة إلى الحقيبة أكّد الطلب.
4. افتح «طلباتي» لتفاصيل المقاس والكمية، ثم «فواتيري» للبحث باللون أو الاسم أو رقم الطلب أو التاريخ. تظهر الصفحة الثانية بعد الطلب السابع.
5. افتح «حسابي» لعرض أربع بطاقات ورسم 12 شهرًا وأحدث خمس فواتير. تعرض «بياناتي» معلوماتك وحدك.
6. سجّل الخروج، ثم افتح `/dashboard/invoices` مباشرة. بعد تسجيل الدخول تعود إلى الصفحة المطلوبة.

## مطابقة وحدات Next.js Learn

| الدرس | التطبيق في chiestyle |
| --- | --- |
| [1 · Getting Started](https://nextjs.org/learn/dashboard-app/getting-started) | بدأنا بمثال Acme وpnpm. يضبط [package.json](package.json) أوامر التطوير والبناء، وتثبّت [نسخة القفل](pnpm-lock.yaml) الاعتماديات. |
| [2 · Css Styling](https://nextjs.org/learn/dashboard-app/css-styling) | تعمل Tailwind مع [التنسيق العام](app/ui/global.css) و[CSS Module](app/ui/home.module.css). تختار clsx تنسيق الرابط النشط والفاتورة. |
| [3 · Optimizing Fonts Images](https://nextjs.org/learn/dashboard-app/optimizing-fonts-images) | يحمّل [ملف الخطوط](app/ui/fonts.ts) Inter وLusitana عبر next/font/google وخطوط المتجر محليًا. تستخدم [الواجهة](app/page.tsx) next/image وخصائص العرض المتجاوب على الهاتف والحاسوب لصورة الحملة نفسها. |
| [4 · Creating Layouts And Pages](https://nextjs.org/learn/dashboard-app/creating-layouts-and-pages) | يغلّف [تخطيط الحساب](app/dashboard/layout.tsx) صفحة الملخص و[الفواتير](app/dashboard/invoices/page.tsx) و[بيانات العميل](app/dashboard/customers/page.tsx) و[الطلبات](app/dashboard/orders/page.tsx). |
| [5 · Navigating Between Pages](https://nextjs.org/learn/dashboard-app/navigating-between-pages) | يستخدم [الشريط الجانبي](app/ui/dashboard/sidenav.tsx) و[روابطه](app/ui/dashboard/nav-links.tsx) كلًا من Link وusePathname وclsx لإظهار الصفحة النشطة. |
| [6 · Setting Up Your Database](https://nextjs.org/learn/dashboard-app/setting-up-your-database) | تُنشئ [التهيئة](scripts/seed.mjs) الجداول وتُدخل [بيانات المنتجات](scripts/products.mjs). تُتاح تجربتا [seed](app/seed/route.ts) و[query](app/query/route.ts) محليًا وفق الإعدادات أدناه. |
| [7 · Fetching Data](https://nextjs.org/learn/dashboard-app/fetching-data) | تجلب [دوال الخادم](app/lib/data.ts) بيانات البطاقات بالتوازي عبر Promise.all وتجمع قيمة طلبات المستخدم لكل شهر. تعرض أحدث خمس فواتير. |
| [8 · Static And Dynamic Rendering](https://nextjs.org/learn/dashboard-app/static-and-dynamic-rendering) | يُبنى [دليل المقاسات](app/sizes/page.tsx) مسبقًا. تُعرض بيانات الحساب بناء على الجلسة. يمكن تفعيل التأخير التدريبي محليًا. |
| [9 · Streaming](https://nextjs.org/learn/dashboard-app/streaming) | تحصر [مجموعة overview](app/dashboard/%28overview%29/page.tsx) نطاق [loading.tsx](app/dashboard/%28overview%29/loading.tsx) في الملخص. للبطاقات والرسم وأحدث الفواتير حدود Suspense منفصلة مع [هياكل انتظار](app/ui/skeletons.tsx). |
| [10 · Adding Search And Pagination](https://nextjs.org/learn/dashboard-app/adding-search-and-pagination) | ينتظر [البحث](app/ui/search.tsx) 300 مللي ثانية عبر useDebouncedCallback. يحدّث query ويعيد page إلى 1. تحافظ [روابط الصفحات](app/ui/invoices/pagination.tsx) على البحث. يعرض [الجدول](app/ui/invoices/table.tsx) ست فواتير باستخدام LIMIT وOFFSET. يستخدم المتجر ثماني قطع في الصفحة داخل [مجموعة catalog](app/shop/%28catalog%29/page.tsx). |
| [14 · Adding Authentication](https://nextjs.org/learn/dashboard-app/adding-authentication) | تتبع [صفحة الدخول](app/login/page.tsx) و[نموذجها](app/ui/login-form.tsx) و[إجراء الخادم](app/lib/actions.ts) طريقة الدرس. يوجد شرح مفصل أدناه. |

## من يحمي الحساب؟

يفحص [Proxy](proxy.ts) الجلسة وفق [سياسة المسارات](auth.config.ts). يُسمح بتصفح المتجر والحقيبة، وتتطلب لوحة الحساب جلسة. يرسل النموذج عبر `useActionState` إلى `authenticate` الذي يمرر النموذج إلى `signIn('credentials', formData)`. يتحقق [المزوّد](auth.ts) من الصيغة باستخدام Zod، ويستدعي getUser ويقارن كلمة المرور بالتجزئة عبر bcrypt. يعمل زر الخروج بواسطة signOut في إجراء خادم داخل الشريط الجانبي. يفحص Proxy الجلسة دون إعادة إصدار ملفها، منعًا لإعادة الجلسة القديمة أثناء الخروج. تنتهي جلسة JWT بعد ثماني ساعات من إصدارها ما لم يسجل المستخدم الدخول من جديد.

تحافظ النسخة على التسجيل الذاتي وأسماء الأعمدة السابقة. تُجزّأ كلمة المرور في الخادم ولا تعاد التجزئة ضمن بيانات الجلسة. بعد خمس محاولات غير صحيحة لحساب موجود يُحجب تسجيل الدخول إليه خمس دقائق. تتحقق [requireUser](app/lib/user.ts) من المستخدم عند قراءة البيانات وكتابة الطلبات. تستخدم كل استعلامات الحساب معرّف المستخدم في الجلسة. لا تنشئ التهيئة حساب الدورة ذا كلمة المرور العامة.

## تكييف تطبيق الدروس للمتجر

يمثّل كل طلب فاتورة تجريبية، ويمثّل مجموع الطلبات الشهري مشتريات صاحب الحساب. تحافظ الصفحات على بنية Acme مع واجهة عربية ومكوّنات إضافية للملابس. المستخدم العادي لا يرى سجل عملاء المتجر. تستهدف إعدادات النشر Render لاستضافة التطبيق وPostgreSQL عوضًا عن خدمة Vercel التعليمية. تتوافق إصدارات الحزم مع Next.js 16 وNode.js 20.20.2.

## قاعدة البيانات

يستخدم التطبيق المخطط `chiestyle` داخل PostgreSQL. لا تحتاج عملية التهيئة إلى حذف أو تغيير جداول المخططات الأخرى. العزل هنا على مستوى أسماء الجداول ومسار البحث داخل الاتصال. تحدد إعدادات Render الجديدة قاعدة مخصصة للمتجر؛ ويمكن توصيل قاعدة موجودة من خلال DATABASE_URL بعد مراجعة إعداداتها.

| الجدول | الوظيفة |
| --- | --- |
| users | الاسم والبريد الفريد وتجزئة كلمة المرور ومعلومات محاولات الدخول. |
| products | معرّف القطعة واسمها وقسمها ولونها وسعرها ووصفها وترتيبها. |
| orders | معرّف المستخدم والتاريخ والمجموع ومرجع يمنع تكرار الطلب نفسه عند إعادة الإرسال. |
| order_items | ربط الطلب بالمنتج مع المقاس والكمية وسعر القطعة وقت الطلب. |

تُخزّن الأسعار بأجزاء الشيكل الصحيحة. يراجع الخادم السعر والكمية داخل معاملة واحدة قبل حفظ رأس الطلب وبنوده.

## التشغيل محليًا

تحتاج إلى Node.js 20.20.2 وPostgreSQL وقاعدة محلية يملك مستخدمها صلاحية إنشاء مخطط. بعد فك الضغط، افتح مجلد fashion-story في VS Code ثم نفّذ الأوامر التالية.

```sh
npm ci --include=dev
node -e "require('fs').copyFileSync('.env.example','.env.local',require('fs').constants.COPYFILE_EXCL)"
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

ضع الناتج العشوائي في AUTH_SECRET داخل `.env.local`، وأدخل رابط قاعدة PostgreSQL المحلية في DATABASE_URL. اترك AUTH_URL بالقيمة المحلية وافتح الموقع بنفس اسم المضيف. احتفظ بملف البيئة على جهازك فقط.

```sh
npm run db:setup
npm run dev
```

افتح [المتجر المحلي](http://localhost:3000). أوقف خادم التطوير قبل فحص نسخة الإنتاج.

```sh
npm test
npm run typecheck
npm run build
npm start
```

لتشغيل اختبار HTTP دون تغيير بيانات الموقع، اترك خادم الإنتاج يعمل، ثم نفّذ في نافذة طرفية ثانية `npm run smoke`. يمكن ضبط SMOKE_BASE_URL على عنوان خدمة Render عند نشرها.

## تمارين محلية اختيارية

لتجربة الوحدة السادسة بقاعدة تجريبية على localhost أو 127.0.0.1، اضبط `COURSE_DB_DEMO=1` وأعد تشغيل خادم التطوير. افتح `/seed`، أنشئ طلبًا تجريبيًا ثم افتح `/query` لعرض عينة من الربط بين الطلبات وبنودها والقطع. يتوقف المساران في الإنتاج. لتجربة البث البطيء، اضبط `DEMO_SLOW=1` محليًا ثم أعد تشغيل خادم التطوير وافتح الملخص. يتأخر الرسم ثلاث ثوانٍ دون تعطيل بقية الأقسام.

## النشر على GitHub وRender

### 1. GitHub

أنشئ مستودعًا باسم `fashion-story` واختر الخصوصية المطلوبة. افتح هذا المجلد (حيث يوجد package.json) ثم نفّذ:

```sh
git init
git add .
git commit -m "Build fashion-story from Next.js Learn Acme"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fashion-story.git
git push -u origin main
```

استبدل YOUR_USERNAME باسم حسابك الحقيقي. لا ترفع ملفات البيئة، node_modules أو .next. يُستحسن مراجعة `git status` قبل الرفع.

### 2. Render Blueprint (الموقع + قاعدة البيانات)

1. افتح Render Dashboard ثم New → Blueprint.
2. اربط مستودع fashion-story واختر الفرع main.
3. سيقرأ Render ملف [render.yaml](render.yaml) ويقترح خدمة Node Web Service باسم fashion-story وقاعدة PostgreSQL باسم fashion-story-db في المنطقة نفسها (Oregon)، بخطة مجانية عندما تكون متاحة.
4. راجع الخطة والتكلفة قبل تطبيقها. لا تسمح باستبدال قاعدة بيانات موجودة أو إنشاء موارد مدفوعة دون قصد.
5. وافق على الخطة. يزوّد Render الخدمة تلقائيًا بـ DATABASE_URL من القاعدة الداخلية وAUTH_SECRET عشوائيًا.
6. ينفذ أمر البناء التثبيت والاختبارات وبناء Next.js. عند التشغيل تُنشأ الجداول والمنتجات دون حذف بيانات موجودة. بعد بدء الخدمة افتح عنوان onrender.com الجديد، ثم /healthz للتحقق من الاتصال.

إن لم تكن قاعدة Free متاحة في مساحة العمل، يمكن إنشاء Web Service يدويًا من المستودع وربطه بقاعدة PostgreSQL موجودة في نفس المنطقة (مع ضبط DATABASE_URL داخليًا وAUTH_SECRET عشوائيًا وAUTH_TRUST_HOST=true وNODE_VERSION=20.20.2) أو اختيار خطة أخرى بعد الموافقة على التكلفة. أمر البناء:

```sh
npm ci --include=dev && npm test && npm run build
```

أمر البداية:

```sh
npm run db:setup && export AUTH_URL="$RENDER_EXTERNAL_URL" && exec ./node_modules/.bin/next start -H 0.0.0.0 -p "$PORT"
```

Health Check Path: `/healthz`. يشترط أن تكون قاعدة البيانات متاحة عند بدء التطبيق. النشر التلقائي من main مفعّل للربط عبر GitHub. لا تضع القيم السرية في الكود أو المستودع.

> **ملاحظة:** يسمح Render بقاعدة PostgreSQL مجانية نشطة واحدة لكل مساحة عمل، وتنتهي بعد 30 يومًا. قد تتأخر استجابة الموقع المجاني عند إيقاظه بعد الخمول. راجع [حدود الخطط المجانية](https://render.com/docs/free) قبل التسليم. لا يتضمن الملف دفعًا فعليًا، شحنًا، أو نظام إدارة مخزون.


## تشغيل Docker (Node.js 20)

يتوفر [دليل Docker](DOCKER_GUIDE_AR.md) مع Dockerfile وCompose لتشغيل التطبيق وقاعدة PostgreSQL 18 محليًا. احتفظ بإعدادات Render وروابطه في [ملف النشر](DEPLOYMENT_LINKS_AR.md).
