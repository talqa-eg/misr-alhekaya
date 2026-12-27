/* محتوى مصر الحكاية — المرحلة الأولى
   كل نص هنا مكتوب باليد. المصادر في آخر الملف، وكل حاجة مش متأكد منها معلّمة "يحتاج مراجعة". */

export const site = {
  name: { ar: "مصر الحكاية", en: "Misr al-Hekaya" },
  tagline: {
    ar: "مصر مش صفحات. مصر حكاية، وفيها اختيارات.",
    en: "Egypt is not pages. It is a story, and it has choices."
  }
};

export const eras = [
  {
    id: "prehistory",
    num: "01",
    name: { ar: "ما قبل التاريخ", en: "Prehistory" },
    dates: { ar: "من أقدم الآثار لحد حوالي 3100 ق.م", en: "From the earliest traces to c. 3100 BCE" },
    img: "prehistory",
    credit: "Wadi Sura rock art, Gilf Kebir — Roland Unger · CC BY-SA 3.0",
    kid: "قبل الأهرامات بكتير، كان الناس عايشين على ضفّة النيل، بيزرعوا ويربّوا بقر. وكانوا بيدفنوا موتاهم ومعاهم أكل وأدوات، كأنهم بيجهّزوا لهم سفر. الحاجات اللي سابوها هي أول حكاية مصرية وصلت لنا.",
    research: [
      "قبل ما تظهر الكتابة، كان النيل بيجمع الناس على ضفافه من آلاف السنين. في مريمدة بني سلامة في الدلتا، والنبطا بلاية في الصحرا الغربية، وفي البداري ونقادة في الصعيد، لقوا بيوت ومخازن غلال ومقابر.",
      "آخر مرحلة قبل الأسرات، نقادة التانية والتالتة، بانت فيها علامات مدن وحكم مركزي وفوارق اجتماعية واضحة في المقابر. منها خرجت أول دولة موحّدة حوالي 3100 ق.م."
    ],
    chips: { ar: ["نقادة", "النبطا بلاية", "فخار مزيّن"], en: ["Naqada", "Nabta Playa", "Decorated pottery"] },
    review: false
  },
  {
    id: "ancient",
    num: "02",
    name: { ar: "مصر القديمة", en: "Ancient Egypt" },
    dates: { ar: "حوالي 3100 – 332 ق.م", en: "c. 3100 – 332 BCE" },
    img: "giza-air",
    credit: "Giza plateau from the air — Raimond Spekking · CC BY-SA 4.0",
    kid: "ده زمن الفراعنة. بنوا أهرامات، وكتبوا بالهيروغليفية، وعبدوا آلهة كتير. الهرم الأكبر في الجيزة عمره أكتر من 4500 سنة، واتبني من غير أي ماكينة حديثة.",
    research: [
      "من توحيد مصر حوالي 3100 ق.م، مروراً بالدولة القديمة (أهرامات سقارة والجيزة)، فالدولة الوسطى، فالدولة الحديثة اللي وصلت حدودها للنوبة والشام، لحد العصر المتأخر.",
      "الهرم الأكبر اتبني في عهد خوفو حوالي 2560 ق.م. الأهرامات مش مقابر بس: هي جزء من هضبة فيها معابد وطرق ومقابر نبلاء ومدينة عمال، وكلها مسجّلة في قائمة اليونسكو."
    ],
    chips: { ar: ["خوفو", "الأهرامات", "الهيروغليفية", "وادي الملوك"], en: ["Khufu", "The pyramids", "Hieroglyphs", "Valley of the Kings"] },
    review: false
  },
  {
    id: "ptolemaic",
    num: "03",
    name: { ar: "العصر البطلمي", en: "Ptolemaic Period" },
    dates: { ar: "332 – 30 ق.م", en: "332 – 30 BCE" },
    img: "philae",
    credit: "Philae temple, Aswan — Hesham Farouk Ragab · CC BY-SA 4.0",
    kid: "الإسكندرية في الوقت ده كان فيها مكتبة ضخمة ومنارة عالية. ملوكها كانوا بيتكلموا يوناني، بس سابوا للمصريين معابدهم وعاداتهم.",
    research: [
      "الإسكندر دخل مصر سنة 332 ق.م، وبعد موته حكمها بطليموس الأول ونسله لحد كليوباترا السابعة. العاصمة بقت الإسكندرية، وفيها المكتبة والفنار، وفيها اتبنت معابد زي فيلة وإدفو ودندرة.",
      "حجر رشيد، المكتوب سنة 196 ق.م بثلاث خطوط، هو اللي فتح باب قراءة الهيروغليفية سنة 1822. المعابد البطلمية لسه واقفة، وفيها نقوش بتشرح الطقوس بالتفصيل."
    ],
    chips: { ar: ["الإسكندرية", "فيلة", "حجر رشيد"], en: ["Alexandria", "Philae", "Rosetta Stone"] },
    review: false
  },
  {
    id: "roman",
    num: "04",
    name: { ar: "العصر الروماني", en: "Roman Egypt" },
    dates: { ar: "30 ق.م – 641 م", en: "30 BCE – 641 CE" },
    img: "qaitbay",
    credit: "Citadel of Qaitbay, Alexandria — لا روسا · CC BY-SA 3.0",
    kid: "الرومان خدوا مصر، وبقى القمح اللي بيتزرع هنا بيروح لروما. في نفس الوقت المسيحية وصلت مصر وانتشرت، وبدأ الناس يكتبوا بالقبطي.",
    research: [
      "بعد كليوباترا السابعة سنة 30 ق.م، مصر بقت ولاية رومانية يحكمها والي من الإسكندرية، والقمح المصري كان من أهم موارد الإمبراطورية.",
      "في القرون دي انتشرت المسيحية، واتكوّنت أبرشيات، وبدأت الرهبنة تاخد شكلها المنظّم. اللغة القبطية، آخر مراحل المصرية القديمة، بقت لغة الكتابة اليومية والطقوس.",
      "صورة العصر هنا مش معبد روماني: القلعة اللي في الصورة مبنية على مكان فنار الإسكندرية القديم، من غير ما ندّعي إنها أثر روماني."
    ],
    chips: { ar: ["ولاية رومانية", "قمح", "بداية القبطية"], en: ["Roman province", "Grain", "Coptic beginnings"] },
    review: true,
    reviewNote: "الصورة توضيحية لمكان فنار الإسكندرية، مش أثر من العصر الروماني نفسه. محتاجة صورة أثر روماني مباشرة (مثل المسرح الروماني بالإسكندرية)."
  },
  {
    id: "coptic",
    num: "05",
    name: { ar: "العصر القبطي", en: "Coptic Egypt" },
    dates: { ar: "من القرن الأول الميلادي", en: "From the 1st century CE" },
    img: "hanging-church",
    credit: "The Hanging Church, Coptic Cairo — Berthold Werner · CC BY-SA 3.0",
    kid: "في الصحرا، ناس سابوا الدنيا وعاشوا في أديرة، وكانوا يصلّوا ويشتغلوا بالزراعة ونسخ الكتب. الأديرة دي لسه موجودة، وفيها مخطوطات عمرها أكتر من ألف سنة.",
    research: [
      "المسيحية وصلت مصر في القرن الأول، والقرن الرابع شاف تنظيم الرهبنة على يد أنطونيوس وباخوميوس، وده انتشر بعد كده في العالم المسيحي كله.",
      "الأديرة البيضاء والحمراء في سوهاج، ودير الأنبا أنطونيوس في الصحرا الشرقية، وكنائس مصر القديمة في القاهرة. القبطية لسه لغة الصلاة، وفيها مخطوطات محفوظة في المتاحف والأديرة."
    ],
    chips: { ar: ["الرهبنة", "دير الأنبا أنطونيوس", "اللغة القبطية"], en: ["Monasticism", "St Anthony's Monastery", "Coptic language"] },
    review: false
  },
  {
    id: "islamic",
    num: "06",
    name: { ar: "العصر الإسلامي", en: "Islamic Egypt" },
    dates: { ar: "641 – 1517 م (ودول عثمانية بعدها)", en: "641 – 1517 CE (then Ottoman rule)" },
    img: "muizz",
    credit: "Muizz Street, Islamic Cairo — Vyacheslav Argenberg · CC BY 4.0",
    kid: "لما المسلمين دخلوا مصر، بنوا مدينة جديدة اسمها الفسطاط. وبعدها كل دولة بقت تبني جامع أكبر، لحد ما القاهرة بقى فيها شوارع كاملة من الجوامع والأسواق.",
    research: [
      "عمرو بن العاص دخل مصر سنة 641 وبنى الفسطاط. بعدها الدولة الطولونية (868)، فالفاطمية اللي أسست القاهرة سنة 969، فالأيوبية مع صلاح الدين (1171)، فالمملوكية من 1250 لـ1517.",
      "القاهرة المملوكية هي اللي فيها شارع المعز ومساجد السلطان حسن وقلاوون ومجموعة قايتباي. الحرف اللي في الأسواق دي لسه شغالة، وبعضها مسجّل في قائمة التراث العالمي."
    ],
    chips: { ar: ["الفسطاط", "شارع المعز", "مسجد السلطان حسن"], en: ["Fustat", "Muizz Street", "Sultan Hassan Mosque"] },
    review: false
  },
  {
    id: "muhammad-ali",
    num: "07",
    name: { ar: "أسرة محمد علي", en: "The Muhammad Ali Dynasty" },
    dates: { ar: "1805 – 1952", en: "1805 – 1952" },
    img: "muhammad-ali",
    credit: "Muhammad Ali Mosque, Cairo Citadel — Ahmed Ragheb 97 · CC BY-SA 3.0",
    kid: "محمد علي بنى جامع كبير في القلعة، وبنى مدارس وجيش. وبعده بمدة، حفروا قناة السويس اللي خلّت السفن تعدّي من البحر المتوسط للبحر الأحمر.",
    research: [
      "محمد علي حكم من 1805، وبنى جيش نظامي ومدارس ومصانع، وبعت بعثات للخارج. حفيده إسماعيل افتتح قناة السويس سنة 1869، وبعدها الاحتلال البريطاني سنة 1882.",
      "ثورة 1919، ودستور 1923، وصعود الحركة الوطنية، لحد حركة 1952 اللي أنهت الملكية. الفترة دي هي اللي شكّلت مؤسسات الدولة الحديثة، ومعاها ديون وسياسات أثرت على ملكية الأرض."
    ],
    chips: { ar: ["قناة السويس", "ثورة 1919", "القلعة"], en: ["Suez Canal", "1919 Revolution", "The Citadel"] },
    review: false
  },
  {
    id: "modern",
    num: "08",
    name: { ar: "العصر الحديث", en: "Modern Egypt" },
    dates: { ar: "1952 – النهارده", en: "1952 – today" },
    img: "biblio",
    credit: "Bibliotheca Alexandrina — Mono Abo-Abda · CC BY-SA 4.0",
    kid: "بعد 1952 مصر بقت جمهورية. اتبنى السد العالي، وحصلت حرب 1973، وبعدها السلام، وبعدين ثورة 2011. والنهارده في متحف جديد كبير جنب الأهرامات.",
    research: [
      "بعد 1952 بقت مصر جمهورية، وتأميم قناة السويس سنة 1956، وبناء السد العالي اللي افتتح سنة 1971، وحرب 1973، ومعاهدة السلام 1979، ثم ثورة 2011 ومسار دستوري جديد من 2014.",
      "الثقافة في الفترة دي أنتجت سينما ومسرح وأدب وموسيقى وصلت لكل العالم العربي. والمتحف المصري الكبير في الجيزة اتفتح في نوفمبر 2025.",
      "التواريخ السياسية القريبة من 2011 لـ2025 محتاجة مراجعة تحريرية قبل النشر النهائي."
    ],
    chips: { ar: ["السد العالي", "المتحف المصري الكبير", "السينما المصرية"], en: ["Aswan High Dam", "Grand Egyptian Museum", "Egyptian cinema"] },
    review: true,
    reviewNote: "افتتاح المتحف المصري الكبير (نوفمبر 2025) والأحداث السياسية 2011–2025: تحتاج مراجعة تحريرية على مصدر رسمي قبل النشر."
  }
];

export const scenes = [
  {
    id: 1,
    img: "giza-panorama",
    credit: "Giza plateau — kallerna · CC BY-SA 3.0",
    title: { ar: "الأرض قبل الهرم", en: "The ground before the pyramid" },
    year: { ar: "حوالي 2560 ق.م — هضبة الجيزة", en: "c. 2560 BCE — the Giza plateau" },
    recon: true,
    narration: {
      kids: "أنا هُدهُد، مرشدك في الصحرا دي. بصّ قدامك: ده جبل حجر جيري، لسه مفيش هرم خالص. شايف الناس اللي واقفين؟ بيشدّوا حبل، وبيرسموا خط على الرملة. الخط ده هو اللي هيحدّد وش الهرم.",
      researcher: "قبل أول حجر، كان لازم يتحدد اتجاه الشمال بدقة. المصري القديم كان بيرصد النجوم بأدوات زي الخيط والشاقول والمِرخِت، والنتيجة إن قاعدة الهرم الأكبر متظبطة على الجهات الأصلية بفارق دقايق قوسية قليلة. الطريقة نفسها بالظبط لسه محل نقاش بين الباحثين."
    },
    sub: {
      en: { kids: "I'm Hudhud, your guide. This is a limestone plateau, and there is no pyramid yet. Those people are pulling a rope and drawing a line in the sand. That line decides which way the pyramid will face.", researcher: "Before the first block, north had to be fixed precisely. Egyptian surveyors watched the stars with cords, plumb bobs and the merkhet, and the Great Pyramid's base is aligned to the cardinal points within a few arcminutes. The exact method is still debated." }
    },
    hotspots: [
      { x: 26, y: 62, t: { ar: "الخط على الأرض", en: "The line on the ground" },
        body: { ar: "قاعدة الهرم الأكبر طول ضلعها حوالي 230 متر، ومتظبطة على الشمال الحقيقي بفارق دقايق قوسية قليلة. ده مقاس بالناس، مش تقدير.", en: "The Great Pyramid's base is about 230 m per side, aligned to true north within a few arcminutes. This is measured, not estimated." },
        status: "confirmed" },
      { x: 62, y: 48, t: { ar: "الجبل نفسه", en: "The bedrock" },
        body: { ar: "الهرم مش مبني على رملة: أساسه صخر جيري من الهضبة نفسها، وفي أجزاء منه الصخر ده اتسوّى واستُخدم كأساس.", en: "The pyramid does not sit on sand: its foundation is the plateau's own limestone, and in places the bedrock was levelled and used as the base." },
        status: "confirmed" },
      { x: 78, y: 70, t: { ar: "طريقة الرصد", en: "How they sighted north" },
        body: { ar: "أشهر التفسيرات إنهم رصدوا نجم قريب من القطب أو ظل الشمس. مفيش نص مصري بيشرح الطريقة خطوة بخطوة، فالتفصيل ده مختلف عليه.", en: "The common explanations use a near-circumpolar star or shadows. No Egyptian text describes the procedure step by step, so the detail is disputed." },
        status: "disputed" }
    ],
    facts: {
      confirmed: { ar: ["القاعدة متظبطة على الجهات الأصلية بدقة عالية", "طول الضلع حوالي 230 متر", "الأساس صخر جيري من الهضبة"], en: ["Base aligned to cardinal points with high precision", "Side length about 230 m", "Foundation is plateau limestone"] },
      disputed: { ar: ["طريقة الرصد بالتفصيل", "هل استخدموا نجماً واحداً أم أكثر"], en: ["The exact sighting method", "One star or several"] }
    },
    sources: ["UNESCO 86", "Harvard Giza Project"]
  },
  {
    id: 2,
    img: "philae",
    credit: "Philae temple, Aswan — Hesham Farouk Ragab · CC BY-SA 4.0",
    title: { ar: "الحجر بييجي من فين", en: "Where the stone comes from" },
    year: { ar: "محاجر طرة وأسوان", en: "Tura and Aswan quarries" },
    recon: true,
    narration: {
      kids: "الحجر مش كله من مكان واحد. القلب من الصحرا اللي حوالينا. والوش الأبيض اللي كان بيلمع، جاي من شرق النيل. والجرانيت جاي من أسوان، من آخر الجنوب. يعني الهرم ده اتبنى بحدود مصر كلها.",
      researcher: "قلب الهرم من الحجر الجيري المحلي. الوش الخارجي من حجر طرة الأبيض، من الضفة الشرقية للنيل. والجرانيت من أسوان، على بعد أكتر من ثمانمية كيلومتر. النقل كان بالنيل، وده مؤكد من مسارات قديمة وبرديات ومراكب."
    },
    sub: {
      en: { kids: "The stone did not come from one place. The core is local. The white facing that used to shine came from the east bank of the Nile. The granite came from Aswan, far to the south. Egypt's borders built this.", researcher: "The core is local limestone. The outer casing was fine white Tura limestone from the east bank. Granite came from Aswan, over 800 km away. Transport was by river, attested by tracks, papyri and boats." }
    },
    hotspots: [
      { x: 34, y: 58, t: { ar: "حجر طرة", en: "Tura limestone" },
        body: { ar: "الكسوة الخارجية كانت من طرة، على الضفة الشرقية للنيل. الحجر ده ناعم وأبيض، ولسه فيه بقايا كسوة في هرم خفرع.", en: "The casing was Tura limestone from the east bank: fine, white, and still visible on Khafre's pyramid." },
        status: "confirmed" },
      { x: 68, y: 40, t: { ar: "جرانيت أسوان", en: "Aswan granite" },
        body: { ar: "الجرانيت استُخدم في غرف الدفن وسداداتها، وجاي من أسوان. النقل بالنيل كان أرخص وأسرع من البر.", en: "Granite was used for the burial chambers and portcullis slabs. It came from Aswan; the river was the practical route." },
        status: "confirmed" },
      { x: 52, y: 74, t: { ar: "المراكب", en: "The boats" },
        body: { ar: "فيه بردية من وادي الجرف (عهد خوفو) بتسجّل رحلات مراكب لنقل حجر طرة. تفاصيل شكل المركب وحجمها لسه فيها اجتهاد.", en: "The Wadi al-Jarf papyri from Khufu's reign log boat crews moving Tura stone. Boat design details remain reconstructed." },
        status: "confirmed" }
    ],
    facts: {
      confirmed: { ar: ["الكسوة من طرة شرق النيل", "الجرانيت من أسوان", "النقل النهري موثّق ببرديات"], en: ["Casing from Tura, east bank", "Granite from Aswan", "River transport documented in papyri"] },
      disputed: { ar: ["عدد الرحلات وحجم كل مركب", "مسار الرحلة بالتفصيل"], en: ["Number of trips and boat capacity", "The exact route"] }
    },
    sources: ["Wadi al-Jarf papyri", "Harvard Giza Project"]
  },
  {
    id: 3,
    img: "djoser",
    credit: "Step Pyramid of Djoser, Saqqara — Wknight94 · CC BY-SA 3.0",
    title: { ar: "إزاي طلع الحجر لفوق", en: "How the stone went up" },
    year: { ar: "نقطة الخلاف الكبيرة", en: "The big open question" },
    recon: true,
    narration: {
      kids: "وهنا السؤال الكبير: إزاي طلّعوا الحجر لفوق؟ فيه أفكار كتير، ومحدش مننا شاف بعينه. اختار إنت، وإحنا نجرب مع بعض.",
      researcher: "رفع الحجر هو أكتر جزء مختلف عليه. المنحدر المستقيم، والمنحدر الحلزوني، والمنحدر الداخلي، كلهم فرضيات. الأدلة غير مباشرة: مساحة الموقع، وبقايا منحدرات، وعلامات على الحجر نفسه."
    },
    sub: {
      en: { kids: "Here is the big question: how did the stone go up? There are many ideas, and nobody watched it happen. You choose, and we try it together.", researcher: "Lifting is the most disputed part. A straight ramp, a spiral ramp, and an internal ramp are all hypotheses. The evidence is indirect: site space, ramp remains, and marks on the stone." }
    },
    hotspots: [
      { x: 30, y: 52, t: { ar: "الزلاجة والطين", en: "Sledge and wet sand" },
        body: { ar: "فيه تجارب بتقول إن ترطيب الرمل قدام الزلاجة بيقلل الاحتكاك للنص تقريباً. التجربة اتعملت في ظروف حديثة، مش على هرم حقيقي.", en: "Experiments show wetting sand ahead of a sledge can roughly halve friction. That was tested under modern conditions, not on a real pyramid." },
        status: "confirmed" },
      { x: 66, y: 36, t: { ar: "علامات المحاجر", en: "Quarry marks" },
        body: { ar: "على أحجار الأهرامات فيه علامات بالحبر الأحمر وأسماء شلل عمل، زي «أصدقاء خوفو». دي أسماء فرق، مش توقيعات فنانين.", en: "Blocks carry red-ochre marks and gang names such as 'Friends of Khufu'. These are work-crew names, not artists' signatures." },
        status: "confirmed" },
      { x: 50, y: 76, t: { ar: "المنحدرات", en: "Ramps" },
        body: { ar: "بقايا منحدرات اتلقت في مواقع تانية، ومساحة الهضبة تسمح بمنحدر، لكن مفيش منحدر كامل اتلقي للهرم الأكبر. عشان كده كل خطة رفع هي فرضية.", en: "Ramp remains exist at other sites, and the plateau has room, but no complete ramp for the Great Pyramid has been found. Every lifting scheme stays a hypothesis." },
        status: "disputed" }
    ],
    choice: {
      q: { ar: "اختار الخطة اللي عايز تجرّبها", en: "Pick the plan you want to try" },
      options: [
        { k: "straight", label: { ar: "منحدر مستقيم", en: "Straight ramp" },
          outcome: { ar: "منحدر واحد طويل. المشكلة إن طوله كان هيبقى ضخم جداً، ومساحة الهضبة مش هتكفي لآخر ارتفاع. الفكرة ممكنة رياضياً، لكن التنفيذ الكامل مش مدعوم بأثر.", en: "One long ramp. The problem is scale: the ramp gets enormous near the top, and the plateau may not have room. Mathematically possible, not supported by a complete find." },
          status: "disputed" },
        { k: "spiral", label: { ar: "منحدر حلزوني", en: "Spiral ramp" },
          outcome: { ar: "منحدر بيلف حول الهرم. بيوفّر مساحة، لكن اللف بيمنع القياس والرؤية المستقيمة، ومفيش بقايا حلزونية اتلقت على الهرم.", en: "A ramp wrapping the pyramid. It saves space, but corners block sightlines and measurement, and no spiral remains have been found on the pyramid." },
          status: "disputed" },
        { k: "internal", label: { ar: "منحدر داخلي", en: "Internal ramp" },
          outcome: { ar: "فرضية حديثة بتقول إن جزء من الرفع كان جوه البنية نفسها، مدعومة بمسح ميكروي للفراغات. لسه محتاجة تحقق مستقل قبل ما تتقال كحقيقة.", en: "A recent hypothesis places part of the lift inside the structure, based on micro-scanning of voids. It needs independent verification before being stated as fact." },
          status: "disputed" }
      ]
    },
    facts: {
      confirmed: { ar: ["الزلاجات مستخدمة وموثّقة", "علامات شلل العمل على الحجر", "بقايا منحدرات في مواقع أخرى"], en: ["Sledges are attested", "Work-gang marks on blocks", "Ramp remains at other sites"] },
      disputed: { ar: ["نظام الرفع في الهرم الأكبر", "عدد العمال", "مدة البناء"], en: ["The lifting system at Giza", "Number of workers", "Build duration"] }
    },
    sources: ["Harvard Giza Project", "Ministry of Tourism and Antiquities"]
  },
  {
    id: 4,
    img: "nubia",
    credit: "Nubian musicians, Aswan — Mohammed Moussa · CC BY-SA 4.0",
    title: { ar: "القرية اللي حوالين الهرم", en: "The town around the pyramid" },
    year: { ar: "مدينة العمال", en: "The workers' town" },
    recon: true,
    narration: {
      kids: "الهرم مش لوحده. حواليه كانت قرية كاملة: مخابز، ومكان بيعملوا فيه جعة، وبيوت للعمال. الناس دي كانت بتاكل وتتداوى، وكان ليهم أسماء وشلل، يعني فرق شغل.",
      researcher: "حفريات قرية العمال في هضبة الجيزة كشفت مخابز ومصانع ومقابر للعاملين. وعلامات المحاجر وأسماء شلل العمل، زي «أصدقاء خوفو»، موثقة. ده يدعم إن البناة عمال منظمين بأجر ومعيشة، وبيصحّح صورة العبودية الشائعة."
    },
    sub: {
      en: { kids: "The pyramid was not alone. Around it was a whole town: bakeries, a brewery, and houses for workers. They ate, they were treated when hurt, and they had names and crews.", researcher: "Excavations of the workers' town at Giza revealed bakeries, workshops and cemeteries for labourers. Quarry marks and gang names like 'Friends of Khufu' are documented. This supports organised, provisioned labour rather than the popular slavery image." }
    },
    hotspots: [
      { x: 36, y: 46, t: { ar: "المخبز", en: "The bakery" },
        body: { ar: "في المدينة لقوا أفران ومخازن حبوب وأدوات خبز بكميات كبيرة. الأكل كان جزء من تنظيم العمل، مش ترف.", en: "Excavators found ovens, grain stores and baking tools in bulk. Food was part of labour organisation, not luxury." },
        status: "confirmed" },
      { x: 58, y: 62, t: { ar: "العظام والإصابات", en: "Bones and injuries" },
        body: { ar: "هياكل عظمية بتورّي إصابات وكسور اتظبطت، وده مؤشر على رعاية طبية. الاستنتاج ده مبني على قراءة العظام، ودرجته بتختلف من دراسة للتانية.", en: "Skeletons show healed fractures, suggesting care. That reading comes from the bones themselves and varies between studies." },
        status: "disputed" },
      { x: 74, y: 40, t: { ar: "أسماء الشلل", en: "Gang names" },
        body: { ar: "أسماء زي «أصدقاء خوفو» و«الشلة القوية» مكتوبة على الحجر. ده بيقول لنا إن العمل كان منظّم في فرق، مش عمالة سايبة.", en: "Names like 'Friends of Khufu' and 'the strong gang' are painted on blocks: work was organised in crews." },
        status: "confirmed" }
    ],
    choice: {
      q: { ar: "تحب تعمل إيه هنا؟", en: "What do you want to do here?" },
      options: [
        { k: "bakery", label: { ar: "تدخل المخبز", en: "Step into the bakery" },
          outcome: { ar: "في المخبز، العيش بيتعمل بأعداد كبيرة، ومعاه بصل وسمك ومية. مفيش دليل إن الأكل ده كان رفاهية؛ هو كان وقود العمل اليومي.", en: "In the bakery, bread is made in bulk, with onions, fish and water. Nothing suggests luxury: this was daily fuel for work." },
          status: "recon" },
        { k: "crew", label: { ar: "تقعد مع شلة العمل", en: "Sit with a work crew" },
          outcome: { ar: "الشلل كانت ليها أسماء وعلامات، وبتشتغل في مهام محددة. تفاصيل يوم العمل بالظبط (عدد الساعات، الأجر) لسه محل دراسة، فمش هنخترعها.", en: "Crews had names and marks and were assigned specific tasks. Exact shift length and wages are still studied, so we do not invent them." },
          status: "disputed" }
      ]
    },
    facts: {
      confirmed: { ar: ["مدينة عمال ومخابز في الجيزة", "أسماء شلل على الحجر", "مقابر للعاملين"], en: ["Workers' town and bakeries at Giza", "Crew names on blocks", "Cemeteries for labourers"] },
      disputed: { ar: ["عدد العمال بالظبط", "نظام الأجر بالتفصيل"], en: ["Exact workforce size", "Wage system in detail"] }
    },
    sources: ["Harvard Giza Project", "Ancient Egypt Research Associates"]
  },
  {
    id: 5,
    img: "sphinx",
    credit: "Great Sphinx of Giza — Petar Milošević · CC BY-SA 4.0",
    title: { ar: "اللي فضل", en: "What is left" },
    year: { ar: "النهارده", en: "Today" },
    recon: false,
    narration: {
      kids: "بص على الهرم النهارده. زمان كان ليه وش أبيض ناعم بيلمع في الشمس، والوش ده اتشال على مر القرون. والقمة كمان ناقصة. اللي شايفه دلوقتي هو القلب، مش الصورة الأصلية.",
      researcher: "الهرم الأكبر اتبني حوالي ألفين وخمسمية وستين قبل الميلاد. ارتفاعه الأصلي مية وستة وأربعين متر وستين سنتي، ودلوقتي مية وتمانين متر وخمسين. كسوته الخارجية اتشالت في العصور الوسطى واستُخدمت في مباني القاهرة. وتقدير عدد الأحجار حوالي اتنين مليون وتلاتمية ألف، وهو تقدير شائع مش حصر دقيق."
    },
    sub: {
      en: { kids: "Look at the pyramid today. It once had a smooth white face that shone in the sun, and that face was taken away over the centuries. The top is missing too. What you see now is the core, not the original picture.", researcher: "The Great Pyramid was built around 2560 BCE. Its original height was 146.6 m; today it is 138.5 m. Its casing was removed in the medieval period and used in Cairo's buildings. The 2.3 million block figure is a common estimate, not an exact count." }
    },
    hotspots: [
      { x: 40, y: 34, t: { ar: "الكسوة المفقودة", en: "The missing casing" },
        body: { ar: "الكسوة الجيرية الناعمة اتشالت على مر القرون واستُخدمت في مباني القاهرة. اللي فاضل هو الحجر الخشن.", en: "The smooth limestone casing was removed over centuries and reused in Cairo's buildings. What remains is the rough core." },
        status: "confirmed" },
      { x: 62, y: 50, t: { ar: "الارتفاع", en: "Height" },
        body: { ar: "الأصلي 146.6 متر، والحالي 138.5 متر. الأرقام دي مقاسة، لكن اختلافات طفيفة بتظهر بين المصادر حسب طريقة القياس.", en: "146.6 m originally, 138.5 m today. These are measured values, though small differences appear between sources." },
        status: "confirmed" },
      { x: 52, y: 70, t: { ar: "عدد الأحجار", en: "Block count" },
        body: { ar: "2.3 مليون حجر رقم مشهور ومتكرر، لكنه تقدير مش عدد اتعدّ واحد واحد.", en: "2.3 million blocks is a widely repeated estimate, not a counted total." },
        status: "review" }
    ],
    facts: {
      confirmed: { ar: ["الارتفاع الأصلي 146.6 متر", "الكسوة اتشالت في العصور الوسطى", "الحجر الجيري الأساسي من الجيزة"], en: ["Original height 146.6 m", "Casing removed in the medieval period", "Core limestone from Giza"] },
      disputed: { ar: ["عدد الأحجار بالظبط", "مدة البناء", "عدد العمال"], en: ["Exact block count", "Build duration", "Workforce size"] }
    },
    sources: ["UNESCO 86", "Harvard Giza Project"]
  }
];

export const sources = [
  { t: { ar: "اليونسكو — ممفيس وجبانتها والأهرامات", en: "UNESCO — Memphis and its Necropolis" }, u: "https://whc.unesco.org/en/list/86/" },
  { t: { ar: "مشروع الجيزة — جامعة هارفارد", en: "Harvard Giza Project" }, u: "https://giza.fas.harvard.edu/" },
  { t: { ar: "وزارة السياحة والآثار — المواقع الأثرية", en: "Ministry of Tourism and Antiquities" }, u: "https://egymonuments.gov.eg/" },
  { t: { ar: "المجلس الأعلى للآثار — الجيزة", en: "Supreme Council of Antiquities — Giza" }, u: "https://egymonuments.gov.eg/archaeological-sites/giza-plateau/" }
];
