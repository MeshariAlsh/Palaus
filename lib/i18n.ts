export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);

export const copy = {
  en: {
    nav: { residences:"Residences", philosophy:"Philosophy", place:"Place", interiors:"Interiors", journal:"Journal", enquiry:"Private enquiry", language:"العربية", open:"Open menu", close:"Close menu" },
    hero: {
      discover:"Discover the collection", previous:"Previous residence", next:"Next residence",
      slides:[
        { eyebrow:"Private coastal residence", name:"Casa Aurelia", description:"A horizon-led retreat where stone, water and warm timber dissolve into the coast.", facts:[["6","Bedrooms"],["875","Interior m²"],["€12.8M","Guide price"]] },
        { eyebrow:"Twilight collection", name:"Casa Sombra", description:"A low-slung residence composed around courtyards, reflected light and evening calm.", facts:[["5","Bedrooms"],["690","Interior m²"],["€9.6M","Guide price"]] },
        { eyebrow:"Clifftop residence", name:"Casa Bruma", description:"An elemental house suspended between cultivated landscape and an uninterrupted blue horizon.", facts:[["7","Bedrooms"],["1,040","Interior m²"],["€15.2M","Guide price"]] }
      ]
    },
    experience:{ index:"01 — Philosophy", heading:"Architecture that belongs to its landscape before it belongs to us.", body:"Palaus is a fictional collection of private residences selected for proportion, material restraint and a strong relationship with place. The result is luxury that feels quiet rather than performed.", link:"Explore the collection", form:"FORM / 01", material:"MATERIAL / 02", note:"Natural stone, warm timber and light used with restraint." },
    collection:{ index:"02 — Residences", heading:"A considered collection of exceptional homes.", enter:"Enter the residences", homes:[
      {name:"Lake House No. 01", place:"Alpine Lake", price:"Private listing", details:"6 beds · 920 m²"},
      {name:"Ridge House No. 02", place:"Mountain Coast", price:"€8.9M", details:"5 beds · 680 m²"},
      {name:"Desert House No. 03", place:"Desert Valley", price:"€6.4M", details:"4 beds · 540 m²"}
    ]},
    place:{ index:"03 — Place", heading:"Homes shaped by the terrain around them.", caption1:"Landscape first", caption2:"Architecture second", visit:"Arrange a private visit", features:[
      ["01","Landscape","Each residence is composed around a defining horizon."], ["02","Material","Stone, oak, glass and tactile surfaces age with character."], ["03","Privacy","Arrival, outlook and circulation are planned for discretion."], ["04","Light","Deep reveals and long overhangs shape the changing day."]
    ]},
    interiors:{ index:"04 — Interiors", heading:"Spaces designed around atmosphere, not excess.", body:"Restrained palettes, generous thresholds and framed views create interiors that feel calm, tactile and deeply connected to their setting." },
    journal:{ index:"05 — Journal", heading:"Notes on living well.", all:"View all stories", meta:"Architecture · 06 min", feature:"Why detail is where quiet luxury becomes visible.", stories:["The permanence of natural stone","Rooms that frame a horizon","Inside the new residential modernism"] },
    contact:{ eyebrow:"Private representation", heading:"Find your place.", body:"Tell us what you are looking for. Our private office will curate a discreet selection of residences around your brief.", thank:"Thank you", received:"Your private enquiry has been received.", demo:"This portfolio demo keeps everything local, so no data was actually submitted.", name:"Name", namePh:"Your name", email:"Email", setting:"Preferred setting", settingPh:"Coast, mountain, desert…", budget:"Budget", details:"A few details", detailsPh:"Tell us about the residence you have in mind.", send:"Send private enquiry" },
    footer:{ line:"A fictional luxury real estate concept designed and built as a portfolio project.", residences:"Residences", philosophy:"Philosophy", location:"Location", contact:"Contact", rights:"© 2026 Palaus Estates" }
  },
  ar: {
    nav: { residences:"المساكن", philosophy:"فلسفتنا", place:"المكان", interiors:"الداخلية", journal:"المجلة", enquiry:"استفسار خاص", language:"EN", open:"فتح القائمة", close:"إغلاق القائمة" },
    hero: {
      discover:"اكتشف المجموعة", previous:"المسكن السابق", next:"المسكن التالي",
      slides:[
        { eyebrow:"مسكن ساحلي خاص", name:"Casa Aurelia", description:"ملاذ يتجه نحو الأفق، حيث ينساب الحجر والماء والخشب الدافئ في المشهد الساحلي.", facts:[["6","غرف نوم"],["875","م² داخلي"],["€12.8M","السعر الاسترشادي"]] },
        { eyebrow:"مجموعة الغسق", name:"Casa Sombra", description:"مسكن أفقي هادئ يتشكل حول الأفنية وانعكاسات الضوء وسكينة المساء.", facts:[["5","غرف نوم"],["690","م² داخلي"],["€9.6M","السعر الاسترشادي"]] },
        { eyebrow:"مسكن على الحافة", name:"Casa Bruma", description:"منزل نقي التكوين معلّق بين طبيعة مصممة بعناية وأفق أزرق بلا انقطاع.", facts:[["7","غرف نوم"],["1,040","م² داخلي"],["€15.2M","السعر الاسترشادي"]] }
      ]
    },
    experience:{ index:"01 — الفلسفة", heading:"عمارة تنتمي إلى مكانها قبل أن تنتمي إلينا.", body:"Palaus مجموعة تخيلية من المساكن الخاصة، اختيرت لتوازن نسبها، وهدوء موادها، وارتباطها العميق بالمكان. فخامة هادئة لا تحتاج إلى استعراض.", link:"اكتشف المجموعة", form:"التكوين / 01", material:"المادة / 02", note:"حجر طبيعي، وخشب دافئ، وضوء يوظّف بقدر محسوب." },
    collection:{ index:"02 — المساكن", heading:"مجموعة منتقاة من المساكن الاستثنائية.", enter:"اكتشف تفاصيل المساكن", homes:[
      {name:"Lake House No. 01", place:"البحيرة الجبلية", price:"عرض خاص", details:"6 غرف نوم · 920 م²"},
      {name:"Ridge House No. 02", place:"الساحل الجبلي", price:"€8.9M", details:"5 غرف نوم · 680 م²"},
      {name:"Desert House No. 03", place:"الوادي الصحراوي", price:"€6.4M", details:"4 غرف نوم · 540 م²"}
    ]},
    place:{ index:"03 — المكان", heading:"مساكن يصوغها المشهد الطبيعي من حولها.", caption1:"المشهد أولاً", caption2:"العمارة ثانياً", visit:"رتّب زيارة خاصة", features:[
      ["01","المشهد","كل مسكن يتشكل حول أفق يمنحه هويته."], ["02","المواد","الحجر والخشب والزجاج والأسطح الملمسية تكتسب جمالاً مع الزمن."], ["03","الخصوصية","الوصول والإطلالات والحركة الداخلية مصممة بخصوصية مدروسة."], ["04","الضوء","الفتحات العميقة والبروزات الطويلة ترسم تغيرات الضوء على مدار اليوم."]
    ]},
    interiors:{ index:"04 — المساحات الداخلية", heading:"مساحات صُممت للإحساس، لا للمبالغة.", body:"ألوان هادئة، وانتقالات رحبة، وإطلالات مؤطّرة تصنع مساحات ساكنة وملموسة ومرتبطة بمحيطها." },
    journal:{ index:"05 — المجلة", heading:"ملاحظات حول فن العيش.", all:"عرض جميع القصص", meta:"عمارة · 06 دقائق", feature:"في التفاصيل تظهر الفخامة الهادئة.", stories:["ديمومة الحجر الطبيعي","غرف تؤطّر الأفق","داخل الحداثة السكنية الجديدة"] },
    contact:{ eyebrow:"تمثيل خاص", heading:"اعثر على مكانك.", body:"شاركنا ما تبحث عنه، وسيقوم مكتبنا الخاص بانتقاء مجموعة من المساكن التي تلائم تطلعاتك بكل خصوصية.", thank:"شكراً لك", received:"تم استلام استفسارك الخاص.", demo:"هذا نموذج تجريبي ضمن مشروع Portfolio، لذلك لم يتم إرسال أي بيانات فعلياً.", name:"الاسم", namePh:"اسمك", email:"البريد الإلكتروني", setting:"البيئة المفضلة", settingPh:"ساحل، جبال، صحراء…", budget:"الميزانية", details:"بعض التفاصيل", detailsPh:"أخبرنا عن المسكن الذي تتصوره.", send:"إرسال الاستفسار الخاص" },
    footer:{ line:"مفهوم تخيلي لعقارات فاخرة، صُمم وطُوّر كمشروع ضمن معرض الأعمال.", residences:"المساكن", philosophy:"فلسفتنا", location:"المكان", contact:"تواصل", rights:"© 2026 Palaus Estates" }
  }
} as const;
