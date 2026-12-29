import type {
  DeputyRecord,
  FactionMeta,
  HistoricalHotspot,
  LocationEntry,
  SourceClassification,
} from '../types/historical';

export const SCENE_IMAGES = {
  hallDay: './src/assets/images/convention_hall_day_1798569210760.jpg',
  hallNight: './src/assets/images/convention_hall_night_1798569210958.jpg',
  summit: './src/assets/images/historical_summit_1798569211715.jpg',
  manege: './src/assets/images/salle_du_manege_1798569213047.jpg',
  tuileries: './src/assets/images/tuileries_exterior_1798569215186.jpg',
  tribuneDetail: './src/assets/images/presidential_tribune_detail_1798569214853.jpg',
} as const;

export const SOURCE_META: Record<
  SourceClassification,
  { labelFa: string; labelFr: string; description: string; colorClass: string }
> = {
  hugo: {
    labelFa: 'توصیف ادبی هوگو',
    labelFr: 'Description de Victor Hugo',
    description: 'برگرفته از روایت کتاب سوم رمان «نودوسه» اثر ویکتور هوگو.',
    colorClass: 'text-[#D8B87A]',
  },
  historical: {
    labelFa: 'مستند تاریخی',
    labelFr: 'Source historique documentée',
    description: 'اطلاعات تأییدشده بر پایهٔ اسناد معماری و تاریخی دوران انقلاب فرانسه.',
    colorClass: 'text-[#9EC0DA]',
  },
  reconstruction: {
    labelFa: 'بازسازی هنری',
    labelFr: 'Reconstitution artistique',
    description: 'جزئیات تکمیلی که برای تکمیل فضای بصری و بدون ادعای سندیت دقیق بازسازی شده‌اند.',
    colorClass: 'text-[#C8B9A6]',
  },
};

export const HALL_HOTSPOTS: HistoricalHotspot[] = [
  {
    id: 'presidents-chair',
    titleFa: 'صندلی رئیس کنوانسیون',
    titleFr: 'Fauteuil du Président',
    category: 'presidency',
    position: { x: 50, y: 39.5 },
    nightPosition: { x: 68.5, y: 49.5 },
    focusZoom: 2.35,
    summary:
      'جایگاه مرتفع و کانونی ریاست جلسات در میانهٔ دیوار شمالی تالار، رو به قوس نوزده ردیف نیمکت نمایندگان.',
    role:
      'رئیس کنوانسیون از این جایگاه نظم مباحثات پرالتهاب، رأی‌گیری‌ها و قرائت احکام را هدایت می‌کرد و ریاست به‌صورت دوره‌ای و کوتاه‌مدت میان نمایندگان دست‌به‌دست می‌شد.',
    hugoDescription:
      'ویکتور هوگو صندلی رئیس را در مرتفع‌ترین نقطهٔ سکو توصیف می‌کند که بر سراسر نیم‌دایرهٔ نمایندگان مسلط است و در تقابل مستقیم با تریبون خطابه قرار دارد.',
    historicalNote:
      'دوران ریاست در کنوانسیون ملی معمولاً دو هفته بود تا تمرکز قدرت در دست یک فرد جلوگیری شود. این جایگاه در تالار ماشین‌ها بر روی سکویی بلندتر از سطح کف قرار داشت.',
    sourceType: 'historical',
    reconstructionNote:
      'شکل دقیق منبت‌کاری تاج پشتی صندلی و پارچهٔ آویخته، بازسازی هنری هم‌خوان با سبک نئوکلاسیک ۱۷۹۳ است.',
    detailImage: SCENE_IMAGES.tribuneDetail,
    detailCaption: 'بازسازی جزئیات جایگاه ریاست، پردهٔ سه‌رنگ و میز اصلی',
  },
  {
    id: 'presidents-table',
    titleFa: 'میز رئیس، زنگ و چهار پیکرهٔ بالدار',
    titleFr: 'Bureau du Président & Figures ailées',
    category: 'presidency',
    position: { x: 50, y: 45.5 },
    nightPosition: { x: 68.5, y: 55.5 },
    focusZoom: 2.7,
    summary:
      'میز چوبی منقوش رئیس کنوانسیون مجهز به زنگ برنجی سنگین، دوات قلم‌پر، طومار قوانین و چهار پیکرهٔ بالدار که در روایت هوگو به آن اشاره شده است.',
    role:
      'مرکز ثبت رسمی جلسات و کنترل هیاهوی تالار؛ صدای زنگ رئیس نشانهٔ درخواست سکوت یا پایان سخنرانی بود، گرچه در لحظات بحرانی گاه زیر فریادها گم می‌شد.',
    hugoDescription:
      'هوگو در کتاب سوم به میز ریاست و چهار پیکرهٔ بالدار تکیه‌گاه آن اشاره می‌کند و بر حضور زنگ، دوات و اسناد انباشته به‌عنوان ابزارهای نظم و قانون تأکید دارد.',
    historicalNote:
      'وجود زنگ ریاست، دوات و دفاتر ثبت صورت‌جلسات (procès-verbaux) کاملاً مستند است. پیکره‌های بالدار بخشی از زبان مجسمه‌سازی نئوکلاسیک و توصیف ادبی هوگو به‌شمار می‌آیند.',
    sourceType: 'hugo',
    reconstructionNote:
      'چینش دقیق دوات، اسناد باز و ابعاد چهار مجسمهٔ برنزی بالدار بازسازی هنری است.',
    detailImage: SCENE_IMAGES.tribuneDetail,
    detailCaption: 'نمای نزدیک میز بلوطی با پیکره‌های برنزی بالدار، زنگ برنجی و دوات',
  },
  {
    id: 'central-tribune',
    titleFa: 'تریبون خطابه',
    titleFr: 'La Tribune',
    category: 'presidency',
    position: { x: 50, y: 51.5 },
    nightPosition: { x: 61.8, y: 60.5 },
    focusZoom: 2.6,
    summary:
      'جایگاه سخنرانی نمایندگان که درست زیر میز رئیس و در دیدرس کامل کل مجمع و جایگاه‌های عمومی قرار داشت.',
    role:
      'هر نماینده برای ایراد نطق، دفاع از طرح یا پاسخ به اتهامات باید از پله‌های دو سو بالا می‌رفت و بر این سکوی کوچک می‌ایستاد.',
    hugoDescription:
      'در نگاه هوگو، تریبون کانون اصلی برخورد اندیشه‌ها و اراده‌ها در انقلاب است؛ مکانی که صدای یک خطیب می‌توانست سرنوشت جلسه را دگرگون کند.',
    historicalNote:
      'ساختار قرارگیری تریبون در جلو و پایین‌تر از میز رئیس در تالار ماشین‌های کاخ تویلری (طراحی‌شده توسط ژاک-پیر ژیزور در ۱۷۹۳) به‌طور تاریخی مستند است.',
    sourceType: 'historical',
    detailImage: SCENE_IMAGES.tribuneDetail,
    detailCaption: 'ساختار چوبی تریبون و راه‌پله‌های صعود خطیبان',
  },
  {
    id: 'tribune-staircases',
    titleFa: 'راه‌پله‌های دو سوی سکو',
    titleFr: 'Escaliers de la Tribune',
    category: 'architecture',
    position: { x: 43.2, y: 54 },
    nightPosition: { x: 66.2, y: 64.5 },
    focusZoom: 2.5,
    summary:
      'پله‌های چوبی قرینه که از کف تالار به تریبون خطابه و جایگاه رئیس و منشیان منتهی می‌شوند.',
    role:
      'مسیر صعود و فرود خطیبان، فرستادگان ایالات و دبیران قرائت عریضه‌ها بود و در جلسات پرتنش گاه صحنهٔ ازدحام می‌شد.',
    hugoDescription:
      'هوگو از پله‌ها و مسیرهای رفت‌وآمد پیرامون سکو برای ترسیم حرکت زنده و پیوستهٔ انسان‌ها در دل معماری تالار بهره می‌برد.',
    historicalNote:
      'نقشه‌های بازمانده از معماری موقت تالار ماشین‌ها، وجود راه‌پله‌های جانبی چوبی را برای دسترسی به تریبون و سکو تأیید می‌کنند.',
    sourceType: 'reconstruction',
    detailMotif: 'staircase',
    detailCaption: 'نرده و پله‌های چوبی سبک اواخر سدهٔ هجدهم',
  },
  {
    id: 'altar-of-law',
    titleFa: 'محراب قانون و میز منشیان',
    titleFr: 'Autel de la Loi & Bureau des Secrétaires',
    category: 'symbol',
    position: { x: 50, y: 60.5 },
    nightPosition: { x: 57.6, y: 68 },
    focusZoom: 2.5,
    summary:
      'فضای مرکزی کف تالار در پیشانی تریبون، محل استقرار میز اسناد، منشیان ثبت مصوبات و نماد آیینی اقتدار قانون.',
    role:
      'ثبت و مهر رسمی مصوبات کنوانسیون و نگهداری نسخه‌های بنیادین قانون در برابر چشم تمام نمایندگان.',
    hugoDescription:
      'در روایت هوگو از تالار کنوانسیون، «محراب قانون» به‌عنوان یکی از عناصر نمادین و مرکزی در کنار فاسس رومی و لوح‌های حقوق بشر یاد می‌شود.',
    historicalNote:
      'در اسناد رسمی تالار ماشین‌ها، میز دبیران و محراب قانون با نمادپردازی روم باستان تلفیق می‌شد، هرچند جزئیات تزئینی آن در طول سال ۱۷۹۳ دستخوش تغییر بود.',
    sourceType: 'hugo',
    detailMotif: 'altar',
    detailCaption: 'نمادپردازی میز اسناد و محراب قانون',
  },
  {
    id: 'semicircular-benches',
    titleFa: 'نوزده ردیف نیمکت نیم‌دایره',
    titleFr: 'Les dix-neuf gradins en hémicycle',
    category: 'architecture',
    position: { x: 29, y: 72 },
    nightPosition: { x: 35, y: 76 },
    focusZoom: 2.0,
    summary:
      'چیدمان آمفی‌تئاتری و شیب‌دار نیمکت‌های چوبی بلوط که به‌شکل نیم‌دایره رو به تریبون و جایگاه رئیس بالا می‌روند.',
    role:
      'این شیب نیم‌دایره‌ای امکان دید مستقیم میان همهٔ جناح‌ها را فراهم می‌کرد و اصطلاح «کوهستان» (مونتان‌یار) دقیقاً از همین ردیف‌های مرتفع پدید آمد.',
    hugoDescription:
      'ویکتور هوگو به‌صراحت از چیدمان نوزده ردیف نیمکت در تالار سخن می‌گوید و ارتفاع و تراکم آن‌ها را بخشی از شکوه خشن و بی‌تکلف کنوانسیون می‌داند.',
    historicalNote:
      'شمار دقیق ردیف‌های نیمکت در تالار ماشین‌ها بر اثر بازسازی‌های موقتی و طرح‌های معماری گوناگون در منابع مختلف متفاوت گزارش شده است؛ عدد ۱۹ در اینجا بر پایهٔ روایت هوگو حفظ شده است.',
    sourceType: 'hugo',
    reconstructionNote:
      'تعداد و فاصلهٔ دقیق نیمکت‌های نقاشی‌شده بازسازی هنری جهت نمایش عمق و انحنای آمفی‌تئاتر است.',
    detailMotif: 'benches',
    detailCaption: 'انحنای پلکانی نیمکت‌های بلوطی تالار',
  },
  {
    id: 'tricolour-flags',
    titleFa: 'سه پرچم سه‌رنگ',
    titleFr: 'Les trois drapeaux tricolores',
    category: 'symbol',
    position: { x: 43.8, y: 37 },
    nightPosition: { x: 64.5, y: 40.5 },
    focusZoom: 2.35,
    summary:
      'پرچم‌های سه‌رنگ آبی، سفید و سرخ که بر فراز و پیرامون جایگاه رئیس آویخته شده‌اند.',
    role:
      'نماد وحدت جمهوری نوپا، اتحاد پاریس با سلطنت سابق و پیروزی‌های ارتش‌های جمهوری در مرزها.',
    hugoDescription:
      'هوگو از سه پرچم سه‌رنگ به‌عنوان نشانهٔ بصری حضور جمهوری در قلب تالار کنوانسیون یاد می‌کند.',
    historicalNote:
      'در دورهٔ کنوانسیون، پرچم‌های سه‌رنگ و نیز پرچم‌های اهدایی ارتش‌ها و ملت‌های متحد در تالار آویخته می‌شدند؛ ترتیب رنگ‌ها تا فرمان ۱۷۹۴ (آبی-سفید-سرخ از میله) هنوز کاملاً یکدست نبود.',
    sourceType: 'hugo',
    detailMotif: 'flags',
    detailCaption: 'سه پرچم سه‌رنگ در بافت کهنهٔ ابریشم و کتان',
  },
  {
    id: 'statue-of-liberty',
    titleFa: 'تندیس آزادی',
    titleFr: 'Statue de la Liberté',
    category: 'sculpture',
    position: { x: 50, y: 29 },
    nightPosition: { x: 69.2, y: 36 },
    focusZoom: 2.5,
    summary:
      'پیکرهٔ تمثیلی آزادی با الهام از هنر کلاسیک که در بخش بالایی دیوار پشت سکو و در مرکز نمادهای جمهوری قرار می‌گرفت.',
    role:
      'تجسم آرمان بنیادین انقلاب و جمهوری فرانسه در برابر دیدگان نمایندگان هنگام قانون‌گذاری.',
    hugoDescription:
      'ویکتور هوگو از حضور تندیس آزادی در میان تزئینات و مجسمه‌های تالار کنوانسیون یاد می‌کند.',
    historicalNote:
      'تندیس آزادی در کنار نمادهای جمهوری در تالار ماشین‌ها به نمایش درمی‌آمد. مکان دقیق آن در طول دورهٔ ۱۷۹۳ تا ۱۷۹۵ تغییر می‌کرد.',
    sourceType: 'hugo',
    reconstructionNote:
      'در حالت روز، طاق مرکزی بیشتر بر جایگاه ریاست تأکید دارد و در حالت شب تندیس مرکزی در طاقچهٔ پشت پرچم‌ها دیده می‌شود.',
    detailMotif: 'liberty',
    detailCaption: 'بازسازی کلاسیک تندیس آزادی با الگوی سدهٔ هجدهم',
  },
  {
    id: 'ancient-philosophers',
    titleFa: 'تندیس‌های لیکورگ، سولون و افلاطون',
    titleFr: 'Lycurgue, Solon et Platon',
    category: 'sculpture',
    position: { x: 56.2, y: 37 },
    nightPosition: { x: 84, y: 39 },
    focusZoom: 2.5,
    summary:
      'مجسمه‌های قانون‌گذاران و اندیشمندان باستانی در طاقچه‌های سنگی پیرامون تالار که یادآور ریشه‌های جمهوری‌خواهی کلاسیک بودند.',
    role:
      'پیوند دادن قانون‌گذاری انقلابی فرانسه با میراث اسپارت، آتن و فلسفهٔ سیاسی باستان.',
    hugoDescription:
      'هوگو در برشمردن مجسمه‌های تالار کنوانسیون، نام لیکورگ، سولون و افلاطون را به‌عنوان نگهبانان خاموش فضای قانون‌گذاری می‌آورد.',
    historicalNote:
      'در فضای واقعی تالار ماشین‌ها در ۱۷۹۳، تندیس‌های چهره‌های باستانی همچون لیکورگ، سولون، افلاطون، بروتوس و کامیلوس در طاقچه‌های دیوار قرار داده شده بودند.',
    sourceType: 'historical',
    detailMotif: 'philosophers',
    detailCaption: 'الگوی طاقچه‌های نئوکلاسیک و تندیس‌های قانون‌گذاران باستان',
  },
  {
    id: 'declaration-tablets',
    titleFa: 'لوح اعلامیهٔ حقوق بشر و فاسس رومی',
    titleFr: 'Déclaration des Droits de l’Homme & Faisceaux',
    category: 'symbol',
    position: { x: 61.5, y: 33 },
    nightPosition: { x: 52.5, y: 39 },
    focusZoom: 2.45,
    summary:
      'الواح سنگی یا برنزی اعلامیهٔ حقوق بشر و شهروند و نشان «فاسس رومی» (دستهٔ ترکهٔ به‌هم‌بسته با تبر).',
    role:
      'اعلامیهٔ حقوق بشر مشروعیت فلسفی مجمع را تعریف می‌کرد و فاسس رومی نماد باستانی قدرت مشترک، وحدت و عدالت بود.',
    hugoDescription:
      'هوگو در توصیف فضای داخلی تالار، اعلامیهٔ حقوق بشر، اعلامیهٔ انقلابی و فاسس‌های رومی را در کنار یکدیگر به‌عنوان ستون‌های فکری و نمادین کنوانسیون می‌آورد.',
    historicalNote:
      'آویختن الواح قانون اساسی و اعلامیهٔ حقوق بشر در کنار فاسس (faisceau) از آیین‌های رسمی طراحی داخلی مجمع‌های انقلابی فرانسه در سال ۱۷۹۳ بود.',
    sourceType: 'historical',
    detailMotif: 'declaration',
    detailCaption: 'الواح حقوق بشر در کنار دستهٔ نمادین فاسس رومی',
  },
  {
    id: 'upper-gallery',
    titleFa: 'جایگاه عمومی بالایی',
    titleFr: 'Tribunes publiques supérieures',
    category: 'gallery',
    position: { x: 16, y: 33 },
    nightPosition: { x: 24, y: 29 },
    focusZoom: 2.15,
    summary:
      'طبقهٔ فوقانی جایگاه‌های چوبی تماشاگران که مشرف بر کل صحن تالار بود و شهروندان پاریس از آنجا جلسات را دنبال می‌کردند.',
    role:
      'حضور مداوم مردم در جایگاه‌ها، همراه با تشویق، اعتراض یا همهمه، فشار سیاسی چشمگیری بر روند تصمیم‌گیری نمایندگان وارد می‌کرد.',
    hugoDescription:
      'هوگو از جایگاه‌های شلوغ و پرهیاهوی تماشاگران به‌عنوان بخشی زنده و غیرقابل‌جدا از تالار کنوانسیون یاد می‌کند که با فضای رسمی پایین پیوندی پرالتهاب داشت.',
    historicalNote:
      'تالار ماشین‌ها دارای ردیف‌های ممتد جایگاه عمومی با ظرفیت صدها شهروند بود و ورود به این بخش‌ها در روزهای حساس از ساعت‌های نخستین صبح صف می‌کشید.',
    sourceType: 'historical',
    detailMotif: 'galleries',
    detailCaption: 'ساختار چوبی طبقهٔ بالای تماشاگران و نرده‌های حفاظ',
  },
  {
    id: 'lower-gallery',
    titleFa: 'جایگاه عمومی پایینی و ستون‌بندی',
    titleFr: 'Tribunes inférieures & Pilastres',
    category: 'gallery',
    position: { x: 84, y: 47 },
    nightPosition: { x: 20, y: 48 },
    focusZoom: 2.2,
    summary:
      'طبقهٔ زیرین جایگاه‌های عمومی میان ستون‌ها و جرزهای نئوکلاسیک، نزدیک‌تر به نیمکت‌های بالایی نمایندگان.',
    role:
      'جایی برای حضور شهروندان، خبرنگاران، فرستادگان بخش‌های پاریس و گاه اعضای نهادهای محلی.',
    hugoDescription:
      'ساختار دولایهٔ جایگاه‌ها و ستون‌های چوبی و گچی، تالار را هم‌زمان شبیه یک دادگاه عمومی، یک تئاتر باستانی و یک معبد شهری می‌ساخت.',
    historicalNote:
      'تالار ماشین‌ها که پیش‌تر سالن نمایش و اپرای کاخ تویلری بود، با حفظ تناسبات مستطیلی و افزودن ساختارهای چوبی موقت برای کنوانسیون بازآرایی شد.',
    sourceType: 'historical',
    detailMotif: 'galleries',
    detailCaption: 'رواق پایینی با ستون‌بندی کلاسیک و نرده‌های چوبی',
  },
  {
    id: 'roof-and-daylight',
    titleFa: 'طاق چوبی و پنجره‌های مرتفع',
    titleFr: 'Voûte en charpente & Fenêtres hautes',
    category: 'architecture',
    position: { x: 77, y: 15 },
    nightPosition: { x: 55, y: 12 },
    focusZoom: 1.95,
    summary:
      'پوشش سقفی با خرپاهای سنگین چوبی و پنجره‌های بلند طاق‌دار که نور پاریسی را به‌صورت غیرمستقیم و آرام به تالار می‌آورند.',
    role:
      'نور طبیعی در جلسات روز، معماری تندیس‌ها و چهرهٔ نمایندگان را آشکار می‌کرد؛ اما طراحی مستطیلی و بلند سقف صدا را در برخی نقاط بازتاب می‌داد.',
    hugoDescription:
      'هوگو بر عظمت و در عین حال موقتی بودن برخی سازه‌های چوبی و معماری سنگین تالار تأکید می‌کند.',
    historicalNote:
      'آکوستیک نامناسب تالار ماشین‌ها یکی از شکایت‌های مکرر نمایندگان در سال ۱۷۹۳ بود و سخنرانان را ناچار می‌کرد با صدایی بلند و لحنی خطابی سخن بگویند.',
    sourceType: 'reconstruction',
    detailMotif: 'roof',
    detailCaption: 'خرپاهای چوبی و طاق بلند تالار',
  },
  {
    id: 'night-torches',
    titleFa: 'مشعل‌های آبی‌رنگ شبانه',
    titleFr: 'Torches bleuâtres des séances de nuit',
    category: 'space',
    position: { x: 22, y: 18 },
    nightPosition: { x: 18, y: 36 },
    focusZoom: 2.35,
    summary:
      'منابع روشنایی شبانه در جلسات طولانی کنوانسیون که در توصیف ادبی هوگو با نوری مایل به آبی و لرزان فضا را روشن می‌کردند.',
    role:
      'در جلسات فوق‌العادهٔ شبانه، سایه‌های عمیق روی نیمکت‌ها و چهره‌های خستهٔ نمایندگان فضای تالار را سنگین و رازآلود می‌ساخت.',
    hugoDescription:
      'ویکتور هوگو از «مشعل‌های آبی‌رنگ» در شب‌های کنوانسیون سخن می‌گوید که پرتو رنگ‌پریدهٔ آن‌ها بر طاق‌ها و تریبون می‌تابید.',
    historicalNote:
      'در واقعیت تاریخی، روشنایی شبانهٔ تالار با شمعدان‌ها، چراغ‌های روغنی و شمع‌های پیه تأمین می‌شد؛ رنگ «آبی‌فام» توصیف شاعرانه و تصویری ویکتور هوگو است.',
    sourceType: 'hugo',
    reconstructionNote:
      'برای دیدن این ویژگی، دکمهٔ «نورپردازی شب» را در نوار ابزار پایین فعال کنید.',
    detailMotif: 'torches',
    detailCaption: 'بازآفرینی مشعل‌های آبی‌فام در حالت شب',
  },
  {
    id: 'side-loges-committees',
    titleFa: 'غرفه‌های کناری و اتاق‌های کمیته',
    titleFr: 'Loges & Salles des Comités',
    category: 'space',
    position: { x: 37.5, y: 31 },
    nightPosition: { x: 42, y: 33 },
    focusZoom: 2.25,
    summary:
      'راهروها، غرفه‌های جانبی و پیوند تالار اصلی با اتاق‌های کمیته‌ها و کوشک‌های مجاور کاخ تویلری.',
    role:
      'بخش بزرگی از تصمیم‌های اجرایی، گزارش‌های نظامی و تهیهٔ پیش‌نویس قوانین در اتاق‌های کمیته‌های پیرامون تالار آماده می‌شد.',
    hugoDescription:
      'هوگو یادآور می‌شود که کنوانسیون تنها یک تالار سخنرانی نبود، بلکه شبکه‌ای از اتاق‌های کمیته، دبیرخانه‌ها، راهروها و کوشک‌های متصل به هم در کاخ بود.',
    historicalNote:
      'کمیتهٔ نجات عمومی و کمیتهٔ امنیت عمومی در بال‌ها و کوشک‌های مجاور کاخ تویلری (به‌ویژه پاویون فلور) مستقر بودند و از طریق دالان‌ها با صحن اصلی در ارتباط بودند.',
    sourceType: 'historical',
    detailMotif: 'committee',
    detailCaption: 'دالان‌های متصل‌کننده به اتاق‌های کمیته‌ها و کوشک‌ها',
  },
  {
    id: 'main-entrance',
    titleFa: 'ورودی اصلی و راهروی مرکزی',
    titleFr: 'Entrée principale & Couloir central',
    category: 'space',
    position: { x: 50, y: 88 },
    nightPosition: { x: 51, y: 88 },
    focusZoom: 2.0,
    summary:
      'محور مرکزی ورود به صحن میان دو نیمهٔ نیمکت‌ها که به راهروها، تالار انتظار و درگاه‌های بیرونی متصل می‌شد.',
    role:
      'محل عبور نمایندگان، پیک‌های جبهه، هیئت‌های اعزامی بخش‌های پاریس و گارد محافظ در روزهای بحران.',
    hugoDescription:
      'هوگو تالار را به‌عنوان فضایی پیوسته با خیابان‌های پاریس نشان می‌دهد که هر لحظه خبر تازه‌ای از درهای آن به داخل سرازیر می‌شود.',
    historicalNote:
      'در تالار ماشین‌ها، راهروهای ورود از سمت حیاط کاروسل و باغ تویلری به‌طور مجزا برای نمایندگان و تماشاگران عمومی تعبیه شده بود.',
    sourceType: 'reconstruction',
    detailMotif: 'entrance',
    detailCaption: 'محور دسترسی مرکزی از راهروی جنوبی به سوی تریبون',
  },
];

export const FACTIONS: Record<string, FactionMeta> = {
  montagnards: {
    id: 'montagnards',
    nameFa: 'مونتان‌یارها (کوهستانی‌ها)',
    nameFr: 'La Montagne (Montagnards)',
    sideLabel: 'سمت چپ رئیس کنوانسیون',
    color: '#A1463E',
    accentBg: 'rgba(161, 70, 62, 0.22)',
    description:
      'نمایندگان تندرو و رادیکال که بر بلندترین نیمکت‌های سمت چپ رئیس می‌نشستند و به همین سبب «کوهستان» خوانده می‌شدند. (در دید مقابلِ رئیس، این بخش در سمت راست تصویر دیده می‌شود.)',
  },
  girondins: {
    id: 'girondins',
    nameFa: 'ژیروندن‌ها',
    nameFr: 'Les Girondins',
    sideLabel: 'سمت راست رئیس کنوانسیون',
    color: '#4B789B',
    accentBg: 'rgba(75, 120, 155, 0.22)',
    description:
      'نمایندگان جمهوری‌خواه میانه‌روتر که در سمت راست رئیس کنوانسیون جای می‌گرفتند. (در دید مقابلِ رئیس، این جناح در سمت چپ تصویر قرار دارد.)',
  },
  plain: {
    id: 'plain',
    nameFa: 'دشت / مرداب',
    nameFr: 'La Plaine / Le Marais',
    sideLabel: 'ردیف‌های پایین و میانی',
    color: '#A8946E',
    accentBg: 'rgba(168, 148, 110, 0.2)',
    description:
      'اکثریت نمایندگان بی‌طرف یا میانه‌رو در بخش میانی و نیمکت‌های پایین‌تر که در رأی‌گیری‌های سرنوشت‌ساز میان دو جناح جابه‌جا می‌شدند.',
  },
  uncertain: {
    id: 'uncertain',
    nameFa: 'هویت یا جناح نامشخص در متن منبع',
    nameFr: 'Attribution incertaine',
    sideLabel: 'نام نیازمند بررسی بیشتر',
    color: '#7D7872',
    accentBg: 'rgba(125, 120, 114, 0.2)',
    description:
      'نام‌هایی که در ترجمه‌های فارسی قدیمی ممکن است دچار تحریف املایی شده باشند و انتساب قطعی آن‌ها بدون بازبینی نسخهٔ اصلی فرانسوی هوگو مجاز نیست.',
  },
};

export const DEPUTY_PORTRAITS = {
  robespierre: './src/assets/images/portrait_robespierre_1798570803084.jpg',
  danton: './src/assets/images/portrait_danton_1798570803597.jpg',
  marat: './src/assets/images/portrait_marat_1798570803452.jpg',
  saintJust: './src/assets/images/portrait_saint_just_1798570804186.jpg',
  vergniaud: './src/assets/images/portrait_vergniaud_1798570804979.jpg',
  brissot: './src/assets/images/portrait_brissot_1798570805707.jpg',
} as const;

export const DEPUTIES: DeputyRecord[] = [
  // Montagnards (President's LEFT -> angles 10..68 deg -> viewer's RIGHT side)
  {
    id: 'robespierre',
    nameFa: 'ماکسیمیلیان روبسپیر',
    nameFr: 'Maximilien Robespierre',
    shortLabel: 'روبسپیر',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 34,
    tier: 3,
    roleTitle: 'نمایندهٔ پاریس',
    seatingLocation: 'ردیف‌های بالایی سمت چپ رئیس (کوهستان)',
    portrait: DEPUTY_PORTRAITS.robespierre,
    portraitSource:
      'بازسازی هنری با الهام از پرتره‌های مستند موزه کارناواله پاریس (Musée Carnavalet) و مجموعهٔ حکاکی‌های کتابخانه ملی فرانسه (BnF)، حدود ۱۷۹۱–۱۷۹۳.',
    portraitType: 'reconstruction',
    shortBio:
      'حقوق‌دان اهل آراس، از نمایندگان پاریس در کنوانسیون ملی و از شناخته‌شده‌ترین سخنرانان جناح کوهستان و باشگاه ژاکوبن‌ها.',
    roleInConvention:
      'سخنرانی‌های دقیق و اصول‌گرایانه در مباحثات بنیادین قانون‌گذاری، نظارت بر سیاست داخلی و دفاع از خط‌مشی رادیکال جمهوری در برابر جناح راست.',
    hugoContext:
      'ویکتور هوگو در کتاب سوم رمان «نودوسه» او را در کنار دانتون و مارا به‌عنوان یکی از سه چهرهٔ شاخص و نمادین فضای فکری کنوانسیون در لحظهٔ اوج انقلاب معرفی می‌کند.',
    historicalNote:
      'حضور او در ردیف‌های بالایی سمت چپ رئیس کنوانسیون و عضویت در میان مونتان‌یارها کاملاً مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'danton',
    nameFa: 'ژرژ دانتون',
    nameFr: 'Georges Danton',
    shortLabel: 'دانتون',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 48,
    tier: 2,
    roleTitle: 'نمایندهٔ پاریس',
    seatingLocation: 'نیمکت‌های میانی و رو به بالا، سمت چپ رئیس (کوهستان)',
    portrait: DEPUTY_PORTRAITS.danton,
    portraitSource:
      'بازسازی هنری بر پایهٔ پرتره‌های مستند موزه کارناواله پاریس (Musée Carnavalet)، حدود ۱۷۹۲–۱۷۹۳.',
    portraitType: 'reconstruction',
    shortBio:
      'وکیل و خطیب نامدار، نمایندهٔ پاریس در کنوانسیون ملی که به‌سبب نیروی سخنوری، صدای رسا و لحن بی‌پروا در تریبون شهرت داشت.',
    roleInConvention:
      'برانگیختن هیجان مجمع در لحظات بحرانی نظامی و سیاسی و نقش محوری در بسیج انرژی عمومی جمهوری.',
    hugoContext:
      'در توصیف‌های هوگو، دانتون تجسم نیروی خام، پرخروش و جسور کنوانسیون در تقابل با آرامش سرد دیگر رهبران است.',
    historicalNote:
      'دانتون در جناح مونتان‌یار جای داشت و از نمایندگان رسمی پاریس در کنوانسیون ملی بود.',
    sourceType: 'historical',
  },
  {
    id: 'marat',
    nameFa: 'ژان-پل مارا',
    nameFr: 'Jean-Paul Marat',
    shortLabel: 'مارا',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 22,
    tier: 4,
    roleTitle: 'نمایندهٔ پاریس',
    seatingLocation: 'بلندترین ردیف سمت چپ رئیس (فراز کوهستان)',
    portrait: DEPUTY_PORTRAITS.marat,
    portraitSource:
      'بازسازی هنری بر پایهٔ توصیف‌ها و پرتره‌های مستند سال ۱۷۹۳ در آرشیو موزه کارناواله و موزه انقلاب فرانسه (Vizille).',
    portraitType: 'reconstruction',
    shortBio:
      'پزشک، دانشمند و روزنامه‌نگار پاریسی، ناشر نشریهٔ «دوست مردم» و یکی از تندروترین و جنجالی‌ترین صداهای جناح کوهستان.',
    roleInConvention:
      'پافشاری بی‌وقفه بر مراقبت انقلابی، طرح اتهام‌های تند علیه جناح ژیروندن و بازتاب مستقیم مطالبات خیابان‌های پاریس در صحن مجلس.',
    hugoContext:
      'هوگو حضور مارا را در بلندترین و منزوی‌ترین نقطهٔ نیمکت‌های سمت چپ با تصویری دراماتیک و پرکشش در کنار روبسپیر و دانتون ترسیم می‌کند.',
    historicalNote:
      'نشستن مارا در مرتفع‌ترین نیمکت‌های مونتان‌یار و تنش شدید او با ژیروندن‌ها به‌طور تاریخی مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'saint-just',
    nameFa: 'لویی آنتوان سن-ژوست',
    nameFr: 'Louis Antoine de Saint-Just',
    shortLabel: 'سن-ژوست',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 26,
    tier: 3,
    roleTitle: 'نمایندهٔ دپارتمان اِن (Aisne)',
    seatingLocation: 'ردیف‌های بالایی سمت چپ رئیس، نزدیک به روبسپیر',
    portrait: DEPUTY_PORTRAITS.saintJust,
    portraitSource:
      'بازسازی هنری بر پایهٔ پرتره‌های پاستل و روغن مستند موزه کارناواله پاریس (Musée Carnavalet)، حدود ۱۷۹۳.',
    portraitType: 'reconstruction',
    shortBio:
      'جوان‌ترین نمایندهٔ کنوانسیون ملی، اندیشمند سیاسی و نویسنده‌ای که به‌سبب نطق‌های موجز، قاطع و بی‌انعطاف خود شناخته می‌شد.',
    roleInConvention:
      'ارائهٔ گزارش‌ها و خطابه‌های فلسفی-سیاسی کلیدی و دفاع مستحکم از اقتدار متمرکز جمهوری نوپا در تریبون.',
    hugoContext:
      'در ترکیب چهره‌های شاخص کتاب سوم، سن-ژوست نماد جوانی پرصلابت و منطق سخت‌گیر در ردیف‌های بالایی کوهستان است.',
    historicalNote:
      'انتساب او به جناح مونتان‌یار و نمایندگی از دپارتمان اِن (Aisne) به‌طور کامل در اسناد کنوانسیون ثبت شده است.',
    sourceType: 'historical',
  },
  {
    id: 'couthon',
    nameFa: 'ژرژ کوتون',
    nameFr: 'Georges Couthon',
    shortLabel: 'کوتون',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 40,
    tier: 1,
    roleTitle: 'نمایندهٔ پوی-دو-دوم (Puy-de-Dôme)',
    seatingLocation: 'ردیف‌های پایین‌تر نزدیک کف در سمت چپ رئیس (کوهستان)',
    portraitSource:
      'حکاکی‌ها و پرتره‌های دورهٔ انقلاب در موزه کارناواله و کتابخانه ملی فرانسه (BnF / Gallica). تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'حقوق‌دان و نمایندهٔ نزدیک به روبسپیر که به دلیل فلج پاها با صندلی چرخ‌دار در نشست‌های کنوانسیون حاضر می‌شد.',
    roleInConvention:
      'مشارکت فعال در تهیهٔ پیش‌نویس قوانین و حمایت از مواضع جناح کوهستان در مباحثات اصلی مجلس.',
    hugoContext:
      'هوگو در برشمردن چهره‌های کنوانسیون، حضور جسمی ویژهٔ کوتون را در کنار خطیبان برجستهٔ کوهستان یادآور می‌شود.',
    historicalNote:
      'در منابع تاریخی، جایگاه او نزدیک سطح کف برای دسترسی آسان‌تر صندلی چرخ‌دار و در میان جناح مونتان‌یار ثبت شده است.',
    sourceType: 'historical',
  },
  {
    id: 'collot',
    nameFa: 'ژان-ماری کولّو دربوا',
    nameFr: "Jean-Marie Collot d'Herbois",
    shortLabel: 'دربوا',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 18,
    tier: 2,
    roleTitle: 'نمایندهٔ پاریس',
    seatingLocation: 'ردیف‌های میانی سمت چپ رئیس (کوهستان)',
    portraitSource:
      'پرتره‌های حکاکی‌شده در موزه کارناواله و موزه بریتانیا (British Museum). تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'نمایشنامه‌نویس و بازیگر پیشین که در کنوانسیون به یکی از سخنرانان پرحرارت و تندرو جناح کوهستان بدل شد.',
    roleInConvention:
      'حمایت صریح از تصمیم‌های رادیکال و بیان گزارش‌ها و نطق‌های آتشین در صحن تالار.',
    hugoContext:
      'نام او در ردیف چهره‌های کوهستانی که هوگو برای ترسیم جوّ ملتهب و پرهیاهوی تالار برمی‌شمارد قرار دارد.',
    historicalNote:
      'وابستگی سیاسی او به مونتان‌یارها و نمایندگی از پاریس کاملاً مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'billaud',
    nameFa: 'ژاک-نیکولا بیّو-وارن',
    nameFr: 'Jacques Nicolas Billaud-Varenne',
    shortLabel: 'بیّو-وارن',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 32,
    tier: 2,
    roleTitle: 'نمایندهٔ پاریس',
    seatingLocation: 'سمت چپ رئیس (کوهستان)',
    portraitSource:
      'آرشیوهای گرافیکی و مجموعه‌های موزه‌های شهری فرانسه. تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'حقوق‌دان و نظریه‌پرداز سیاسی که در جناح چپ کنوانسیون به‌عنوان سازمان‌دهنده‌ای قاطع و سخت‌گیر شناخته می‌شد.',
    roleInConvention:
      'مشارکت در تدوین پیشنهادهای تند قانونی و هم‌سویی با هستهٔ مرکزی مونتان‌یارها در مناظرات مجلس.',
    hugoContext:
      'در تصویرسازی هوگو از جناح کوهستان، او در حلقهٔ چهره‌های پیگیر و انعطاف‌ناپذیر تالار دیده می‌شود.',
    historicalNote:
      'عضویت او در میان مونتان‌یارها و نمایندگی از پاریس تاریخی و تأییدشده است.',
    sourceType: 'historical',
  },
  {
    id: 'desmoulins',
    nameFa: 'کامیل دمولن',
    nameFr: 'Camille Desmoulins',
    shortLabel: 'دمولن',
    faction: 'montagnards',
    certainty: 'documented',
    angleDeg: 58,
    tier: 1,
    roleTitle: 'نمایندهٔ پاریس',
    seatingLocation: 'ردیف‌های پایین و نزدیک دشت، سمت چپ رئیس',
    portraitSource:
      'پرتره‌های معاصر در موزه کارناواله پاریس و کاخ ورسای. تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'روزنامه‌نگار، نویسنده و خطیب پرشور، از نزدیک‌ترین دوستان و هم‌فکران دانتون در جناح کوهستان.',
    roleInConvention:
      'پیوند دادن قلم پرنفوذ مطبوعات انقلابی پاریس با بحث‌های زندهٔ درون صحن کنوانسیون.',
    hugoContext:
      'نام او نمایندهٔ نسل نویسندگانی است که زبان و التهاب خیابان‌های پاریس را به درون تالار آوردند.',
    historicalNote:
      'دمولن به‌طور رسمی نمایندهٔ پاریس در کنوانسیون و نزدیک به جناح کوهستان و حلقهٔ دانتون بود.',
    sourceType: 'historical',
  },

  // Plain / Marais (Center -> angles 74..108 deg)
  {
    id: 'sieyes',
    nameFa: 'امانوئل ژوزف سیه‌یس',
    nameFr: 'Emmanuel-Joseph Sieyès',
    shortLabel: 'سیه‌یس',
    faction: 'plain',
    certainty: 'documented',
    angleDeg: 82,
    tier: 2,
    roleTitle: 'نمایندهٔ دپارتمان سارت (Sarthe)',
    seatingLocation: 'بخش میانی و پایین‌تر (دشت / مرداب)',
    portraitSource:
      'پرترهٔ رنگ‌روغن در موزهٔ تاریخ فرانسه در کاخ ورسای (اثر ژان-لویی لانوویل). تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'نظریه‌پرداز برجستهٔ قانون اساسی و نویسندهٔ رسالهٔ تأثیرگذار «طبقهٔ سوم چیست؟» که در کنوانسیون موضعی محتاطانه در بخش میانی برگزید.',
    roleInConvention:
      'مشارکت فنی و کم‌سر‌وصدا در مباحث ساختار دولت و دوری از جدال‌های تند شخصی در تریبون.',
    hugoContext:
      'در توصیف‌های هوگو و تاریخ‌نگاران، بخش میانی یا «دشت» فضای احتیاط و سنجشگری میان دو قطب تند تالار است.',
    historicalNote:
      'جایگاه سیه‌یس در بخش مرکزی (La Plaine) به‌طور تاریخی مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'barere',
    nameFa: 'برتران بارر',
    nameFr: 'Bertrand Barère de Vieuzac',
    shortLabel: 'بارر',
    faction: 'plain',
    certainty: 'documented',
    angleDeg: 75,
    tier: 1,
    roleTitle: 'نمایندهٔ او-پیرنه (Hautes-Pyrénées)',
    seatingLocation: 'مرز میان دشت و کوهستان، ردیف‌های پایین',
    portraitSource:
      'حکاکی‌ها و پرتره‌های آرشیوی در موزه کارناواله و کاخ ورسای. تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'حقوق‌دان و گزارشگر سخنور کنوانسیون که در آغاز دوره در میان چهره‌های دشت قرار داشت و به بیانی روان و دیپلماتیک شهره بود.',
    roleInConvention:
      'ارائهٔ گزارش‌های رسمی، ایجاد پیوند میان کمیته‌ها و صحن مجمع و میانجی‌گری لفظی میان جناح‌ها.',
    hugoContext:
      'نمونهٔ انعطاف‌پذیری سیاسی و بلاغت رسمی در میانهٔ فشارهای سنگین دو سوی تالار.',
    historicalNote:
      'بارر در آغاز دورهٔ کنوانسیون در جناح دشت (La Plaine) قرار داشت و به‌تدریج به کوهستان نزدیک شد.',
    sourceType: 'historical',
  },
  {
    id: 'gregoire',
    nameFa: 'آبه گرگوار',
    nameFr: 'Henri Grégoire (Abbé Grégoire)',
    shortLabel: 'گرگوار',
    faction: 'plain',
    certainty: 'documented',
    angleDeg: 95,
    tier: 2,
    roleTitle: 'نمایندهٔ لوآر-اِ-شر (Loir-et-Cher)',
    seatingLocation: 'بخش میانی و مستقل (دشت)',
    portraitSource:
      'مجموعهٔ پرتره‌های مجمع ملی فرانسه (Assemblée nationale) و آرشیوهای شهری. تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'روحانی اصلاح‌طلب و مدافع سرسخت آموزش همگانی، آزادی مذهبی و حقوق مدنی برابر.',
    roleInConvention:
      'تلاش پیگیر برای اصلاحات فرهنگی، دفاع از آثار علمی و هنری و حفظ استقلال رأی میان جناح‌های رقیب.',
    hugoContext:
      'حضور چهره‌های مستقل و فرهنگی همچون گرگوار نشان می‌دهد که کنوانسیون تنها صحنهٔ جدال دو جناح نبود.',
    historicalNote:
      'قرارگیری او در بخش میانی و مستقل تالار در منابع رسمی ثبت شده است.',
    sourceType: 'historical',
  },
  {
    id: 'condorcet',
    nameFa: 'مارکی دو کندورسه',
    nameFr: 'Nicolas de Condorcet',
    shortLabel: 'کندورسه',
    faction: 'plain',
    certainty: 'documented',
    angleDeg: 103,
    tier: 3,
    roleTitle: 'نمایندهٔ دپارتمان اِن (Aisne)',
    seatingLocation: 'بخش میانی متمایل به سمت راست رئیس',
    portraitSource:
      'پرتره‌ها و مجسمه‌های انستیتو دو فرانس (Institut de France)، ورسای و موزه لوور. تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'ریاضی‌دان، فیلسوف عصر روشنگری و طراح اصلی برنامه‌های آموزش ملی و قانون‌گذاری حقوق مدنی.',
    roleInConvention:
      'تدوین طرح‌های اصلاحی آموزش همگانی و مشارکت در نگارش پیش‌نویس‌های قانون اساسی جمهوری.',
    hugoContext:
      'نمایندهٔ روح اندیشه و خردگرایی سدهٔ هجدهم در دل تنش‌های تند سیاسی تالار.',
    historicalNote:
      'از نظر فکری به ژیروندن‌ها نزدیک بود و در بسیاری از منابع در مرز دشت و جناح راست طبقه‌بندی می‌شود.',
    sourceType: 'historical',
  },
  {
    id: 'lakanal',
    nameFa: 'ژوزف لاکانال',
    nameFr: 'Joseph Lakanal',
    shortLabel: 'لاکانال',
    faction: 'plain',
    certainty: 'documented',
    angleDeg: 90,
    tier: 1,
    roleTitle: 'نمایندهٔ آریژ (Ariège)',
    seatingLocation: 'بخش مرکزی (دشت)',
    portraitSource:
      'مجموعه‌های تاریخی مرتبط با مجمع ملی فرانسه (Assemblée nationale). تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'پژوهشگر و نمایندهٔ فعال در حوزهٔ علوم، کتابخانه‌ها و پایه‌گذاری نهادهای آموزش عالی و عمومی جمهوری.',
    roleInConvention:
      'پیشبرد طرح‌های علمی و آموزشی در کمیتهٔ آموزش عمومی و همکاری با چهره‌های میانه‌رو تالار.',
    hugoContext:
      'در کنار بحث‌های داغ سیاسی، هوگو به نقش سازنده و نهادساز بخشی از نمایندگان بخش میانی اشاره می‌کند.',
    historicalNote:
      'حضور او در بخش میانی و فعالیت در کمیتهٔ آموزش عمومی مستند است.',
    sourceType: 'historical',
  },

  // Girondins (President's RIGHT -> angles 114..170 deg -> viewer's LEFT side)
  {
    id: 'vergniaud',
    nameFa: 'پیر ویکتورنین ورنیو',
    nameFr: 'Pierre Victurnien Vergniaud',
    shortLabel: 'ورنیو',
    faction: 'girondins',
    certainty: 'documented',
    angleDeg: 132,
    tier: 2,
    roleTitle: 'نمایندهٔ ژیروند (Gironde)',
    seatingLocation: 'سمت راست رئیس کنوانسیون (ژیروندن‌ها)',
    portrait: DEPUTY_PORTRAITS.vergniaud,
    portraitCropScale: 1.13,
    portraitSource:
      'بازسازی هنری بر پایهٔ حکاکی‌ها و پرتره‌های مستند دورهٔ انقلاب در موزه کارناواله و کتابخانه ملی فرانسه (BnF)، حدود ۱۷۹۲–۱۷۹۳.',
    portraitType: 'reconstruction',
    shortBio:
      'وکیل اهل بوردو و برجسته‌ترین خطیب جناح ژیروندن که به بلاغت کلاسیک، طنین صدای گرم و نطق‌های سنجیده‌اش شهرت داشت.',
    roleInConvention:
      'سخنگوی اصلی جناح راست در مناظرات سرنوشت‌ساز با کوهستان و مدافع چارچوب‌های قانونی در تریبون کنوانسیون.',
    hugoContext:
      'هوگو ورنیو را صدای ادبی و باوقار سمت راست تالار می‌داند که در برابر موج سنگین و طوفانی کوهستان ایستاده بود.',
    historicalNote:
      'جایگاه رهبری بلاغی جناح ژیروندن در سمت راست رئیس کنوانسیون برای ورنیو کاملاً مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'brissot',
    nameFa: 'ژاک پیر بریسو',
    nameFr: 'Jacques Pierre Brissot',
    shortLabel: 'بریسو',
    faction: 'girondins',
    certainty: 'documented',
    angleDeg: 146,
    tier: 3,
    roleTitle: 'نمایندهٔ اور-اِ-لوآر (Eure-et-Loir)',
    seatingLocation: 'ردیف‌های میانی-بالای سمت راست رئیس (ژیروندن‌ها)',
    portrait: DEPUTY_PORTRAITS.brissot,
    portraitCropScale: 1.13,
    portraitSource:
      'بازسازی هنری با الهام از پرترهٔ حکاکی‌شدهٔ فرانسوا بونویل در موزه کارناواله پاریس (Musée Carnavalet) و کتابخانه ملی فرانسه (BnF).',
    portraitType: 'reconstruction',
    shortBio:
      'نویسنده، روزنامه‌نگار و نظریه‌پرداز اصلی حلقهٔ ژیروندن‌ها که گاه در متون معاصر به نام او «بریسوتن‌ها» نیز خوانده می‌شدند.',
    roleInConvention:
      'جهت‌دهی به سیاست‌های دیپلماتیک و مطبوعاتی جناح راست و دفاع از دیدگاه‌های جمهوری‌خواهی میانه‌رو در مجلس.',
    hugoContext:
      'در تصویر هوگو از توازن جناح‌ها، حلقهٔ بریسو یکی از ستون‌های فکری اصلی سمت راست رئیس کنوانسیون را شکل می‌داد.',
    historicalNote:
      'وابستگی او به جناح ژیروندن و نفوذش در مباحثات آغازین جمهوری کاملاً تأیید شده است.',
    sourceType: 'historical',
  },
  {
    id: 'gensonne',
    nameFa: 'آرمان ژانسونه',
    nameFr: 'Armand Gensonné',
    shortLabel: 'ژانسونه',
    faction: 'girondins',
    certainty: 'documented',
    angleDeg: 122,
    tier: 3,
    roleTitle: 'نمایندهٔ ژیروند (Gironde)',
    seatingLocation: 'سمت راست رئیس کنوانسیون (ژیروندن‌ها)',
    portraitSource:
      'مجموعهٔ حکاکی‌های مرتبط با نمایندگان ژیروند در موزه کارناواله پاریس (Musée Carnavalet). تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'حقوق‌دان اهل بوردو و یکی از بنیان‌گذاران اصلی گروه ژیروندن که در کنار ورنیو و گاده از چهره‌های کلیدی این جناح بود.',
    roleInConvention:
      'مشارکت در طرح‌های قانونی، گزارش‌های دیپلماتیک و دفاع از مواضع قانونی‌گرایانه در برابر فشار کمون پاریس.',
    hugoContext:
      'بخشی از سه‌گانهٔ نمایندگان برجستهٔ شهر بوردو که وزن فکری جناح راست را تشکیل می‌دادند.',
    historicalNote:
      'نمایندگی از ژیروند و عضویت در سمت راست رئیس کنوانسیون کاملاً مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'guadet',
    nameFa: 'مارگریت-الی گاده',
    nameFr: 'Marguerite-Élie Guadet',
    shortLabel: 'گاده',
    faction: 'girondins',
    certainty: 'documented',
    angleDeg: 138,
    tier: 1,
    roleTitle: 'نمایندهٔ ژیروند (Gironde)',
    seatingLocation: 'ردیف‌های پایین سمت راست رئیس (ژیروندن‌ها)',
    portraitSource:
      'حکاکی‌های سدهٔ هجدهم در بخش چاپ و نقاشی کتابخانه ملی فرانسه (BnF Print Room). تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'سخنران تیززبان و پرحرارت جناح ژیروندن که بارها با نطق‌های تند خود به رویارویی مستقیم با جناح کوهستان رفت.',
    roleInConvention:
      'مناظرات کلامی پرالتهاب در تریبون و دفاع قاطع از جایگاه نمایندگان ایالات در کنوانسیون.',
    hugoContext:
      'هوگو از واکنش‌های تند و مناظرات نفس‌گیر نمایندگان ژیروند برای ترسیم کشاکش زندهٔ صحن کنوانسیون بهره می‌برد.',
    historicalNote:
      'موضع او در جناح ژیروندن و نمایندگی از دپارتمان ژیروند مستند است.',
    sourceType: 'historical',
  },
  {
    id: 'louvet',
    nameFa: 'ژان-بتیست لووه',
    nameFr: 'Jean-Baptiste Louvet de Couvray',
    shortLabel: 'لووه',
    faction: 'girondins',
    certainty: 'documented',
    angleDeg: 158,
    tier: 2,
    roleTitle: 'نمایندهٔ لوآره (Loiret)',
    seatingLocation: 'سمت راست رئیس کنوانسیون (ژیروندن‌ها)',
    portraitSource:
      'حکاکی‌های دورهٔ انقلاب در موزه‌های تاریخی پاریس. تصویر دیجیتال در دسترس نیست.',
    portraitType: 'unavailable',
    shortBio:
      'نویسنده، رمان‌نویس و نمایندهٔ نزدیک به جناح ژیروندن که به صراحت لهجه و نطق‌های بی‌پروایش علیه تمرکز قدرت شهره بود.',
    roleInConvention:
      'ایراد خطابهٔ مشهور علیه روبسپیر و مشارکت فعال در جدال‌های قلمی و پارلمانی میان جناح راست و چپ.',
    hugoContext:
      'نام او یادآور تلاقی ادبیات، روزنامه‌نگاری و کشمکش سیاسی تند در تالار کنوانسیون است.',
    historicalNote:
      'وابستگی سیاسی او به گروه ژیروندن در سال ۱۷۹۳ کاملاً تأیید شده است.',
    sourceType: 'historical',
  },

  // Uncertain / Disputed names note (explicitly honest, no fabricated portrait/facts)
  {
    id: 'uncertain-persian-note',
    nameFa: 'نام‌های نامشخص یا دگرگون‌شده در ترجمه',
    nameFr: 'Noms incertains (à vérifier)',
    shortLabel: 'نامشخص',
    faction: 'uncertain',
    certainty: 'uncertain',
    angleDeg: 90,
    tier: 4,
    roleTitle: 'یادداشت پژوهشی و امانت‌داری متن',
    seatingLocation: 'جایگاه و انتساب جناحی نیازمند بازبینی متن اصلی فرانسوی',
    portraitSource:
      'هویت و تصویر این مدخل قابل‌تأیید نیست؛ هیچ چهره‌ای بدون سند معتبر ساخته یا نسبت داده نشده است.',
    portraitType: 'unavailable',
    shortBio:
      'برای پرهیز از نسبت‌ دادن نادرست هویت، تصویر یا گرایش سیاسی، چهره‌هایی که نام آن‌ها در متن فارسی منبع دچار ابهام یا تحریف املایی است با برچسب «نامشخص» متمایز شده‌اند.',
    roleInConvention:
      'اطلاعات دقیق دربارهٔ نقش پارلمانی این افراد تا زمان تطبیق با نسخهٔ اصلی فرانسوی رمان در دسترس نیست.',
    hugoContext:
      'فهرست بلند نام نمایندگان در کتاب سوم رمان «نودوسه» در برخی ترجمه‌های قدیمی فارسی دارای آوانگاری‌های متفاوت یا ناخوانا است.',
    historicalNote:
      'انتساب قطعی نام، تصویر و جناح سیاسی تنها زمانی در این مجموعه ثبت شده است که با منابع معتبر آرشیوی هم‌خوانی داشته باشد.',
    sourceType: 'reconstruction',
  },
];

export const LOCATIONS: LocationEntry[] = [
  {
    id: 'manege',
    nameFa: 'تالار مانژ',
    nameFr: 'Salle du Manège',
    period: 'سپتامبر ۱۷۹۲ تا مه ۱۷۹۳',
    image: SCENE_IMAGES.manege,
    architectureSummary:
      'فضایی مستطیلی، باریک و کشیده با سقف طاق‌دار بشکه‌ای که پیش‌تر سالن اسب‌دوانی سرپوشیدهٔ سلطنتی بود. نیمکت‌ها به‌شکل بیضی‌های طولانی در برابر هم چیده شده و جایگاه‌های چوبی تماشاگران در امتداد دو دیوار بلند قرار داشتند.',
    historicalRole:
      'نخستین مقر رسمی کنوانسیون ملی پس از تأسیس در سپتامبر ۱۷۹۲. بسیاری از نشست‌های بنیادین آغازین جمهوری در همین فضای باریک و پرصدا برگزار شد، پیش از آنکه نیاز به فضای بزرگ‌تر انتقال به کاخ تویلری را ضروری سازد.',
    hugoVsHistory:
      'تمایز میان تالار مانژ و تالار ماشین‌ها در متن تاریخی بسیار مهم است: این دو ساختمان جداگانه بودند و نباید به‌عنوان یک اتاق واحد بازنمایی شوند. برخی ویژگی‌های بصری بازسازی جزئیات چوبی این صفحه بر پایهٔ حکاکی‌های دورهٔ انقلاب تکمیل شده‌اند.',
    sourceType: 'historical',
    hotspots: [
      {
        id: 'manege-tribune',
        titleFa: 'جایگاه رئیس و تریبون در دیوار طولی',
        titleFr: 'Bureau & Tribune du Manège',
        category: 'presidency',
        position: { x: 63, y: 50 },
        focusZoom: 2.2,
        summary:
          'برخلاف تالار ماشین‌ها، تریبون در تالار مانژ بر میانهٔ یکی از دو دیوار بلند قرار داشت تا با محور کشیدهٔ نیمکت‌ها هماهنگ شود.',
        role: 'هدایت نشست‌ها در فضایی باریک که نزدیکی شدید جناح‌ها تنش کلامی را دوچندان می‌کرد.',
        hugoDescription: 'هوگو به‌روشنی تالار مانژ را نخستین منزلگاه کنوانسیون معرفی می‌کند.',
        historicalNote: 'محل دقیق نشست رئیس بر دیوار جنوبی تالار مانژ در نقشه‌های تاریخی ۱۷۹۲ ثبت شده است.',
        sourceType: 'historical',
        detailMotif: 'manege',
      },
      {
        id: 'manege-benches',
        titleFa: 'نیمکت‌های کشیده و بیضی‌شکل',
        titleFr: 'Bancs allongés',
        category: 'architecture',
        position: { x: 44, y: 72 },
        focusZoom: 2.0,
        summary: 'ردیف‌های موازی و کشیده که در تقابل روبه‌روی هم قرار می‌گرفتند، نه به‌شکل نیم‌دایرهٔ کامل.',
        role: 'محدودیت هندسهٔ تالار باعث می‌شد نشستن جناح‌ها با انحنای کم‌تری نسبت به تالار تویلری دیده شود.',
        hugoDescription: 'گذار از این فضا به تالار ماشین‌ها در روایت هوگو نقطهٔ عطف معماری کنوانسیون است.',
        historicalNote: 'مستند بر حکاکی‌های مجموعهٔ Tableaux historiques de la Révolution française.',
        sourceType: 'historical',
        detailMotif: 'benches',
      },
      {
        id: 'manege-galleries',
        titleFa: 'جایگاه‌های چوبی تماشاگران',
        titleFr: 'Tribunes en bois',
        category: 'gallery',
        position: { x: 16, y: 49 },
        focusZoom: 2.15,
        summary: 'سکوهای چوبی مرتفع در دو سوی تالار برای حضور مستقیم شهروندان.',
        role: 'نزدیکی جایگاه‌ها به نیمکت‌ها موجب می‌شد واکنش‌های مردم بی‌درنگ بر جریان نطق اثر بگذارد.',
        hugoDescription: 'حضور مستمر مردم در جایگاه‌ها پیوند دائمی خیابان و مجلس را رقم می‌زد.',
        historicalNote: 'ساختار چوبی موقت درون ساختمان اسب‌دوانی سلطنتی بارها برای افزایش گنجایش تقویت شد.',
        sourceType: 'reconstruction',
        detailMotif: 'galleries',
      },
    ],
  },
  {
    id: 'tuileries',
    nameFa: 'تالار ماشین‌ها در کاخ تویلری',
    nameFr: 'Salle des Machines, Palais des Tuileries',
    period: 'از مه ۱۷۹۳ تا پایان دورهٔ کنوانسیون',
    image: SCENE_IMAGES.tuileries,
    architectureSummary:
      'بال بزرگ شمالی کاخ سلطنتی تویلری که در سدهٔ هفدهم برای نمایش‌های عظیم تئاتری ساخته شده بود و در سال ۱۷۹۳ توسط معمار ژاک-پیر ژیزور برای نشست‌های کنوانسیون ملی بازسازی شد.',
    historicalRole:
      'مقر اصلی کنوانسیون در دوره‌ای که ویکتور هوگو در کتاب سوم «نودوسه» آن را به تصویر می‌کشد. کوشک‌ها و بال‌های مجاور آن محل استقرار کمیته‌های کلیدی حکومت انقلابی بودند.',
    hugoVsHistory:
      'هوگو شکوه و ابعاد کاخ تویلری و تالار ماشین‌ها را با بیانی حماسی و ادبی توصیف می‌کند؛ نمای بیرونی اینجا بازسازی تاریخی نمای غربی-حیاطی کاخ در سال ۱۷۹۳ پیش از تخریب آن در سدهٔ نوزدهم است.',
    sourceType: 'historical',
    hotspots: [
      {
        id: 'tuileries-horloge',
        titleFa: 'کوشک ساعت (پاویون مرکزی)',
        titleFr: "Pavillon de l'Horloge",
        category: 'location',
        position: { x: 53, y: 32 },
        focusZoom: 2.1,
        summary: 'کوشک گنبددار مرکزی کاخ تویلری که محور اصلی تقارن مجموعه را شکل می‌داد.',
        role: 'نشانهٔ جغرافیایی پیوند دو بال شمالی و جنوبی کاخ و نماد تسلط بر حیاط کاروسل و باغ تویلری.',
        hugoDescription: 'هوگو کوشک‌ها و سازه‌های پیرامونی کاخ را به‌عنوان اجزای زندهٔ فضای سیاسی کنوانسیون نام می‌برد.',
        historicalNote: 'این کوشک تا زمان آتش‌سوزی کاخ در ۱۸۷۱ مرکز معماری تویلری به‌شمار می‌رفت.',
        sourceType: 'historical',
        detailMotif: 'tuileries',
      },
      {
        id: 'tuileries-north-wing',
        titleFa: 'بال شمالی — محل تالار ماشین‌ها',
        titleFr: 'Aile Nord — Salle des Machines',
        category: 'location',
        position: { x: 27, y: 46 },
        focusZoom: 2.1,
        summary: 'بخشی از کاخ که تالار اصلی کنوانسیون ملی در دل آن بازآرایی و ساخته شد.',
        role: 'میزبان نوزده ردیف نیمکت نیم‌دایره، تریبون خطابه و جایگاه‌های بزرگ عمومی.',
        hugoDescription: 'این همان فضایی است که هوگو جزئیات درونی آن را در کتاب سوم می‌شکافد.',
        historicalNote: 'انتقال رسمی از تالار مانژ به تالار ماشین‌ها در ۱۰ مه ۱۷۹۳ صورت گرفت.',
        sourceType: 'historical',
        detailMotif: 'tuileries',
      },
      {
        id: 'tuileries-south-wing',
        titleFa: 'بال جنوبی و اتاق‌های کمیته‌ها',
        titleFr: 'Aile Sud & Comités',
        category: 'space',
        position: { x: 74, y: 44 },
        focusZoom: 2.1,
        summary: 'مجموعه اتاق‌ها، دفاتر و دالان‌هایی که کار اجرایی و بررسی گزارش‌ها در آن‌ها جریان داشت.',
        role: 'محل کار کمیته‌های مختلف جمهوری و ارتباط مستقیم با تصمیم‌های صحن اصلی.',
        hugoDescription: 'کوشک‌ها و اتاق‌های اطراف در توصیف هوگو همچون شریان‌های پنهان تالار اصلی عمل می‌کنند.',
        historicalNote: 'بخش مهمی از نهادهای اجرایی در این بال و پاویون فلور مستقر بودند.',
        sourceType: 'historical',
        detailMotif: 'committee',
      },
    ],
  },
];

export const SUMMIT_HOTSPOTS: HistoricalHotspot[] = [
  {
    id: 'summit-peak',
    titleFa: 'قلهٔ تاریخ — کنوانسیون ملی',
    titleFr: 'Le Sommet de l’Histoire',
    category: 'metaphor',
    position: { x: 58, y: 18 },
    focusZoom: 2.1,
    summary:
      'استعارهٔ بنیادین ویکتور هوگو در آغاز کتاب سوم: کنوانسیون ملی همچون بلندترین قله در چشم‌انداز تاریخ مدرن.',
    role:
      'پیش از آنکه خواننده پا به درون تالار چوبی و سنگی بگذارد، هوگو از او می‌خواهد عظمت تاریخی و فلسفی این مقطع را از دور بنگرد.',
    hugoDescription:
      'هوگو از کنوانسیون به مثابهٔ کوهی بلند یاد می‌کند که برای دیدن قامت کامل آن باید از دامنه‌ها فاصله گرفت و از پسِ ابرها به آن نگریست.',
    historicalNote:
      'این صحنه تماماً بر پایهٔ استعارهٔ ادبی و فلسفی ویکتور هوگو شکل گرفته و بازنمود یک مکان جغرافیایی واقعی نیست.',
    sourceType: 'hugo',
    detailMotif: 'summit',
  },
  {
    id: 'summit-slope',
    titleFa: 'شیب تند و ستیغ‌های برخورد اندیشه‌ها',
    titleFr: 'Les Versants & Arêtes',
    category: 'metaphor',
    position: { x: 53, y: 46 },
    focusZoom: 2.0,
    summary:
      'نمایندهٔ منازعات سخت، قوانین بنیادین و تصادم اراده‌های متضادی که فضای درونی کنوانسیون را شکل دادند.',
    role:
      'پیوند میان فضای نمادین کوهستان و ساختار واقعی نیمکت‌های پلکانی «کوهستان» (مونتان‌یارها) در تالار.',
    hugoDescription:
      'در نثر هوگو، کنوانسیون هم‌زمان تندیس‌وار و پُرخطر است؛ مانند قله‌ای که میان دو درهٔ تاریک و روشن سر برآورده.',
    historicalNote:
      'تصویرسازی کوهستان در اینجا از سنت حکاکی‌های رمانتیک اواخر سدهٔ هجدهم الهام گرفته است.',
    sourceType: 'reconstruction',
    detailMotif: 'summit',
  },
  {
    id: 'summit-clouds',
    titleFa: 'ابرها و غبار زمانه',
    titleFr: 'Nuages de la Tourmente',
    category: 'metaphor',
    position: { x: 28, y: 76 },
    focusZoom: 1.9,
    summary:
      'ابرهای انبوهی که پیرامون دامنه‌های کوه می‌چرخند و ابهام، دود و آشوب سیاسی سال ۱۷۹۳ را بازتاب می‌دهند.',
    role:
      'یادآوری اینکه داوری دربارهٔ این لحظهٔ تاریخی از درون غبار و فاصلهٔ نزدیک دشوار است.',
    hugoDescription:
      'هوگو فاصلهٔ زمانی را شرط دیدن خطوط روشن و تاریک این قلهٔ تاریخی می‌داند.',
    historicalNote: 'برداشتی هنری و ادبی بر اساس تصویرسازی کتاب سوم رمان «نودوسه».',
    sourceType: 'hugo',
    detailMotif: 'summit',
  },
  {
    id: 'summit-horizon',
    titleFa: 'رشته‌کوه‌های دوردست',
    titleFr: 'Chaînes lointaines',
    category: 'metaphor',
    position: { x: 82, y: 46 },
    focusZoom: 1.9,
    summary:
      'افق پهناور تاریخ که پیوند دوران‌های گذشته و آینده را در برابر این قلهٔ مرکزی نشان می‌دهد.',
    role:
      'ایجاد حس مقیاس و عمق تاریخی پیش از ورود به جزئیات معماری و نمایندگان.',
    hugoDescription:
      'هوگو رویدادهای انقلاب را در تداوم حرکت بزرگ بشریت جای می‌دهد، نه به‌عنوان حادثه‌ای بی‌ریشه و جداافتاده.',
    historicalNote: 'تفسیر ادبی و هنری؛ فاقد ادعای جغرافیایی.',
    sourceType: 'reconstruction',
    detailMotif: 'summit',
  },
];
