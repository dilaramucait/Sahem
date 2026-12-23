import { createContext, useContext } from "react";

/* ─────────────────────────── Languages ───────────────────────────
   The site is written in English; every other language is a dictionary from the
   English text to its translation. Anything missing from a dictionary simply shows
   in English, so new products or new text never break the page.

   To fix a translation: find the English text below and change the value next to it.
   To translate something new: add  "English text": "translation",  to each language. */

export const LANGS = [
  // code, label in the switcher, full name (shown on hover)
  ["mk", "MK", "Македонски"],
  ["sq", "SQ", "Shqip"],
  ["en", "EN", "English"],
  ["tr", "TR", "Türkçe"],
];
const DEFAULT_LANG = "mk";
const STORAGE_KEY = "sh-lang";

const WEEKS = { mk: "недели", sq: "javë", tr: "hafta" };

const DICT = {
  /* ═══════════════════════════ Macedonian ═══════════════════════════ */
  mk: {
    // Navigation & layout
    "Catalogue": "Каталог",
    "Materials": "Материјали",
    "About": "За нас",
    "Contact": "Контакт",
    "Furniture": "Мебел",
    "Language": "Јазик",
    "Sahem Hromos — home": "Sahem Hromos — почетна",
    "Open menu": "Отвори мени",
    "Close menu": "Затвори мени",
    "Skip to content": "Прескокни до содржината",

    // Footer
    "Furniture made to order in our factory in Gostivar, since our founder's first workshop in a garage.":
      "Мебел изработен по нарачка во нашата фабрика во Гостивар, уште од првата работилница на нашиот основач во една гаража.",
    "All pieces": "Сите парчиња",
    "Company": "Компанија",
    "Our story": "Нашата приказна",
    "Visit us": "Посетете нè",
    "All rights reserved.": "Сите права се задржани.",
    "Made to order in Gostivar.": "Изработено по нарачка во Гостивар.",

    // Address
    "S. Gorna Banjica B.B.": "с. Горна Бањица б.б.",
    "1230 Gostivar": "1230 Гостивар",
    "North Macedonia": "Северна Македонија",

    // Categories & sorting
    "All": "Сите",
    "Chairs": "Столици",
    "Sofas": "Софи",
    "Benches": "Клупи",
    "Featured": "Издвоени",
    "Name A–Z": "Име А–Ш",
    "Category": "Категорија",
    "piece": "парче",
    "pieces": "парчиња",

    // Product card & detail
    "See more →": "Повеќе →",
    "See more: {name}": "Повеќе: {name}",
    "W": "Ш", "H": "В", "D": "Д", "cm": "см",
    "Width": "Ширина",
    "Height": "Висина",
    "Depth": "Длабочина",
    "Dimensions": "Димензии",
    "Lead time": "Рок на изработка",
    "Material": "Материјал",
    "Fabric": "Ткаенина",
    "Available finishes": "Достапни обработки",
    "Care": "Одржување",
    "Oak frame": "Рамка од даб",
    "Enquire about this piece": "Побарајте информации за ова парче",
    "Enquire on WhatsApp": "Прашајте на WhatsApp",
    "Enquiry: {name}": "Барање: {name}",
    "Hello, I'm interested in the {name}.": "Здраво, заинтересиран/а сум за {name}.",
    "Also in {category}": "Други парчиња: {category}",

    // Images & gallery
    "Photography coming soon": "Фотографиите наскоро",
    "Image coming soon": "Сликата наскоро",
    "Zoom: {name} — {label}": "Зумирај: {name} — {label}",
    "Previous photo": "Претходна фотографија",
    "Next photo": "Следна фотографија",
    "Show {label} ({i} of {n})": "Прикажи {label} ({i} од {n})",
    "{name} — image viewer": "{name} — преглед на слики",
    "Zoom out": "Одзумирај",
    "Zoom in": "Зумирај",
    "Close viewer": "Затвори",
    "Main view": "Главен поглед",
    "Front view": "Поглед од напред",
    "Side view": "Поглед од страна",
    "Back view": "Поглед од назад",
    "Fabric view": "Ткаенина",
    "Handle view": "Наслон за рака",
    "Right front view": "Поглед од напред десно",
    "Seat view": "Седиште",
    "Right back view": "Поглед од назад десно",

    // Home
    "Furniture with a sense of permanence.": "Мебел создаден да трае.",
    "Chairs, sofas and benches, made to order in our factory in Gostivar.":
      "Столици, софи и клупи, изработени по нарачка во нашата фабрика во Гостивар.",
    "Catalogue →": "Каталог →",
    "Designed for everyday living": "Дизајнирано за секојдневен живот",
    "Scroll to explore": "Скролувајте за повеќе",
    "The collection": "Колекцијата",
    "Furniture for every space.": "Мебел за секој простор.",
    "View all →": "Види ги сите →",
    "Materials and orders": "Материјали и нарачки",
    "Materials & finishes": "Материјали и обработки",
    "Your wood. Your fabric.": "Вашето дрво. Вашата ткаенина.",
    "Choose from our wood finishes and the full Mebelstof fabric and leather range.":
      "Изберете од нашите обработки на дрво и целата палета ткаенини и кожа на Mebelstof.",
    "Explore materials →": "Истражете ги материјалите →",
    "Made to order": "Изработено по нарачка",
    "Made for your project.": "Направено за вашиот проект.",
    "Every piece is built in our Gostivar factory when you order it. Tell us what you need.":
      "Секое парче се изработува во нашата фабрика во Гостивар кога ќе го нарачате. Кажете ни што ви треба.",
    "Get in touch →": "Контактирајте нè →",
    "From the catalogue": "Од каталогот",
    "Pieces we make.": "Парчиња што ги изработуваме.",
    "View catalogue →": "Види го каталогот →",
    "Follow us": "Следете нè",
    "Real spaces, real pieces.": "Вистински простори, вистински парчиња.",
    "Open our social media": "Отворете ги нашите социјални мрежи",

    "How we work": "Како работиме",
    "From our factory to your space.": "Од нашата фабрика до вашиот простор.",
    "Our own factory": "Наша сопствена фабрика",
    "Every piece is built in Gostivar by our team of more than 30 people, from the wooden frame to the upholstery. No middlemen.":
      "Секое парче се изработува во Гостивар од нашиот тим од повеќе од 30 луѓе, од дрвената рамка до тапацирањето. Без посредници.",
    "Your fabric, your finish": "Ваша ткаенина, ваша обработка",
    "Choose from our five wood finishes and the full Mebelstof fabric and leather range, matched across a whole project.":
      "Изберете од нашите пет обработки на дрво и целата палета ткаенини и кожа на Mebelstof, усогласени за целиот проект.",
    "Each piece is made when you order it. The lead time is listed on every product, usually 4 to 10 weeks.":
      "Секое парче се изработува кога ќе го нарачате. Рокот на изработка е наведен кај секој производ, обично од 4 до 10 недели.",
    "From paint to furniture":
      "Од бои до мебел",
    "Our beginnings":
      "Нашите почетоци",
    "Sahem Hromos began with the production of wall paints, founded by a chemist in Gorna Banjica, Gostivar. Over time, the business evolved from paint production into furniture manufacturing, building its own production facility and developing a family business that continues to grow today.":
      "Sahem Hromos започна со производство на ѕидни бои, основан од хемичар во Горна Бањица, Гостивар. Со текот на времето, бизнисот премина од производство на бои во производство на мебел, изгради сопствен производствен погон и прерасна во семеен бизнис што продолжува да расте и денес.",
    "Today, Sahem Hromos is a family-owned furniture manufacturer with over 30 years of experience. With our own production team, we create furniture from wooden frames to finished upholstery, all under one roof.":
      "Денес Sahem Hromos е семеен производител на мебел со повеќе од 30 години искуство. Со сопствен производствен тим изработуваме мебел од дрвената рамка до завршното тапацирање, сè под еден покрив.",
    "Each piece is made to order, with a choice of fabrics and wood finishes to suit your space. From individual furniture pieces to larger hospitality projects, every order is made specifically for its intended setting.":
      "Секое парче се изработува по нарачка, со избор на ткаенини и обработки на дрво што одговараат на вашиот простор. Од поединечни парчиња мебел до поголеми угостителски проекти, секоја нарачка се изработува специјално за просторот за кој е наменета.",
    "We welcome you to visit our showroom in Gorna Banjica, Gostivar, where you can explore our materials, fabrics and finishes in person.":
      "Ве покануваме да го посетите нашиот салон во Горна Бањица, Гостивар, каде што во живо можете да ги разгледате нашите материјали, ткаенини и обработки.",
    // Catalogue page
    "Search": "Пребарај",
    "Search by name": "Пребарај по име",
    "Filters": "Филтри",
    "Products": "Производи",
    "Sort by": "Подреди по",
    "No pieces match your search.": "Нема парчиња што одговараат на пребарувањето.",
    "Clear filters": "Исчисти филтри",

    // About page
    "About us": "За нас",
    "From a garage to a factory": "Од гаража до фабрика",
    "Sahem Hromos started small, in a garage. Our founder had just finished his degree in chemistry and put it to work making wall paints by hand, selling them himself at local bazaars.":
      "Sahem Hromos започна скромно, во една гаража. Нашиот основач штотуку дипломирал хемија и своето знаење го искористил за рачно да прави ѕидни бои, кои сам ги продавал на локалните пазари.",
    "The money from those paints went into a bigger step: a factory in Gostivar, where he moved from paint to furniture, starting with chairs.":
      "Парите од тие бои отидоа во поголем чекор: фабрика во Гостивар, каде што од бои премина на мебел, почнувајќи со столици.",
    "Today that same factory is home to a team of more than 30 people, working on everything from the wooden frames to the upholstery. We are a manufacturer, not a reseller, and we don't keep shelves of ready-made stock.":
      "Денес истата фабрика е дом на тим од повеќе од 30 луѓе, кои работат на сè, од дрвените рамки до тапацирањето. Ние сме производител, а не препродавач, и не чуваме залиха готови производи.",
    "Every piece is made to order, starting when you place it, so it's built specifically for your project. You choose the fabric and the wood finish that suit your space, and we make each piece to match, whether you need a single armchair or seating for an entire restaurant or hotel.":
      "Секое парче се изработува по нарачка, од моментот кога ќе ја направите, па е направено специјално за вашиот проект. Вие ги избирате ткаенината и обработката на дрвото што одговараат на вашиот простор, а ние го изработуваме секое парче според тоа, без разлика дали ви треба една фотелја или седишта за цел ресторан или хотел.",
    "Because every order is made from scratch, each product page shows its expected lead time. Visit our showroom in Gostivar, Gorna Banjica, to see the materials in person, or get in touch and we'll help you choose.":
      "Бидејќи секоја нарачка се изработува од почеток, на страницата на секој производ е наведен очекуваниот рок на изработка. Посетете го нашиот салон во Гостивар, Горна Бањица, за да ги видите материјалите во живо, или контактирајте нè и ќе ви помогнеме да изберете.",
    "Our factory & showroom": "Нашата фабрика и салон",
    "The factory": "Фабриката",
    "Inside the workshop": "Во работилницата",
    "The showroom": "Салонот",
    "Browse the catalogue": "Разгледајте го каталогот",

    // Materials page
    "Materials & details": "Материјали и детали",
    "Made to order, down to the grain.": "По нарачка, до најмал детаљ.",
    "Every piece is built in our Gostivar workshop. Choose the wood, the finish and the fabric, and we'll make it for your space.":
      "Секое парче се изработува во нашата работилница во Гостивар. Изберете го дрвото, обработката и ткаенината, а ние ќе го направиме за вашиот простор.",
    "Request samples →": "Побарајте мостри →",
    "Request samples": "Побарајте мостри",
    "Shown in {name}": "Прикажано во {name}",
    "Samples": "Мостри",
    "See it and touch it before you choose.": "Видете го и допрете го пред да изберете.",
    "Tell us about your project and we'll send wood, finish and fabric samples. Or visit our showroom in Gostivar.":
      "Кажете ни за вашиот проект и ќе ви испратиме мостри од дрво, обработки и ткаенини. Или посетете го нашиот салон во Гостивар.",
    "Wood & finishes": "Дрво и обработки",
    "Our woods & finishes.": "Нашето дрво и обработки.",
    "Solid wood, finished by hand.": "Масивно дрво, рачно обработено.",
    "Every frame is cut from solid regional hardwood: no veneers, no particleboard, so a piece can be sanded, repaired and refinished for decades. Each piece is also finished to order, so the same chair can sit in a bright café or a dark, intimate restaurant, with a finish chosen to protect the wood and stand up to everyday cleaning.":
      "Секоја рамка е исечена од масивно домашно тврдо дрво: без фурнир, без иверица, па парчето може да се бруси, поправа и повторно обработува со децении. Секое парче е и обработено по нарачка, па истата столица може да стои во светло кафе или во темен, интимен ресторан, со обработка избрана да го заштити дрвото и да издржи секојдневно чистење.",
    "Upholstery": "Тапацирање",
    "Our fabrics.": "Нашите ткаенини.",
    "For every kind of space.": "За секаков простор.",
    "Every seat can be upholstered in any fabric or leather from the full Mebelstof range, each in many colours. Ask us and we'll bring the sample books.":
      "Секое седиште може да се тапацира со која било ткаенина или кожа од целата палета на Mebelstof, секоја во многу бои. Прашајте нè и ќе ви ги донесеме каталозите со мостри.",
    "These are just a few. Every collection in the library is available.":
      "Ова се само неколку. Достапна е секоја колекција од библиотеката.",
    "Browse the full fabric library →": "Разгледајте ја целата библиотека ткаенини →",
    "Natural Beech": "Природна бука",
    "Natural Oak": "Природен даб",
    "Tobacco Oak": "Тобако даб",
    "Wenge": "Венге",
    "Grey": "Сива",
    "Black": "Црна",
    "Charcoal": "Антрацит",
    "Soft black finish": "Мека црна обработка",
    "Fine, even texture": "Фина, рамномерна текстура",
    "OR · warm, golden tone": "OR · топол, златест тон",
    "T.OR · deep, smoky tone": "T.OR · длабок, зачаден тон",
    "Dark brown wood": "Темнокафеаво дрво",
    "Grey finish": "Сива обработка",
    "Black finish": "Црна обработка",
    "Italian leather": "Италијанска кожа",
    "Our six wood finishes side by side": "Нашите шест обработки на дрво една до друга",
    "Tobacco fabric close-up": "Ткаенина во тобако боја одблизу",

    // Contact page
    "Get in touch": "Контактирајте нè",
    "Let's talk furniture": "Да зборуваме за мебел",
    "Questions about a piece, custom sizing, materials, or an order? Send us a note by email or WhatsApp and we'll get back to you within a couple of days.":
      "Прашања за некое парче, посебни димензии, материјали или нарачка? Пишете ни по е-пошта или на WhatsApp и ќе ви одговориме за неколку дена.",
    "Questions about a piece, custom sizing, materials, or an order? Send us a note by email and we'll get back to you within a couple of days.":
      "Прашања за некое парче, посебни димензии, материјали или нарачка? Пишете ни по е-пошта и ќе ви одговориме за неколку дена.",
    "Name": "Име",
    "Email": "Е-пошта",
    "Message": "Порака",
    "Your full name": "Вашето име и презиме",
    "Tell us what you're looking for…": "Кажете ни што барате…",
    "Please fill in your name, email and message.": "Ве молиме внесете име, е-пошта и порака.",
    "Please fill in your name and message.": "Ве молиме внесете име и порака.",
    "Send by email": "Испрати по е-пошта",
    "Send on WhatsApp": "Испрати на WhatsApp",
    "Email isn't needed for WhatsApp.": "За WhatsApp не е потребна е-пошта.",
    "Your email is ready.": "Вашата е-пошта е подготвена.",
    "Your WhatsApp message is ready.": "Вашата порака на WhatsApp е подготвена.",
    "Your email app should have opened with your message. If it didn't, write to us at {email}.":
      "Вашата апликација за е-пошта треба да се отвори со вашата порака. Ако не се отвори, пишете ни на {email}.",
    "WhatsApp should have opened with your message. If it didn't, message us on {phone}.":
      "WhatsApp треба да се отвори со вашата порака. Ако не се отвори, пишете ни на {phone}.",
    "Factory & Showroom": "Фабрика и салон",
    "Get directions": "Насоки до нас",
    // Refined layout
    "Contract furniture · Gorna Banjica, Gostivar": "Мебел за угостителство · Горна Бањица, Гостивар",
    "Selected pieces": "Избрани парчиња",
    "Contact us to see the full fabric catalogue →": "Контактирајте нè за да го видите целиот каталог со ткаенини →",
    "One workshop, one team, one roof: from the first cut of wood to the last stitch.": "Една работилница, еден тим, еден покрив: од првиот рез на дрвото до последниот бод.",
    "Finished by hand in our workshop in Gorna Banjica": "Рачно завршено во нашата работилница во Горна Бањица",
    "Visit the showroom": "Посетете го салонот",
    "A few of our collections": "Дел од нашите колекции",
    "Fabric samples laid out on a solid wood table": "Мостри од ткаенини на маса од масивно дрво",
    "Phone / WhatsApp": "Телефон / WhatsApp",
    "Message on WhatsApp": "Пишете ни на WhatsApp",
    "Response time": "Време за одговор",
    "Usually within 2 business days": "Обично во рок од 2 работни дена",
    "Message from {name}": "Порака од {name}",
    "Hello, I'm {name}.": "Здраво, јас сум {name}.",

    // Product data (products.js)
    "New": "Ново",
    "See more": "Повеќе",
    "Wood & Upholstery": "Дрво и тапацир",
    "Solid Wood": "Масивно дрво",
    "Wood": "Дрво",
    "Wipe wood with dry cloth. Avoid moisture on fabric.": "Бришете го дрвото со сува крпа. Избегнувајте влага на ткаенината.",
    "Wipe clean.": "Бришете со крпа.",
    "Dry cloth cleaning.": "Чистење со сува крпа.",
    "Vacuum fabric, wipe frame.": "Ткаенината чистете ја со правосмукалка, рамката бришете ја.",
    "Vacuum fabric.": "Ткаенината чистете ја со правосмукалка.",
    "velvet": "кадифе",
    "leather": "кожа",
    "linen": "лен",
    "bouclé": "букле",
    "cotton": "памук",
    "An upholstered armchair designed for comfort and everyday use in modern interiors.": "Тапацирана фотелја дизајнирана за удобност и секојдневна употреба во модерни ентериери.",
    "A compact seating piece suitable for dining or lounge use.": "Компактно седиште погодно за трпезарија или дневна соба.",
    "A simple solid wood chair focused on durability and everyday use.": "Едноставна столица од масивно дрво, создадена за издржливост и секојдневна употреба.",
    "A clean-lined wooden chair designed for versatile interiors.": "Дрвена столица со чисти линии, дизајнирана за разновидни ентериери.",
    "A sculptural wooden chair with a focus on stability and form.": "Скулптурална дрвена столица со фокус на стабилноста и формата.",
    "A taller bar stool adaptation of the Snake chair design.": "Повисока бар-столица, изведба на дизајнот на столицата Snake.",
    "A balanced wooden chair suitable for dining spaces.": "Избалансирана дрвена столица погодна за трпезарии.",
    "A proportion-focused chair designed for comfort and stability.": "Столица со внимателни пропорции, дизајнирана за удобност и стабилност.",
    "A modern wooden chair with ergonomic shaping.": "Модерна дрвена столица со ергономска форма.",
    "A taller bar stool variant of the Kimera chair.": "Повисока бар-столица, варијанта на столицата Kimera.",
    "A decorative chair with a strong visual silhouette.": "Декоративна столица со изразен силует.",
    "A dark-finished wooden chair for premium interiors.": "Дрвена столица со темна обработка за премиум ентериери.",
    "A wooden armchair with padded seating for added comfort.": "Дрвена фотелја со тапацирано седиште за дополнителна удобност.",
    "A durable wooden chair for everyday use.": "Издржлива дрвена столица за секојдневна употреба.",
    "A simple chair designed for modern interiors.": "Едноставна столица дизајнирана за модерни ентериери.",
    "A taller seating version of the Soho chair.": "Повисока верзија на столицата Soho.",
    "A strong geometric wooden chair design.": "Дрвена столица со изразена геометриска форма.",
    "A balanced and simple wooden chair.": "Избалансирана и едноставна дрвена столица.",
    "A functional seating piece for everyday use.": "Функционално седиште за секојдневна употреба.",
    "A soft-profile wooden chair for interiors.": "Дрвена столица со мек профил за ентериери.",
    "A navy-toned upholstered wooden chair.": "Тапацирана дрвена столица во тегет тон.",
    "A comfortable upholstered chair design.": "Удобна тапацирана столица.",
    "A modern upholstered chair.": "Модерна тапацирана столица.",
    "A simple upholstered seating option.": "Едноставно тапацирано седиште.",
    "A padded armchair design.": "Тапацирана фотелја.",
    "A simple seating design.": "Едноставен дизајн на седиште.",
    "A modern minimal chair.": "Модерна минималистичка столица.",
    "A balanced modern chair design.": "Избалансиран модерен дизајн на столица.",
    "A simple modern chair.": "Едноставна модерна столица.",
    "A minimal wooden chair.": "Минималистичка дрвена столица.",
    "A comfortable upholstered sofa for everyday living.": "Удобна тапацирана софа за секојдневен живот.",
    "A soft upholstered sofa with simple form.": "Мека тапацирана софа со едноставна форма.",
    "A compact upholstered sofa.": "Компактна тапацирана софа.",
    "A standard upholstered sofa design.": "Класичен дизајн на тапацирана софа.",
    "A comfortable seating sofa.": "Удобна софа за седење.",
    "A minimal sofa design.": "Минималистички дизајн на софа.",
    "A wide upholstered sofa.": "Широка тапацирана софа.",
    "A classic styled sofa.": "Софа во класичен стил.",
    "A soft modern sofa.": "Мека модерна софа.",
    "A functional sofa design.": "Функционален дизајн на софа.",
    "A comfortable sofa for daily use.": "Удобна софа за секојдневна употреба.",
    "A soft upholstered sofa.": "Мека тапацирана софа.",
    "A relaxed seating sofa design.": "Опуштена софа за седење.",
    "A comfortable upholstered armchair.": "Удобна тапацирана фотелја.",
    "A modern upholstered sofa.": "Модерна тапацирана софа.",
    "A simple sofa design.": "Едноставен дизајн на софа.",
    "A structured modern sofa.": "Модерна софа со цврста форма.",
    "A simple wooden bench design.": "Едноставен дизајн на дрвена клупа.",
    "A modern bench design.": "Модерен дизајн на клупа.",
    "A functional wooden bench.": "Функционална дрвена клупа.",
    "A simple bench for interiors.": "Едноставна клупа за ентериери.",
    "A minimal bench design.": "Минималистички дизајн на клупа.",
    "A simple wooden bench.": "Едноставна дрвена клупа.",
  },

  /* ═══════════════════════════ Albanian ═══════════════════════════ */
  sq: {
    "Catalogue": "Katalogu",
    "Materials": "Materialet",
    "About": "Rreth nesh",
    "Contact": "Kontakti",
    "Furniture": "Mobilje",
    "Language": "Gjuha",
    "Sahem Hromos — home": "Sahem Hromos — kryefaqja",
    "Open menu": "Hap menynë",
    "Close menu": "Mbyll menynë",
    "Skip to content": "Kalo te përmbajtja",

    "Furniture made to order in our factory in Gostivar, since our founder's first workshop in a garage.":
      "Mobilje të punuara me porosi në fabrikën tonë në Gostivar, që nga punëtoria e parë e themeluesit tonë në një garazh.",
    "All pieces": "Të gjitha",
    "Company": "Kompania",
    "Our story": "Historia jonë",
    "Visit us": "Na vizitoni",
    "All rights reserved.": "Të gjitha të drejtat të rezervuara.",
    "Made to order in Gostivar.": "Punuar me porosi në Gostivar.",

    "North Macedonia": "Maqedonia e Veriut",

    "All": "Të gjitha",
    "Chairs": "Karrige",
    "Sofas": "Divane",
    "Benches": "Stola",
    "Featured": "Të veçuara",
    "Name A–Z": "Emri A–Z",
    "Category": "Kategoria",
    "piece": "copë",
    "pieces": "copë",

    "See more →": "Shiko më shumë →",
    "See more: {name}": "Shiko më shumë: {name}",
    "W": "Gj", "H": "L", "D": "Th", "cm": "cm",
    "Width": "Gjerësia",
    "Height": "Lartësia",
    "Depth": "Thellësia",
    "Dimensions": "Përmasat",
    "Lead time": "Afati i prodhimit",
    "Material": "Materiali",
    "Fabric": "Pëlhura",
    "Available finishes": "Përfundimet në dispozicion",
    "Care": "Mirëmbajtja",
    "Oak frame": "Kornizë lisi",
    "Enquire about this piece": "Pyetni për këtë produkt",
    "Enquire on WhatsApp": "Pyetni në WhatsApp",
    "Enquiry: {name}": "Kërkesë: {name}",
    "Hello, I'm interested in the {name}.": "Përshëndetje, jam i/e interesuar për {name}.",
    "Also in {category}": "Të tjera në: {category}",

    "Photography coming soon": "Fotografitë së shpejti",
    "Image coming soon": "Imazhi së shpejti",
    "Zoom: {name} — {label}": "Zmadho: {name} — {label}",
    "Previous photo": "Fotografia e mëparshme",
    "Next photo": "Fotografia tjetër",
    "Show {label} ({i} of {n})": "Shfaq {label} ({i} nga {n})",
    "{name} — image viewer": "{name} — shikuesi i imazheve",
    "Zoom out": "Zvogëlo",
    "Zoom in": "Zmadho",
    "Close viewer": "Mbyll",
    "Main view": "Pamja kryesore",
    "Front view": "Pamja nga para",
    "Side view": "Pamja anësore",
    "Back view": "Pamja nga pas",
    "Fabric view": "Pëlhura",
    "Handle view": "Mbështetësja e krahut",
    "Right front view": "Pamja para djathtas",
    "Seat view": "Ndenjësja",
    "Right back view": "Pamja pas djathtas",

    "Furniture with a sense of permanence.": "Mobilje të krijuara për të zgjatur.",
    "Chairs, sofas and benches, made to order in our factory in Gostivar.":
      "Karrige, divane dhe stola, të punuara me porosi në fabrikën tonë në Gostivar.",
    "Catalogue →": "Katalogu →",
    "Designed for everyday living": "Projektuar për jetën e përditshme",
    "Scroll to explore": "Lëvizni për të eksploruar",
    "The collection": "Koleksioni",
    "Furniture for every space.": "Mobilje për çdo hapësirë.",
    "View all →": "Shiko të gjitha →",
    "Materials and orders": "Materiale dhe porosi",
    "Materials & finishes": "Materiale dhe përfundime",
    "Your wood. Your fabric.": "Druri juaj. Pëlhura juaj.",
    "Choose from our wood finishes and the full Mebelstof fabric and leather range.":
      "Zgjidhni nga përfundimet tona të drurit dhe gama e plotë e pëlhurave dhe lëkurave Mebelstof.",
    "Explore materials →": "Eksploroni materialet →",
    "Made to order": "Punuar me porosi",
    "Made for your project.": "Bërë për projektin tuaj.",
    "Every piece is built in our Gostivar factory when you order it. Tell us what you need.":
      "Çdo produkt punohet në fabrikën tonë në Gostivar kur e porositni. Na tregoni çfarë ju nevojitet.",
    "Get in touch →": "Na kontaktoni →",
    "From the catalogue": "Nga katalogu",
    "Pieces we make.": "Produktet që punojmë.",
    "View catalogue →": "Shiko katalogun →",
    "Follow us": "Na ndiqni",
    "Real spaces, real pieces.": "Hapësira të vërteta, produkte të vërteta.",
    "Open our social media": "Hapni rrjetet tona sociale",

    "How we work": "Si punojmë",
    "From our factory to your space.": "Nga fabrika jonë në hapësirën tuaj.",
    "Our own factory": "Fabrika jonë",
    "Every piece is built in Gostivar by our team of more than 30 people, from the wooden frame to the upholstery. No middlemen.":
      "Çdo produkt punohet në Gostivar nga ekipi ynë prej më shumë se 30 vetash, nga korniza prej druri deri te tapiceria. Pa ndërmjetës.",
    "Your fabric, your finish": "Pëlhura juaj, përfundimi juaj",
    "Choose from our five wood finishes and the full Mebelstof fabric and leather range, matched across a whole project.":
      "Zgjidhni nga pesë përfundimet tona të drurit dhe gama e plotë e pëlhurave dhe lëkurave Mebelstof, të përputhura në të gjithë projektin.",
    "Each piece is made when you order it. The lead time is listed on every product, usually 4 to 10 weeks.":
      "Çdo produkt punohet kur e porositni. Afati i prodhimit tregohet te çdo produkt, zakonisht nga 4 deri në 10 javë.",
    "From paint to furniture":
      "Nga bojërat te mobiljet",
    "Our beginnings":
      "Fillimet tona",
    "Sahem Hromos began with the production of wall paints, founded by a chemist in Gorna Banjica, Gostivar. Over time, the business evolved from paint production into furniture manufacturing, building its own production facility and developing a family business that continues to grow today.":
      "Sahem Hromos filloi me prodhimin e bojërave të murit, i themeluar nga një kimist në Gorna Banjica, Gostivar. Me kalimin e kohës, biznesi kaloi nga prodhimi i bojërave në prodhimin e mobiljeve, ndërtoi kapacitetin e vet prodhues dhe u zhvillua në një biznes familjar që vazhdon të rritet edhe sot.",
    "Today, Sahem Hromos is a family-owned furniture manufacturer with over 30 years of experience. With our own production team, we create furniture from wooden frames to finished upholstery, all under one roof.":
      "Sot, Sahem Hromos është një prodhues familjar mobiljesh me mbi 30 vjet përvojë. Me ekipin tonë të prodhimit, krijojmë mobilje nga kornizat prej druri deri te tapiceria përfundimtare, të gjitha nën një çati.",
    "Each piece is made to order, with a choice of fabrics and wood finishes to suit your space. From individual furniture pieces to larger hospitality projects, every order is made specifically for its intended setting.":
      "Çdo produkt punohet me porosi, me zgjedhje pëlhurash dhe përfundimesh druri që i përshtaten hapësirës suaj. Nga mobiljet e veçanta deri te projektet më të mëdha të hotelerisë, çdo porosi punohet posaçërisht për ambientin ku do të vendoset.",
    "We welcome you to visit our showroom in Gorna Banjica, Gostivar, where you can explore our materials, fabrics and finishes in person.":
      "Ju mirëpresim të vizitoni sallonin tonë në Gorna Banjica, Gostivar, ku mund t'i shihni nga afër materialet, pëlhurat dhe përfundimet tona.",
    "Search": "Kërko",
    "Search by name": "Kërko sipas emrit",
    "Filters": "Filtrat",
    "Products": "Produktet",
    "Sort by": "Rendit sipas",
    "No pieces match your search.": "Asnjë produkt nuk përputhet me kërkimin.",
    "Clear filters": "Pastro filtrat",

    "About us": "Rreth nesh",
    "From a garage to a factory": "Nga një garazh në një fabrikë",
    "Sahem Hromos started small, in a garage. Our founder had just finished his degree in chemistry and put it to work making wall paints by hand, selling them himself at local bazaars.":
      "Sahem Hromos filloi i vogël, në një garazh. Themeluesi ynë sapo kishte mbaruar studimet për kimi dhe e përdori dijen e tij për të prodhuar me dorë bojëra muri, të cilat i shiste vetë nëpër pazaret lokale.",
    "The money from those paints went into a bigger step: a factory in Gostivar, where he moved from paint to furniture, starting with chairs.":
      "Paratë nga ato bojëra shkuan në një hap më të madh: një fabrikë në Gostivar, ku ai kaloi nga bojërat te mobiljet, duke filluar me karriget.",
    "Today that same factory is home to a team of more than 30 people, working on everything from the wooden frames to the upholstery. We are a manufacturer, not a reseller, and we don't keep shelves of ready-made stock.":
      "Sot e njëjta fabrikë është shtëpia e një ekipi prej më shumë se 30 vetash, që punojnë në gjithçka, nga kornizat prej druri deri te tapiceria. Ne jemi prodhues, jo rishitës, dhe nuk mbajmë stok produktesh të gatshme.",
    "Every piece is made to order, starting when you place it, so it's built specifically for your project. You choose the fabric and the wood finish that suit your space, and we make each piece to match, whether you need a single armchair or seating for an entire restaurant or hotel.":
      "Çdo produkt punohet me porosi, nga momenti kur e bëni porosinë, kështu që ndërtohet posaçërisht për projektin tuaj. Ju zgjidhni pëlhurën dhe përfundimin e drurit që i përshtaten hapësirës suaj, dhe ne e punojmë çdo produkt sipas tyre, qoftë një kolltuk i vetëm apo ulëse për një restorant ose hotel të tërë.",
    "Because every order is made from scratch, each product page shows its expected lead time. Visit our showroom in Gostivar, Gorna Banjica, to see the materials in person, or get in touch and we'll help you choose.":
      "Meqenëse çdo porosi punohet nga e para, faqja e çdo produkti tregon afatin e pritur të prodhimit. Vizitoni sallonin tonë në Gostivar, Gorna Banjica, për t'i parë materialet nga afër, ose na kontaktoni dhe do t'ju ndihmojmë të zgjidhni.",
    "Our factory & showroom": "Fabrika dhe salloni ynë",
    "The factory": "Fabrika",
    "Inside the workshop": "Brenda punëtorisë",
    "The showroom": "Salloni",
    "Browse the catalogue": "Shfletoni katalogun",

    "Materials & details": "Materiale dhe detaje",
    "Made to order, down to the grain.": "Me porosi, deri në detajin më të vogël.",
    "Every piece is built in our Gostivar workshop. Choose the wood, the finish and the fabric, and we'll make it for your space.":
      "Çdo produkt punohet në punëtorinë tonë në Gostivar. Zgjidhni drurin, përfundimin dhe pëlhurën, dhe ne do ta punojmë për hapësirën tuaj.",
    "Request samples →": "Kërkoni mostra →",
    "Request samples": "Kërkoni mostra",
    "Shown in {name}": "Shfaqur në {name}",
    "Samples": "Mostra",
    "See it and touch it before you choose.": "Shikojeni dhe prekeni para se të zgjidhni.",
    "Tell us about your project and we'll send wood, finish and fabric samples. Or visit our showroom in Gostivar.":
      "Na tregoni për projektin tuaj dhe do t'ju dërgojmë mostra druri, përfundimesh dhe pëlhurash. Ose vizitoni sallonin tonë në Gostivar.",
    "Wood & finishes": "Dru dhe përfundime",
    "Our woods & finishes.": "Druri dhe përfundimet tona.",
    "Solid wood, finished by hand.": "Dru masiv, i përfunduar me dorë.",
    "Every frame is cut from solid regional hardwood: no veneers, no particleboard, so a piece can be sanded, repaired and refinished for decades. Each piece is also finished to order, so the same chair can sit in a bright café or a dark, intimate restaurant, with a finish chosen to protect the wood and stand up to everyday cleaning.":
      "Çdo kornizë pritet nga dru i fortë masiv vendor: pa rimeso, pa pllaka të shtypura, kështu që një produkt mund të lëmohet, riparohet dhe ripërfundohet për dekada. Çdo produkt përfundohet gjithashtu me porosi, kështu që e njëjta karrige mund të qëndrojë në një kafene të ndriçuar ose në një restorant të errët e intim, me një përfundim të zgjedhur për të mbrojtur drurin dhe për t'i rezistuar pastrimit të përditshëm.",
    "Upholstery": "Tapiceria",
    "Our fabrics.": "Pëlhurat tona.",
    "For every kind of space.": "Për çdo lloj hapësire.",
    "Every seat can be upholstered in any fabric or leather from the full Mebelstof range, each in many colours. Ask us and we'll bring the sample books.":
      "Çdo ndenjëse mund të veshet me çdo pëlhurë ose lëkurë nga gama e plotë Mebelstof, secila në shumë ngjyra. Na pyesni dhe do t'jua sjellim katalogët me mostra.",
    "These are just a few. Every collection in the library is available.":
      "Këto janë vetëm disa. Çdo koleksion i bibliotekës është në dispozicion.",
    "Browse the full fabric library →": "Shfletoni bibliotekën e plotë të pëlhurave →",
    "Natural Beech": "Ah natyral",
    "Natural Oak": "Lis natyral",
    "Tobacco Oak": "Lis duhani",
    "Wenge": "Wenge",
    "Grey": "Gri",
    "Black": "E zezë",
    "Charcoal": "Antracit",
    "Soft black finish": "Përfundim i zi i butë",
    "Fine, even texture": "Strukturë e imët, e njëtrajtshme",
    "OR · warm, golden tone": "OR · ton i ngrohtë, i artë",
    "T.OR · deep, smoky tone": "T.OR · ton i thellë, i tymosur",
    "Dark brown wood": "Dru kafe e errët",
    "Grey finish": "Përfundim gri",
    "Black finish": "Përfundim i zi",
    "Italian leather": "Lëkurë italiane",
    "Our six wood finishes side by side": "Gjashtë përfundimet tona të drurit pranë njëra-tjetrës",
    "Tobacco fabric close-up": "Pëlhurë në ngjyrë duhani nga afër",

    "Get in touch": "Na kontaktoni",
    "Let's talk furniture": "Le të flasim për mobilje",
    "Questions about a piece, custom sizing, materials, or an order? Send us a note by email or WhatsApp and we'll get back to you within a couple of days.":
      "Pyetje për ndonjë produkt, përmasa të veçanta, materiale apo një porosi? Na shkruani me email ose në WhatsApp dhe do t'ju përgjigjemi brenda pak ditësh.",
    "Questions about a piece, custom sizing, materials, or an order? Send us a note by email and we'll get back to you within a couple of days.":
      "Pyetje për ndonjë produkt, përmasa të veçanta, materiale apo një porosi? Na shkruani me email dhe do t'ju përgjigjemi brenda pak ditësh.",
    "Name": "Emri",
    "Email": "Email",
    "Message": "Mesazhi",
    "Your full name": "Emri dhe mbiemri juaj",
    "Tell us what you're looking for…": "Na tregoni çfarë kërkoni…",
    "Please fill in your name, email and message.": "Ju lutemi plotësoni emrin, emailin dhe mesazhin.",
    "Please fill in your name and message.": "Ju lutemi plotësoni emrin dhe mesazhin.",
    "Send by email": "Dërgo me email",
    "Send on WhatsApp": "Dërgo në WhatsApp",
    "Email isn't needed for WhatsApp.": "Për WhatsApp nuk nevojitet email.",
    "Your email is ready.": "Emaili juaj është gati.",
    "Your WhatsApp message is ready.": "Mesazhi juaj në WhatsApp është gati.",
    "Your email app should have opened with your message. If it didn't, write to us at {email}.":
      "Aplikacioni juaj i emailit duhet të jetë hapur me mesazhin tuaj. Nëse nuk u hap, na shkruani në {email}.",
    "WhatsApp should have opened with your message. If it didn't, message us on {phone}.":
      "WhatsApp duhet të jetë hapur me mesazhin tuaj. Nëse nuk u hap, na shkruani në {phone}.",
    "Factory & Showroom": "Fabrika dhe salloni",
    "Get directions": "Si të na gjeni",
    // Refined layout
    "Contract furniture · Gorna Banjica, Gostivar": "Mobilie për hoteleri · Gorna Banjica, Gostivar",
    "Selected pieces": "Pjesë të përzgjedhura",
    "Contact us to see the full fabric catalogue →": "Na kontaktoni për të parë katalogun e plotë të pëlhurave →",
    "One workshop, one team, one roof: from the first cut of wood to the last stitch.": "Një punëtori, një ekip, një çati: nga prerja e parë e drurit deri te qepja e fundit.",
    "Finished by hand in our workshop in Gorna Banjica": "Përfunduar me dorë në punëtorinë tonë në Gorna Banjica",
    "Visit the showroom": "Vizitoni sallonin",
    "A few of our collections": "Disa nga koleksionet tona",
    "Fabric samples laid out on a solid wood table": "Mostra pëlhurash mbi një tavolinë prej druri masiv",
    "Phone / WhatsApp": "Telefon / WhatsApp",
    "Message on WhatsApp": "Na shkruani në WhatsApp",
    "Response time": "Koha e përgjigjes",
    "Usually within 2 business days": "Zakonisht brenda 2 ditëve të punës",
    "Message from {name}": "Mesazh nga {name}",
    "Hello, I'm {name}.": "Përshëndetje, unë jam {name}.",

    "New": "E re",
    "See more": "Shiko më shumë",
    "Wood & Upholstery": "Dru dhe tapiceri",
    "Solid Wood": "Dru masiv",
    "Wood": "Dru",
    "Wipe wood with dry cloth. Avoid moisture on fabric.": "Fshijeni drurin me leckë të thatë. Shmangni lagështinë në pëlhurë.",
    "Wipe clean.": "Fshijeni për ta pastruar.",
    "Dry cloth cleaning.": "Pastrim me leckë të thatë.",
    "Vacuum fabric, wipe frame.": "Pastroni pëlhurën me fshesë elektrike, fshini kornizën.",
    "Vacuum fabric.": "Pastroni pëlhurën me fshesë elektrike.",
    "velvet": "kadife",
    "leather": "lëkurë",
    "linen": "li",
    "bouclé": "bouclé",
    "cotton": "pambuk",
    "An upholstered armchair designed for comfort and everyday use in modern interiors.": "Kolltuk i veshur, i projektuar për rehati dhe përdorim të përditshëm në ambiente moderne.",
    "A compact seating piece suitable for dining or lounge use.": "Ulëse kompakte, e përshtatshme për dhomë ngrënieje ose ndenjeje.",
    "A simple solid wood chair focused on durability and everyday use.": "Karrige e thjeshtë prej druri masiv, e krijuar për qëndrueshmëri dhe përdorim të përditshëm.",
    "A clean-lined wooden chair designed for versatile interiors.": "Karrige druri me vija të pastra, e projektuar për ambiente të ndryshme.",
    "A sculptural wooden chair with a focus on stability and form.": "Karrige skulpturore prej druri, me fokus te stabiliteti dhe forma.",
    "A taller bar stool adaptation of the Snake chair design.": "Stol bari më i lartë, version i dizajnit të karriges Snake.",
    "A balanced wooden chair suitable for dining spaces.": "Karrige druri e ekuilibruar, e përshtatshme për dhoma ngrënieje.",
    "A proportion-focused chair designed for comfort and stability.": "Karrige me përmasa të menduara, e projektuar për rehati dhe stabilitet.",
    "A modern wooden chair with ergonomic shaping.": "Karrige moderne druri me formë ergonomike.",
    "A taller bar stool variant of the Kimera chair.": "Stol bari më i lartë, variant i karriges Kimera.",
    "A decorative chair with a strong visual silhouette.": "Karrige dekorative me siluetë të theksuar.",
    "A dark-finished wooden chair for premium interiors.": "Karrige druri me përfundim të errët për ambiente premium.",
    "A wooden armchair with padded seating for added comfort.": "Kolltuk druri me ndenjëse të veshur për më shumë rehati.",
    "A durable wooden chair for everyday use.": "Karrige druri e qëndrueshme për përdorim të përditshëm.",
    "A simple chair designed for modern interiors.": "Karrige e thjeshtë, e projektuar për ambiente moderne.",
    "A taller seating version of the Soho chair.": "Version më i lartë i karriges Soho.",
    "A strong geometric wooden chair design.": "Karrige druri me dizajn të theksuar gjeometrik.",
    "A balanced and simple wooden chair.": "Karrige druri e ekuilibruar dhe e thjeshtë.",
    "A functional seating piece for everyday use.": "Ulëse funksionale për përdorim të përditshëm.",
    "A soft-profile wooden chair for interiors.": "Karrige druri me profil të butë për ambiente të brendshme.",
    "A navy-toned upholstered wooden chair.": "Karrige druri e veshur, në ton blu të errët.",
    "A comfortable upholstered chair design.": "Karrige e veshur dhe e rehatshme.",
    "A modern upholstered chair.": "Karrige moderne e veshur.",
    "A simple upholstered seating option.": "Ulëse e thjeshtë e veshur.",
    "A padded armchair design.": "Kolltuk i veshur.",
    "A simple seating design.": "Dizajn i thjeshtë ulëseje.",
    "A modern minimal chair.": "Karrige moderne minimaliste.",
    "A balanced modern chair design.": "Dizajn karrigeje moderne dhe të ekuilibruar.",
    "A simple modern chair.": "Karrige e thjeshtë moderne.",
    "A minimal wooden chair.": "Karrige druri minimaliste.",
    "A comfortable upholstered sofa for everyday living.": "Divan i veshur dhe i rehatshëm për jetën e përditshme.",
    "A soft upholstered sofa with simple form.": "Divan i butë i veshur, me formë të thjeshtë.",
    "A compact upholstered sofa.": "Divan kompakt i veshur.",
    "A standard upholstered sofa design.": "Dizajn klasik divani të veshur.",
    "A comfortable seating sofa.": "Divan i rehatshëm për t'u ulur.",
    "A minimal sofa design.": "Dizajn minimalist divani.",
    "A wide upholstered sofa.": "Divan i gjerë i veshur.",
    "A classic styled sofa.": "Divan në stil klasik.",
    "A soft modern sofa.": "Divan i butë modern.",
    "A functional sofa design.": "Dizajn funksional divani.",
    "A comfortable sofa for daily use.": "Divan i rehatshëm për përdorim të përditshëm.",
    "A soft upholstered sofa.": "Divan i butë i veshur.",
    "A relaxed seating sofa design.": "Divan i relaksuar për t'u ulur.",
    "A comfortable upholstered armchair.": "Kolltuk i veshur dhe i rehatshëm.",
    "A modern upholstered sofa.": "Divan modern i veshur.",
    "A simple sofa design.": "Dizajn i thjeshtë divani.",
    "A structured modern sofa.": "Divan modern me formë të strukturuar.",
    "A simple wooden bench design.": "Dizajn i thjeshtë stoli prej druri.",
    "A modern bench design.": "Dizajn modern stoli.",
    "A functional wooden bench.": "Stol funksional prej druri.",
    "A simple bench for interiors.": "Stol i thjeshtë për ambiente të brendshme.",
    "A minimal bench design.": "Dizajn minimalist stoli.",
    "A simple wooden bench.": "Stol i thjeshtë prej druri.",
  },

  /* ═══════════════════════════ Turkish ═══════════════════════════ */
  tr: {
    "Catalogue": "Katalog",
    "Materials": "Malzemeler",
    "About": "Hakkımızda",
    "Contact": "İletişim",
    "Furniture": "Mobilya",
    "Language": "Dil",
    "Sahem Hromos — home": "Sahem Hromos — ana sayfa",
    "Open menu": "Menüyü aç",
    "Close menu": "Menüyü kapat",
    "Skip to content": "İçeriğe geç",

    "Furniture made to order in our factory in Gostivar, since our founder's first workshop in a garage.":
      "Kurucumuzun bir garajdaki ilk atölyesinden bu yana, Gostivar'daki fabrikamızda siparişe özel üretilen mobilyalar.",
    "All pieces": "Tüm ürünler",
    "Company": "Şirket",
    "Our story": "Hikâyemiz",
    "Visit us": "Bizi ziyaret edin",
    "All rights reserved.": "Tüm hakları saklıdır.",
    "Made to order in Gostivar.": "Gostivar'da siparişe özel üretilir.",

    "North Macedonia": "Kuzey Makedonya",

    "All": "Tümü",
    "Chairs": "Sandalyeler",
    "Sofas": "Kanepeler",
    "Benches": "Banklar",
    "Featured": "Öne çıkanlar",
    "Name A–Z": "İsim A–Z",
    "Category": "Kategori",
    "piece": "ürün",
    "pieces": "ürün",

    "See more →": "Daha fazla →",
    "See more: {name}": "Daha fazla: {name}",
    "W": "G", "H": "Y", "D": "D", "cm": "cm",
    "Width": "Genişlik",
    "Height": "Yükseklik",
    "Depth": "Derinlik",
    "Dimensions": "Ölçüler",
    "Lead time": "Üretim süresi",
    "Material": "Malzeme",
    "Fabric": "Kumaş",
    "Available finishes": "Mevcut yüzey seçenekleri",
    "Care": "Bakım",
    "Oak frame": "Meşe iskelet",
    "Enquire about this piece": "Bu ürün hakkında bilgi alın",
    "Enquire on WhatsApp": "WhatsApp'tan sorun",
    "Enquiry: {name}": "Talep: {name}",
    "Hello, I'm interested in the {name}.": "Merhaba, {name} ile ilgileniyorum.",
    "Also in {category}": "Diğer ürünler: {category}",

    "Photography coming soon": "Fotoğraflar yakında",
    "Image coming soon": "Görsel yakında",
    "Zoom: {name} — {label}": "Yakınlaştır: {name} — {label}",
    "Previous photo": "Önceki fotoğraf",
    "Next photo": "Sonraki fotoğraf",
    "Show {label} ({i} of {n})": "{label} göster ({i} / {n})",
    "{name} — image viewer": "{name} — görsel görüntüleyici",
    "Zoom out": "Uzaklaştır",
    "Zoom in": "Yakınlaştır",
    "Close viewer": "Kapat",
    "Main view": "Ana görünüm",
    "Front view": "Önden görünüm",
    "Side view": "Yandan görünüm",
    "Back view": "Arkadan görünüm",
    "Fabric view": "Kumaş",
    "Handle view": "Kolçak",
    "Right front view": "Sağ ön görünüm",
    "Seat view": "Oturak",
    "Right back view": "Sağ arka görünüm",

    "Furniture with a sense of permanence.": "Kalıcı olmak için tasarlanmış mobilyalar.",
    "Chairs, sofas and benches, made to order in our factory in Gostivar.":
      "Gostivar'daki fabrikamızda siparişe özel üretilen sandalyeler, kanepeler ve banklar.",
    "Catalogue →": "Katalog →",
    "Designed for everyday living": "Günlük yaşam için tasarlandı",
    "Scroll to explore": "Keşfetmek için kaydırın",
    "The collection": "Koleksiyon",
    "Furniture for every space.": "Her mekân için mobilya.",
    "View all →": "Tümünü gör →",
    "Materials and orders": "Malzemeler ve siparişler",
    "Materials & finishes": "Malzemeler ve yüzeyler",
    "Your wood. Your fabric.": "Sizin ahşabınız. Sizin kumaşınız.",
    "Choose from our wood finishes and the full Mebelstof fabric and leather range.":
      "Ahşap yüzey seçeneklerimiz ve Mebelstof'un tüm kumaş ve deri yelpazesi arasından seçim yapın.",
    "Explore materials →": "Malzemeleri keşfedin →",
    "Made to order": "Siparişe özel",
    "Made for your project.": "Projeniz için üretilir.",
    "Every piece is built in our Gostivar factory when you order it. Tell us what you need.":
      "Her ürün, siparişinizle birlikte Gostivar'daki fabrikamızda üretilir. Neye ihtiyacınız olduğunu bize anlatın.",
    "Get in touch →": "Bize ulaşın →",
    "From the catalogue": "Katalogdan",
    "Pieces we make.": "Ürettiğimiz parçalar.",
    "View catalogue →": "Kataloğu gör →",
    "Follow us": "Bizi takip edin",
    "Real spaces, real pieces.": "Gerçek mekânlar, gerçek parçalar.",
    "Open our social media": "Sosyal medya hesaplarımızı açın",

    "How we work": "Nasıl çalışıyoruz",
    "From our factory to your space.": "Fabrikamızdan mekânınıza.",
    "Our own factory": "Kendi fabrikamız",
    "Every piece is built in Gostivar by our team of more than 30 people, from the wooden frame to the upholstery. No middlemen.":
      "Her ürün, ahşap iskeletten döşemeye kadar 30'dan fazla kişilik ekibimiz tarafından Gostivar'da üretilir. Aracı yok.",
    "Your fabric, your finish": "Sizin kumaşınız, sizin yüzeyiniz",
    "Choose from our five wood finishes and the full Mebelstof fabric and leather range, matched across a whole project.":
      "Beş ahşap yüzey seçeneğimiz ve Mebelstof'un tüm kumaş ve deri yelpazesi arasından seçin; tüm projede uyumlu şekilde.",
    "Each piece is made when you order it. The lead time is listed on every product, usually 4 to 10 weeks.":
      "Her ürün siparişinizle birlikte üretilir. Üretim süresi her ürün sayfasında yazar; genellikle 4 ila 10 hafta.",
    "From paint to furniture":
      "Boyadan mobilyaya",
    "Our beginnings":
      "Başlangıcımız",
    "Sahem Hromos began with the production of wall paints, founded by a chemist in Gorna Banjica, Gostivar. Over time, the business evolved from paint production into furniture manufacturing, building its own production facility and developing a family business that continues to grow today.":
      "Sahem Hromos, Gostivar'ın Gorna Banjica köyünde bir kimyager tarafından kurulmuş ve duvar boyası üretimiyle başlamıştır. Zamanla işletme boya üretiminden mobilya üretimine geçmiş, kendi üretim tesisini kurmuş ve bugün de büyümeye devam eden bir aile şirketine dönüşmüştür.",
    "Today, Sahem Hromos is a family-owned furniture manufacturer with over 30 years of experience. With our own production team, we create furniture from wooden frames to finished upholstery, all under one roof.":
      "Bugün Sahem Hromos, 30 yılı aşkın deneyime sahip bir aile mobilya üreticisidir. Kendi üretim ekibimizle ahşap iskeletten bitmiş döşemeye kadar tüm mobilyalarımızı tek bir çatı altında üretiyoruz.",
    "Each piece is made to order, with a choice of fabrics and wood finishes to suit your space. From individual furniture pieces to larger hospitality projects, every order is made specifically for its intended setting.":
      "Her ürün, mekânınıza uygun kumaş ve ahşap yüzey seçenekleriyle siparişe özel üretilir. Tekil mobilyalardan büyük otel ve restoran projelerine kadar her sipariş, kullanılacağı mekân için özel olarak hazırlanır.",
    "We welcome you to visit our showroom in Gorna Banjica, Gostivar, where you can explore our materials, fabrics and finishes in person.":
      "Malzemelerimizi, kumaşlarımızı ve yüzey seçeneklerimizi yakından görmek için Gostivar, Gorna Banjica'daki showroom'umuza bekleriz.",
    "Search": "Ara",
    "Search by name": "İsme göre ara",
    "Filters": "Filtreler",
    "Products": "Ürünler",
    "Sort by": "Sırala",
    "No pieces match your search.": "Aramanızla eşleşen ürün yok.",
    "Clear filters": "Filtreleri temizle",

    "About us": "Hakkımızda",
    "From a garage to a factory": "Garajdan fabrikaya",
    "Sahem Hromos started small, in a garage. Our founder had just finished his degree in chemistry and put it to work making wall paints by hand, selling them himself at local bazaars.":
      "Sahem Hromos küçük bir garajda başladı. Kurucumuz kimya bölümünü yeni bitirmişti ve bilgisini el yapımı duvar boyaları üretmek için kullandı; bunları yerel pazarlarda kendisi sattı.",
    "The money from those paints went into a bigger step: a factory in Gostivar, where he moved from paint to furniture, starting with chairs.":
      "Bu boyalardan kazanılan para daha büyük bir adıma dönüştü: Gostivar'da bir fabrika. Orada boyadan mobilyaya geçti ve işe sandalyelerle başladı.",
    "Today that same factory is home to a team of more than 30 people, working on everything from the wooden frames to the upholstery. We are a manufacturer, not a reseller, and we don't keep shelves of ready-made stock.":
      "Bugün aynı fabrika, ahşap iskeletten döşemeye kadar her aşamada çalışan 30'dan fazla kişilik bir ekibe ev sahipliği yapıyor. Biz bir üreticiyiz, bayi değiliz; hazır stok tutmuyoruz.",
    "Every piece is made to order, starting when you place it, so it's built specifically for your project. You choose the fabric and the wood finish that suit your space, and we make each piece to match, whether you need a single armchair or seating for an entire restaurant or hotel.":
      "Her ürün siparişe özel, siparişinizi verdiğiniz andan itibaren üretilir; yani tamamen projeniz için yapılır. Mekânınıza uyan kumaşı ve ahşap yüzeyi siz seçersiniz, biz de her parçayı buna göre üretiriz; ister tek bir koltuk, ister bütün bir restoran ya da otel için oturma grubu olsun.",
    "Because every order is made from scratch, each product page shows its expected lead time. Visit our showroom in Gostivar, Gorna Banjica, to see the materials in person, or get in touch and we'll help you choose.":
      "Her sipariş sıfırdan üretildiği için her ürün sayfasında tahmini üretim süresi yer alır. Malzemeleri yakından görmek için Gostivar, Gorna Banjica'daki showroom'umuzu ziyaret edin ya da bize ulaşın, seçim yapmanıza yardımcı olalım.",
    "Our factory & showroom": "Fabrikamız ve showroom'umuz",
    "The factory": "Fabrika",
    "Inside the workshop": "Atölyenin içi",
    "The showroom": "Showroom",
    "Browse the catalogue": "Kataloğa göz atın",

    "Materials & details": "Malzemeler ve detaylar",
    "Made to order, down to the grain.": "Siparişe özel, en ince detayına kadar.",
    "Every piece is built in our Gostivar workshop. Choose the wood, the finish and the fabric, and we'll make it for your space.":
      "Her ürün Gostivar'daki atölyemizde üretilir. Ahşabı, yüzeyi ve kumaşı siz seçin, biz de mekânınız için üretelim.",
    "Request samples →": "Numune isteyin →",
    "Request samples": "Numune isteyin",
    "Shown in {name}": "{name} ile gösterilen",
    "Samples": "Numuneler",
    "See it and touch it before you choose.": "Seçmeden önce görün ve dokunun.",
    "Tell us about your project and we'll send wood, finish and fabric samples. Or visit our showroom in Gostivar.":
      "Projenizden bahsedin, size ahşap, yüzey ve kumaş numuneleri gönderelim. Ya da Gostivar'daki showroom'umuzu ziyaret edin.",
    "Wood & finishes": "Ahşap ve yüzeyler",
    "Our woods & finishes.": "Ahşaplarımız ve yüzeylerimiz.",
    "Solid wood, finished by hand.": "Masif ahşap, elde bitirilmiş.",
    "Every frame is cut from solid regional hardwood: no veneers, no particleboard, so a piece can be sanded, repaired and refinished for decades. Each piece is also finished to order, so the same chair can sit in a bright café or a dark, intimate restaurant, with a finish chosen to protect the wood and stand up to everyday cleaning.":
      "Her iskelet yerel masif sert ağaçtan kesilir: kaplama yok, sunta yok. Bu sayede bir ürün yıllarca zımparalanabilir, onarılabilir ve yeniden cilalanabilir. Her ürün ayrıca siparişe özel bitirilir; böylece aynı sandalye aydınlık bir kafede de, loş ve samimi bir restoranda da yer alabilir. Yüzeyler, ahşabı korumak ve günlük temizliğe dayanmak için seçilir.",
    "Upholstery": "Döşeme",
    "Our fabrics.": "Kumaşlarımız.",
    "For every kind of space.": "Her tür mekân için.",
    "Every seat can be upholstered in any fabric or leather from the full Mebelstof range, each in many colours. Ask us and we'll bring the sample books.":
      "Her oturak, Mebelstof'un tüm yelpazesinden dilediğiniz kumaş ya da deriyle, birçok renk seçeneğiyle döşenebilir. Bize sorun, numune kataloglarını getirelim.",
    "These are just a few. Every collection in the library is available.":
      "Bunlar sadece birkaçı. Kütüphanedeki tüm koleksiyonlar mevcuttur.",
    "Browse the full fabric library →": "Tüm kumaş kütüphanesine göz atın →",
    "Natural Beech": "Doğal Kayın",
    "Natural Oak": "Doğal Meşe",
    "Tobacco Oak": "Tütün Meşe",
    "Wenge": "Wenge",
    "Grey": "Gri",
    "Black": "Siyah",
    "Charcoal": "Antrasit",
    "Soft black finish": "Yumuşak siyah yüzey",
    "Fine, even texture": "İnce, düzgün doku",
    "OR · warm, golden tone": "OR · sıcak, altın tonu",
    "T.OR · deep, smoky tone": "T.OR · derin, isli ton",
    "Dark brown wood": "Koyu kahverengi ahşap",
    "Grey finish": "Gri yüzey",
    "Black finish": "Siyah yüzey",
    "Italian leather": "İtalyan deri",
    "Our six wood finishes side by side": "Altı ahşap yüzey seçeneğimiz yan yana",
    "Tobacco fabric close-up": "Tütün rengi kumaşın yakın çekimi",

    "Get in touch": "Bize ulaşın",
    "Let's talk furniture": "Mobilya hakkında konuşalım",
    "Questions about a piece, custom sizing, materials, or an order? Send us a note by email or WhatsApp and we'll get back to you within a couple of days.":
      "Bir ürün, özel ölçüler, malzemeler ya da sipariş hakkında sorunuz mu var? Bize e-posta veya WhatsApp üzerinden yazın, birkaç gün içinde size dönelim.",
    "Questions about a piece, custom sizing, materials, or an order? Send us a note by email and we'll get back to you within a couple of days.":
      "Bir ürün, özel ölçüler, malzemeler ya da sipariş hakkında sorunuz mu var? Bize e-posta ile yazın, birkaç gün içinde size dönelim.",
    "Name": "Ad Soyad",
    "Email": "E-posta",
    "Message": "Mesaj",
    "Your full name": "Adınız ve soyadınız",
    "Tell us what you're looking for…": "Ne aradığınızı bize anlatın…",
    "Please fill in your name, email and message.": "Lütfen adınızı, e-postanızı ve mesajınızı yazın.",
    "Please fill in your name and message.": "Lütfen adınızı ve mesajınızı yazın.",
    "Send by email": "E-posta ile gönder",
    "Send on WhatsApp": "WhatsApp ile gönder",
    "Email isn't needed for WhatsApp.": "WhatsApp için e-posta gerekmez.",
    "Your email is ready.": "E-postanız hazır.",
    "Your WhatsApp message is ready.": "WhatsApp mesajınız hazır.",
    "Your email app should have opened with your message. If it didn't, write to us at {email}.":
      "E-posta uygulamanız mesajınızla birlikte açılmış olmalı. Açılmadıysa bize {email} adresinden yazın.",
    "WhatsApp should have opened with your message. If it didn't, message us on {phone}.":
      "WhatsApp mesajınızla birlikte açılmış olmalı. Açılmadıysa bize {phone} numarasından yazın.",
    "Factory & Showroom": "Fabrika ve showroom",
    "Get directions": "Yol tarifi al",
    // Refined layout
    "Contract furniture · Gorna Banjica, Gostivar": "Proje mobilyası · Gorna Banjica, Gostivar",
    "Selected pieces": "Seçilmiş parçalar",
    "Contact us to see the full fabric catalogue →": "Tüm kumaş kataloğunu görmek için bize ulaşın →",
    "One workshop, one team, one roof: from the first cut of wood to the last stitch.": "Tek atölye, tek ekip, tek çatı: ahşabın ilk kesiminden son dikişe kadar.",
    "Finished by hand in our workshop in Gorna Banjica": "Gorna Banjica'daki atölyemizde elde bitirildi",
    "Visit the showroom": "Showroom'umuzu ziyaret edin",
    "A few of our collections": "Koleksiyonlarımızdan birkaçı",
    "Fabric samples laid out on a solid wood table": "Masif ahşap masa üzerinde kumaş numuneleri",
    "Phone / WhatsApp": "Telefon / WhatsApp",
    "Message on WhatsApp": "WhatsApp'tan yazın",
    "Response time": "Yanıt süresi",
    "Usually within 2 business days": "Genellikle 2 iş günü içinde",
    "Message from {name}": "Mesaj: {name}",
    "Hello, I'm {name}.": "Merhaba, ben {name}.",

    "New": "Yeni",
    "See more": "Daha fazla",
    "Wood & Upholstery": "Ahşap ve döşeme",
    "Solid Wood": "Masif ahşap",
    "Wood": "Ahşap",
    "Wipe wood with dry cloth. Avoid moisture on fabric.": "Ahşabı kuru bezle silin. Kumaşı nemden koruyun.",
    "Wipe clean.": "Silerek temizleyin.",
    "Dry cloth cleaning.": "Kuru bezle temizleyin.",
    "Vacuum fabric, wipe frame.": "Kumaşı süpürgeyle temizleyin, iskeleti silin.",
    "Vacuum fabric.": "Kumaşı süpürgeyle temizleyin.",
    "velvet": "kadife",
    "leather": "deri",
    "linen": "keten",
    "bouclé": "bukle",
    "cotton": "pamuk",
    "An upholstered armchair designed for comfort and everyday use in modern interiors.": "Modern iç mekânlarda konfor ve günlük kullanım için tasarlanmış döşemeli koltuk.",
    "A compact seating piece suitable for dining or lounge use.": "Yemek odası veya oturma alanı için uygun, kompakt bir oturak.",
    "A simple solid wood chair focused on durability and everyday use.": "Dayanıklılık ve günlük kullanım odaklı sade bir masif ahşap sandalye.",
    "A clean-lined wooden chair designed for versatile interiors.": "Farklı iç mekânlara uyum sağlayan, temiz hatlı ahşap sandalye.",
    "A sculptural wooden chair with a focus on stability and form.": "Denge ve forma odaklanan heykelsi bir ahşap sandalye.",
    "A taller bar stool adaptation of the Snake chair design.": "Snake sandalye tasarımının daha yüksek bar taburesi versiyonu.",
    "A balanced wooden chair suitable for dining spaces.": "Yemek alanları için uygun, dengeli bir ahşap sandalye.",
    "A proportion-focused chair designed for comfort and stability.": "Konfor ve denge için oranları özenle tasarlanmış sandalye.",
    "A modern wooden chair with ergonomic shaping.": "Ergonomik formlu modern ahşap sandalye.",
    "A taller bar stool variant of the Kimera chair.": "Kimera sandalyenin daha yüksek bar taburesi versiyonu.",
    "A decorative chair with a strong visual silhouette.": "Güçlü bir silüete sahip dekoratif sandalye.",
    "A dark-finished wooden chair for premium interiors.": "Premium iç mekânlar için koyu yüzeyli ahşap sandalye.",
    "A wooden armchair with padded seating for added comfort.": "Ekstra konfor için döşemeli oturağa sahip ahşap koltuk.",
    "A durable wooden chair for everyday use.": "Günlük kullanım için dayanıklı ahşap sandalye.",
    "A simple chair designed for modern interiors.": "Modern iç mekânlar için tasarlanmış sade sandalye.",
    "A taller seating version of the Soho chair.": "Soho sandalyenin daha yüksek versiyonu.",
    "A strong geometric wooden chair design.": "Güçlü geometrik tasarımlı ahşap sandalye.",
    "A balanced and simple wooden chair.": "Dengeli ve sade bir ahşap sandalye.",
    "A functional seating piece for everyday use.": "Günlük kullanım için işlevsel bir oturak.",
    "A soft-profile wooden chair for interiors.": "İç mekânlar için yumuşak profilli ahşap sandalye.",
    "A navy-toned upholstered wooden chair.": "Lacivert tonlarında döşemeli ahşap sandalye.",
    "A comfortable upholstered chair design.": "Rahat, döşemeli sandalye.",
    "A modern upholstered chair.": "Modern döşemeli sandalye.",
    "A simple upholstered seating option.": "Sade, döşemeli bir oturma seçeneği.",
    "A padded armchair design.": "Döşemeli koltuk.",
    "A simple seating design.": "Sade bir oturak tasarımı.",
    "A modern minimal chair.": "Modern ve minimal sandalye.",
    "A balanced modern chair design.": "Dengeli, modern sandalye tasarımı.",
    "A simple modern chair.": "Sade, modern sandalye.",
    "A minimal wooden chair.": "Minimal ahşap sandalye.",
    "A comfortable upholstered sofa for everyday living.": "Günlük yaşam için rahat, döşemeli kanepe.",
    "A soft upholstered sofa with simple form.": "Sade formlu, yumuşak döşemeli kanepe.",
    "A compact upholstered sofa.": "Kompakt döşemeli kanepe.",
    "A standard upholstered sofa design.": "Klasik döşemeli kanepe tasarımı.",
    "A comfortable seating sofa.": "Rahat oturumlu kanepe.",
    "A minimal sofa design.": "Minimal kanepe tasarımı.",
    "A wide upholstered sofa.": "Geniş döşemeli kanepe.",
    "A classic styled sofa.": "Klasik tarzda kanepe.",
    "A soft modern sofa.": "Yumuşak, modern kanepe.",
    "A functional sofa design.": "İşlevsel kanepe tasarımı.",
    "A comfortable sofa for daily use.": "Günlük kullanım için rahat kanepe.",
    "A soft upholstered sofa.": "Yumuşak döşemeli kanepe.",
    "A relaxed seating sofa design.": "Rahat oturumlu kanepe tasarımı.",
    "A comfortable upholstered armchair.": "Rahat, döşemeli koltuk.",
    "A modern upholstered sofa.": "Modern döşemeli kanepe.",
    "A simple sofa design.": "Sade kanepe tasarımı.",
    "A structured modern sofa.": "Yapılı, modern kanepe.",
    "A simple wooden bench design.": "Sade ahşap bank tasarımı.",
    "A modern bench design.": "Modern bank tasarımı.",
    "A functional wooden bench.": "İşlevsel ahşap bank.",
    "A simple bench for interiors.": "İç mekânlar için sade bir bank.",
    "A minimal bench design.": "Minimal bank tasarımı.",
    "A simple wooden bench.": "Sade ahşap bank.",
  },
};

/* Picks the visitor's language: their saved choice, else their browser language, else Macedonian. */
export function detectLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && LANGS.some(([code]) => code === saved)) return saved;
  } catch { /* storage unavailable */ }
  const list = (typeof navigator !== "undefined" && (navigator.languages || [navigator.language])) || [];
  for (const l of list) {
    const code = String(l || "").slice(0, 2).toLowerCase();
    if (LANGS.some(([c]) => c === code)) return code;
  }
  return DEFAULT_LANG;
}

export function saveLang(code) {
  try { window.localStorage.setItem(STORAGE_KEY, code); } catch { /* storage unavailable */ }
}

/* t("English text", { name: "Dante" }) → the translation, with {name} filled in. */
export function makeT(lang) {
  const dict = DICT[lang] || {};
  return (text, vars) => {
    if (text == null || text === "") return text;
    let out = dict[text];
    if (out == null) {
      out = String(text);
      // Lead times like "4–6 weeks"
      if (WEEKS[lang]) out = out.replace(/\bweeks\b/, WEEKS[lang]);
    }
    if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return out;
  };
}

export const LangContext = createContext({ lang: "en", setLang: () => {}, t: makeT("en") });
export const useLang = () => useContext(LangContext);
export const useT = () => useContext(LangContext).t;