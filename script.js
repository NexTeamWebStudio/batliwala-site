/* =========================================================
   Batliwala & Co. — Interactive Scripts + Multi-Language
   Supports EN, AR (RTL), RU, AZ, TR, HI
   ========================================================= */

const TRANSLATIONS = {
  en: {
    brandTag: 'Bombay Irani Café & Bar',
    navStory: 'Our Story',
    navDabba: 'Lunch Dabba',
    navMenu: 'Menu Book',
    navGallery: 'Memories',
    navVisit: 'Visit',
    btnBook: 'Book a Table',
    heroBadge: 'BOMBAY IRANI CAFÉ & BAR • BUSINESS BAY, DUBAI',
    heroTitle: 'Arre Dikra, Come Hungry.',
    heroSub: 'A nostalgic love letter to Bombay’s iconic Irani cafés & Parsi heritage — warm chai, vintage gramophones, emerald tiles, and hearty plates inside DoubleTree by Hilton, Bay Square.',
    heroCtaMenu: 'Open the Menu Book',
    heroCtaReserve: 'Reserve on WhatsApp',
    hoursWeekday: 'Mon–Thu: 11 AM – 2 AM',
    hoursWeekend: 'Fri–Sun: 10 AM – 2 AM',
    locationShort: 'Bay Square • First Floor',
    scrollLabel: 'Scroll',
    dabbaDays: 'Monday to Thursday • 12 pm to 4 pm',
    dabbaLoc: 'DoubleTree by Hilton, Business Bay',
    dabbaCaption: '“Tardeo for Sardar Pav Bhaji, Dongri for Kheema Pao and Farcha, or Churchgate for Salli Boti — all packed into one nostalgic Bombay lunch ritual.”',
    dabbaBtn: 'Book Your Dabba Table',
    storyPhotoCaption: 'Warm emerald tiles & vintage brass • Business Bay',
    storyEyebrow: 'The Irani Café Heritage',
    storyTitle: 'Where Old Bombay Meets Dubai Nights',
    storyLead: 'Marble-topped tables, emerald-tiled walls, antique radios, and generous Parsi hospitality crafted for unhurried conversations.',
    storyBody: 'From morning Bun Maska & Irani Chai and weekday Farood’s Lunch Dabba to lively evening plates and handcrafted cocktails, Batliwala & Co. celebrates Mumbai’s legendary café spirit right inside Bay Square.',
    hl1: 'Open Daily (10 AM Fri–Sun)',
    hl2: 'Heirloom Recipes & Street Plates',
    hl3: 'DoubleTree by Hilton, Bay Square',
    menuEyebrow: 'Interactive House Ledger',
    menuTitle: 'The Batliwala Menu Book',
    menuDesc: 'Tap the official red bottle-cap menu cover below to flip it open — the camera glides right inside to explore our signature dishes, chai, and Dabba Lunch.',
    coverCta: 'Click to Open Menu',
    closeCover: 'Close Cover',
    tabIrani: 'Irani Classics',
    tabStreet: 'Street & Chaat',
    tabMains: 'Parsi Mains',
    tabDabba: 'Dabba & Sweets',
    menuNote: '* Sample highlight prices reflect verified items; ask our team for the full daily bar & seasonal specials.',
    btnBookWa: 'Book via WhatsApp',
    toggleBook: 'Open / Close Menu Book',
    galleryEyebrow: 'From Our Table to Yours',
    galleryTitle: 'Captured at',
    galleryDesc: 'Glimpses of our interiors, nostalgic plates, and lively gatherings shared across Dubai. Tap any photo to view it up close.',
    cap1: 'Evening pours & colorful plates',
    cap2: 'Chaat & classic Bombay beats',
    cap3: 'Cinema snack corner vibes',
    cap4: 'Checkered floors & long tables',
    igBtn: 'Follow @batliwaladxb on Instagram',
    visitEyebrow: 'Find Us in Business Bay',
    visitTitle: 'Come Hungry. Leave Nostalgic.',
    lblLocation: 'Location',
    valLocation: 'First Floor, DoubleTree by Hilton Dubai – Business Bay, Bay Square, Dubai',
    lblHours: 'Opening Hours',
    valHours: 'Mon–Thu: 11:00 AM – 2:00 AM  |  Fri–Sun: 10:00 AM – 2:00 AM',
    lblWhatsapp: 'Reservations & WhatsApp',
    btnReserve: 'Reserve a Table',
    footerSub: 'Bombay Irani Café & Bar • Business Bay, Dubai',
    creditPrefix: 'Interactive Demo Concept crafted by',
    fabBook: 'Book',
    modalEyebrow: 'One-Tap Reservation',
    modalTitle: 'Book a Table on WhatsApp',
    modalDesc: 'Choose your details below and we’ll open WhatsApp with your reservation message ready to send.',
    lblName: 'Your Name',
    lblGuests: 'Guests',
    lblDate: 'Preferred Date',
    lblTime: 'Time & Note',
    btnSendWa: 'Send Reservation on WhatsApp'
  },
  ar: {
    brandTag: 'مقهى وبار إيراني من بومباي',
    navStory: 'قصتنا',
    navDabba: 'غداء دابا',
    navMenu: 'كتاب القائمة',
    navGallery: 'ذكريات',
    navVisit: 'زيارتنا',
    btnBook: 'احجز طاولة',
    heroBadge: 'مقهى وبار بومباي الإيراني • الخليج التجاري، دبي',
    heroTitle: 'أهلاً بك، تعال جائعاً.',
    heroSub: 'رسالة حب حنينية لمقاهي بومباي الإيرانية وتراث البارسي — شاي دافئ وجرامافون عتيق وبلاط زمردي وأطباق شهية في دبل تري باي هيلتون، باي سكوير.',
    heroCtaMenu: 'افتح كتاب القائمة',
    heroCtaReserve: 'احجز عبر واتساب',
    hoursWeekday: 'الإثنين–الخميس: 11 ص – 2 ص',
    hoursWeekend: 'الجمعة–الأحد: 10 ص – 2 ص',
    locationShort: 'باي سكوير • الطابق الأول',
    scrollLabel: 'مرر للأسفل',
    dabbaDays: 'الإثنين إلى الخميس • 12 ظهراً حتى 4 عصراً',
    dabbaLoc: 'دبل تري باي هيلتون، الخليج التجاري',
    dabbaCaption: 'سردار باف باجي، خيمة باو، تشيكن فارتشا، وسالي بوتي — كل نكهات بومباي في غداء دابا واحد.',
    dabbaBtn: 'احجز طاولة الغداء',
    storyPhotoCaption: 'بلاط زمردي ولمسات نحاسية • الخليج التجاري',
    storyEyebrow: 'تراث المقهى الإيراني',
    storyTitle: 'حيث تلتقي بومباي القديمة بليالي دبي',
    storyLead: 'طاولات رخامية وجدران زمردية وراديوهات عتيقة وضيافة بارسي دافئة لجلسات لا تُنسى.',
    storyBody: 'من بان ماسكا والشاي الإيراني صباحاً إلى غداء فارود دابا والأمسيات المميزة، يحتفي باتليوالا آند كو بروح مقاهي مومباي الأصيلة.',
    hl1: 'مفتوح يومياً (10 ص عطلة نهاية الأسبوع)',
    hl2: 'وصفات تقليدية وأطباق شوارع بومباي',
    hl3: 'دبل تري باي هيلتون، باي سكوير',
    menuEyebrow: 'دفتر القائمة التفاعلي',
    menuTitle: 'كتاب قائمة باتليوالا',
    menuDesc: 'اضغط على الغلاف الأحمر لفتح القائمة — ستقترب الكاميرا للداخل لاستعراض الأطباق والشاي وغداء دابا.',
    coverCta: 'اضغط لفتح القائمة',
    closeCover: 'أغلق الغلاف',
    tabIrani: 'كلاسيكيات إيرانية',
    tabStreet: 'أطباق الشارع',
    tabMains: 'أطباق رئيسية',
    tabDabba: 'دابا وحلويات',
    menuNote: '* الأسعار التوضيحية تعكس بعض الأصناف الموثقة؛ اسأل فريقنا عن القائمة الكاملة.',
    btnBookWa: 'احجز عبر واتساب',
    toggleBook: 'افتح / أغلق الكتاب',
    galleryEyebrow: 'من طاولتنا إلى طاولتك',
    galleryTitle: 'لحظات من',
    galleryDesc: 'لقطات من ديكورنا وأطباقنا وتجمعاتنا في دبي. اضغط على أي صورة للتكبير.',
    cap1: 'مشروبات وأطباق مسائية مميزة',
    cap2: 'تشات وإيقاعات بومباي الكلاسيكية',
    cap3: 'أجواء ركن السينما والوجبات',
    cap4: 'أرضيات مربعة وطاولات دافئة',
    igBtn: 'تابع @batliwaladxb على إنستغرام',
    visitEyebrow: 'زورونا في الخليج التجاري',
    visitTitle: 'تعال جائعاً وغادر بحنين.',
    lblLocation: 'الموقع',
    valLocation: 'الطابق الأول، دبل تري باي هيلتون دبي – الخليج التجاري، باي سكوير',
    lblHours: 'ساعات العمل',
    valHours: 'الإثنين–الخميس: 11:00 ص – 2:00 ص | الجمعة–الأحد: 10:00 ص – 2:00 ص',
    lblWhatsapp: 'الحجز والواتساب',
    btnReserve: 'احجز طاولة',
    footerSub: 'مقهى وبار إيراني من بومباي • الخليج التجاري، دبي',
    creditPrefix: 'عرض تفاعلي من تصميم',
    fabBook: 'احجز',
    modalEyebrow: 'حجز بنقرة واحدة',
    modalTitle: 'احجز طاولة عبر واتساب',
    modalDesc: 'اختر التفاصيل وسيتم فتح واتساب مع رسالة الحجز جاهزة للإرسال.',
    lblName: 'الاسم',
    lblGuests: 'عدد الضيوف',
    lblDate: 'التاريخ',
    lblTime: 'الوقت وملاحظة',
    btnSendWa: 'إرسال الحجز عبر واتساب'
  },
  ru: {
    brandTag: 'Бомбейское иранское кафе и бар',
    navStory: 'О нас',
    navDabba: 'Lunch Dabba',
    navMenu: 'Меню-книга',
    navGallery: 'Фото',
    navVisit: 'Визит',
    btnBook: 'Забронировать',
    heroBadge: 'ИРАНСКОЕ КАФЕ БОМБЕЯ • BUSINESS BAY, ДУБАЙ',
    heroTitle: 'Приходите голодными.',
    heroSub: 'Ностальгический уголок старого Бомбея в Дубае — ароматный чай, винтажные граммофоны, изумрудная плитка и любимые парсийские блюда в DoubleTree by Hilton, Bay Square.',
    heroCtaMenu: 'Открыть меню-книгу',
    heroCtaReserve: 'Бронь в WhatsApp',
    hoursWeekday: 'Пн–Чт: 11:00 – 02:00',
    hoursWeekend: 'Пт–Вс: 10:00 – 02:00',
    locationShort: 'Bay Square • 1-й этаж',
    scrollLabel: 'Вниз',
    dabbaDays: 'Понедельник – Четверг • 12:00 – 16:00',
    dabbaLoc: 'DoubleTree by Hilton, Business Bay',
    dabbaCaption: '«Sardar Pav Bhaji, Kheema Pao, Chicken Farcha и Salli Boti — всё тепло обеда старого Бомбея в одном ритуале.»',
    dabbaBtn: 'Забронировать Dabba Lunch',
    storyPhotoCaption: 'Изумрудная плитка и латунь • Business Bay',
    storyEyebrow: 'Наследие иранских кафе',
    storyTitle: 'Где старый Бомбей встречает ночи Дубая',
    storyLead: 'Мраморные столики, винтажные радиоприемники и искреннее парсийское гостеприимство.',
    storyBody: 'От утреннего Bun Maska с чаем и обедов Farood’s Lunch Dabba до ярких вечеров с коктейлями в самом сердце Bay Square.',
    hl1: 'Ежедневно (Пт–Вс с 10:00)',
    hl2: 'Традиционные рецепты и стритфуд',
    hl3: 'DoubleTree by Hilton, Bay Square',
    menuEyebrow: 'Интерактивное меню',
    menuTitle: 'Книга меню Batliwala',
    menuDesc: 'Нажмите на красную обложку, чтобы открыть книгу — камера плавно приблизится к блюдам и напиткам.',
    coverCta: 'Открыть меню',
    closeCover: 'Закрыть обложку',
    tabIrani: 'Классика',
    tabStreet: 'Стритфуд',
    tabMains: 'Основные блюда',
    tabDabba: 'Dabba и десерты',
    menuNote: '* Показаны избранные позиции; уточняйте полное сезонное и барное меню у команды.',
    btnBookWa: 'Бронь в WhatsApp',
    toggleBook: 'Открыть / Закрыть книгу',
    galleryEyebrow: 'Из нашего зала',
    galleryTitle: 'Моменты в',
    galleryDesc: 'Интерьер, блюда и атмосфера наших вечеров. Нажмите на любое фото для увеличения.',
    cap1: 'Вечерние коктейли и блюда',
    cap2: 'Чаат и ретро-ритмы Бомбея',
    cap3: 'Атмосфера уличных тележек',
    cap4: 'Клетчатый пол и уютные столы',
    igBtn: 'Подписаться на @batliwaladxb',
    visitEyebrow: 'Ждём вас в Business Bay',
    visitTitle: 'Приходите голодными. Уходите с теплом.',
    lblLocation: 'Адрес',
    valLocation: '1-й этаж, DoubleTree by Hilton Dubai – Business Bay, Bay Square',
    lblHours: 'Часы работы',
    valHours: 'Пн–Чт: 11:00 – 02:00  |  Пт–Вс: 10:00 – 02:00',
    lblWhatsapp: 'Бронь и WhatsApp',
    btnReserve: 'Забронировать стол',
    footerSub: 'Бомбейское иранское кафе и бар • Business Bay, Дубай',
    creditPrefix: 'Интерактивный демо-концепт:',
    fabBook: 'Бронь',
    modalEyebrow: 'Бронь в один клик',
    modalTitle: 'Бронирование в WhatsApp',
    modalDesc: 'Укажите данные, и мы откроем WhatsApp с готовым сообщением.',
    lblName: 'Ваше имя',
    lblGuests: 'Гости',
    lblDate: 'Дата',
    lblTime: 'Время и пожелания',
    btnSendWa: 'Отправить в WhatsApp'
  },
  az: {
    brandTag: 'Bombay İran Kafe & Bar',
    navStory: 'Hekayəmiz',
    navDabba: 'Lunch Dabba',
    navMenu: 'Menyu Kitabı',
    navGallery: 'Xatirələr',
    navVisit: 'Ünvan',
    btnBook: 'Masa rezerv et',
    heroBadge: 'BOMBAY İRAN KAFE & BAR • BUSINESS BAY, DUBAY',
    heroTitle: 'Arre Dikra, ac gəl.',
    heroSub: 'Köhnə Bombayın nostalji İran kafeləri və Parsi mətbəxi — isti çay, vintaj qrammofon, zümrüdü kaşılar və doyurucu dadlar DoubleTree by Hilton, Bay Square-də.',
    heroCtaMenu: 'Menyu kitabını aç',
    heroCtaReserve: 'WhatsApp-da rezerv et',
    hoursWeekday: 'B.e–C.a: 11:00 – 02:00',
    hoursWeekend: 'Cümə–Bazar: 10:00 – 02:00',
    locationShort: 'Bay Square • 1-ci mərtəbə',
    scrollLabel: 'Aşağı',
    dabbaDays: 'Bazar ertəsi – Cümə axşamı • 12:00 – 16:00',
    dabbaLoc: 'DoubleTree by Hilton, Business Bay',
    dabbaCaption: '“Sardar Pav Bhaji, Kheema Pao, Chicken Farcha və Salli Boti — hamısı bir nostalji Bombay nahar ritmında.”',
    dabbaBtn: 'Dabba masasını rezerv et',
    storyPhotoCaption: 'Zümrüdü kaşılar və vintaj latun • Business Bay',
    storyEyebrow: 'İran Kafe İrsi',
    storyTitle: 'Köhnə Bombayla Dubay gecələrinin görüşü',
    storyLead: 'Mərmər masalar, köhnə radiolar və uzun söhbətlər üçün yaradılmış səmimi Parsi qonaqpərvərliyi.',
    storyBody: 'Səhər Bun Maska və İran çayından başlayaraq həftəiçi Farood’s Lunch Dabba və axşam kokteyllərinə qədər əsl Mumbay kafe ruhu.',
    hl1: 'Hər gün açıq (Cümə–Bazar 10:00)',
    hl2: 'Ənənəvi reseptlər və küçə dadları',
    hl3: 'DoubleTree by Hilton, Bay Square',
    menuEyebrow: 'İnteraktiv Menyu Dəftəri',
    menuTitle: 'Batliwala Menyu Kitabı',
    menuDesc: 'Qırmızı qapağa klikləyib kitabı aç — kamera içinə yaxınlaşıb yeməklərimizi, çayları və Dabba Lunch-u göstərəcək.',
    coverCta: 'Menyunu açmaq üçün kliklə',
    closeCover: 'Qapağı bağla',
    tabIrani: 'İran Klassikləri',
    tabStreet: 'Küçə & Chaat',
    tabMains: 'Parsi Yeməkləri',
    tabDabba: 'Dabba & Şirniyyat',
    menuNote: '* Nümunə qiymətlər təsdiqlənmiş mövqeləri göstərir; tam gündəlik bar menyusu üçün komandamıza müraciət edin.',
    btnBookWa: 'WhatsApp-da rezerv',
    toggleBook: 'Kitabı aç / bağla',
    galleryEyebrow: 'Masamızdan Sizin Masaya',
    galleryTitle: 'Xatirələr:',
    galleryDesc: 'İnteryerimiz, nostalji təamlar və Dubaydakı axşamlarımızdan görüntülər. Böyütmək üçün fotoya toxun.',
    cap1: 'Axşam içkiləri və rəngli təamlar',
    cap2: 'Chaat və 90-lar Bombay ritmləri',
    cap3: 'Kino və küçə arabaları ab-havası',
    cap4: 'Şahmat döşəmə və uzun masalar',
    igBtn: '@batliwaladxb Instagram-da izlə',
    visitEyebrow: 'Business Bay-də bizi tap',
    visitTitle: 'Ac gəl. Nostalji hissi ilə get.',
    lblLocation: 'Ünvan',
    valLocation: '1-ci mərtəbə, DoubleTree by Hilton Dubai – Business Bay, Bay Square',
    lblHours: 'İş saatları',
    valHours: 'B.e–C.a: 11:00 – 02:00  |  Cümə–Bazar: 10:00 – 02:00',
    lblWhatsapp: 'Rezervasiya və WhatsApp',
    btnReserve: 'Masa rezerv et',
    footerSub: 'Bombay İran Kafe & Bar • Business Bay, Dubay',
    creditPrefix: 'İnteraktiv demo konsept:',
    fabBook: 'Rezerv',
    modalEyebrow: 'Bir toxunuşla rezerv',
    modalTitle: 'WhatsApp-da masa rezerv et',
    modalDesc: 'Məlumatları seçin, WhatsApp hazır rezerv mesajı ilə açılsın.',
    lblName: 'Adınız',
    lblGuests: 'Qonaq sayı',
    lblDate: 'Tarix',
    lblTime: 'Saat və qeyd',
    btnSendWa: 'WhatsApp ilə göndər'
  },
  tr: {
    brandTag: 'Bombay İran Kafe & Bar',
    navStory: 'Hikayemiz',
    navDabba: 'Lunch Dabba',
    navMenu: 'Menü Kitabı',
    navGallery: 'Anılar',
    navVisit: 'Ziyaret',
    btnBook: 'Masa Ayırt',
    heroBadge: 'BOMBAY İRAN KAFE & BAR • BUSINESS BAY, DUBAİ',
    heroTitle: 'Arre Dikra, aç gel.',
    heroSub: 'Eski Bombay’ın nostaljik İran kafeleri ve Parsi mirası — sıcak çay, antika gramofonlar, zümrüt çiniler ve leziz tabaklar DoubleTree by Hilton, Bay Square’de.',
    heroCtaMenu: 'Menü Kitabını Aç',
    heroCtaReserve: 'WhatsApp’ta Ayırt',
    hoursWeekday: 'Pzt–Per: 11:00 – 02:00',
    hoursWeekend: 'Cum–Paz: 10:00 – 02:00',
    locationShort: 'Bay Square • 1. Kat',
    scrollLabel: 'Kaydır',
    dabbaDays: 'Pazartesi – Perşembe • 12:00 – 16:00',
    dabbaLoc: 'DoubleTree by Hilton, Business Bay',
    dabbaCaption: '“Sardar Pav Bhaji, Kheema Pao, Chicken Farcha ve Salli Boti — tek bir nostaljik Bombay öğle ritüelinde.”',
    dabbaBtn: 'Dabba Masanı Ayırt',
    storyPhotoCaption: 'Zümrüt çiniler & vintage pirinç • Business Bay',
    storyEyebrow: 'İran Kafe Mirası',
    storyTitle: 'Eski Bombay’ın Dubai Geceleriyle Buluşması',
    storyLead: 'Mermer masalar, antika radyolar ve uzun sohbetler için sıcak Parsi misafirperverliği.',
    storyBody: 'Sabah Bun Maska ve çaydan hafta içi Farood’s Lunch Dabba’ya ve akşam kokteyllerine uzanan gerçek Mumbai kafe ruhu.',
    hl1: 'Her Gün Açık (Cum–Paz 10:00)',
    hl2: 'Geleneksel Tarifler & Sokak Lezzetleri',
    hl3: 'DoubleTree by Hilton, Bay Square',
    menuEyebrow: 'İnteraktif Menü Defteri',
    menuTitle: 'Batliwala Menü Kitabı',
    menuDesc: 'Kırmızı kapağa dokunarak kitabı açın — kamera içine süzülerek tabaklarımızı, çayları ve Dabba Lunch’ı gösterir.',
    coverCta: 'Menüyü Açmak İçin Tıkla',
    closeCover: 'Kapağı Kapat',
    tabIrani: 'İran Klasikleri',
    tabStreet: 'Sokak & Chaat',
    tabMains: 'Parsi Ana Yemek',
    tabDabba: 'Dabba & Tatlı',
    menuNote: '* Örnek fiyatlar doğrulanmış ürünleri yansıtır; tam bar ve sezonluk menü için ekibimize danışın.',
    btnBookWa: 'WhatsApp’ta Ayırt',
    toggleBook: 'Kitabı Aç / Kapat',
    galleryEyebrow: 'Masamızdan Sizin Masaya',
    galleryTitle: 'Kareler:',
    galleryDesc: 'Mekanımızdan, tabaklarımızdan ve Dubai akşamlarımızdan anlar. Büyütmek için fotoğrafa dokunun.',
    cap1: 'Akşam kokteylleri & renkli tabaklar',
    cap2: 'Chaat & klasik Bombay ritimleri',
    cap3: 'Sinema & sokak arabaları ruhu',
    cap4: 'Damalı zemin & uzun masalar',
    igBtn: '@batliwaladxb Instagram’da Takip Et',
    visitEyebrow: 'Business Bay’de Bizi Bulun',
    visitTitle: 'Aç Gel. Nostaljiyle Ayrıl.',
    lblLocation: 'Adres',
    valLocation: '1. Kat, DoubleTree by Hilton Dubai – Business Bay, Bay Square',
    lblHours: 'Çalışma Saatleri',
    valHours: 'Pzt–Per: 11:00 – 02:00  |  Cum–Paz: 10:00 – 02:00',
    lblWhatsapp: 'Rezervasyon & WhatsApp',
    btnReserve: 'Masa Ayırt',
    footerSub: 'Bombay İran Kafe & Bar • Business Bay, Dubai',
    creditPrefix: 'İnteraktif demo konsept:',
    fabBook: 'Ayırt',
    modalEyebrow: 'Tek Dokunuşla Rezervasyon',
    modalTitle: 'WhatsApp’ta Masa Ayırt',
    modalDesc: 'Bilgilerinizi seçin, WhatsApp hazır rezervasyon mesajınızla açılsın.',
    lblName: 'Adınız',
    lblGuests: 'Misafir',
    lblDate: 'Tarih',
    lblTime: 'Saat & Not',
    btnSendWa: 'WhatsApp ile Gönder'
  },
  hi: {
    brandTag: 'बॉम्बे ईरानी कैफ़े और बार',
    navStory: 'हमारी कहानी',
    navDabba: 'लंच डब्बा',
    navMenu: 'मेनू बुक',
    navGallery: 'यादें',
    navVisit: 'पता',
    btnBook: 'टेबल बुक करें',
    heroBadge: 'बॉम्बे ईरानी कैफ़े और बार • बिज़नेस बे, दुबई',
    heroTitle: 'अरे दिकरा, भूखे आना।',
    heroSub: 'पुराने बॉम्बे के ईरानी कैफ़े और पारसी विरासत की यादें — गर्मागर्म चाय, विंटेज ग्रामोफोन और शानदार व्यंजन अब DoubleTree by Hilton, Bay Square में।',
    heroCtaMenu: 'मेनू बुक खोलें',
    heroCtaReserve: 'WhatsApp पर बुक करें',
    hoursWeekday: 'सोम–गुरु: सुबह 11 – रात 2',
    hoursWeekend: 'शुक्र–रवि: सुबह 10 – रात 2',
    locationShort: 'बे स्क्वायर • पहली मंज़िल',
    scrollLabel: 'नीचे',
    dabbaDays: 'सोमवार से गुरुवार • दोपहर 12 से 4 बजे',
    dabbaLoc: 'DoubleTree by Hilton, Business Bay',
    dabbaCaption: '“सरदार पाव भाजी, कीमा पाव, चिकन फरचा और सल्ली बोटी — सब कुछ एक यादगार बॉम्बे लंच डब्बा में।”',
    dabbaBtn: 'डब्बा टेबल बुक करें',
    storyPhotoCaption: 'विंटेज टाइल्स और पीतल की रोशनी • बिज़नेस बे',
    storyEyebrow: 'ईरानी कैफ़े की विरासत',
    storyTitle: 'जहाँ पुराना बॉम्बे दुबई की रातों से मिलता है',
    storyLead: 'मार्बल की मेज़ें, पुराने रेडियो और लंबी बातचीत के लिए दिल से पारसी मेहमाननवाज़ी।',
    storyBody: 'सुबह की बन मस्का और ईरानी चाय से लेकर वीकडे फ़ारूद लंच डब्बा और शाम के कॉकटेल तक — असली मुंबई कैफ़े का एहसास।',
    hl1: 'रोज़ाना खुला (वीकेंड सुबह 10)',
    hl2: 'पारसी रेसिपी और स्ट्रीट फ़ूड',
    hl3: 'DoubleTree by Hilton, Bay Square',
    menuEyebrow: 'इंटरैक्टिव मेनू बही',
    menuTitle: 'बटलीवाला मेनू बुक',
    menuDesc: 'लाल कवर पर टैप करें और मेनू खोलें — कैमरा अंदर ज़ूम होकर सभी व्यंजन और चाय दिखाएगा।',
    coverCta: 'मेनू खोलने के लिए क्लिक करें',
    closeCover: 'कवर बंद करें',
    tabIrani: 'ईरानी क्लासिक्स',
    tabStreet: 'स्ट्रीट और चाट',
    tabMains: 'पारसी मुख्य व्यंजन',
    tabDabba: 'डब्बा और मिठाई',
    menuNote: '* कुछ प्रमुख आइटम की कीमतें दर्शाई गई हैं; पूरे मेनू के लिए हमारी टीम से संपर्क करें।',
    btnBookWa: 'WhatsApp पर बुक करें',
    toggleBook: 'मेनू बुक खोलें / बंद करें',
    galleryEyebrow: 'हमारी मेज़ से आपके लिए',
    galleryTitle: 'झलकियाँ:',
    galleryDesc: 'हमारे इंटीरियर, व्यंजन और दुबई की शाम की तस्वीरें। बड़ा देखने के लिए टैप करें।',
    cap1: 'शाम के पेय और रंगीन व्यंजन',
    cap2: 'चाट और 90 के दशक की धुनें',
    cap3: 'सिनेमा स्नैक कॉर्नर वाइब्स',
    cap4: 'चेकर फ़्लोर और लंबी मेज़ें',
    igBtn: 'Instagram पर @batliwaladxb फ़ॉलो करें',
    visitEyebrow: 'बिज़नेस बे में मिलें',
    visitTitle: 'भूखे आइए। यादें लेकर जाइए।',
    lblLocation: 'पता',
    valLocation: 'पहली मंज़िल, DoubleTree by Hilton Dubai – Business Bay, Bay Square',
    lblHours: 'समय',
    valHours: 'सोम–गुरु: 11:00 AM – 2:00 AM  |  शुक्र–रवि: 10:00 AM – 2:00 AM',
    lblWhatsapp: 'बुकिंग और WhatsApp',
    btnReserve: 'टेबल बुक करें',
    footerSub: 'बॉम्बे ईरानी कैफ़े और बार • बिज़नेस बे, दुबई',
    creditPrefix: 'इंटरैक्टिव डेमो कॉन्सेप्ट:',
    fabBook: 'बुक',
    modalEyebrow: 'वन-टैप बुकिंग',
    modalTitle: 'WhatsApp पर टेबल बुक करें',
    modalDesc: 'अपनी जानकारी भरें और सीधे WhatsApp पर संदेश भेजें।',
    lblName: 'आपका नाम',
    lblGuests: 'मेहमान',
    lblDate: 'तारीख़',
    lblTime: 'समय और नोट',
    btnSendWa: 'WhatsApp पर भेजें'
  }
};

const MENU_DATA = {
  irani: {
    title: 'Irani Café Classics',
    subtitle: 'Served with vintage warmth & porcelain cups',
    items: [
      { name: 'Bun Maska & Irani Chai', price: 'House Classic', desc: 'Soft sweetened pav generously slathered with whipped butter, paired with slow-brewed milky spiced chai.', tag: 'Must Try' },
      { name: 'Kheema Pao', price: 'AED 55', desc: 'Signature slow-cooked spiced minced lamb served with butter-toasted Irani pao buns and fresh lime.', tag: 'Signature' },
      { name: 'Akuri on Toast', price: 'Morning Favorite', desc: 'Traditional Parsi creamy spiced scrambled eggs with fresh coriander, green chili, and crisp buttered toast.', tag: 'Classic' },
      { name: 'Special Irani Chai Pot', price: 'For the Table', desc: 'Rich, velvety saffron-and-cardamom tea brewed the classic Bombay Irani café way.', tag: 'Popular' }
    ]
  },
  street: {
    title: 'Street Food & Chaat',
    subtitle: 'Tardeo, Dongri & Churchgate favorites',
    items: [
      { name: 'Sev Puri', price: 'AED 35', desc: 'Crispy flat puris loaded with spiced potatoes, tangy tamarind & mint chutneys, fine sev, and pomegranate.', tag: 'Fan Favorite' },
      { name: 'Sardar Pav Bhaji', price: 'Tardeo Classic', desc: 'Rich buttered spiced vegetable mash served hot with toasted pillowy pao buns and lime.', tag: 'Dabba Hit' },
      { name: 'Mumbai Pani Puri Platter', price: 'Shareable', desc: 'Crisp hollow puris served with chilled herb-spiced water and classic sweet-and-sour tamarind shots.', tag: 'Vintage Style' },
      { name: 'Sali Boti Bites', price: 'Churchgate Classic', desc: 'Sweet-and-tangy slow-braised lamb topped with golden crispy potato straws.', tag: 'Parsi Heritage' }
    ]
  },
  mains: {
    title: 'Parsi Mains & Curries',
    subtitle: 'Generous heirloom recipes made for sharing',
    items: [
      { name: 'Parsi Dhansak', price: 'Signature Main', desc: 'Velvety lentil-and-vegetable curry slow-cooked with warm Parsi spices, served with caramelized brown rice.', tag: 'Chef Choice' },
      { name: 'Berry Pulao', price: 'Heirloom Recipe', desc: 'Fragrant saffron basmati rice layered with tangy barberries, caramelized onions, and roasted nuts.', tag: 'Signature' },
      { name: 'Patra ni Machhi', price: 'Coastal Parsi', desc: 'Delicate fish fillet coated in coconut-mint-coriander chutney, gently steamed in banana leaf.', tag: 'Classic' },
      { name: 'Chicken Farcha', price: 'Dongri Favorite', desc: 'Golden egg-battered spiced fried chicken inspired by traditional Parsi wedding feasts.', tag: 'Popular' }
    ]
  },
  dabba: {
    title: 'Farood’s Lunch Dabba & Sweets',
    subtitle: 'Mon–Thu 12 PM – 4 PM • Nostalgic Desserts',
    items: [
      { name: 'Farood’s Lunch Dabba', price: 'Mon–Thu 12–4 PM', desc: 'Tardeo Pav Bhaji, Dongri Kheema Pao & Farcha, or Churchgate Salli Boti packed in a nostalgic tiffin.', tag: 'Business Bay Hit' },
      { name: 'Lagan nu Custard', price: 'House Dessert', desc: 'Silky Parsi wedding-style baked custard scented with nutmeg, cardamom, rose, and toasted almonds.', tag: 'Must Try' },
      { name: 'Mawa Cake Slice', price: 'Bakery Counter', desc: 'Warm, dense cardamom milk cake straight from the Irani bakery tradition — best with chai.', tag: 'Sweet' },
      { name: 'Bombay Festive Specials', price: 'AED 42–79', desc: 'Seasonal Bandra & Parsi holiday à la carte creations updated throughout the year.', tag: 'Seasonal' }
    ]
  }
};


// Merge Account, Calendar & Contact translations into all 6 languages
const EXTRA_I18N = {
  "en": {
    "navReserve": "Reserve",
    "navVisit": "Contact",
    "btnAccount": "Account",
    "resEyebrow": "Table Booking • Animated Calendar",
    "resTitle": "Reserve Your Table",
    "resDesc": "Pick a date on our vintage flip calendar, choose your guests and time, and save the booking straight to your account or confirm on WhatsApp.",
    "calStamp": "BAY SQUARE • DUBAI",
    "resTipTitle": "Instant Account Tracking",
    "resTipBody": "Confirmed bookings appear in your Account panel so you can review or cancel anytime.",
    "lblSelectTime": "Time Slot",
    "lblNote": "Special Request",
    "btnConfirmBooking": "Confirm Reservation",
    "btnDirections": "Open in Google Maps →",
    "acctEyebrow": "Member Access",
    "acctTitle": "Your Batliwala Account",
    "acctDesc": "Sign in or create an account to view your reservations and orders.",
    "tabSignIn": "Sign In",
    "tabSignUp": "Create Account",
    "lblEmail": "Email",
    "lblPassword": "Password",
    "btnSignIn": "Sign In",
    "btnCreateAcct": "Create Account",
    "acctDemoNote": "Demo mode: accounts & bookings are saved locally in your browser.",
    "profileEyebrow": "Welcome Back",
    "btnSignOut": "Sign Out",
    "ordersTitle": "My Reservations & Orders"
  },
  "ar": {
    "navReserve": "احجز",
    "navVisit": "تواصل",
    "btnAccount": "حسابي",
    "resEyebrow": "حجز طاولة • تقويم تفاعلي",
    "resTitle": "احجز طاولتك",
    "resDesc": "اختر التاريخ من التقويم الكلاسيكي وعدد الضيوف والوقت، ثم احفظ الحجز في حسابك أو أرسله عبر واتساب.",
    "calStamp": "باي سكوير • دبي",
    "resTipTitle": "متابعة فورية من حسابك",
    "resTipBody": "تظهر جميع الحجوزات المؤكدة داخل لوحة حسابك لمراجعتها أو إلغائها في أي وقت.",
    "lblSelectTime": "اختر الوقت",
    "lblNote": "ملاحظة خاصة",
    "btnConfirmBooking": "تأكيد الحجز",
    "btnDirections": "افتح في خرائط جوجل ←",
    "acctEyebrow": "حساب الأعضاء",
    "acctTitle": "حسابك في باتليوالا",
    "acctDesc": "سجل الدخول أو أنشئ حساباً لمتابعة حجوزاتك وطلباتك.",
    "tabSignIn": "تسجيل الدخول",
    "tabSignUp": "إنشاء حساب",
    "lblEmail": "البريد الإلكتروني",
    "lblPassword": "كلمة المرور",
    "btnSignIn": "دخول",
    "btnCreateAcct": "إنشاء حساب",
    "acctDemoNote": "وضع العرض: يتم حفظ الحسابات والحجوزات محلياً في متصفحك.",
    "profileEyebrow": "أهلاً بعودتك",
    "btnSignOut": "خروج",
    "ordersTitle": "حجوزاتي وطلباتي"
  },
  "ru": {
    "navReserve": "Бронь",
    "navVisit": "Контакты",
    "btnAccount": "Аккаунт",
    "resEyebrow": "Бронирование • Анимированный календарь",
    "resTitle": "Забронировать столик",
    "resDesc": "Выберите дату на винтажном календаре, число гостей и время — сохраните бронь в аккаунте или подтвердите в WhatsApp.",
    "calStamp": "БАЙ СКВЕР • ДУБАЙ",
    "resTipTitle": "Отслеживание в аккаунте",
    "resTipBody": "Подтверждённые брони сохраняются в вашем профиле — их можно просмотреть или отменить в любой момент.",
    "lblSelectTime": "Время визита",
    "lblNote": "Пожелание",
    "btnConfirmBooking": "Подтвердить бронь",
    "btnDirections": "Открыть в Google Maps →",
    "acctEyebrow": "Личный кабинет",
    "acctTitle": "Ваш аккаунт Batliwala",
    "acctDesc": "Войдите или зарегистрируйтесь, чтобы видеть свои бронирования и заказы.",
    "tabSignIn": "Вход",
    "tabSignUp": "Регистрация",
    "lblEmail": "Email",
    "lblPassword": "Пароль",
    "btnSignIn": "Войти",
    "btnCreateAcct": "Создать аккаунт",
    "acctDemoNote": "Демо-режим: аккаунты и брони сохраняются локально в браузере.",
    "profileEyebrow": "С возвращением",
    "btnSignOut": "Выйти",
    "ordersTitle": "Мои брони и заказы"
  },
  "az": {
    "navReserve": "Rezerv",
    "navVisit": "Əlaqə",
    "btnAccount": "Hesab",
    "resEyebrow": "Masa Rezervasiyası • Animasiyalı Kalendar",
    "resTitle": "Masanızı Rezerv Edin",
    "resDesc": "Kalendardan tarix, qonaq sayı və saat seçin — rezervasiyanı birbaşa hesabınızda saxlayın və ya WhatsApp-da təsdiqləyin.",
    "calStamp": "BAY SQUARE • DUBAY",
    "resTipTitle": "Hesabdan Dərhal İzləmə",
    "resTipBody": "Təsdiqlənmiş rezervasiyalarınız Hesab panelində görünür; istədiyiniz vaxt baxa və ya ləğv edə bilərsiniz.",
    "lblSelectTime": "Saat Seçimi",
    "lblNote": "Xüsusi Qeyd",
    "btnConfirmBooking": "Rezervasiyanı Təsdiqlə",
    "btnDirections": "Google Maps-də Aç →",
    "acctEyebrow": "İstifadəçi Girişi",
    "acctTitle": "Batliwala Hesabınız",
    "acctDesc": "Sifariş və rezervasiyalarınızı görmək üçün daxil olun və ya yeni hesab açın.",
    "tabSignIn": "Daxil ol",
    "tabSignUp": "Hesab yarat",
    "lblEmail": "E-poçt",
    "lblPassword": "Şifrə",
    "btnSignIn": "Daxil ol",
    "btnCreateAcct": "Hesab yarat",
    "acctDemoNote": "Demo rejim: hesablar və rezervasiyalar brauzerinizdə lokal saxlanılır.",
    "profileEyebrow": "Xoş gəldiniz",
    "btnSignOut": "Çıxış",
    "ordersTitle": "Sifarişlərim və Rezervasiyalarım"
  },
  "tr": {
    "navReserve": "Rezervasyon",
    "navVisit": "İletişim",
    "btnAccount": "Hesap",
    "resEyebrow": "Masa Rezervasyonu • Animasyonlu Takvim",
    "resTitle": "Masanızı Ayırtın",
    "resDesc": "Takvimden tarih, kişi sayısı ve saat seçin — rezervasyonu hesabınıza kaydedin veya WhatsApp üzerinden onaylayın.",
    "calStamp": "BAY SQUARE • DUBAİ",
    "resTipTitle": "Hesaptan Anında Takip",
    "resTipBody": "Onaylanan rezervasyonlarınız Hesap panelinde görünür; istediğiniz zaman inceleyebilir veya iptal edebilirsiniz.",
    "lblSelectTime": "Saat Seçimi",
    "lblNote": "Özel Not",
    "btnConfirmBooking": "Rezervasyonu Onayla",
    "btnDirections": "Google Maps’te Aç →",
    "acctEyebrow": "Üye Girişi",
    "acctTitle": "Batliwala Hesabınız",
    "acctDesc": "Rezervasyonlarınızı ve siparişlerinizi görmek için giriş yapın veya hesap oluşturun.",
    "tabSignIn": "Giriş Yap",
    "tabSignUp": "Hesap Oluştur",
    "lblEmail": "E-posta",
    "lblPassword": "Şifre",
    "btnSignIn": "Giriş Yap",
    "btnCreateAcct": "Hesap Oluştur",
    "acctDemoNote": "Demo mod: hesaplar ve rezervasyonlar tarayıcınızda yerel olarak saklanır.",
    "profileEyebrow": "Tekrar Hoş Geldiniz",
    "btnSignOut": "Çıkış",
    "ordersTitle": "Rezervasyonlarım ve Siparişlerim"
  },
  "hi": {
    "navReserve": "बुकिंग",
    "navVisit": "संपर्क",
    "btnAccount": "अकाउंट",
    "resEyebrow": "टेबल बुकिंग • एनिमेटेड कैलेंडर",
    "resTitle": "अपनी टेबल बुक करें",
    "resDesc": "कैलेंडर से तारीख, मेहमानों की संख्या और समय चुनें — बुकिंग अपने अकाउंट में सेव करें या WhatsApp पर भेजें।",
    "calStamp": "बे स्क्वायर • दुबई",
    "resTipTitle": "अकाउंट में तुरंत ट्रैकिंग",
    "resTipBody": "कन्फ़र्म की गई बुकिंग आपके अकाउंट पैनल में दिखेंगी, जिन्हें आप कभी भी देख या रद्द कर सकते हैं।",
    "lblSelectTime": "समय चुनें",
    "lblNote": "विशेष अनुरोध",
    "btnConfirmBooking": "बुकिंग कन्फ़र्म करें",
    "btnDirections": "Google Maps में खोलें →",
    "acctEyebrow": "मेंबर एक्सेस",
    "acctTitle": "आपका बाटलीवाला अकाउंट",
    "acctDesc": "अपनी बुकिंग और ऑर्डर देखने के लिए साइन इन करें या नया अकाउंट बनाएँ।",
    "tabSignIn": "साइन इन",
    "tabSignUp": "अकाउंट बनाएँ",
    "lblEmail": "ईमेल",
    "lblPassword": "पासवर्ड",
    "btnSignIn": "साइन इन करें",
    "btnCreateAcct": "अकाउंट बनाएँ",
    "acctDemoNote": "डेमो मोड: अकाउंट और बुकिंग आपके ब्राउज़र में लोकली सेव होते हैं।",
    "profileEyebrow": "वापस स्वागत है",
    "btnSignOut": "साइन आउट",
    "ordersTitle": "मेरी बुकिंग और ऑर्डर"
  }
};
Object.keys(EXTRA_I18N).forEach((lang) => {
  if (TRANSLATIONS[lang]) Object.assign(TRANSLATIONS[lang], EXTRA_I18N[lang]);
});

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  const langSelect = document.getElementById('langSelect');

  const menuStage = document.getElementById('menuStage');
  const bookCover = document.getElementById('bookCover');
  const bookPages = document.getElementById('bookPages');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const closeMenuTopBtn = document.getElementById('closeMenuTopBtn');
  const toggleBookBtn = document.getElementById('toggleBookBtn');
  const heroOpenMenuBtn = document.getElementById('heroOpenMenuBtn');
  const pagesBody = document.getElementById('pagesBody');
  const menuTabs = document.querySelectorAll('.menu-tab');

  const reserveModal = document.getElementById('reserveModal');
  const reserveForm = document.getElementById('reserveForm');
  const closeReserveModal = document.getElementById('closeReserveModal');
  const reserveTriggers = [
    document.getElementById('openReserveNav'),
    document.getElementById('openReserveHero'),
    document.getElementById('openReserveDabba'),
    document.getElementById('openReserveVisit'),
    document.getElementById('reserveFromMenuBtn')
  ].filter(Boolean);

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');
  const polaroids = document.querySelectorAll('.polaroid');

  // Language Switcher
  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    try {
      localStorage.setItem('batliwala_lang', lang);
    } catch (_) {}
  }

  let savedLang = 'en';
  try {
    savedLang = localStorage.getItem('batliwala_lang') || 'en';
  } catch (_) {}
  if (langSelect) {
    langSelect.value = TRANSLATIONS[savedLang] ? savedLang : 'en';
    applyLanguage(langSelect.value);
    langSelect.addEventListener('change', (e) => applyLanguage(e.target.value));
  }

  // Default date input to today
  const visitDateInput = document.getElementById('visitDate');
  if (visitDateInput) {
    const today = new Date();
    visitDateInput.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }

  // Sticky Header
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 45);
  });

  // Mobile Menu Drawer
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Render Menu Category inside open book
  function renderMenuCategory(categoryKey) {
    const data = MENU_DATA[categoryKey];
    if (!data || !pagesBody) return;
    pagesBody.innerHTML = `
      <div class="menu-category-header">
        <h3>${data.title}</h3>
        <span>${data.subtitle}</span>
      </div>
      <div class="menu-grid">
        ${data.items.map((item) => `
          <article class="menu-item">
            <div class="mi-top">
              <h4 class="mi-name">${item.name}</h4>
              <span class="mi-price">${item.price}</span>
            </div>
            <p class="mi-desc">${item.desc}</p>
            ${item.tag ? `<span class="mi-tag">${item.tag}</span>` : ''}
          </article>
        `).join('')}
      </div>
    `;
    pagesBody.style.animation = 'none';
    void pagesBody.offsetWidth;
    pagesBody.style.animation = 'pageFade 0.35s ease';
  }

  function openMenuBook() {
    menuStage.classList.add('camera-zoomed');
    setTimeout(() => {
      menuStage.classList.add('is-open');
      bookPages.setAttribute('aria-hidden', 'false');
    }, 140);
  }

  function closeMenuBook() {
    menuStage.classList.remove('is-open');
    bookPages.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      menuStage.classList.remove('camera-zoomed');
    }, 220);
  }

  renderMenuCategory('irani');

  if (bookCover) {
    bookCover.addEventListener('click', openMenuBook);
    bookCover.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenuBook();
      }
    });
  }
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenuBook);
  if (closeMenuTopBtn) closeMenuTopBtn.addEventListener('click', closeMenuBook);
  if (toggleBookBtn) {
    toggleBookBtn.addEventListener('click', () => {
      menuStage.classList.contains('is-open') ? closeMenuBook() : openMenuBook();
    });
  }
  if (heroOpenMenuBtn) {
    heroOpenMenuBtn.addEventListener('click', () => setTimeout(openMenuBook, 650));
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      menuTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderMenuCategory(tab.dataset.category);
    });
  });

  // WhatsApp Reservation Modal
  function openReserve() {
    reserveModal.classList.add('open');
    reserveModal.setAttribute('aria-hidden', 'false');
  }
  function closeReserve() {
    reserveModal.classList.remove('open');
    reserveModal.setAttribute('aria-hidden', 'true');
  }

  reserveTriggers.forEach((btn) => btn.addEventListener('click', openReserve));
  if (closeReserveModal) closeReserveModal.addEventListener('click', closeReserve);
  reserveModal.addEventListener('click', (e) => {
    if (e.target === reserveModal) closeReserve();
  });

  if (reserveForm) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('guestName').value.trim();
      const guests = document.getElementById('guestCount').value;
      const date = document.getElementById('visitDate').value;
      const timeNote = document.getElementById('visitTime').value.trim();
      const lines = [
        'Hi Batliwala & Co.! I would like to reserve a table:',
        `• Name: ${name}`,
        `• Guests: ${guests}`,
        `• Date: ${date}`
      ];
      if (timeNote) lines.push(`• Time / Preference: ${timeNote}`);
      window.open(`https://wa.me/971502728727?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
      closeReserve();
    });
  }

  // Lightbox
  function closeLightboxView() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }
  polaroids.forEach((card) => {
    card.addEventListener('click', () => {
      lightboxImg.src = card.dataset.src;
      lightboxImg.alt = card.dataset.caption || 'Batliwala & Co.';
      lightboxCaption.textContent = card.dataset.caption || '';
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });
  if (closeLightbox) closeLightbox.addEventListener('click', closeLightboxView);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightboxView();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeReserve();
      closeLightboxView();
    }
  });

  // Scroll Reveal
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  // =========================================================
  // Toast Banner Helper
  // =========================================================
  const toastBanner = document.getElementById('toastBanner');
  let toastTimer;
  function showToast(msg) {
    if (!toastBanner) return;
    toastBanner.textContent = msg;
    toastBanner.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastBanner.classList.remove('show'), 3200);
  }

  // =========================================================
  // User Account & Orders Modal (localStorage Demo Backend)
  // =========================================================
  const USERS_KEY = 'batliwala_users_v1';
  const SESSION_KEY = 'batliwala_session_v1';
  const BOOKINGS_KEY = 'batliwala_bookings_v1';

  const readJson = (k, fallback) => {
    try {
      const val = localStorage.getItem(k);
      return val ? JSON.parse(val) : fallback;
    } catch {
      return fallback;
    }
  };
  const writeJson = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  };

  const openAccountBtn = document.getElementById('openAccountBtn');
  const accountBtnLabel = document.getElementById('accountBtnLabel');
  const accountBadge = document.getElementById('accountBadge');
  const accountModal = document.getElementById('accountModal');
  const closeAccountModal = document.getElementById('closeAccountModal');
  const authView = document.getElementById('authView');
  const profileView = document.getElementById('profileView');
  const authTabs = document.querySelectorAll('.acct-tab');
  const signInForm = document.getElementById('signInForm');
  const signUpForm = document.getElementById('signUpForm');
  const authError = document.getElementById('authError');
  const profileUserName = document.getElementById('profileUserName');
  const profileUserEmail = document.getElementById('profileUserEmail');
  const signOutBtn = document.getElementById('signOutBtn');
  const ordersList = document.getElementById('ordersList');
  const ordersCount = document.getElementById('ordersCount');

  function getCurrentUser() {
    const email = readJson(SESSION_KEY, null);
    if (!email) return null;
    const users = readJson(USERS_KEY, []);
    return users.find((u) => u.email === email) || null;
  }

  function getAllBookings() {
    return readJson(BOOKINGS_KEY, []);
  }

  function getUserBookings(user) {
    const all = getAllBookings();
    if (!user) return all.filter((b) => b.ownerEmail === 'guest');
    return all.filter((b) => b.ownerEmail === user.email || b.ownerEmail === 'guest');
  }

  function updateAccountUI() {
    const user = getCurrentUser();
    const myBookings = getUserBookings(user).filter((b) => b.status !== 'Cancelled');
    if (accountBadge) {
      accountBadge.textContent = String(myBookings.length);
      accountBadge.hidden = myBookings.length === 0;
    }
    if (accountBtnLabel) {
      if (user) {
        accountBtnLabel.removeAttribute('data-i18n');
        accountBtnLabel.textContent = user.name.split(' ')[0];
      } else {
        accountBtnLabel.setAttribute('data-i18n', 'btnAccount');
        const lang = (document.getElementById('langSelect') && document.getElementById('langSelect').value) || 'en';
        accountBtnLabel.textContent = (TRANSLATIONS[lang] && TRANSLATIONS[lang].btnAccount) || 'Account';
      }
    }
    if (!authView || !profileView) return;
    if (user) {
      authView.hidden = true;
      profileView.hidden = false;
      if (profileUserName) profileUserName.textContent = user.name;
      if (profileUserEmail) profileUserEmail.textContent = user.email;
      renderOrdersList(user);
    } else {
      authView.hidden = false;
      profileView.hidden = true;
    }
  }

  function renderOrdersList(user) {
    if (!ordersList) return;
    const list = getUserBookings(user).slice().reverse();
    if (ordersCount) ordersCount.textContent = String(list.length);
    if (list.length === 0) {
      ordersList.innerHTML = '<div class="orders-empty">No reservations yet. Pick a date on the calendar below to reserve your table!</div>';
      return;
    }
    ordersList.innerHTML = list.map((b) => {
      const isCancelled = b.status === 'Cancelled';
      const waText = encodeURIComponent(
        `Hi Batliwala & Co.! Booking ${b.id}\n• Name: ${b.name}\n• Date: ${b.dateLabel}\n• Time: ${b.time}\n• Guests: ${b.guests}${b.note ? '\n• Note: ' + b.note : ''}`
      );
      return `
        <div class="order-card">
          <div class="order-card-top">
            <span class="order-id">#${b.id}</span>
            <span class="order-status ${isCancelled ? 'cancelled' : ''}">${b.status}</span>
          </div>
          <div class="order-meta">${b.dateLabel} &bull; ${b.time} &bull; ${b.guests} Guests</div>
          ${b.note ? `<div class="order-note">${b.note}</div>` : ''}
          <div class="order-actions">
            <a href="https://wa.me/971502728727?text=${waText}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            ${!isCancelled ? `<button type="button" class="order-cancel-btn" data-cancel-id="${b.id}">Cancel</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    ordersList.querySelectorAll('.order-cancel-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cancelId;
        const all = getAllBookings();
        const found = all.find((x) => x.id === id);
        if (found) found.status = 'Cancelled';
        writeJson(BOOKINGS_KEY, all);
        updateAccountUI();
        showToast(`Booking #${id} cancelled`);
      });
    });
  }

  function openAccountModalFn() {
    if (!accountModal) return;
    updateAccountUI();
    accountModal.classList.add('open');
    accountModal.setAttribute('aria-hidden', 'false');
    if (authError) authError.textContent = '';
  }

  function closeAccountModalFn() {
    if (!accountModal) return;
    accountModal.classList.remove('open');
    accountModal.setAttribute('aria-hidden', 'true');
  }

  if (openAccountBtn) openAccountBtn.addEventListener('click', openAccountModalFn);
  if (closeAccountModal) closeAccountModal.addEventListener('click', closeAccountModalFn);
  if (accountModal) {
    accountModal.addEventListener('click', (e) => {
      if (e.target === accountModal) closeAccountModalFn();
    });
  }

  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      authTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const isSignIn = tab.dataset.authTab === 'signin';
      if (signInForm) signInForm.hidden = !isSignIn;
      if (signUpForm) signUpForm.hidden = isSignIn;
      if (authError) authError.textContent = '';
    });
  });

  if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signUpName').value.trim();
      const email = document.getElementById('signUpEmail').value.trim().toLowerCase();
      const pass = document.getElementById('signUpPass').value;
      const users = readJson(USERS_KEY, []);
      if (users.some((u) => u.email === email)) {
        if (authError) authError.textContent = 'An account with this email already exists.';
        return;
      }
      users.push({ name, email, pass });
      writeJson(USERS_KEY, users);
      writeJson(SESSION_KEY, email);
      // Attach any prior guest bookings to new user
      const all = getAllBookings().map((b) => (b.ownerEmail === 'guest' ? { ...b, ownerEmail: email } : b));
      writeJson(BOOKINGS_KEY, all);
      updateAccountUI();
      showToast(`Welcome, ${name.split(' ')[0]}!`);
    });
  }

  if (signInForm) {
    signInForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('signInEmail').value.trim().toLowerCase();
      const pass = document.getElementById('signInPass').value;
      const users = readJson(USERS_KEY, []);
      const user = users.find((u) => u.email === email && u.pass === pass);
      if (!user) {
        if (authError) authError.textContent = 'Invalid email or password. Try creating an account first.';
        return;
      }
      writeJson(SESSION_KEY, email);
      updateAccountUI();
      showToast(`Welcome back, ${user.name.split(' ')[0]}!`);
    });
  }

  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
      localStorage.removeItem(SESSION_KEY);
      updateAccountUI();
      showToast('Signed out');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAccountModalFn();
  });

  // =========================================================
  // Interactive Animated Flip Calendar Reservation Widget
  // =========================================================
  const calDaysGrid = document.getElementById('calDaysGrid');
  const calMonthLabel = document.getElementById('calMonthLabel');
  const calPrevMonth = document.getElementById('calPrevMonth');
  const calNextMonth = document.getElementById('calNextMonth');
  const flipMonthYear = document.getElementById('flipMonthYear');
  const flipWeekday = document.getElementById('flipWeekday');
  const flipDayNum = document.getElementById('flipDayNum');
  const flipBody = document.getElementById('flipBody');
  const flipGuestPill = document.getElementById('flipGuestPill');
  const flipTimePill = document.getElementById('flipTimePill');
  const guestPills = document.querySelectorAll('#guestPills .sel-pill');
  const timePills = document.querySelectorAll('#timePills .sel-pill');
  const calGuestName = document.getElementById('calGuestName');
  const calGuestNote = document.getElementById('calGuestNote');
  const confirmCalBookingBtn = document.getElementById('confirmCalBookingBtn');
  const waCalBookingBtn = document.getElementById('waCalBookingBtn');
  const resFeedback = document.getElementById('resFeedback');

  if (calDaysGrid) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDate = new Date(today.getTime());
    let selectedGuests = '4';
    let selectedTime = '8:00 PM';

    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

    function triggerFlipAnimation() {
      if (!flipBody) return;
      flipBody.classList.remove('is-flipping');
      void flipBody.offsetWidth;
      flipBody.classList.add('is-flipping');
    }

    function updateFlipCard(animate) {
      if (animate) triggerFlipAnimation();
      if (flipMonthYear) flipMonthYear.textContent = `${MONTHS[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`.toUpperCase();
      if (flipWeekday) flipWeekday.textContent = WEEKDAYS[selectedDate.getDay()].toUpperCase();
      if (flipDayNum) flipDayNum.textContent = String(selectedDate.getDate()).padStart(2, '0');
      if (flipGuestPill) flipGuestPill.textContent = `${selectedGuests} Guests`;
      if (flipTimePill) flipTimePill.textContent = selectedTime;
    }

    function renderCalendar() {
      if (calMonthLabel) calMonthLabel.textContent = `${MONTHS[viewMonth]} ${viewYear}`;
      calDaysGrid.innerHTML = '';
      const firstDay = new Date(viewYear, viewMonth, 1);
      // Monday-first offset
      const startOffset = (firstDay.getDay() + 6) % 7;
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-day-empty';
        calDaysGrid.appendChild(empty);
      }

      for (let d = 1; d <= daysInMonth; d++) {
        const cellDate = new Date(viewYear, viewMonth, d);
        cellDate.setHours(0, 0, 0, 0);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cal-day-cell';
        btn.textContent = String(d);
        if (cellDate < today) btn.disabled = true;
        if (cellDate.getTime() === today.getTime()) btn.classList.add('is-today');
        if (cellDate.getTime() === selectedDate.getTime()) btn.classList.add('is-selected');
        btn.addEventListener('click', () => {
          selectedDate = cellDate;
          renderCalendar();
          updateFlipCard(true);
        });
        calDaysGrid.appendChild(btn);
      }
      // Restart subtle fade-slide on month change
      calDaysGrid.style.animation = 'none';
      void calDaysGrid.offsetWidth;
      calDaysGrid.style.animation = '';
    }

    if (calPrevMonth) {
      calPrevMonth.addEventListener('click', () => {
        if (viewYear === today.getFullYear() && viewMonth === today.getMonth()) return;
        viewMonth -= 1;
        if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
        renderCalendar();
      });
    }
    if (calNextMonth) {
      calNextMonth.addEventListener('click', () => {
        viewMonth += 1;
        if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
        renderCalendar();
      });
    }

    guestPills.forEach((p) => {
      p.addEventListener('click', () => {
        guestPills.forEach((x) => x.classList.remove('active'));
        p.classList.add('active');
        selectedGuests = p.dataset.guests;
        updateFlipCard(false);
      });
    });

    timePills.forEach((p) => {
      p.addEventListener('click', () => {
        timePills.forEach((x) => x.classList.remove('active'));
        p.classList.add('active');
        selectedTime = p.dataset.time;
        updateFlipCard(false);
      });
    });

    function buildDateLabel() {
      return `${WEEKDAYS[selectedDate.getDay()].slice(0, 3)}, ${selectedDate.getDate()} ${MONTHS[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    }

    if (confirmCalBookingBtn) {
      confirmCalBookingBtn.addEventListener('click', () => {
        const user = getCurrentUser();
        const name = (calGuestName && calGuestName.value.trim()) || (user ? user.name : 'Guest');
        const note = (calGuestNote && calGuestNote.value.trim()) || '';
        const booking = {
          id: 'BW' + Math.floor(1000 + Math.random() * 9000),
          ownerEmail: user ? user.email : 'guest',
          name,
          guests: selectedGuests,
          time: selectedTime,
          dateLabel: buildDateLabel(),
          note,
          status: 'Confirmed'
        };
        const all = getAllBookings();
        all.push(booking);
        writeJson(BOOKINGS_KEY, all);
        updateAccountUI();
        triggerFlipAnimation();
        if (resFeedback) {
          resFeedback.textContent = `✓ Reservation #${booking.id} saved to your Account for ${booking.dateLabel} at ${booking.time}!`;
        }
        showToast(`Table reserved (#${booking.id})!`);
      });
    }

    if (waCalBookingBtn) {
      waCalBookingBtn.addEventListener('click', () => {
        const user = getCurrentUser();
        const name = (calGuestName && calGuestName.value.trim()) || (user ? user.name : 'Guest');
        const note = (calGuestNote && calGuestNote.value.trim()) || '';
        const lines = [
          'Hi Batliwala & Co.! I would like to reserve a table:',
          `• Name: ${name}`,
          `• Date: ${buildDateLabel()}`,
          `• Time: ${selectedTime}`,
          `• Guests: ${selectedGuests}`
        ];
        if (note) lines.push(`• Note: ${note}`);
        window.open(`https://wa.me/971502728727?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
      });
    }

    renderCalendar();
    updateFlipCard(false);
  }

  // Initialize Account badge on load
  updateAccountUI();
});
