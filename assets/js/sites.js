/* دليل المواقع الأثرية المفتوحة للزيارة — بيانات أساسية.
   قاعدة: أي حقل مش متأكد منه مكتوب عليه يحتاج مراجعة، ومفيش أسعار ولا مواعيد مخترعة. */
export const govs = [
  { id: "cairo", ar: "القاهرة", en: "Cairo" },
  { id: "giza", ar: "الجيزة", en: "Giza" },
  { id: "alex", ar: "الإسكندرية", en: "Alexandria" },
  { id: "luxor", ar: "الأقصر", en: "Luxor" },
  { id: "aswan", ar: "أسوان", en: "Aswan" },
  { id: "qena", ar: "قنا", en: "Qena" },
  { id: "sohag", ar: "سوهاج", en: "Sohag" },
  { id: "minya", ar: "المنيا", en: "Minya" },
  { id: "redsea", ar: "البحر الأحمر", en: "Red Sea" },
  { id: "sinai", ar: "جنوب سيناء", en: "South Sinai" },
  { id: "matrouh", ar: "مطروح", en: "Matrouh" }
];

export const types = [
  { id: "pyramid", ar: "أهرامات وجبانات", en: "Pyramids and cemeteries" },
  { id: "temple", ar: "معابد", en: "Temples" },
  { id: "city", ar: "مدن أثرية", en: "Ancient towns" },
  { id: "tomb", ar: "مقابر", en: "Tombs" },
  { id: "mosque", ar: "مساجد", en: "Mosques" },
  { id: "church", ar: "كنائس وأديرة", en: "Churches and monasteries" },
  { id: "fort", ar: "قلاع وحصون", en: "Forts and citadels" },
  { id: "roman", ar: "آثار رومانية", en: "Roman remains" }
];

export const sites = [
  { id:"giza", name:{ar:"أهرامات الجيزة وأبو الهول",en:"Giza pyramids and the Sphinx"}, gov:"giza", area:{ar:"الجيزة، هضبة الجيزة",en:"Giza plateau"}, era:"ancient", type:"pyramid", img:"giza-air",
    why:{ar:"أكبر بناء حجري في العالم القديم، ومعاه أبو الهول ومعابد الوادي ومقابر النبلاء ومدينة العمال.",en:"The largest stone structure of the ancient world, with the Sphinx, valley temples, nobles' tombs and the workers' town."}, ready:false },
  { id:"saqqara", name:{ar:"سقارة — هرم زوسر",en:"Saqqara — Step Pyramid of Djoser"}, gov:"giza", area:{ar:"الجيزة، سقارة",en:"Saqqara, Giza"}, era:"ancient", type:"pyramid", img:"djoser",
    why:{ar:"أقدم هرم في مصر، بناه إمحوتب في عهد زوسر، وحواليه جبانة عمرها آلاف السنين.",en:"Egypt's oldest pyramid, built by Imhotep for Djoser, inside a cemetery used for millennia."}, ready:false },
  { id:"memphis", name:{ar:"ممفيس (ميت رهينة)",en:"Memphis (Mit Rahina)"}, gov:"giza", area:{ar:"الجيزة، البدرشين",en:"Badrashin, Giza"}, era:"ancient", type:"city",
    why:{ar:"أول عاصمة لمصر الموحدة، وفيها تمثال رمسيس الثاني الضخم.",en:"The first capital of unified Egypt, home to the colossal statue of Ramesses II."}, ready:false },
  { id:"karnak", name:{ar:"معبد الكرنك",en:"Karnak Temple"}, gov:"luxor", area:{ar:"الأقصر، الكرنك",en:"Karnak, Luxor"}, era:"ancient", type:"temple",
    why:{ar:"أكبر مجمع معابد في مصر، بنى فيه ملوك الدولة الحديثة على مدى قرون.",en:"Egypt's largest temple complex, built by New Kingdom kings over centuries."}, ready:false },
  { id:"luxor-temple", name:{ar:"معبد الأقصر",en:"Luxor Temple"}, gov:"luxor", area:{ar:"الأقصر، كورنيش النيل",en:"Luxor corniche"}, era:"ancient", type:"temple",
    why:{ar:"معبد داخل المدينة نفسها، وفيه نقوش رومانية فوق المصرية.",en:"A temple inside the modern city, with Roman reliefs carved over Egyptian ones."}, ready:false },
  { id:"valley-kings", name:{ar:"وادي الملوك",en:"Valley of the Kings"}, gov:"luxor", area:{ar:"الأقصر، البر الغربي",en:"West Bank, Luxor"}, era:"ancient", type:"tomb",
    why:{ar:"مقابر ملوك الدولة الحديثة، ومنها مقبرة توت عنخ آمون اللي اكتشفت 1922.",en:"Tombs of New Kingdom kings, including Tutankhamun's, found in 1922."}, ready:false },
  { id:"hatshepsut", name:{ar:"معبد حتشبسوت (الدير البحري)",en:"Temple of Hatshepsut (Deir el-Bahari)"}, gov:"luxor", area:{ar:"الأقصر، البر الغربي",en:"West Bank, Luxor"}, era:"ancient", type:"temple",
    why:{ar:"معبد جنائزي مبني في وش الجبل، وشرفاته مدرّجة.",en:"A mortuary temple cut into the cliff face, with terraced colonnades."}, ready:false },
  { id:"philae", name:{ar:"معبد فيلة",en:"Philae Temple"}, gov:"aswan", area:{ar:"أسوان، جزيرة أجيليكا",en:"Agilkia Island, Aswan"}, era:"ptolemaic", type:"temple", img:"philae",
    why:{ar:"معبد الإلهة إيزيس، اتنقل حجر حجر في الستينيات عشان ينجو من غرق السد العالي.",en:"The temple of Isis, moved stone by stone in the 1960s to save it from the rising lake."}, ready:true },
  { id:"abu-simbel", name:{ar:"أبو سمبل",en:"Abu Simbel"}, gov:"aswan", area:{ar:"أسوان، النوبة",en:"Nubia, Aswan"}, era:"ancient", type:"temple",
    why:{ar:"معبدان لرمسيس الثاني ونفرتاري منحوتان في الصخر، واتنقلوا كذلك في الستينيات.",en:"Two temples of Ramesses II and Nefertari cut into rock, also relocated in the 1960s."}, ready:false },
  { id:"edfu", name:{ar:"معبد حورس بإدفو",en:"Temple of Horus at Edfu"}, gov:"qena", area:{ar:"قنا، إدفو",en:"Edfu, Qena"}, era:"ptolemaic", type:"temple",
    why:{ar:"من أكمل المعابد البطلمية حفظاً، وسقفه وبرجه لسه واقفين.",en:"One of the best-preserved Ptolemaic temples, with its roof and pylon intact."}, ready:false },
  { id:"kom-ombo", name:{ar:"معبد كوم أمبو",en:"Kom Ombo Temple"}, gov:"aswan", area:{ar:"أسوان، كوم أمبو",en:"Kom Ombo, Aswan"}, era:"ptolemaic", type:"temple",
    why:{ar:"معبد مزدوج لسوبك وحورس، وفي جدرانه أول تصوير لأدوات طبية.",en:"A double temple to Sobek and Horus, with the earliest depictions of surgical tools."}, ready:false },
  { id:"dendera", name:{ar:"معبد دندرة",en:"Dendera Temple"}, gov:"qena", area:{ar:"قنا، دندرة",en:"Dendera, Qena"}, era:"ptolemaic", type:"temple",
    why:{ar:"سقفه محفوظ وفيه خريطة فلكية، ومكرّس للإلهة حتحور.",en:"A preserved ceiling with an astronomical map, dedicated to the goddess Hathor."}, ready:false },
  { id:"abydos", name:{ar:"أبيدوس",en:"Abydos"}, gov:"sohag", area:{ar:"سوهاج، البلينا",en:"El-Balyana, Sohag"}, era:"ancient", type:"temple",
    why:{ar:"مركز عبادة أوزيريس، وفيه معبد سيتي الأول وقائمة الملوك.",en:"The cult centre of Osiris, with the temple of Seti I and its king list."}, ready:false },
  { id:"red-monastery", name:{ar:"الدير الأحمر (الأنبا بيشوي)",en:"Red Monastery"}, gov:"sohag", area:{ar:"سوهاج، سوهاج",en:"Sohag"}, era:"coptic", type:"church",
    why:{ar:"من أهم الكنائس القبطية، ورسوماتها الجدارية اتلونت من جديد بعد ترميم طويل.",en:"One of the great Coptic churches, its wall paintings recoloured after long restoration."}, ready:false },
  { id:"st-anthony", name:{ar:"دير الأنبا أنطونيوس",en:"Monastery of St Anthony"}, gov:"redsea", area:{ar:"البحر الأحمر، جبل القلزم",en:"Eastern Desert, Red Sea"}, era:"coptic", type:"church",
    why:{ar:"أقدم دير في العالم، ومرتبط ببداية الرهبنة.",en:"The oldest monastery in the world, tied to the beginning of monasticism."}, ready:false },
  { id:"st-catherine", name:{ar:"دير سانت كاترين",en:"Saint Catherine's Monastery"}, gov:"sinai", area:{ar:"جنوب سيناء، سانت كاترين",en:"Saint Catherine, South Sinai"}, era:"coptic", type:"church", img:"sinai",
    why:{ar:"دير من القرن السادس تحت جبل موسى، وفيه مخطوطات وأيقونات نادرة.",en:"A sixth-century monastery below Mount Sinai, with rare manuscripts and icons."}, ready:false },
  { id:"citadel", name:{ar:"قلعة صلاح الدين",en:"Saladin Citadel"}, gov:"cairo", area:{ar:"القاهرة، المقطم",en:"Cairo, Muqattam"}, era:"islamic", type:"fort", img:"muhammad-ali",
    why:{ar:"قلعة بناها صلاح الدين، وفيها جامع محمد علي وقصور ومتاحف.",en:"A citadel built by Saladin, containing the Muhammad Ali Mosque, palaces and museums."}, ready:false },
  { id:"muizz", name:{ar:"شارع المعز",en:"Al-Muizz Street"}, gov:"cairo", area:{ar:"القاهرة، القاهرة الفاطمية",en:"Historic Cairo"}, era:"islamic", type:"mosque", img:"muizz",
    why:{ar:"أطول شارع أثري في القاهرة، فيه مساجد ومدارس وأسواق من العصور الفاطمية والمملوكية.",en:"Cairo's longest historic street, lined with Fatimid and Mamluk mosques, schools and markets."}, ready:false },
  { id:"ibn-tulun", name:{ar:"جامع أحمد بن طولون",en:"Mosque of Ibn Tulun"}, gov:"cairo", area:{ar:"القاهرة، السيدة زينب",en:"Cairo, Sayyida Zeinab"}, era:"islamic", type:"mosque",
    why:{ar:"من أقدم مساجد مصر الباقية بحالتها، وفيه مئذنة ملوية.",en:"One of Egypt's oldest surviving mosques, with a spiral minaret."}, ready:false },
  { id:"hanging-church", name:{ar:"الكنيسة المعلقة",en:"The Hanging Church"}, gov:"cairo", area:{ar:"القاهرة، مصر القديمة",en:"Coptic Cairo"}, era:"coptic", type:"church", img:"hanging-church",
    why:{ar:"كنيسة مبنية فوق برج بابليون، وواحدة من أشهر كنائس مصر القديمة.",en:"A church built over the Babylon Fortress gate, among the most famous in Coptic Cairo."}, ready:false },
  { id:"qaitbay", name:{ar:"قلعة قايتباي",en:"Citadel of Qaitbay"}, gov:"alex", area:{ar:"الإسكندرية، بحري",en:"Alexandria, Bahari"}, era:"islamic", type:"fort", img:"qaitbay",
    why:{ar:"قلعة مملوكية على مكان فنار الإسكندرية القديم.",en:"A Mamluk fort on the site of the ancient Pharos lighthouse."}, ready:false },
  { id:"roman-theatre", name:{ar:"المسرح الروماني",en:"Roman Amphitheatre"}, gov:"alex", area:{ar:"الإسكندرية، كوم الدكة",en:"Kom el-Dikka, Alexandria"}, era:"roman", type:"roman",
    why:{ar:"مسرح روماني من القرن الرابع، اكتشف بالصدفة وأعيد ترميمه.",en:"A fourth-century Roman theatre, found by accident and restored."}, ready:false },
  { id:"pompey", name:{ar:"عمود السواري",en:"Pompey's Pillar"}, gov:"alex", area:{ar:"الإسكندرية، كرموز",en:"Alexandria, Karmouz"}, era:"roman", type:"roman",
    why:{ar:"عمود من الجرانيت الوردي، من أضخم آثار العصر الروماني في المدينة.",en:"A red granite column, among the largest Roman monuments in the city."}, ready:false },
  { id:"siwa-amon", name:{ar:"معبد آمون بسيوة",en:"Temple of Amun, Siwa"}, gov:"matrouh", area:{ar:"مطروح، سيوة",en:"Siwa, Matrouh"}, era:"ptolemaic", type:"temple",
    why:{ar:"معبد في واحة سيوة، ارتبط بوحي آمون الشهير في العالم القديم.",en:"A temple in Siwa oasis, linked to the famous oracle of Amun."}, ready:false },
  { id:"amarna", name:{ar:"تل العمارنة",en:"Tell el-Amarna"}, gov:"minya", area:{ar:"المنيا، المنيا",en:"Minya"}, era:"ancient", type:"city",
    why:{ar:"عاصمة أخناتون، وفيها مقابر النبلاء برسومات أسلوب العمارنة.",en:"Akhenaten's capital, with nobles' tombs painted in the Amarna style."}, ready:false },
  { id:"beni-hassan", name:{ar:"بني حسن",en:"Beni Hasan"}, gov:"minya", area:{ar:"المنيا، بني حسن",en:"Beni Hassan, Minya"}, era:"ancient", type:"tomb",
    why:{ar:"مقابر حكام الأقاليم، فيها تفاصيل نادرة عن الحياة اليومية والرياضة.",en:"Provincial governors' tombs with rare scenes of daily life and sport."}, ready:false }
];

export const visitNote = {
  ar: "مفتوح للزيارة حسب دليل الوزارة — المواعيد والتذاكر «يحتاج مراجعة» قبل النشر.",
  en: "Open to visitors according to the ministry's guide — hours and tickets need review before publishing."
};
