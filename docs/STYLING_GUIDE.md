# دليل التصميم (Styling Guide)

الدليل ده بيشرح التصميم الجديد للتطبيق: إيه اللي اتعمل، وليه، وإزاي تعدّل عليه بنفسك.
اقراه بالترتيب أول مرة، وبعد كده استخدمه كمرجع.

---

## الفهرس

1. [الصورة الكبيرة](#1-الصورة-الكبيرة)
2. [المكتبات: الجديدة واللي اتشالت](#2-المكتبات-الجديدة-واللي-اتشالت)
3. [Tailwind CSS v4: ملف `index.css`](#3-tailwind-css-v4-ملف-indexcss)
4. [Design Tokens: الألوان اللي بتتغير لوحدها](#4-design-tokens-الألوان-اللي-بتتغير-لوحدها)
5. [Dark Mode: إزاي شغال](#5-dark-mode-إزاي-شغال)
6. [الدالة `cn()`](#6-الدالة-cn)
7. [مكوّنات الـ UI](#7-مكوّنات-الـ-ui)
8. [الـ Layout والـ Responsive](#8-الـ-layout-والـ-responsive)
9. [الأنيميشن بمكتبة Motion](#9-الأنيميشن-بمكتبة-motion)
10. [الأيقونات بمكتبة Lucide](#10-الأيقونات-بمكتبة-lucide)
11. [الإشعارات بمكتبة Sonner](#11-الإشعارات-بمكتبة-sonner)
12. [حالات التحميل والفراغ والخطأ](#12-حالات-التحميل-والفراغ-والخطأ)
13. [دعم العربي (RTL)](#13-دعم-العربي-rtl)
14. [الأداء (Performance)](#14-الأداء-performance)
15. [وصفات جاهزة: إزاي تعمل...](#15-وصفات-جاهزة-إزاي-تعمل)

---

## 1. الصورة الكبيرة

قبل التعديل كان عندنا 3 أنظمة تصميم شغالين مع بعض: **Tailwind** و**DaisyUI** و**HeroUI**، والألوان مكتوبة يدوي في كل حتة (`bg-white` و`text-black`). عشان كده:

- مكانش ينفع تعمل Dark Mode من غير ما تعدّل كل ملف.
- كل صفحة كان شكلها مختلف شوية عن التانية.

**التصميم الجديد مبني على 3 أفكار:**

| الفكرة | المعنى |
|---|---|
| **Design Tokens** | بدل `bg-white` بنكتب `bg-surface`، وده اسم بيوصف **وظيفة** اللون مش اللون نفسه. في الـ Dark Mode بيتغير لوحده. |
| **مكوّنات قابلة لإعادة الاستخدام** | `Button` و`Card` و`TextField`... بتتكتب مرة واحدة وبتستخدم في كل حتة، فالشكل بيبقى موحّد. |
| **Mobile-first** | التصميم متعمل للموبايل الأول، وبعدين بيكبر على الشاشات الكبيرة (Sidebar على الديسكتوب، وTab bar تحت على الموبايل). |

---

## 2. المكتبات: الجديدة واللي اتشالت

### ✅ اتضافت

| المكتبة | بتعمل إيه | مثال |
|---|---|---|
| **`motion`** | أنيميشن سلسة (الاسم الجديد لـ Framer Motion) | القلب لما تعمل Like، وانتقال الصفحات |
| **`lucide-react`** | +1500 أيقونة بنفس الستايل | `<Heart />` و`<House />` |
| **`sonner`** | إشعارات (Toasts) شكلها حلو وبتدعم Dark Mode | `toast.success("تم")` |
| **`clsx`** | تجميع الـ classes بشروط | `clsx("a", isOn && "b")` |
| **`tailwind-merge`** | بتحل التعارض بين classes الـ Tailwind | `px-2` + `px-4` = `px-4` بس |
| **`@fontsource-variable/inter`** | خط Inter للإنجليزي، متسطّب مع المشروع | — |
| **`@fontsource-variable/noto-sans-arabic`** | خط Noto Sans Arabic للعربي | — |

### ❌ اتشالت

| المكتبة | ليه اتشالت | البديل |
|---|---|---|
| `daisyui` | كانت مستخدمة في dropdown واحد بس، وبتزوّد حجم الـ CSS | HeroUI `Dropdown` |
| `react-icons` | أيقونات من مصادر كتير، كل واحدة بستايل مختلف | `lucide-react` |
| `react-hot-toast` | مش بتدعم Dark Mode بسهولة | `sonner` |
| `sweetalert2` | تقيلة، وشكلها مختلف عن باقي التطبيق | `ConfirmDialog` (مبني على HeroUI Modal) |
| `react-loader-spinner` | تقيلة على حاجة بسيطة | `Spinner` (أيقونة بتلف بـ CSS) |

> **ليه الخطوط متسطبة كـ package بدل Google Fonts؟**
> لأنها بتتحمّل من نفس السيرفر بتاع التطبيق، فهي أسرع، وبتشتغل من غير نت، ومفيهاش مشاكل خصوصية.

---

## 3. Tailwind CSS v4: ملف `index.css`

في Tailwind v4 مبقاش في ملف `tailwind.config.js`، والإعدادات كلها بقت جوه الـ CSS نفسه. افتح `src/index.css` وتابع معايا:

### `@import`: تحميل المكتبات

```css
@import "tailwindcss";
@import "@heroui/styles";
@import "@fontsource-variable/inter";
```

### `@custom-variant`: تعريف `dark:`

```css
@custom-variant dark (&:where(.dark, .dark *));
```

معنى السطر ده: أي class بيبدأ بـ `dark:` يشتغل **لما يكون في عنصر أب عليه class اسمه `dark`**. إحنا بنحط `dark` على `<html>`، فـ `dark:bg-black` بيشتغل في التطبيق كله.

### `@theme`: إضافة قيم جديدة لـ Tailwind

```css
@theme {
  --font-sans: "Inter Variable", "Noto Sans Arabic Variable", ...;
  --color-brand-from: oklch(0.58 0.24 293); /* violet */
  --color-brand-to: oklch(0.66 0.24 354);   /* pink   */
  --color-like: oklch(0.63 0.24 17);
}
```

أي متغير بيبدأ بـ `--color-` بيبقى لون تقدر تستخدمه في Tailwind على طول:

- `--color-like` ← `text-like` و`bg-like` و`bg-like/10` (الأخير معناه شفافية 10%)
- `--font-sans` ← الخط الافتراضي للتطبيق كله

> **إيه `oklch` ده؟** طريقة حديثة لكتابة الألوان بتدّيك 3 أرقام: **الإضاءة** (0 لـ 1)، و**التشبّع** (0 لـ 0.4)، و**درجة اللون** (0 لـ 360).
> ميزتها إنك لو غيّرت درجة اللون بس، الإضاءة بتفضل ثابتة في عين البني آدم، فالتدرجات بتطلع أنضف من `hex`.

### `@utility`: عمل class جديد

```css
@utility bg-brand-gradient {
  background-image: linear-gradient(135deg, var(--color-brand-from), var(--color-brand-to));
}
```

دلوقتي `bg-brand-gradient` بقى class عادي، وبيشتغل كمان مع `hover:` وباقي الـ variants.

### `@layer base`: ستايل أساسي للصفحة

```css
@layer base {
  body { @apply bg-background text-foreground font-sans antialiased; }
}
```

`@apply` بتسمحلك تستخدم classes الـ Tailwind جوه الـ CSS.

---

## 4. Design Tokens: الألوان اللي بتتغير لوحدها

دي **أهم فكرة** في التصميم. مكتبة HeroUI بتدّينا ألوان باسماء بتوصف وظيفتها:

| Token | بيُستخدم في | Light | Dark |
|---|---|---|---|
| `bg-background` | خلفية الصفحة | رمادي فاتح جدًا | أسود تقريبًا |
| `bg-surface` | الكروت | أبيض | رمادي غامق |
| `text-foreground` | النص الأساسي | أسود | أبيض |
| `text-muted` | النص الثانوي (الوقت، الوصف) | رمادي | رمادي فاتح |
| `border-border` | الحدود | رمادي فاتح | رمادي غامق |
| `bg-default` | خلفيات محايدة (أزرار ثانوية، inputs) | رمادي | رمادي غامق |
| `bg-accent` / `text-accent` | لون البراند (البنفسجي) | بنفسجي | بنفسجي أفتح |
| `bg-accent-soft` | خلفية بنفسجي خفيفة (العنصر النشط) | — | — |
| `bg-danger` / `text-danger` | الحذف والأخطاء | أحمر | أحمر |

**القاعدة:** متكتبش `bg-white` ولا `text-black` ولا `text-gray-500`. استخدم الـ token المناسب، وساعتها الـ Dark Mode هيشتغل لوحده من غير ولا سطر زيادة.

```jsx
// ❌ قديم: لازم تكتب لون للـ dark كمان
<div className="bg-white text-black dark:bg-zinc-900 dark:text-white">

// ✅ جديد: بيتغير لوحده
<div className="bg-surface text-foreground">
```

### إزاي تغيّر لون البراند؟

في `src/index.css`:

```css
:root, .light {
  --accent: oklch(0.56 0.24 293);   /* ← غيّر الرقم الأخير: 293 بنفسجي، 250 أزرق، 150 أخضر، 25 أحمر */
}
.dark {
  --accent: oklch(0.7 0.18 293);    /* نفس الدرجة بس أفتح عشان تبان على الخلفية الغامقة */
}
```

ولو عايز تغيّر التدرّج (gradient) كمان، عدّل `--color-brand-from` و`--color-brand-to` في `@theme`.

---

## 5. Dark Mode: إزاي شغال

في 4 أجزاء:

### أ) `index.html`: سكربت صغير قبل ما الصفحة تظهر

```html
<script>
  var stored = localStorage.getItem("theme");
  var dark = stored === "dark" || (!stored || stored === "system") && matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.add(dark ? "dark" : "light");
</script>
```

**ليه؟** React بياخد وقت عقبال ما يحمّل. لو استنينا React عشان نحط class `dark`، الصفحة هتظهر **بيضا لحظة** وبعدين تتحول سودا، وده اسمه "flash" ومزعج جدًا. السكربت ده بيشتغل قبل أي حاجة.

### ب) `src/lib/theme.js`: دوال مساعدة

- `getStoredTheme()`: بتجيب اختيار اليوزر من `localStorage`.
- `resolveTheme("system")`: بتسأل نظام التشغيل اليوزر مفعّل dark ولا light.
- `applyTheme("dark")`: بتحط أو تشيل class `dark` من `<html>`.

### ج) `src/context/ThemeProvider.jsx`: الحالة

بيحتفظ بحاجتين:

- `theme`: اللي اليوزر **اختاره** (`light` أو `dark` أو `system`).
- `resolvedTheme`: اللي **ظاهر فعلًا** (`light` أو `dark`).

ولو اليوزر اختار `system`، بيسمع لتغيّرات نظام التشغيل، فلو الموبايل قلب dark بالليل، التطبيق بيقلب معاه.

### د) الاستخدام: `useTheme()`

```jsx
import { useTheme } from "../hooks/useTheme";

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

setTheme("dark");      // اختيار ثابت
setTheme("system");    // خليه يمشي ورا نظام التشغيل
toggleTheme();         // اقلب بين light و dark
```

الزرار `ThemeToggle` (الشمس والقمر) والاختيارات اللي في صفحة Settings بيستخدموا الـ hook ده.

---

## 6. الدالة `cn()`

موجودة في `src/lib/cn.js`، وبتجمع حاجتين:

```js
cn(...inputs) = twMerge(clsx(inputs))
```

**`clsx`**: بتشيل القيم الـ falsy، فتقدر تكتب شروط:

```js
clsx("btn", isActive && "btn-active", { "opacity-50": disabled })
// isActive=true, disabled=false  →  "btn btn-active"
```

**`twMerge`**: لو في classes بيتعارضوا، بتسيب آخر واحد بس:

```js
twMerge("px-2 py-1 bg-red-500", "px-4 bg-blue-500")
// → "py-1 px-4 bg-blue-500"
```

**ليه ده مهم؟** عشان المكوّنات تقبل `className` من بره وتعدّل بيه:

```jsx
// جوه Card: "rounded-2xl ... p-0"
<Card className="p-6" />   // ← p-6 بتكسب على أي padding جوه Card
```

من غير `twMerge` كان الاتنين هيتكتبوا، والمتصفح ممكن يطبّق أي واحد فيهم.

---

## 7. مكوّنات الـ UI

كلها في `src/components/ui/`.

### `Button`

```jsx
import Button from "../components/ui/Button";

<Button>Save</Button>                                   // primary (افتراضي)
<Button variant="gradient" size="lg">Post</Button>      // زرار البراند الملوّن
<Button variant="secondary">Cancel</Button>
<Button variant="outline">Share</Button>
<Button variant="ghost">Back</Button>
<Button variant="danger">Delete</Button>

<Button isLoading={isPending}>Save</Button>             // بيعرض spinner وبيقفل الزرار
<Button size="icon" aria-label="Close"><X /></Button>   // زرار أيقونة دايري
```

| `variant` | `size` |
|---|---|
| `primary` · `gradient` · `secondary` · `outline` · `ghost` · `danger` | `sm` · `md` · `lg` · `icon` · `icon-sm` |

**عايز Link شكله زرار؟** استخدم `buttonVariants`:

```jsx
import { buttonVariants } from "../components/ui/buttonVariants";

<Link to="/home" className={buttonVariants({ variant: "gradient" })}>Home</Link>
```

> **ليه `buttonVariants` في ملف لوحده؟** عشان Vite عنده خاصية اسمها **Fast Refresh** (بتحدّث الصفحة من غير ما تمسح الـ state). الخاصية دي بتشتغل بس لو الملف بيصدّر **components بس**، فلو صدّرنا دالة عادية جنب الـ component، الخاصية مش هتشتغل على الملف ده، والـ ESLint بيحذّرك من ده.

### `Card`

```jsx
<Card className="p-5">...</Card>
<Card as="section">...</Card>            // تقدر تغيّر الـ tag
<Card as={motion.article} animate={...}> // أو تخليه بأنيميشن
```

### `TextField` و `PasswordField`

```jsx
<TextField
  label="Email"
  type="email"
  icon={Mail}                      // أيقونة على الشمال (اختياري)
  placeholder="you@example.com"
  error={errors.email}             // من react-hook-form
  {...register("email")}
/>

<PasswordField label="Password" error={errors.password} {...register("password")} />
```

> **حاجة جديدة في React 19:** `ref` بقى prop عادي. قبل كده كنا محتاجين `forwardRef` عشان `register()` يوصل للـ `<input>`، ودلوقتي مش محتاجينه:
> ```jsx
> export default function TextField({ ref, label, ...props }) {
>   return <input ref={ref} {...props} />;
> }
> ```

### باقي المكوّنات

| المكوّن | الاستخدام |
|---|---|
| `UserAvatar` | `<UserAvatar user={user} size="md" ring />`. لو مفيش صورة بيعرض أول حرف من الاسم على تدرّج البراند |
| `Spinner` | دايرة بتلف: `<Spinner className="size-6" />` |
| `Skeleton` | مستطيل رمادي بلمعة متحركة أثناء التحميل: `<Skeleton className="h-4 w-32" />` |
| `EmptyState` | أيقونة وعنوان ووصف وزرار، لما تكون القايمة فاضية |
| `ErrorState` | رسالة الخطأ وزرار "Try again" |
| `ConfirmDialog` | نافذة تأكيد قبل الحذف |
| `ThemeToggle` | زرار الشمس والقمر |
| `Logo` / `LogoMark` | اللوجو كامل، أو العلامة بس |

---

## 8. الـ Layout والـ Responsive

### الهيكل في `router.jsx`

```
/                     → يحوّل على /home
├── GuestRoute        (لازم تكون مش عامل login)
│   └── AuthLayout    (شاشة مقسومة نصين: تدرّج على الشمال، والفورم على اليمين)
│       ├── /login
│       └── /register
├── ProtectedRoute    (لازم تكون عامل login)
│   └── AppLayout     (Sidebar + Header + Tab bar)
│       ├── /home
│       ├── /profile  و /profile/:id
│       ├── /posts/:id
│       └── /settings
└── *                 → NotFound
```

### Breakpoints في Tailwind

| Prefix | من عرض | الجهاز |
|---|---|---|
| (من غير) | 0px | موبايل |
| `sm:` | 640px | موبايل كبير |
| `md:` | 768px | تابلت |
| `lg:` | 1024px | لابتوب |
| `xl:` | 1280px | شاشة كبيرة |

**Mobile-first** معناها إن الـ class من غير prefix بيشتغل على **كل** الشاشات، وبعدين الـ prefix بيغيّره **من العرض ده وأكبر**:

```jsx
<aside className="hidden lg:flex">       // مخفي على الموبايل، ظاهر من lg وأكبر
<header className="lg:hidden">           // ظاهر على الموبايل، مخفي من lg وأكبر
<main className="pb-24 lg:pl-64">        // مسافة تحت عشان الـ tab bar، ومسافة شمال عشان الـ sidebar
```

### `AppLayout` بيجمع:

- **`Sidebar`** (ديسكتوب): اللوجو، والتنقل، وزرار "New post"، وكارت اليوزر، وزرار الثيم.
- **`MobileHeader`** (موبايل): اللوجو، وزرار الثيم، والصورة الشخصية (بتفتح قايمة).
- **`BottomNav`** (موبايل): Home، و➕، وProfile، وSettings.

### `ComposerProvider`: نافذة "New post" واحدة لكل التطبيق

زرار "New post" موجود في **3 أماكن**: الـ Sidebar، والـ Tab bar، والفيد. بدل ما نعمل 3 نوافذ، عملنا **واحدة** في `ComposerProvider`، وأي مكوّن يقدر يفتحها:

```jsx
import { useComposer } from "../hooks/useComposer";

const { openComposer } = useComposer();
<button onClick={openComposer}>New post</button>
```

### `PageContainer`

كل صفحة بتبدأ بيه، عشان العرض والمسافات يبقوا ثابتين في كل الصفحات:

```jsx
<PageContainer>
  <PageTitle title="Home" description="..." />
  ...
</PageContainer>
```

---

## 9. الأنيميشن بمكتبة Motion

```jsx
import { motion, AnimatePresence } from "motion/react";
```

### الأساس: `initial` ← `animate`

أي عنصر HTML تقدر تحوّله لـ `motion.عنصر`:

```jsx
<motion.div
  initial={{ opacity: 0, y: 12 }}    // الحالة في البداية
  animate={{ opacity: 1, y: 0 }}     // الحالة النهائية
  transition={{ duration: 0.25 }}    // المدة
/>
```

ده مستخدم في **كروت البوستات**: كل كارت بيظهر وهو طالع لفوق شوية.

### `AnimatePresence`: أنيميشن وقت الخروج

React بيشيل العنصر على طول، فمفيش وقت لأنيميشن الخروج. `AnimatePresence` بتأجل الشيل لحد ما الـ `exit` يخلص:

```jsx
<AnimatePresence>
  {isOpen && (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
  )}
</AnimatePresence>
```

ده مستخدم في **انتقال الصفحات** (`AppLayout`) وفي **preview الصورة** (`PostFormModal`).

### خدعة الـ `key`: تشغيل الأنيميشن من الأول

في `LikeButton`:

```jsx
<motion.span key={String(isLiked)} animate={{ scale: [null, 1.3, 1] }}>
  <Heart />
</motion.span>
```

لما `isLiked` يتغيّر، الـ `key` بيتغيّر، فـ React بيعتبره عنصر جديد ويشغّل الأنيميشن من الأول. ده اللي بيعمل **نطّة القلب** لما تعمل Like. و`[null, 1.3, 1]` معناها: من الحجم الحالي، لـ 130%، وبعدين ارجع 100%.

### `layoutId`: عنصر بيتنقل بين مكانين

في `ProfileTabs`:

```jsx
{isActive && <motion.span layoutId="profile-tab" className="absolute inset-0 bg-surface" />}
```

لما تختار تاب تاني، Motion بيلاقي نفس الـ `layoutId` في مكان جديد، **فيحرّك** الخلفية البيضا من التاب القديم للجديد بدل ما تختفي وتظهر.

### احترام إعدادات اليوزر

في `index.css`:

```css
@media (prefers-reduced-motion: reduce) { ... }
```

لو اليوزر مفعّل "تقليل الحركة" في نظام التشغيل، ودي حاجة بيستخدمها ناس عندهم دوخة من الحركة، كل الأنيميشن بيتلغي.

---

## 10. الأيقونات بمكتبة Lucide

```jsx
import { Heart, House, Settings } from "lucide-react";

<Heart className="size-5" />                       // الحجم
<Heart className="size-5 text-like" />             // اللون (بياخد currentColor)
<Heart className="size-5 fill-current" />          // مليانة بدل outline
<House strokeWidth={2.4} />                        // سُمك الخط (بنستخدمه للعنصر النشط)
```

تقدر تدوّر على أي أيقونة من هنا: https://lucide.dev/icons

> كل أيقونة بتتحمّل لوحدها (tree-shaking)، فلو استخدمت 30 أيقونة من 1500، الـ bundle بياخد الـ 30 دول بس.

---

## 11. الإشعارات بمكتبة Sonner

```jsx
import { toast } from "sonner";

toast.success("Post published");
toast.error("Something went wrong");
toast("Normal message");
toast.promise(savePost(), { loading: "Saving...", success: "Saved", error: "Failed" });
```

الـ `<Toaster />` موجود مرة واحدة في `App.jsx` (المكوّن في `components/ui/Toaster.jsx`)، وبياخد الثيم من `useTheme()`، فبيتحوّل dark لوحده.

---

## 12. حالات التحميل والفراغ والخطأ

كل صفحة فيها 4 حالات، وكل حالة ليها شكل:

| الحالة | المكوّن | مثال |
|---|---|---|
| ⏳ بيحمّل | `Skeleton` | `PostSkeleton` و`ProfileSkeleton`: شكل الصفحة بالرمادي |
| ❌ خطأ | `ErrorState` | رسالة الخطأ وزرار "Try again" |
| 📭 فاضي | `EmptyState` | "No posts yet" وزرار "Create a post" |
| ✅ في داتا | المحتوى | — |

**ليه Skeleton أحسن من Spinner؟** لأن اليوزر بيشوف **شكل** الصفحة اللي جاية، فالانتظار بيحسّه أقصر، والصفحة مش بتنطّ لما الداتا توصل.

---

## 13. دعم العربي (RTL)

اليوزرز ممكن يكتبوا عربي أو إنجليزي، فبنحط `dir="auto"` على كل نص بيكتبه اليوزر:

```jsx
<p dir="auto">{post.body}</p>
```

المتصفح بيبص على أول حرف: لو عربي يخلّي النص من اليمين للشمال، ولو إنجليزي من الشمال لليمين. ده موجود في البوستات والكومنتات وخانات الكتابة.

وخط **Noto Sans Arabic** متضاف كخط احتياطي بعد Inter: الحروف الإنجليزي بتطلع بـ Inter، والعربي بـ Noto Sans Arabic، وده بيحصل أوتوماتيك.

---

## 14. الأداء (Performance)

- **كل صفحة وكل Layout بيتحمّل لوحده** (`lazy` في `router.jsx`). يعني صفحة Login مش بتحمّل كود الـ Sidebar ولا الـ Modals.
- **`OfflineBanner` مبني بـ CSS عادي** من غير Motion، لأنه موجود في الملف الرئيسي، ولو استخدم Motion كان هيضيف ~100KB لأول تحميل.
- **الصور فيها `loading="lazy"`**، فمش بتتحمّل غير لما تقرّب منها في الـ scroll.

---

## 15. وصفات جاهزة: إزاي تعمل...

### ➕ صفحة جديدة

1. اعمل `src/pages/Explore.jsx`:
   ```jsx
   import PageContainer from "../components/layout/PageContainer";
   import PageTitle from "../components/layout/PageTitle";

   export default function Explore() {
     return (
       <PageContainer>
         <PageTitle title="Explore" description="Discover new people" />
         ...
       </PageContainer>
     );
   }
   ```
2. ضيفها في `src/router.jsx` جوه `AppLayout`:
   ```js
   { path: "explore", lazy: page(() => import("./pages/Explore")) },
   ```
3. ضيفها للقايمة في `src/components/layout/navItems.js`:
   ```js
   import { Compass } from "lucide-react";
   { to: "/explore", label: "Explore", icon: Compass },
   ```
   هتظهر في الـ Sidebar على طول. ولو عايزها في الـ Tab bar كمان، عدّل `BottomNav.jsx`.

### 🎨 variant جديد للزرار

في `src/components/ui/buttonVariants.js`:

```js
const variants = {
  ...
  success: "bg-green-600 text-white hover:bg-green-700",
};
```

واستخدمه كده: `<Button variant="success">`

### 🌈 تغيير لون البراند

اقرا [القسم 4](#إزاي-تغيّر-لون-البراند).

### 🃏 كارت جديد بنفس الستايل

```jsx
<Card className="p-5">
  <h2 className="font-semibold">Title</h2>
  <p className="text-sm text-muted">Description</p>
  <Button className="mt-4">Action</Button>
</Card>
```

### 🧪 تجربة الـ Dark Mode بسرعة

افتح الـ DevTools (F12) واكتب في الـ Console:

```js
document.documentElement.classList.toggle("dark")
```

---

## ملخص القواعد

1. **استخدم الـ tokens** (`bg-surface` و`text-muted`...)، ومتستخدمش ألوان ثابتة (`bg-white`).
2. **استخدم المكوّنات الجاهزة** (`Button` و`Card` و`TextField`) بدل ما تكتب الـ classes من الأول.
3. **`cn()`** لأي `className` فيه شروط، أو جاي من بره.
4. **Mobile-first**: اكتب للموبايل الأول، وبعدين ضيف `sm:` و`lg:`.
5. **كل صفحة ليها 4 حالات**: تحميل، وخطأ، وفاضي، وداتا.
6. **`dir="auto"`** على أي نص بيكتبه اليوزر.
7. **`aria-label`** على أي زرار فيه أيقونة بس، عشان قارئات الشاشة.
