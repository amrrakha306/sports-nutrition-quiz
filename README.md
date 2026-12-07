# امتحان تغذية الرياضيين — Sports Nutrition Quiz

امتحان إلكتروني مبني من بنك أسئلة العملي والشفوي (تغذية الرياضيين): **180 سؤال / 18 نموذج**.

## المحتوى
- `src/lib/quiz-data.ts` — 180 سؤال موزعة على 18 نموذج (كل نموذج = جزء مستقل، 10 أسئلة).
  - النماذج 1–10: 100 سؤال اختيار من متعدد.
  - النماذج 11–18: 7 اختيار من متعدد + 3 أكمل الفراغ في كل نموذج (24 سؤال فراغ).
- `src/app/page.tsx` — واجهة الامتحان (غلاف → أسئلة → نتائج).
- `public/data/data1..18.png` — صورة بيانات كل نموذج (تظهر فوق السؤال).
- `public/group-image.jpg` — صورة الجروب.

## التشغيل محليًا
```bash
npm install
npm run dev        # http://localhost:3000
```

## النشر على GitHub Pages (تلقائي)
1. اعمل ريبو جديد باسم `sports-nutrition-quiz` (أو أي اسم).
2. ارفع الملفات:
   ```bash
   git init && git add . && git commit -m "quiz site"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
3. من الريبو: **Settings → Pages → Source = GitHub Actions**.
4. الـworkflow بيبني الموقع تلقائيًا، واللينك بيبقى:
   `https://<USERNAME>.github.io/<REPO>/`

> الـworkflow بيحدد مسار الموقع تلقائيًا من اسم الريبو (`NEXT_BASE_PATH`)، فمش محتاج تعدّل أي حاجة.

## النشر في أي مكان تاني
الموقع static export بالكامل — بعد `npm run build` ارفع محتويات `out/` على surge / Netlify / Cloudflare Pages / أي هوست static.

## ملاحظات
- أسئلة الفراغ بتصحح بخوارزمية Levenshtein: تشابه ≥ 80% يُعتبر صحيح (مع trim وتوحيد حالة الأحرف، وحد أدنى 3 حروف).
- مفيش أسئلة توصيل في البنك (اختيار من متعدد + أكمل الفراغ فقط).
