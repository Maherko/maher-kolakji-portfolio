import type { z } from "zod";
import type { projectSchema } from "./schemas";

const L = (en: string, ar: string) => ({ en, ar });

export const projects = [
  {
    slug: "teamflow",
    name: "TeamFlow",
    status: L("Portfolio project", "مشروع ملف أعمال"),
    repository: "",
    demo: "https://maher-teamflow-demo.maher-syrian21.chatgpt.site",
    problem: L(
      "Collaborative task boards become unreliable when several people edit the same work or lose connectivity.",
      "تفقد لوحات المهام التعاونية موثوقيتها عندما يعدّل عدة أشخاص العمل نفسه أو ينقطع اتصالهم.",
    ),
    focus: L(
      "Predictable collaboration across optimistic, real-time, and offline state.",
      "تعاون يمكن التنبؤ به عبر الحالات التفاؤلية واللحظية وغير المتصلة.",
    ),
    purpose: L(
      "A collaborative planning interface designed around honest synchronization states.",
      "واجهة تخطيط تعاونية مصممة حول حالات مزامنة واضحة وصريحة.",
    ),
    targetUser: L("Product and engineering teams coordinating shared work.", "فرق المنتجات والهندسة التي تنسّق عملاً مشتركاً."),
    objectives: [
      L("Keep common actions responsive with reversible optimistic updates.", "إبقاء الإجراءات اليومية سريعة عبر تحديثات تفاؤلية قابلة للتراجع."),
      L("Reconcile server events without duplicating local changes.", "تسوية أحداث الخادم من دون تكرار التغييرات المحلية."),
      L("Preserve pending work through temporary connection loss.", "حفظ العمل المعلّق عند فقدان الاتصال مؤقتاً."),
    ],
    features: [
      L("Kanban board with keyboard-operable task movement.", "لوحة كانبان تدعم نقل المهام بلوحة المفاتيح."),
      L("Optimistic create, edit, and status transitions.", "إنشاء وتعديل وانتقال بين الحالات بشكل تفاؤلي."),
      L("Connection and synchronization status indicators.", "مؤشرات لحالة الاتصال والمزامنة."),
      L("Queued offline mutations with visible retry state.", "طابور تعديلات دون اتصال مع حالة إعادة محاولة ظاهرة."),
    ],
    technologies: ["React", "TypeScript", "React Query", "Redux Toolkit", "WebSockets", "Testing"],
    focusTags: ["Real-time", "Offline First", "State Management"],
    challenge: L(
      "The hard part is defining one reconciliation path for optimistic cache writes, WebSocket events, queued offline mutations, and late server responses. Each mutation receives a client ID; matching events acknowledge rather than duplicate it, while version conflicts pause the queue for an explicit user decision.",
      "التحدّي هو توحيد مسار التسوية بين كتابة الذاكرة المخبأة بشكل تفاؤلي وأحداث WebSocket وطابور التعديلات دون اتصال واستجابات الخادم المتأخرة. يحصل كل تعديل على معرّف عميل؛ الحدث المطابق يؤكّد التعديل بدلاً من تكراره، بينما توقف تعارضات الإصدار الطابور حتى يتخذ المستخدم قراراً واضحاً.",
    ),
    architecture: L(
      "Route-level features compose small board components. React Query owns remote entities and mutation lifecycles; Redux owns ephemeral board preferences and connection UI. A transport adapter normalizes HTTP and socket payloads, while the queue persists commands before execution.",
      "تجمع ميزات مستوى المسار مكوّنات لوحة صغيرة. تدير React Query كيانات الخادم ودورات التعديل، بينما تدير Redux تفضيلات اللوحة المؤقتة وحالة الاتصال. توحّد طبقة النقل بيانات HTTP والمقبس، ويحفظ الطابور الأوامر قبل تنفيذها.",
    ),
    diagram: "flowchart LR\n UI[Board UI] --> CQ[React Query cache]\n UI --> Q[Offline queue]\n Q --> API[HTTP API]\n API --> WS[WebSocket events]\n WS --> CQ",
    diagramText: L(
      "The board writes an optimistic cache value and a durable command. HTTP confirms the command; socket events flow through the same cache reconciliation function.",
      "تكتب اللوحة قيمة تفاؤلية في الذاكرة المخبأة وأمراً دائماً. يؤكّد HTTP الأمر، وتمر أحداث المقبس عبر دالة تسوية الذاكرة نفسها.",
    ),
    ownership: [
      { concern: L("Server entities", "كيانات الخادم"), owner: "React Query" },
      { concern: L("Board preferences", "تفضيلات اللوحة"), owner: "Redux Toolkit" },
      { concern: L("Offline commands", "الأوامر دون اتصال"), owner: "IndexedDB" },
      { concern: L("Task form", "نموذج المهمة"), owner: "Local form state" },
    ],
    states: [
      { state: L("Loading", "تحميل"), handling: L("Column skeletons retain the board shape.", "هياكل أعمدة تحفظ شكل اللوحة.") },
      { state: L("Empty", "فارغ"), handling: L("A focused first-task action replaces blank columns.", "إجراء واضح لإنشاء أول مهمة بدلاً من أعمدة فارغة.") },
      { state: L("API failure", "فشل API"), handling: L("Optimistic writes roll back with a retry notice.", "تتراجع التحديثات التفاؤلية مع إشعار لإعادة المحاولة.") },
      { state: L("Offline", "دون اتصال"), handling: L("Commands queue locally and remain visibly pending.", "تُحفظ الأوامر محلياً وتبقى معلّقة بوضوح.") },
      { state: L("Sync failure", "فشل المزامنة"), handling: L("Queue items expose retry and discard actions.", "تعرض عناصر الطابور خياري الإعادة والتجاهل.") },
      { state: L("Conflict", "تعارض"), handling: L("Compare local and remote versions before choosing.", "مقارنة النسختين المحلية والبعيدة قبل الاختيار.") },
      { state: L("Unauthorized", "غير مخوّل"), handling: L("Pending writes stop and sign-in is requested.", "تتوقف الكتابات المعلّقة ويُطلب تسجيل الدخول.") },
    ],
    accessibility: [
      L("Board movement has keyboard commands and descriptive announcements.", "لنقل البطاقات أوامر لوحة مفاتيح وإعلانات وصفية."),
      L("Focus returns to the triggering task after dialogs close.", "يعود التركيز إلى المهمة التي فتحت الحوار بعد إغلاقه."),
      L("Pending and conflict states use text and icons, not color alone.", "تستخدم حالتا الانتظار والتعارض النص والأيقونات لا اللون وحده."),
    ],
    performance: [
      L("Entity-level cache updates avoid refetching the full board.", "تحديثات الذاكرة على مستوى الكيان تتجنب إعادة جلب اللوحة كاملة."),
      L("Board columns defer non-visible task details.", "تؤجّل الأعمدة تفاصيل المهام غير الظاهرة."),
    ],
    testing: [
      L("Mutation rollback after a rejected request.", "تراجع التعديل بعد رفض الطلب."),
      L("Socket acknowledgement does not duplicate an optimistic task.", "إقرار المقبس لا يكرر مهمة تفاؤلية."),
      L("Queued command survives reload and retries in order.", "يبقى الأمر في الطابور بعد إعادة التحميل ويُعاد بالترتيب."),
    ],
    lessons: L(
      "Offline support is primarily a product-state problem. The queue is straightforward; making pending, failed, and conflicting work understandable requires the most care.",
      "دعم العمل دون اتصال هو أساساً مشكلة في حالات المنتج. بناء الطابور مباشر، لكن جعل العمل المعلّق والفاشل والمتعارض مفهوماً يحتاج العناية الأكبر.",
    ),
    preview: "kanban",
  },
  {
    slug: "signalguard",
    name: "SignalGuard",
    status: L("Portfolio project", "مشروع ملف أعمال"),
    repository: "",
    demo: "https://maher-signalguard-demo.maher-syrian21.chatgpt.site",
    problem: L(
      "Fraud-monitoring analysts need to inspect high-volume event data without losing filter context or missing urgent alerts.",
      "يحتاج محللو مراقبة الاحتيال إلى فحص بيانات كثيفة من الأحداث من دون فقدان سياق التصفية أو تفويت التنبيهات العاجلة.",
    ),
    focus: L("Large datasets, shareable filters, real-time alerts, and accessible evidence.", "بيانات كبيرة وفلاتر قابلة للمشاركة وتنبيهات لحظية وأدلة سهلة الوصول."),
    purpose: L("An analyst workspace for triaging suspicious telecom activity.", "مساحة عمل للمحللين لفرز نشاط اتصالات مشتبه به."),
    targetUser: L("Fraud-monitoring analysts reviewing event streams.", "محللو مراقبة الاحتيال الذين يراجعون تدفقات الأحداث."),
    objectives: [
      L("Keep filtering authoritative on the server and reproducible in the URL.", "إبقاء التصفية مرجعية على الخادم وقابلة لإعادة الإنتاج من الرابط."),
      L("Render large result sets without expanding the DOM indefinitely.", "عرض مجموعات نتائج كبيرة دون تضخيم DOM باستمرار."),
      L("Announce urgent changes without overwhelming assistive technology.", "الإعلان عن التغييرات العاجلة دون إرباك التقنيات المساعدة."),
    ],
    features: [
      L("URL-driven date, severity, status, and network filters.", "فلاتر التاريخ والخطورة والحالة والشبكة مرتبطة بالرابط."),
      L("Virtualized investigation table with pinned identifiers.", "جدول تحقيق افتراضي مع معرّفات مثبتة."),
      L("Live alert inbox separated from the stable result set.", "صندوق تنبيهات لحظي منفصل عن مجموعة النتائج المستقرة."),
      L("Text summary accompanying every risk visualization.", "ملخص نصي مرافق لكل تمثيل بصري للمخاطر."),
    ],
    technologies: ["React", "TypeScript", "React Query", "WebSockets", "Data Visualization", "Accessibility", "Testing"],
    focusTags: ["Large Data", "URL State", "Real-time"],
    challenge: L(
      "New alerts should not reshuffle rows while an analyst is reading. Incoming socket events enter a bounded alert inbox; the result query remains stable until the analyst applies them. Filters serialize to canonical search parameters and reset pagination deliberately.",
      "يجب ألا تعيد التنبيهات الجديدة ترتيب الصفوف أثناء قراءة المحلل. تدخل أحداث المقبس في صندوق تنبيهات محدود، وتبقى نتائج الاستعلام ثابتة حتى يطبّقها المحلل. تتحول الفلاتر إلى معاملات بحث معيارية وتعيد ضبط الصفحات بشكل مقصود.",
    ),
    architecture: L(
      "Search parameters are parsed into a validated filter model at the route boundary. React Query keys mirror that model and the API performs filtering, sorting, and pagination. A windowed table renders only the visible slice; socket events feed a separate alert store.",
      "تُحلّل معاملات البحث إلى نموذج فلاتر متحقق منه عند حدود المسار. تعكس مفاتيح React Query هذا النموذج، وينفذ API التصفية والترتيب والصفحات. يعرض الجدول جزءاً مرئياً فقط، وتغذي أحداث المقبس مخزن تنبيهات منفصلاً.",
    ),
    diagram: "flowchart LR\n URL[Search params] --> V[Validated filters]\n V --> RQ[React Query]\n RQ --> API[Server filtering]\n API --> VT[Virtual table]\n WS[Alert stream] --> IN[Alert inbox]",
    diagramText: L(
      "The URL defines the reproducible dataset query. Live alerts stay in an inbox until the analyst chooses to merge them into a refreshed server result.",
      "يحدد الرابط استعلام البيانات القابل لإعادة الإنتاج. تبقى التنبيهات الحية في صندوق مستقل حتى يختار المحلل دمجها ضمن نتائج خادم محدّثة.",
    ),
    ownership: [
      { concern: L("Filter state", "حالة الفلاتر"), owner: "URL search params" },
      { concern: L("Result pages", "صفحات النتائج"), owner: "React Query" },
      { concern: L("Live alert inbox", "صندوق التنبيهات"), owner: "Redux Toolkit" },
      { concern: L("Table viewport", "نافذة الجدول"), owner: "Local UI state" },
    ],
    states: [
      { state: L("Loading", "تحميل"), handling: L("Table headers remain while rows show a busy skeleton.", "تبقى رؤوس الجدول بينما تعرض الصفوف هيكلاً مشغولاً.") },
      { state: L("Empty", "فارغ"), handling: L("The active filter summary explains the zero-result scope.", "يوضح ملخص الفلاتر النطاق الذي لم ينتج نتائج.") },
      { state: L("API failure", "فشل API"), handling: L("Filters remain intact and the result region offers retry.", "تبقى الفلاتر ويعرض قسم النتائج إعادة المحاولة.") },
      { state: L("Offline", "دون اتصال"), handling: L("Last cached page is marked stale; investigations are read-only.", "تُعلّم آخر صفحة مخبأة كقديمة وتصبح التحقيقات للقراءة فقط.") },
      { state: L("Sync failure", "فشل المزامنة"), handling: L("Alert-stream status is separate from query status.", "حالة تدفق التنبيهات منفصلة عن حالة الاستعلام.") },
      { state: L("Conflict", "تعارض"), handling: L("Stale case versions require refresh before editing.", "تتطلب نسخة القضية القديمة تحديثاً قبل التعديل.") },
      { state: L("Unauthorized", "غير مخوّل"), handling: L("The workspace is replaced by an authentication prompt.", "تُستبدل مساحة العمل بطلب مصادقة.") },
    ],
    accessibility: [
      L("The data table exposes real headers, captions, and sort state.", "يعرض جدول البيانات رؤوساً حقيقية ووصفاً وحالة الترتيب."),
      L("Charts include adjacent totals, trends, and category summaries.", "ترافق الرسوم إجماليات واتجاهات وملخصات للفئات."),
      L("Urgent alerts are batched into polite live-region messages.", "تُجمع التنبيهات العاجلة في رسائل لطيفة للمنطقة الحية."),
    ],
    performance: [
      L("Server-side filtering and pagination bound transfer size.", "تحد التصفية والصفحات على الخادم من حجم النقل."),
      L("Row virtualization bounds DOM nodes for long result sets.", "تحدد افتراضية الصفوف عدد عقد DOM للنتائج الطويلة."),
      L("Stable query keys reuse pages when analysts revisit a filter.", "تعيد مفاتيح الاستعلام الثابتة استخدام الصفحات عند العودة إلى فلتر."),
    ],
    testing: [
      L("URL filters parse, serialize, and reset pagination.", "تُحلّل فلاتر الرابط وتُسلسل وتعيد ضبط الصفحات."),
      L("Virtual rows preserve semantic labels and keyboard focus.", "تحافظ الصفوف الافتراضية على التسميات الدلالية والتركيز."),
      L("Incoming alerts do not mutate the visible result set.", "لا تغيّر التنبيهات الواردة مجموعة النتائج الظاهرة."),
    ],
    lessons: L(
      "Real-time does not mean every update should immediately enter the main view. Preserving an analyst’s reading context is more useful than maximizing visible motion.",
      "الزمن الحقيقي لا يعني إدخال كل تحديث فوراً إلى العرض الرئيسي. الحفاظ على سياق قراءة المحلل أهم من زيادة الحركة الظاهرة.",
    ),
    preview: "monitor",
  },
  {
    slug: "souqsync",
    name: "SouqSync",
    status: L("Portfolio project", "مشروع ملف أعمال"),
    repository: "",
    demo: "https://maher-souqsync-demo.maher-syrian21.chatgpt.site",
    problem: L(
      "A point-of-sale workflow must continue during unreliable connectivity without creating duplicate sales during recovery.",
      "يجب أن يستمر نظام نقطة البيع أثناء ضعف الاتصال من دون إنشاء مبيعات مكررة عند عودة الشبكة.",
    ),
    focus: L("Durable offline sales, idempotent synchronization, and explicit conflicts.", "مبيعات متينة دون اتصال ومزامنة آمنة من التكرار وتعارضات واضحة."),
    purpose: L("An offline-first sales interface for connectivity-constrained shops.", "واجهة مبيعات تعمل أولاً دون اتصال للمتاجر ذات الاتصال المحدود."),
    targetUser: L("Shop staff recording sales at a shared counter.", "موظفو المتاجر الذين يسجلون المبيعات على نقطة مشتركة."),
    objectives: [
      L("Persist a sale locally before presenting it as complete.", "حفظ عملية البيع محلياً قبل عرضها كمكتملة."),
      L("Make retry safe through stable idempotency keys.", "جعل إعادة المحاولة آمنة عبر مفاتيح ثبات مستقرة."),
      L("Map temporary identities without breaking local references.", "ربط المعرّفات المؤقتة من دون كسر المراجع المحلية."),
    ],
    features: [
      L("Installable PWA shell with cached critical routes.", "غلاف PWA قابل للتثبيت مع مسارات أساسية مخبأة."),
      L("IndexedDB product snapshot and pending-sales ledger.", "نسخة منتجات وسجل مبيعات معلّقة في IndexedDB."),
      L("Offline checkout with temporary receipt identifiers.", "إتمام البيع دون اتصال مع معرّفات إيصال مؤقتة."),
      L("Ordered synchronization with retry and conflict review.", "مزامنة مرتبة مع إعادة المحاولة ومراجعة التعارض."),
    ],
    technologies: ["React", "TypeScript", "IndexedDB", "PWA", "React Query", "Offline First", "Testing"],
    focusTags: ["Offline First", "PWA", "Synchronization"],
    challenge: L(
      "A locally committed sale receives a UUID used as both its temporary identity and idempotency key. Sync posts commands in ledger order. A successful response atomically stores the server ID and rewrites dependent local references; ambiguous failures retry with the same key.",
      "تحصل عملية البيع المحفوظة محلياً على UUID يُستخدم كهوية مؤقتة ومفتاح ثبات. ترسل المزامنة الأوامر بترتيب السجل. تحفظ الاستجابة الناجحة معرّف الخادم وتعيد ربط المراجع المحلية ذرّياً، وتعيد حالات الفشل الملتبسة المحاولة بالمفتاح نفسه.",
    ),
    architecture: L(
      "The UI reads through a repository interface backed by IndexedDB, so offline and online views share one local source. A service worker caches the application shell. The sync engine owns network commands and commits server acknowledgements in database transactions.",
      "تقرأ الواجهة عبر مستودع مدعوم بـ IndexedDB، لذلك يستخدم العرضان المتصل وغير المتصل مصدراً محلياً واحداً. يخزن عامل الخدمة غلاف التطبيق، ويدير محرك المزامنة أوامر الشبكة ويثبت إقرارات الخادم ضمن معاملات قاعدة البيانات.",
    ),
    diagram: "flowchart LR\n UI[Checkout UI] --> DB[(IndexedDB)]\n DB --> SE[Sync engine]\n SE --> API[Sales API]\n API --> SE\n SE --> DB\n SW[Service worker] --> UI",
    diagramText: L(
      "Checkout commits to IndexedDB first. The sync engine later sends the durable command and writes the acknowledgement back atomically; the service worker keeps the shell available.",
      "يحفظ إتمام البيع في IndexedDB أولاً. يرسل محرك المزامنة الأمر الدائم لاحقاً ويكتب الإقرار ذرّياً، بينما يبقي عامل الخدمة غلاف التطبيق متاحاً.",
    ),
    ownership: [
      { concern: L("Products and sales", "المنتجات والمبيعات"), owner: "IndexedDB repository" },
      { concern: L("Remote reconciliation", "التسوية البعيدة"), owner: "Sync engine" },
      { concern: L("API server state", "حالة خادم API"), owner: "React Query" },
      { concern: L("Checkout form", "نموذج البيع"), owner: "Local form state" },
    ],
    states: [
      { state: L("Loading", "تحميل"), handling: L("The local catalog opens first; sync warms in the background.", "يفتح الدليل المحلي أولاً وتبدأ المزامنة في الخلفية.") },
      { state: L("Empty", "فارغ"), handling: L("No catalog blocks checkout and explains the required first sync.", "يمنع غياب الدليل البيع ويوضح ضرورة المزامنة الأولى.") },
      { state: L("API failure", "فشل API"), handling: L("Committed local sales remain queued with the failure reason.", "تبقى المبيعات المحلية المحفوظة في الطابور مع سبب الفشل.") },
      { state: L("Offline", "دون اتصال"), handling: L("Checkout remains available and receipts are marked pending.", "يبقى البيع متاحاً وتُعلّم الإيصالات كمعلّقة.") },
      { state: L("Sync failure", "فشل المزامنة"), handling: L("Backoff retries preserve the original idempotency key.", "تحافظ محاولات التراجع على مفتاح الثبات الأصلي.") },
      { state: L("Conflict", "تعارض"), handling: L("Inventory conflicts pause the affected sale for review.", "توقف تعارضات المخزون البيع المتأثر للمراجعة.") },
      { state: L("Unauthorized", "غير مخوّل"), handling: L("New sync stops; local records remain available for recovery.", "تتوقف المزامنة الجديدة وتبقى السجلات المحلية للاستعادة.") },
    ],
    accessibility: [
      L("Checkout order follows the physical task sequence.", "يتبع ترتيب واجهة البيع تسلسل المهمة الفعلي."),
      L("Receipt status changes are announced without stealing focus.", "تُعلن تغييرات حالة الإيصال دون سحب التركيز."),
      L("Large touch targets support shared counter hardware.", "تدعم الأهداف الكبيرة أجهزة نقاط البيع المشتركة."),
    ],
    performance: [
      L("The app shell and critical routes are precached.", "يُخزن غلاف التطبيق ومساراته الأساسية مسبقاً."),
      L("IndexedDB indexes support lookup by sync status and creation order.", "تدعم فهارس IndexedDB البحث بحالة المزامنة وترتيب الإنشاء."),
      L("Catalog updates are incremental instead of replacing the database.", "تحديثات الدليل تدريجية بدلاً من استبدال قاعدة البيانات."),
    ],
    testing: [
      L("A sale persists before the success receipt appears.", "تُحفظ عملية البيع قبل ظهور إيصال النجاح."),
      L("Repeated sync with one idempotency key creates one sale.", "تكرار المزامنة بمفتاح واحد ينشئ عملية بيع واحدة."),
      L("Temporary IDs are replaced atomically after acknowledgement.", "تُستبدل المعرّفات المؤقتة ذرّياً بعد الإقرار."),
    ],
    lessons: L(
      "A PWA cache makes an interface load offline; it does not make the workflow offline-safe. Data durability, identity, ordering, and recovery need their own design.",
      "يجعل تخزين PWA الواجهة قابلة للفتح دون اتصال، لكنه لا يجعل سير العمل آمناً. تحتاج متانة البيانات والهوية والترتيب والاستعادة إلى تصميم مستقل.",
    ),
    preview: "pos",
  },
] satisfies z.input<typeof projectSchema>[];
