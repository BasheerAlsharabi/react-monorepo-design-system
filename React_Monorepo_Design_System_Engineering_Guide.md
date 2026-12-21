# React Monorepo Design System
## الدليل الهندسي وخطة التنفيذ والتعلم

هذا المستند هو المرجع الحي للمشروع. يجمع الرؤية والمعمارية والأدوات وخطوات الإنشاء ومعايير القبول، ويربط التنفيذ بجميع محاور **Software Engineer Readiness Assessment**. نحدّثه عند اتخاذ قرارات جديدة أو إكمال مراحل.

- المستودع: `react-monorepo-design-system`
- البيئة: Windows + VS Code
- إدارة الحزم: pnpm Workspaces
- اللغة: TypeScript
- الواجهة: React
- إدارة المهام: Turborepo
- أسلوب العمل: Guided، خطوة بخطوة

---

# 1. الرؤية

بناء Design System قابل لإعادة الاستخدام والتوسع، يتكون من تطبيقات داخل `apps/` وحزم مستقلة قابلة للبناء والنشر داخل `packages/`.

الهدف ليس إنشاء أزرار فقط؛ بل المرور بدورة حياة مكتبة برمجية حقيقية:

1. تحليل المتطلبات وتحديد حدود المسؤوليات.
2. تصميم المعمارية وعلاقات الاعتماديات.
3. إعداد Monorepo وإدارة الحزم.
4. بناء Design Tokens ونظام Theme.
5. تطوير React Components.
6. إنشاء تطبيقات توثيق وتجربة واستهلاك.
7. اختبار المكونات والحزم والتطبيقات.
8. بناء ملفات التوزيع `dist` وضبط exports.
9. إدارة الإصدارات ونشر الحزم.
10. أتمتة الفحوصات والبناء عبر GitHub Actions.
11. توثيق القرارات ومراجعة الكود.

**النتيجة النهائية:** مستودع يمكن تشغيله وبناؤه واختباره واستهلاك حُزمه ونشرها، مع قدرة المطور على شرح قراراته ومقارنة البدائل وإثبات فهمه عملياً.

## ما لا نريد فعله

- لا ننشئ Package دون مسؤولية مستقلة وفائدة حقيقية.
- لا نجعل الحزم تعتمد على التطبيقات.
- لا نسمح بـCircular Dependencies.
- لا نضيف Context أو Global State أو Memoization دون حاجة.
- لا نضيف أداة قبل تحديد المشكلة التي تحلها.
- لا نعتبر نجاح Build أو ارتفاع Coverage دليلاً كافياً على الجودة.
- لا ننشر قبل اختبار `dist` من تطبيق مستهلك.

---

# 2. المعمارية الأساسية

## 2.1 قاعدة Apps وPackages

- `apps/`: جميع التطبيقات الموجودة داخل المستودع؛ مثل التوثيق وPlayground والتطبيق التجريبي. لا ننشرها كمكتبات.
- `packages/`: جميع المكتبات والحزم القابلة لإعادة الاستخدام والبناء والنشر، ولكل منها `package.json` وواجهة عامة واختبارات ومخرجات بناء.

التطبيقات تستهلك الحزم، والحزم لا تعتمد على التطبيقات.

## 2.2 الهيكلية المستهدفة

```text
react-monorepo-design-system/
├── apps/
│   ├── docs/                  # Documentation website
│   ├── playground/            # Interactive component playground
│   └── example-app/           # Consumer application
│
├── packages/
│   ├── tokens/                # Design tokens
│   ├── theme/                 # Theme engine
│   ├── ui/                    # React components
│   ├── icons/                 # Icon library
│   ├── hooks/                 # Reusable React hooks
│   └── utils/                 # Framework-agnostic utilities
│
├── tooling/
│   └── typescript/            # Shared TS configurations
│
├── .github/
│   └── workflows/             # CI workflows
├── .changeset/                # Versioning entries
├── .vscode/
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
├── tsconfig.json
├── .gitignore
├── .npmrc
├── README.md
├── CONTRIBUTING.md
└── LICENSE
```

هذه صورة نهائية مستهدفة، ولا ننشئ كل المجلدات دفعة واحدة. ننشئ كل Package أو App عندما نصل إلى مرحلتها.

## 2.3 مسؤولية كل مجلد

| المسار | المسؤولية | قابل للنشر؟ |
|---|---|---:|
| `apps/docs` | شرح النظام وواجهات API والأمثلة | لا |
| `apps/playground` | تجربة المكونات وتغيير Props | لا |
| `apps/example-app` | محاكاة مستهلك خارجي للحزم | لا |
| `packages/tokens` | قيم التصميم الأساسية والدلالية | نعم |
| `packages/theme` | Theme contract وCSS Variables وإدارة الثيم | نعم |
| `packages/ui` | مكونات React العامة | نعم |
| `packages/icons` | مكتبة الأيقونات | نعم |
| `packages/hooks` | Hooks عامة قابلة لإعادة الاستخدام | نعم |
| `packages/utils` | أدوات لا تعتمد على React | نعم |
| `tooling/typescript` | إعدادات تطوير مشتركة | داخلياً |

وجود Package منفصلة ليس هدفاً بحد ذاته. نفصل المسؤوليات عندما يكون لها استخدام وحدود وواجهة مستقلة مفهومة.

## 2.4 اتجاه الاعتماديات

```text
apps/docs ─────────────┐
apps/playground ───────┼────> packages/ui
apps/example-app ──────┘             │
                                     ├──> packages/theme ──> packages/tokens
                                     ├──> packages/icons
                                     ├──> packages/hooks
                                     └──> packages/utils
```

قواعد الاعتماد:
- `apps` يمكنها استهلاك `packages`.
- `packages` لا تستورد من `apps`.
- `tokens` طبقة أساسية ولا تعتمد على UI.
- `utils` لا تعتمد على React.
- `theme` تعتمد على tokens عند الحاجة.
- `ui` تستهلك theme/tokens حسب التصميم.
- لا توجد دورات اعتماد.
- كل Dependency بين حزمتين يجب أن يكون مبرراً.

## 2.5 متى نفصل Package؟

ننظر إلى الفصل عندما توجد مسؤولية مستقلة، واجهة عامة، إمكانية اختبار وبناء منفردين، اعتماديات مختلفة، دورة إصدار أو إعادة استخدام مختلفة. لا نجزئ الكود إلى حزم صغيرة لمجرد التجريد.

---

# 3. الأدوات والتقنيات

| التقنية | الاستخدام |
|---|---|
| Node.js | تشغيل أدوات التطوير والبناء |
| pnpm Workspaces | تثبيت الاعتماديات وربط الحزم المحلية |
| TypeScript | Type safety وواجهات عامة |
| React | بناء المكونات |
| Vite | Dev server وBuild |
| Turborepo | ترتيب المهام وCaching |
| CSS Variables | Themes وقيم التصميم وقت التشغيل |
| Tailwind CSS أو UnoCSS | تنسيق التطبيقات عند الحاجة |
| Vitest | اختبارات JavaScript/TypeScript |
| React Testing Library | اختبار سلوك React |
| Playwright | اختبارات E2E |
| Storybook | توثيق وتجربة المكونات |
| ESLint | Static analysis |
| Prettier | تنسيق موحد |
| Changesets | Versioning وRelease notes |
| Git/GitHub | Version control وCollaboration |
| GitHub Actions | CI |

هذه قائمة الأدوات المرشحة وليست أمراً بتثبيتها جميعاً من البداية. نختار ونثبت كل أداة عندما نحتاجها، ونتحقق من توافق الإصدارات وقت التنفيذ.

## الفرق بين pnpm وTurborepo

- pnpm يدير تثبيت الاعتماديات وWorkspace linking.
- Turborepo يشغّل المهام ويراعي ترتيبها واعتمادياتها وCaching.
- لا يحل أحدهما محل الآخر.

---

# 4. إعداد بيئة التطوير وGitHub

## 4.1 التحقق من الأدوات

```powershell
node -v
pnpm -v
git --version
```

نستخدم إصدار Node.js LTS متوافقاً مع إصدارات الأدوات التي سنثبتها. نسجل الإصدارات الفعلية في توثيق البيئة.

## 4.2 إنشاء المشروع

```powershell
mkdir react-monorepo-design-system
cd react-monorepo-design-system
code .
mkdir apps
mkdir packages
```

## 4.3 تهيئة Git

```powershell
git init
git branch -M main
```

ملف `.gitignore` مبدئي:

```gitignore
node_modules/
dist/
build/
.turbo/
coverage/
*.log

.env
.env.*
!.env.example

.DS_Store
Thumbs.db

.vscode/*
!.vscode/extensions.json
```

أنشئ مستودع GitHub فارغاً باسم `react-monorepo-design-system`، ثم اربطه:

```powershell
git remote add origin https://github.com/<YOUR_USERNAME>/react-monorepo-design-system.git
git remote -v
```

لا تضع كلمة مرور أو Personal Access Token في الملفات أو Git history. استخدم آلية المصادقة الرسمية في GitHub.

بعد إنشاء ملفات التأسيس وفحصها:

```powershell
git status
git add .
git commit -m "chore: initialize repository"
git push -u origin main
```

---

# 5. إعداد Workspace وRoot Tooling

## 5.1 `pnpm-workspace.yaml`

هذا الملف يحدد أنماط المجلدات التي تحتوي على أعضاء Workspace. كل مجلد مطابق يحتوي على `package.json` يصبح عضواً.

```yaml
packages:
  - "apps/*"
  - "packages/*"
  - "tooling/*"
```

نحتفظ بـ`tooling/*` فقط إذا أردنا إدارته كأعضاء Workspace.

## 5.2 Root `package.json`

مسؤولياته:
- تعريف المستودع كـPrivate workspace root.
- Scripts عامة مثل `build`, `dev`, `lint`, `typecheck`, `test`.
- أدوات تطوير مشتركة لإدارة المستودع.
- تحديد Package Manager.

لا نضع Runtime dependencies الخاصة بتطبيق أو مكتبة في الجذر إذا كان مكانها الطبيعي داخل الحزمة نفسها.

## 5.3 `turbo.json`

نحدد مهام مثل `build`, `dev`, `lint`, `typecheck`, `test`, `clean`. يجب أن يعكس `dependsOn` ترتيب المهام الحقيقي. بناء تطبيق يعتمد على Package يجب أن يضمن بناء الحزمة أولاً. نحدد `outputs` التي يمكن تخزينها مؤقتاً ولا نخزن مخرجات غير مناسبة.

## 5.4 TypeScript Configuration

ننشئ إعداداً أساسياً مشتركاً، ثم إعدادات خاصة للتطبيقات والحزم. نراجع:
- `strict`.
- `target` و`module`.
- `moduleResolution`.
- `declaration`.
- `jsx`.
- `paths` بحذر؛ لا نجعل alias محلياً يخفي مشكلة Package exports.
- حدود `include` و`exclude`.

---

# 6. مواصفات الحزم

## 6.1 `packages/tokens`

المسؤولية: تعريف Design Tokens مستقلة عن React.

المجموعات:
- Primitive colors.
- Semantic colors.
- Spacing.
- Typography.
- Font weights وline heights.
- Border radius وwidth.
- Shadows.
- Z-index.
- Breakpoints.
- Motion duration/easing.

نميز بين:
- Primitive Token: قيمة خام، مثل لون محدد.
- Semantic Token: معنى استخدام، مثل `text.primary` أو `surface.canvas`.

المخرجات المحتملة: CSS Custom Properties وTypeScript definitions وJSON عند الحاجة. يجب أن تستهلك المكونات القيم الدلالية بدلاً من تكرار ألوان خام.

## 6.2 `packages/theme`

المسؤولية: تعريف Theme contract وربط Tokens بـCSS Variables وإدارة الثيم.

المتطلبات:
- Light وDark.
- Custom themes.
- تبديل وقت التشغيل.
- دعم تفضيل النظام عند الحاجة.
- توثيق التخصيص.
- عدم فرض مكتبة تنسيق واحدة على المستهلك.

المفاهيم: CSS cascade/inheritance، Theme scope، `data-theme` أو class، `prefers-color-scheme`، SSR/hydration إذا أضيف SSR، وFlash of Incorrect Theme.

لا نضع كل حالة التطبيق في Theme Context. Context يستخدم فقط عندما تحتاج شجرة React مشاركة حالة أو واجهة؛ CSS Variables تطبق القيم الفعلية.

## 6.3 `packages/ui`

مكونات مقترحة على مراحل:

**Core:** Button, IconButton, Text, Heading, Link, Badge, Divider.

**Forms:** Input, Textarea, Checkbox, Radio, Switch, Select.

**Layout:** Card, Stack, Inline, Container, Grid.

**Interaction:** Dialog, Tooltip, Popover, Dropdown Menu, Tabs, Accordion.

**Data states:** Table primitives, Pagination, Empty State, Skeleton, Spinner, Alert.

لكل مكون نحدد:
1. الغرض وحدود المسؤولية.
2. Public Props وTypes.
3. Variants وSizes.
4. Disabled/Loading/Error states عند انطباقها.
5. Keyboard interaction.
6. Accessibility semantics.
7. Styling contract.
8. Unit وInteraction tests.
9. Stories أو أمثلة.
10. استخدامات صحيحة وخاطئة.

لا ننشئ جميع المكونات دفعة واحدة.

## 6.4 `packages/icons`

واجهة متسقة للأيقونات، أحجام وأسماء واضحة، دعم `aria-hidden` أو Accessible label حسب السياق، وتوثيق مصادر الأيقونات وتراخيصها.

## 6.5 `packages/hooks`

Hooks عامة فقط عند وجود إعادة استخدام حقيقية، مثل `useControllableState` أو `useMediaQuery` أو `useDisclosure`. لا ننقل Hook خاصاً بمكون إلى حزمة عامة دون سبب.

## 6.6 `packages/utils`

وظائف مستقلة عن React مثل class name composition وnormalization وtype guards. لا نضع منطق أعمال خاصاً بتطبيق بعينه هنا.

---

# 7. Package Design وBuild وExports

كل Package منشورة يجب أن تمتلك:
- اسم حزمة واضحاً.
- `package.json`.
- `src/`.
- `dist/` لمخرجات البناء.
- Type declarations.
- `exports` واضحة.
- Dependencies مصنفة.
- اختبارات.
- README للتثبيت والاستخدام.

## 7.1 أنواع الاعتماديات

- `dependencies`: ما يحتاجه الكود وقت التشغيل ويجب توفيره للمستهلك وفق تصميم الحزمة.
- `peerDependencies`: اعتماد توفره البيئة المستهلكة؛ React مثال شائع في React libraries لتجنب نسخ React متضاربة.
- `devDependencies`: أدوات التطوير والبناء والاختبار التي لا يحتاجها المستهلك لتشغيل المكتبة.
- `optionalDependencies` أو peer اختياري فقط عندما تكون العلاقة اختيارية فعلاً وموثقة.

## 7.2 ESM وCommonJS

يجب فهم `import/export` مقابل `require`, وسلوك Node.js، وحقول `type`, `main`, `module`, `types`, `exports`. نختار استراتيجية إخراج واضحة بعد اختبار المستهلكين، ولا ننتج صيغاً متعددة بلا حاجة.

## 7.3 Package exports

تحدد `exports` المسارات العامة المسموح باستيرادها. تحمي التفاصيل الداخلية، وتوفر API مستقراً، وتدعم TypeScript. نختبر الاستيراد من `apps/example-app` باستخدام اسم الحزمة ومساراتها العامة فقط، لا مسارات `src` الداخلية.

## 7.4 External dependencies

غالباً تكون React Peer Dependency وExternal في بناء مكتبة React. يجب فحص `dist` والتأكد من عدم تضمين React بطريقة تسبب نسخة مكررة.

## 7.5 فحص dist

بعد البناء:
- افحص أسماء الملفات ومحتواها.
- تحقق من declarations.
- تحقق من exports.
- تحقق من CSS والأصول.
- تأكد من عدم تضمين أسرار أو ملفات غير مقصودة.
- اختبر الحزمة من consumer app.
- لا تعتبر نجاح أمر build كافياً.

---

# 8. التطبيقات داخل apps

## `apps/playground`
تجربة المكونات وتغيير Props وVariants، واختبار الثيم والتفاعلات. هو أداة تطوير وليس بديلاً عن التوثيق.

## `apps/docs`
توثيق المبادئ وInstallation وQuick Start وProps وVariants وTokens وThemes وAccessibility وMigration guides. يمكن اختيار Storybook أو موقع توثيق أو دمج مناسب بعد تقييم الحاجة، وتجنب تكرار الوظائف.

## `apps/example-app`
تطبيق مستهلك يحاكي مستخدماً خارجياً:
- يستورد الحزم من public API.
- لا يعتمد على source paths داخلية.
- يختبر تجربة الاستهلاك وexports وpeer dependencies وCSS.
- يكشف مشكلات لا تظهر عند تشغيل الحزمة منفردة.

---

# 9. خارطة مراحل التنفيذ

كل مرحلة تنتهي بمعايير قبول وCommit واضح.

| المرحلة | العمل | معيار القبول |
|---|---|---|
| 0. Repository | بيئة وGitHub وREADME وgitignore | remote صحيح وأول push |
| 1. Monorepo | pnpm وTurbo وTypeScript وApp/Package تجريبيان | install وworkspace linking وbuild تعمل |
| 2. Quality | ESLint وPrettier وVitest وRTL وCI أولي | lint/test/typecheck تنجح |
| 3. Tokens | Token taxonomy وCSS variables وtypes | القيم الدلالية موحدة وموثقة |
| 4. Theme | Light/Dark/Custom وRuntime switching | التبديل يعمل بلا reload |
| 5. UI Core | Button وText وInput وCard | API واضح واختبارات واستهلاك فعلي |
| 6. Advanced UI | Select وDialog وPopover وTabs وغيرها | Keyboard وFocus وstates مختبرة |
| 7. Docs | توثيق وStories وPlayground | كل مكون مستقر موثق |
| 8. Distribution | Vite/build وdeclarations وexports وdist | consumer app يستهلك الحزمة |
| 9. Publishing | Changesets وSemVer وRelease | إصدار موثق وقابل للتثبيت |
| 10. CI/CD | GitHub Actions وrelease workflow | PR يفشل عند فشل الفحوصات |

## المرحلة 0 — Repository
تحقق من Node وpnpm وGit، أنشئ المستودع، `.gitignore` وREADME، واربط `origin`.

## المرحلة 1 — Monorepo Foundation
أنشئ `pnpm-workspace.yaml`, root `package.json`, `turbo.json`, TypeScript base config، ثم Package تجريبية وApp تجريبي. اختبر أن App يستهلك الحزمة المحلية.

## المرحلة 2 — Quality Tooling
أضف ESLint وPrettier وVitest وReact Testing Library وScripts موحدة وCI. لا تضع قواعد كثيرة بلا حاجة.

## المرحلة 3 — Tokens
حدد Primitive وSemantic tokens للألوان والمسافات والطباعة والحدود والظلال، ثم وفر CSS Variables وTypes ووثائقها.

## المرحلة 4 — Theme
ابنِ Light/Dark/Custom themes، Theme contract، التبديل وقت التشغيل، واختبر تفضيل النظام والتهيئة الأولية عند الحاجة.

## المرحلة 5 — UI Core
ابدأ بمجموعة صغيرة، وحدد API وvariants وsizes وAccessibility والاختبارات والتوثيق.

## المرحلة 6 — Advanced Components
أضف المكونات المركبة، وركز على Focus management وKeyboard navigation والحالات الطرفية.

## المرحلة 7 — Docs & Playground
أنشئ صفحات التوثيق والأمثلة التفاعلية ووثائق Tokens وThemes.

## المرحلة 8 — Build & Distribution
اضبط Vite أو أداة البناء المناسبة، ESM/الصيغ المستهدفة، declarations، exports وExternal dependencies. افحص `dist` واختبر consumer app.

## المرحلة 9 — Versioning & Publishing
استخدم Changesets وSemantic Versioning، وثق Breaking Changes، وجهز Registry والمصادقة بأمان. لا تنشر قبل مراجعة الحزمة.

## المرحلة 10 — CI/CD
شغل install بالـlockfile وlint/typecheck/test/build على Pull Requests. استخدم صلاحيات محدودة وSecrets آمنة لعمليات النشر.

---

# 10. تطبيق جميع محاور Software Engineer Readiness Assessment

**مهم:** وجود المفهوم في المشروع لا يثبت إتقانه تلقائياً. يجب شرحه وتطبيقه ومقارنة البدائل وإظهار دليل عملي.

## 10.1 JavaScript & TypeScript 

المفاهيم:
1. `var`, `let`, `const`, Scope, Hoisting, TDZ.
2. Closures.
3. `Promise.all`, `Promise.allSettled`, `Promise.race`.
4. Event Loop وMicrotasks وMacrotasks.
5. `this`.
6. Shallow Copy وDeep Copy.
7. Memory Leaks.
8. `type` مقابل `interface`.
9. Generics.
10. `unknown` مقابل `any`.
11. Utility وConditional وMapped Types.

التطبيق:
- Types عامة لProps.
- Generic utilities عند الحاجة.
- Type-safe Tokens وTheme definitions.
- Runtime validation للبيانات غير الموثوقة.
- تجنب `any` غير المبرر.
- Async operations واختبارها.
- تنظيف Effects وListeners وObservers لتجنب التسرب.

دليل الإتقان:
- تحليل كود غير مألوف وتفسير النتيجة.
- بناء دالة تستقبل `unknown` وتتحقق منه وتعيد نتيجة Typed.
- تبرير اختيار Generic أو Union أو Interface.
- عدم استخدام Type assertions لإخفاء غياب التحقق.

## 10.2 React & Frontend 

المفاهيم:
1. React Rendering.
2. Render مقابل Re-render.
3. Reconciliation وVirtual DOM.
4. `useMemo`, `useCallback`, `React.memo`.
5. `useEffect` ومتى لا نحتاجه.
6. Stale Closures.
7. Custom Hooks.
8. Context API مقابل Zustand.
9. تنظيم React application.
10. Prop Drilling.
11. Error Boundaries.
12. Performance analysis.

التطبيق:
- مكونات صغيرة ذات مسؤولية واضحة.
- تحديد Local وShared State.
- Context للثيم فقط إذا احتاجت شجرة React ذلك.
- عدم استخدام Global State لحالة محلية.
- Custom Hooks عند تكرار منطق ذي معنى.
- Cleanup للـsubscriptions.
- اشتقاق القيم أثناء render بدلاً من Effects غير الضرورية.
- قياس الأداء قبل Memoization.
- اختبار السلوك لا تفاصيل التنفيذ.

دليل الإتقان:
إنشاء Dashboard تجريبية بجدول وبحث وفلترة وPagination وServer State وGlobal State عند الحاجة وLoading/Error/Empty states، مع شرح توزيع المسؤوليات.

## 10.3 Frontend Architecture & System Design 

المفاهيم:
1. Feature-Based مقابل Layer-Based.
2. React architecture قابلة للتوسع.
3. Modular Monolith مقابل Microservices.
4. حدود Modules.
5. Design System.
6. Design Tokens مقابل CSS Variables.
7. Theme Engine.
8. مشاركة Packages.
9. تحديات Monorepo.
10. Dependency management.
11. Runtime/Peer/Dev dependencies.
12. Breaking Changes.

التطبيق:
- فصل apps عن packages.
- تحديد مسؤولية كل Package.
- dependency graph ومنع الدورات.
- Public API لكل حزمة.
- فصل Tokens عن Theme عن UI.
- تحديد متى تستحق الوحدة النشر.
- ADR للقرارات المهمة.
- اختبار الحزم من Consumer App.

دليل الإتقان:
شرح سبب وجود كل حزمة، اتجاه اعتمادها، استقلاليتها، أثر تغيير API منشور، ومتى يصبح الفصل مبالغة هندسية.

## 10.4 Node.js & Backend

المفاهيم:
1. Node Event Loop.
2. Blocking مقابل Non-blocking I/O.
3. REST API design.
4. Authentication وAuthorization.
5. Middleware.
6. Validation.
7. Error handling.
8. Pagination وFiltering.
9. API protection.
10. Environment variables وSecrets.

التطبيق:
- API تجريبي لخدمة مساندة إذا ظهرت حاجة فعلية.
- API Client package فقط إذا بررته المتطلبات.
- توثيق حدود العميل والخادم.
- إدارة الأسرار دون تخزينها في Git.

دليل الإتقان:
تصميم REST API لمستخدمين أو موارد تجريبية، مع Validation وAuthorization وError handling وPagination. لا نحول Design System إلى Backend ضخم بلا داعٍ.

## 10.5 Databases

المفاهيم:
1. SQL مقابل NoSQL.
2. Primary/Foreign Keys.
3. Normalization.
4. INNER/LEFT JOIN.
5. Indexes وفوائدها وتكاليفها.
6. Transactions.
7. ACID.
8. تحليل الاستعلامات البطيئة.
9. ORM مقابل SQL.
10. العلاقات One-to-One وOne-to-Many وMany-to-Many.

التطبيق:
إذا احتاج Playground أو Docs حفظ بيانات فعلية، نصمم قاعدة صغيرة. وإلا ننفذ تمريناً مستقلاً مرتبطاً بالمشروع، بدلاً من إضافة Database غير ضرورية.

دليل الإتقان:
تصميم قاعدة Projects/Tasks/Users/Roles وشرح العلاقات والقيود والفهارس والاستعلامات والمعاملات.

## 10.6 Testing & Code Quality

المفاهيم:
1. Unit/Integration/E2E.
2. اختبار React Components.
3. اختبار Custom Hooks.
4. Mocking وStubbing.
5. API integration tests.
6. Code Coverage وحدوده.
7. CI Pipeline.
8. Testable code.
9. Static Analysis وLinting وTesting.
10. Regression testing.

التطبيق:
- Unit tests لـutils وtoken logic.
- Component tests.
- Interaction tests.
- Integration tests لاستهلاك Theme وUI.
- E2E لتدفقات example-app.
- اختبار Package exports بعد البناء.
- lint/typecheck/build في CI.
- Regression tests لإصلاح Bugs.

دليل الإتقان:
خطة اختبار Login أو Dialog أو Select تغطي النجاح والفشل والتحميل والتفاعل ولوحة المفاتيح، مع تبرير نوع كل اختبار وحدود Coverage.

## 10.7 Tooling, Build Systems & Monorepo

المفاهيم:
1. Vite مقابل Webpack.
2. Module Bundlers.
3. Development مقابل Production build.
4. Tree Shaking.
5. ESM مقابل CommonJS.
6. إنشاء Package باستخدام Vite.
7. Package Exports.
8. External Dependencies.
9. pnpm Workspaces.
10. Dependency Resolution.

التطبيق:
- Workspace وTurbo tasks.
- Build لكل Package.
- Type declarations.
- Exports.
- External peer dependencies.
- فحص dist.
- اختبار consumer app.
- فهم lockfile وworkspace linking وdependency resolution.

دليل الإتقان:
إنشاء Package TypeScript/Vite وربطها بتطبيق آخر، ثم اختبار public exports وفحص `dist`.

## 10.8 Engineering Practices & Collaboration

المفاهيم:
1. Git Branching.
2. Merge مقابل Rebase.
3. Merge Conflicts.
4. PR Reviews.
5. Code Review feedback.
6. Technical Debt.
7. ADR.
8. تقدير المهام.
9. تحليل Bug صعب التكرار.
10. نقل المعرفة.

التطبيق:
- Git منذ أول يوم.
- Branch لكل ميزة أو إصلاح.
- Commits واضحة.
- Pull Requests ومراجعتها.
- PR checklist.
- ADR للقرارات المهمة.
- تسجيل Technical Debt.
- توثيق خطوات إعادة إنتاج Bugs.

دليل الإتقان:
مراجعة تغييرات، اكتشاف مشكلات الصحة والأداء والأمان والصيانة، ترتيبها حسب الخطورة، وكتابة ملاحظات قابلة للتنفيذ لا تعتمد على التفضيل الشخصي.

## 10.9 Career Readiness & Communication

المطلوب:
1. شرح مشروع تقني خلال خمس دقائق.
2. شرح قرار تقني وأسبابه.
3. شرح مشكلة وكيف عولجت.
4. قراءة Architecture Diagram.
5. فهم متطلبات تقنية بالإنجليزية وطرح أسئلة.

التطبيق:
- README.
- ADRs.
- Package API docs.
- PR descriptions.
- Bug reports.
- شرح معماري مختصر بالإنجليزية.
- Demo للمشروع.
- التمييز بين ما نُفذ فعلياً وما هو مخطط.

دليل الإتقان:
عرض المشكلة والهدف والمعمارية والدور والقرارات والتحديات والاختبارات وما يمكن تحسينه.

---

# 11. الاختبارات العملية الشاملة

## Practical Test 1 — React Application
**المدة الإرشادية:** 4–6 ساعات.

Dashboard تستخدم مكونات النظام، مع جدول وبحث وفلترة وPagination وحالات تحميل وخطأ وبيانات فارغة.

المراجعة: الوظائف، تنظيم المكونات، Type Safety، إدارة الحالات، Accessibility، الاختبارات، الصيانة، README.

## Practical Test 2 — Package Architecture
**المدة الإرشادية:** 3–5 ساعات.

Monorepo فيه UI وTheme باستخدام pnpm وVite، وتطبيق يستهلكهما.

المراجعة: Workspace، حدود الحزم، Build/Exports، Dependencies، الدورات، Types، التوثيق.

## Practical Test 3 — Backend & Database
**المدة الإرشادية:** 3–5 ساعات.

API تجريبي مع قاعدة بيانات وعلاقات وصلاحيات وأخطاء.

المراجعة: API design، Validation، Data modeling، Authentication/Authorization، Error handling والحالات غير المتوقعة.

## Practical Test 4 — Code Review
**المدة الإرشادية:** 60–90 دقيقة.

مراجعة PR يحتوي مشكلات محتملة في الأداء والتنظيم والأمان والصيانة.

المراجعة: اكتشاف المشكلات الحقيقية، ترتيب الأولوية، اقتراح حلول، التفريق بين Bug وتفضيل، احترام نطاق التغيير.

---

# 12. GitHub Workflow

## 12.1 الفروع

نستخدم `main` للنسخة المستقرة وفروعاً قصيرة العمر:

```text
main
├── feat/design-tokens
├── feat/theme-provider
├── feat/button-component
├── fix/dialog-focus
└── chore/ci-workflow
```

لا نحتاج Git Flow معقداً في البداية.

## 12.2 Conventional Commits

```text
feat: add button component
fix: correct theme switching behavior
build: configure package exports
test: add dialog interaction tests
docs: document token usage
refactor: simplify theme resolution
chore: update workspace tooling
```

مع scope عند الحاجة:

```text
feat(ui): add button component
fix(theme): prevent incorrect initial theme
test(tokens): cover semantic token mapping
```

## 12.3 Pull Request Checklist

- [ ] وصف الهدف والمشكلة.
- [ ] توضيح الحل والحزم المتأثرة.
- [ ] إضافة أو تحديث الاختبارات.
- [ ] lint ناجح.
- [ ] typecheck ناجح.
- [ ] tests ناجحة.
- [ ] build ناجح.
- [ ] تحديث الوثائق عند تغير API.
- [ ] مراجعة Breaking Changes.
- [ ] لا توجد أسرار أو ملفات غير مقصودة.

## 12.4 أمان المستودع

- لا تخزن أسراراً في Git.
- استخدم GitHub Secrets عند الحاجة.
- قلل صلاحيات GitHub Actions.
- راجع ملفات النشر قبل تفعيل النشر التلقائي.
- فعّل Required checks عند استقرار CI.

---

# 13. Architecture Decision Records

نستخدم ADR للقرارات المهمة فقط.

قالب:

```markdown
# ADR-0001: Separate Apps and Packages

## Status
Accepted

## Context
We need a repository containing consumer applications
and independently reusable publishable libraries.

## Decision
Use apps/ for applications and packages/ for libraries.

## Consequences
- Apps may depend on packages.
- Packages must not depend on apps.
- Package boundaries need explicit ownership.
- Dependency cycles are prohibited.

## Alternatives
- One shared src directory.
- A layer-based repository without workspace packages.
```

قرارات مرشحة:
- pnpm وTurborepo.
- تقسيم الحزم.
- Theme architecture.
- CSS Variables.
- React peer dependency policy.
- ESM/exports.
- Versioning.
- Testing strategy.

---

# 14. Accessibility والأداء والأمان

## Accessibility
- Semantic HTML.
- Accessible names.
- Keyboard navigation.
- Focus management وFocus visibility.
- Color contrast.
- ARIA عند الحاجة فقط.
- احترام reduced motion.
- Disabled وLoading states واضحة.

## Performance
- قياس Render counts.
- حجم Bundle.
- Tree Shaking.
- تحميل الأيقونات.
- CSS duplication.
- العمليات المكلفة.
- Event listeners وObservers.
- Memory leaks.
- Lazy loading عند الحاجة.

لا نستخدم `useMemo` أو `useCallback` في كل مكان؛ نحدد سبباً ونقيس الأثر.

## Security
- لا أسرار في Git.
- التحقق من المدخلات غير الموثوقة.
- مراجعة تحديثات الاعتماديات.
- أقل صلاحيات CI ممكنة.
- مراجعة Scripts ومصادر الحزم.
- عدم إدخال HTML غير موثوق دون Sanitization.
- تذكر أن TypeScript لا ينفذ Runtime Validation.

---

# 15. معايير اكتمال أي Package

- [ ] المسؤولية محددة.
- [ ] لا تعتمد على App.
- [ ] لا توجد Circular Dependencies.
- [ ] Public API موثق.
- [ ] Types واضحة.
- [ ] Dependencies مصنفة.
- [ ] اختبارات مناسبة.
- [ ] lint وtypecheck ناجحان.
- [ ] build ناجح.
- [ ] `dist` يحتوي المطلوب فقط.
- [ ] exports تعمل من consumer app.
- [ ] README يشرح التثبيت والاستخدام.
- [ ] Breaking Changes موثقة.
- [ ] لا توجد أسرار أو ملفات محلية.

---

# 16. سجل التقدم والقرارات

حدّث الحالة بعد تنفيذ معايير القبول، لا بمجرد إنشاء الملفات.

| المرحلة | الحالة | دليل الإنجاز | Commit/PR |
|---|---|---|---|
| 0. Repository & Environment | مكتملة | Node `v22.19.0`, pnpm `11.15.1`, Git `2.51.0`, `origin` مرتبط ومرفوع على GitHub، `.gitignore`, `.npmrc`, `.gitattributes`, `LICENSE`, `CONTRIBUTING.md`, `README.md`, ADRs | `85dc6cc` |
| 1. Monorepo Foundation | مكتملة | `pnpm-workspace.yaml`, `turbo.json`, `@rds/tsconfig`, `@rds/utils`, `@rds/example-app`; نجاح `pnpm install`, `pnpm build`, `pnpm typecheck` وفحص `dist` | `85dc6cc` |
| 2. Quality Tooling | مكتملة | ESLint 9, Prettier, Vitest (`@rds/utils`: 8 tests, `@rds/example-app`: 2 tests), RTL, `.github/workflows/ci.yml` — نجاح `format:check`, `lint`, `typecheck`, `test`, `build` | `a7fe6ea` |
| 3. Design Tokens | مكتملة | `@rds/tokens` (Primitive + Semantic + CSS variables + JSON + types + generator + 4 tests) و`ADR-0004` — نجاح `format:check`, `lint`, `typecheck`, `test`, `build` وفحص `dist` | `0822680` |
| 4. Theme System | مكتملة | `@rds/theme` (Light/Dark/Custom, `themes.css` مع `:root[data-theme]`, runtime helpers, optional `@rds/theme/react`, 7 tests) واستهلاك حي في `@rds/example-app` | `be10e1d` |
| 5. UI Core | مكتملة | `@rds/ui` (`Button`, `Text`, `Input`, `Card`, `styles.css`, Accessibility semantics, 12 tests) واستهلاك في `@rds/example-app` — نجاح كل الفحوصات (35 اختباراً) | `74424a5` |
| 6. Advanced Components | مكتملة | `@rds/ui` (`Dialog`, `Tabs`, `Accordion`, `Select`, `Popover`, keyboard/focus management) واستعراض في `@rds/example-app` — نجاح كل الفحوصات (46 اختباراً) | `99b3ed0` |
| 7. Docs & Playground | مكتملة | `apps/docs` (توثيق وToken swatches وجداول Props) و`apps/playground` (تجربة Props حية وJSX snippet) — نجاح كل الفحوصات (50 اختباراً) | `0a9b0b9` |
| 8. Build & Distribution | مكتملة | `scripts/verify-packages.mjs` (`exports`, `dist` hygiene, منع الدورات واعتماد packages على apps، External React، ESM imports) و`pnpm pack --dry-run` للحزم الأربع | `4a4b2e9` |
| 9. Versioning & Publishing | مكتملة | `@changesets/cli` (`.changeset/config.json` بأمان `access: restricted`)، `LICENSE`, `CONTRIBUTING.md`, `.github/PULL_REQUEST_TEMPLATE.md` | `chore/versioning-and-docs` |
| 10. CI/CD | مكتملة | `.github/workflows/ci.yml` (مع `verify:packages` و`pack --dry-run` و`Playwright E2E`) و`.github/workflows/release.yml` (يدوي `workflow_dispatch` مع صلاحيات محدودة وSecrets) | `527d59a` |
| Extensions (Full Target Layout) | مكتملة | `packages/icons` (11 icons)، `packages/hooks` (3 hooks)، توسيع `@rds/ui` إلى 16 مكوناً، Dashboard (Practical Test 1)، وPlaywright E2E (4/4) — 61 اختبار وحدة وتكامل + 4 اختبارات E2E | `feat/icons-and-hooks` |

## سجل ADR

| ID | القرار | الحالة |
|---|---|---|
| ADR-0001 | فصل apps عن packages | مقبول (`docs/adr/ADR-0001-separate-apps-and-packages.md`) |
| ADR-0002 | اعتماد pnpm Workspaces | مقبول (`docs/adr/ADR-0002-pnpm-workspaces.md`) |
| ADR-0003 | اعتماد Turborepo | مقبول (`docs/adr/ADR-0003-turborepo.md`) |
| ADR-0004 | فصل Tokens عن Theme | مقبول (`docs/adr/ADR-0004-separate-tokens-from-theme.md`) |

## المخاطر

| الخطر | الأثر | المعالجة |
|---|---|---|
| Circular dependencies | صعوبة البناء والصيانة | Dependency graph |
| تضخم عدد الحزم | تعقيد غير لازم | الفصل عند وجود مسؤولية مستقلة |
| dist غير صحيح | فشل استهلاك المكتبة | Consumer app واختبار exports |
| تضارب React versions | مشاكل Runtime | peerDependencies وExternalization |
| Theme flash | تجربة سيئة | تهيئة الثيم واختبارها |
| اختبارات سطحية | ثقة زائفة | اختبار السلوك والحالات الطرفية |
| تسريب أسرار | خطر أمني | gitignore ومراجعة Secrets |

---

# 17. ربط المشروع بدرجات التقييم

| المحور | الدرجة | دليل الإنجاز |
|---|---:|---|
| JavaScript & TypeScript | 15 | Types وGenerics وAsync وRuntime validation |
| React & Frontend | 15 | Components وState وRendering وDashboard |
| Architecture & System Design | 15 | Monorepo وPackages وTheme architecture |
| Node.js & Backend | 10 | API تجريبي أو تمرين موثق |
| Databases | 10 | Data modeling وتمرين SQL |
| Testing & Code Quality | 10 | Unit/Integration/E2E وCI |
| Tooling & Monorepo | 10 | pnpm وTurbo وVite وExports وdist |
| Engineering Practices | 10 | Git وPR وADR وCode Review |
| Career Readiness | 5 | README وDemo وشرح معماري |
| **الإجمالي** | **100** | — |

## مقياس كل سؤال

| الدرجة | الوصف |
|---:|---|
| 0 | لا يعرف المفهوم أو لا يستطيع شرحه |
| 1 | تعريف عام وفهم محدود |
| 2 | فهم مقبول وتطبيق بمساعدة |
| 3 | تطبيق وشرح مستقلان مع مثال |
| 4 | تحليل حالات معقدة ومقارنة بدائل وشرح Trade-offs |

## تفسير النتيجة

| النتيجة | التفسير الإرشادي |
|---:|---|
| أقل من 40% | تحتاج إلى تأسيس وتقوية |
| 40–59% | Junior / Developing |
| 60–74% | Mid-Level قيد التطور |
| 75–84% | جاهزية جيدة لوظائف Mid-Level |
| 85–94% | جاهزية قوية ومهارات متقدمة |
| 95–100% | أداء قوي جداً ضمن نطاق التقييم |

هذه حدود إرشادية وليست معياراً عالمياً. لا تخفي النتيجة الإجمالية ضعفاً جوهرياً في مهارة أساسية للوظيفة المستهدفة. لا تمنح درجة لمجرد وجود ميزة أو مكتبة؛ المطلوب شرح وتطبيق مستقل.

---

# 18. أسلوب العمل التعليمي

كل خطوة تتبع هذا التسلسل:

1. نشرح الهدف.
2. نحدد الملفات.
3. نشرح مسؤولية كل ملف.
4. ننفذ تغييرات محدودة.
5. نشغل الأوامر ونفحص النتائج.
6. نفهم الأخطاء قبل إصلاحها.
7. نطرح سؤالاً للتأكد من الفهم.
8. نراجع معايير القبول.
9. ننشئ Commit واضحاً.
10. نرفع العمل إلى GitHub.
11. نحدّث سجل التقدم والقرارات.

قواعد المراجعة:
- لا نكتفي بأن الكود يعمل؛ نشرح لماذا يعمل.
- لا نقبل قراراً معمارياً بلا سبب.
- لا نبالغ في التجريد.
- نميز Requirement عن Preference.
- نطلب مثالاً عند الاكتفاء بشرح نظري.
- نسجل المساعدة الخارجية في الاختبارات العملية.
- نفصل المعرفة النظرية عن التطبيق المستقل.
- لا ننتقل قبل اجتياز معايير المرحلة.

---

# 19. أول قائمة تنفيذية

- [x] تأكيد `node -v`. (`v22.19.0`)
- [x] تأكيد `pnpm -v`. (`11.15.1`)
- [x] تأكيد `git --version`. (`2.51.0.windows.1`)
- [x] إنشاء مجلد المشروع.
- [x] تهيئة Git. (`main`)
- [x] إنشاء `.gitignore`.
- [x] إنشاء GitHub repository.
- [x] ربط `origin`.
- [x] إنشاء أول Commit ورفعه.
- [x] إنشاء `pnpm-workspace.yaml`.
- [x] إنشاء Root `package.json`.
- [x] إنشاء `turbo.json`.
- [x] إنشاء TypeScript base configuration. (`@rds/tsconfig`)
- [x] إنشاء Package تجريبية. (`@rds/utils`)
- [x] إنشاء App تجريبي. (`@rds/example-app`)
- [x] اختبار استهلاك App للحزمة المحلية. (`pnpm build` + `pnpm typecheck` + ESM check)

لا نعتبر التأسيس ناجحاً بمجرد إنشاء المجلدات؛ النجاح هو أن يعمل Workspace فعلياً، وأن يستهلك App الحزمة المحلية، وأن تكون عملية البناء قابلة للتكرار.

---

# 20. قاموس المصطلحات

| المصطلح | المعنى |
|---|---|
| Monorepo | مستودع واحد يضم عدة مشاريع وحزم |
| Workspace | مشاريع تُدار معاً ضمن مدير الحزم |
| Package | وحدة برمجية لها تعريف واعتماديات وواجهة |
| App | تطبيق قابل للتشغيل يستهلك الحزم |
| Design System | قواعد وأصول ومكونات موحدة لبناء الواجهات |
| Design Tokens | قيم تصميم مسماة وذات دلالة |
| CSS Variables | خصائص CSS قابلة للتغيير والتوريث |
| Theme | مجموعة قيم تحدد المظهر |
| Peer Dependency | اعتماد توفره البيئة المستهلكة |
| Build | تحويل المصدر إلى مخرجات قابلة للاستهلاك |
| Bundle | ملفات مجمعة ناتجة عن البناء |
| Tree Shaking | إزالة الأجزاء غير المستخدمة |
| ESM | نظام وحدات JavaScript الحديث |
| CommonJS | نظام وحدات شائع في Node.js |
| Exports | واجهة المسارات العامة للحزمة |
| dist | مخرجات البناء |
| CI | فحوصات آلية عند تغييرات المستودع |
| CD | أتمتة التسليم أو النشر |
| ADR | سجل قرار معماري وأسبابه وآثاره |
| Technical Debt | تكلفة مستقبلية لحل تقني مؤقت أو غير مثالي |
| Regression | عودة خلل أو ظهور خلل بسبب تغيير جديد |
| Accessibility | جعل النظام قابلاً للاستخدام لأكبر نطاق ممكن من المستخدمين |

---

# 21. الوثائق الرسمية

- Node.js: https://nodejs.org/docs/
- pnpm: https://pnpm.io/
- Turborepo: https://turbo.build/repo/docs
- TypeScript: https://www.typescriptlang.org/docs/
- React: https://react.dev/
- Vite: https://vite.dev/guide/
- Vitest: https://vitest.dev/guide/
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro/
- Playwright: https://playwright.dev/docs/intro
- Storybook: https://storybook.js.org/docs
- Changesets: https://github.com/changesets/changesets
- Git: https://git-scm.com/doc
- GitHub Actions: https://docs.github.com/actions
- MDN JavaScript: https://developer.mozilla.org/docs/Web/JavaScript

---

## خاتمة

هذا المستند خطة تنفيذ ومرجع تعلم في الوقت نفسه. نحدّثه كلما تغيرت المعمارية أو اكتملت مرحلة. الهدف ليس امتلاك ملفات كثيرة، بل بناء نظام حقيقي يمكن تشغيله واختباره وبناء حُزمه واستهلاكها ونشرها، مع فهم عميق لكل قرار هندسي.
