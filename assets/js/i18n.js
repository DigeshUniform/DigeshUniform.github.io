/* ============================================================
   DIGESH — Internationalization (TR / EN / AR)
   Single source of truth for every translatable string.
   Keys are identical across languages, guaranteeing consistent
   structure and wording. Arabic flips the document to RTL.
   ============================================================ */
(function () {
  "use strict";

  const DICT = {
    /* ---------------------- ENGLISH ---------------------- */
    en: {
      "lang.name": "English",
      "brand.tagline": "Textile Atelier — Istanbul",
      "nav.home": "Home",
      "nav.collections": "Collections",
      "nav.technology": "Technology",
      "nav.atelier": "Atelier",
      "nav.contact": "Contact",
      "nav.menu": "Open menu",
      "nav.close": "Close menu",
      "a11y.theme": "Switch light / dark theme",
      "a11y.toTop": "Back to top",

      "cta.discover": "Discover Digesh",
      "cta.explore": "Explore collections",
      "cta.viewAll": "View all collections",
      "cta.viewCollection": "View collection",
      "cta.enquire": "Make an enquiry",
      "cta.requestSamples": "Request samples",
      "cta.technology": "Our technology",
      "cta.story": "Read our story",
      "cta.send": "Send message",

      /* Home — hero */
      "home.hero.eyebrow": "Istanbul · Est. 1986",
      "home.hero.title": "The Material<br>of Distinction",
      "home.hero.sub": "A textile house where centuries of craft meet engineered performance — woven, dyed and finished in Istanbul.",
      "home.hero.scroll": "Scroll to begin",

      /* Home — intro */
      "home.intro.eyebrow": "The House of Digesh",
      "home.intro.title": "Heritage, woven with precision.",
      "home.intro.body": "From raw selvedge denim to ceremonial dress and advanced technical fabrics, Digesh unites the patience of the loom with the rigour of the laboratory. Every metre is conceived, tested and finished to a single standard — uncompromising.",
      "home.intro.stat1.num": "38",
      "home.intro.stat1.label": "Years of craft",
      "home.intro.stat2.num": "120+",
      "home.intro.stat2.label": "Proprietary weaves",
      "home.intro.stat3.num": "26",
      "home.intro.stat3.label": "Countries served",

      /* Home — collections */
      "home.collections.eyebrow": "Collections",
      "home.collections.title": "Five disciplines, one standard.",
      "home.collections.body": "Each collection is a study in a single material language — engineered for those who recognise the difference.",
      "col.denim.name": "Selvedge Denim",
      "col.denim.desc": "Loom-woven indigo, finished by hand and built to age beautifully.",
      "col.heritage.name": "Heritage & Ceremony",
      "col.heritage.desc": "Dress and ceremonial garments, gold-threaded and tailored to order.",
      "col.field.name": "Field & Tactical",
      "col.field.desc": "All-weather field wear engineered for protection and movement.",
      "col.essentials.name": "Technical Essentials",
      "col.essentials.desc": "Refined everyday pieces in performance knits and cottons.",
      "col.accessories.name": "Accessories",
      "col.accessories.desc": "Caps, leather and hardware — finished with the Digesh monogram.",

      /* Home — technology teaser */
      "home.tech.eyebrow": "Material Science",
      "home.tech.title": "Engineered at the fibre.",
      "home.tech.body": "Our atelier and laboratory share one roof. We spin, weave and treat fabrics that regulate temperature, resist the elements and outlast seasons — without ever sacrificing the hand of true textile.",
      "home.tech.f1.title": "Climate-adaptive weaves",
      "home.tech.f1.desc": "Fibre structures that breathe in heat and insulate in cold.",
      "home.tech.f2.title": "Protective finishes",
      "home.tech.f2.desc": "Water, wind and abrasion resistance bonded into the cloth.",
      "home.tech.f3.title": "Responsible process",
      "home.tech.f3.desc": "Reduced-water dyeing and certified, traceable fibres.",

      /* Home — heritage strip */
      "home.heritage.eyebrow": "The Atelier",
      "home.heritage.title": "Made by hand, on the Bosphorus.",
      "home.heritage.body": "Three generations of weavers, cutters and embroiderers work from our Istanbul atelier — where the gold-threaded Digesh monogram is set by hand onto every garment.",

      /* Home — marquee */
      "home.marquee.1": "Selvedge Denim",
      "home.marquee.2": "Ceremonial Dress",
      "home.marquee.3": "Technical Fabrics",
      "home.marquee.4": "Field & Tactical",
      "home.marquee.5": "Woven in Istanbul",

      /* Home — closing CTA */
      "home.cta.eyebrow": "Begin a conversation",
      "home.cta.title": "Commission the exceptional.",
      "home.cta.body": "Whether you are sourcing performance textile by the metre or commissioning a bespoke garment, our atelier is ready.",

      /* Collections page */
      "col.hero.eyebrow": "The Collections",
      "col.hero.title": "Material, mastered.",
      "col.hero.sub": "Five collections, each devoted to a single discipline of cloth — from indigo selvedge to engineered field systems.",
      "col.materials": "Materials",
      "col.denim.tagline": "Indigo, by the loom.",
      "col.denim.long": "Woven on shuttle looms and finished by hand, our selvedge denim is spun for depth of indigo and a clean, honest fade. Reinforced seams, leather monogram patches and a cut that earns character with every wear.",
      "col.denim.mat": "14–17 oz selvedge · ring-spun cotton · natural indigo",
      "col.heritage.tagline": "Ceremony, tailored.",
      "col.heritage.long": "Dress and ceremonial garments cut to measure — wool melton, gold bullion embroidery and hand-set buttons. A modern continuation of formal dress tradition, made for occasion and standard alike.",
      "col.heritage.mat": "Wool melton · gold bullion · horn & metal hardware",
      "col.field.tagline": "Built for the elements.",
      "col.field.long": "Field and tactical wear engineered around movement and protection. Camouflage woven — not printed — into durable, water-resistant cloth, with articulated cuts and reinforced stress points.",
      "col.field.mat": "Ripstop · woven camouflage · DWR finish",
      "col.essentials.tagline": "Everyday, elevated.",
      "col.essentials.long": "The quiet foundation of the wardrobe: heavyweight tees, brushed hoodies and refined knitwear in performance-grade cotton, each carrying the embroidered Digesh monogram.",
      "col.essentials.mat": "Performance cotton · brushed fleece · merino blends",
      "col.accessories.tagline": "The finishing detail.",
      "col.accessories.long": "Caps, belts and hardware finished to the same standard as the garments they accompany — structured, considered and unmistakably Digesh.",
      "col.accessories.mat": "Twill · full-grain leather · brushed metal",

      /* Technology page */
      "tech.hero.eyebrow": "Material Science",
      "tech.hero.title": "Performance, woven in.",
      "tech.hero.sub": "We treat textile as engineering. Behind every Digesh fabric is a discipline of fibre selection, structure and finish — measured, not marketed.",
      "tech.intro.title": "The atelier and the laboratory, under one roof.",
      "tech.intro.body": "Digesh develops its fabrics end to end: we select and spin the fibre, design the weave, and engineer the finish. This control lets us tune a single cloth for warmth, weather, durability or drape — and prove it against standardised tests before it ever reaches the cutting table.",
      "tech.f1.title": "Climate-Adaptive Weave",
      "tech.f1.desc": "Multi-layer fibre architecture that moves moisture outward and traps warm air where it is needed — breathable in heat, insulating in cold.",
      "tech.f2.title": "Protective Finish System",
      "tech.f2.desc": "Durable water-repellent and abrasion treatments bonded at fibre level, retaining the natural hand of the cloth while shielding against wind, rain and wear.",
      "tech.f3.title": "Woven Camouflage",
      "tech.f3.desc": "Concealment patterns woven into the structure of the cloth rather than printed on top — so the pattern never fades, cracks or wears away.",
      "tech.f4.title": "Responsible Dyeing",
      "tech.f4.desc": "Reduced-water indigo and reactive dye processes, with fibres certified for traceability from field to finished metre.",
      "tech.process.eyebrow": "Process",
      "tech.process.title": "From fibre to finished metre.",
      "tech.process.s1.title": "Source & spin",
      "tech.process.s1.desc": "Certified long-staple fibres are spun to a specified count and twist.",
      "tech.process.s2.title": "Weave & structure",
      "tech.process.s2.desc": "Cloth is woven on shuttle and projectile looms to engineered patterns.",
      "tech.process.s3.title": "Treat & finish",
      "tech.process.s3.desc": "Functional finishes are bonded and cured to performance specification.",
      "tech.process.s4.title": "Test & certify",
      "tech.process.s4.desc": "Every batch is tested for strength, colour-fastness and resistance.",
      "tech.certs.title": "Tested & certified",
      "tech.certs.body": "Our fabrics are independently assessed against recognised standards for chemical safety, colour-fastness and durability.",

      /* About page */
      "about.hero.eyebrow": "The Atelier",
      "about.hero.title": "Woven in Istanbul,<br>worn worldwide.",
      "about.hero.sub": "Three generations of textile craft on the shores of the Bosphorus, carried forward by an obsession with material.",
      "about.story.eyebrow": "Our Story",
      "about.story.title": "A house built on the loom.",
      "about.story.p1": "Digesh began in 1986 as a small weaving workshop in Istanbul, supplying cloth to the city's finest tailors. What set the house apart was never volume — it was an unwillingness to release a single metre that fell short.",
      "about.story.p2": "Over four decades that standard has carried Digesh from the loom into ceremonial dress, raw denim and advanced technical textile. Today the atelier and laboratory work side by side, uniting handcraft with material science.",
      "about.values.eyebrow": "What we stand for",
      "about.values.title": "Three convictions.",
      "about.values.v1.title": "Material first",
      "about.values.v1.desc": "Everything begins with the fibre. We control the cloth from spinning to finish, because shortcuts in material can never be tailored away.",
      "about.values.v2.title": "The hand of craft",
      "about.values.v2.desc": "Machines give us precision; hands give us soul. The gold Digesh monogram is still set by hand on every garment we make.",
      "about.values.v3.title": "Built to endure",
      "about.values.v3.desc": "We design against time, not trend. A Digesh piece is made to be worn for decades and to improve as it ages.",
      "about.istanbul.eyebrow": "Where we are",
      "about.istanbul.title": "At the meeting of two continents.",
      "about.istanbul.body": "Istanbul has traded cloth across East and West for centuries. Our atelier draws on that crossroads — the patience of traditional weaving and the demands of modern performance — in everything it makes.",

      /* Contact page */
      "contact.hero.eyebrow": "Contact",
      "contact.hero.title": "Begin a conversation.",
      "contact.hero.sub": "For commissions, wholesale, press or atelier visits — we would be glad to hear from you.",
      "contact.form.title": "Send an enquiry",
      "contact.form.name": "Full name",
      "contact.form.namePh": "Your name",
      "contact.form.email": "Email address",
      "contact.form.emailPh": "you@example.com",
      "contact.form.company": "Company (optional)",
      "contact.form.companyPh": "Company or atelier",
      "contact.form.subject": "Subject",
      "contact.form.subjectPh": "How can we help?",
      "contact.form.message": "Message",
      "contact.form.messagePh": "Tell us about your project…",
      "contact.form.success": "Thank you — your enquiry has been noted. Our atelier will respond within two business days.",
      "contact.info.eyebrow": "The Atelier",
      "contact.info.addressLabel": "Atelier",
      "contact.info.address": "Bomonti, Şişli\n34381 Istanbul, Türkiye",
      "contact.info.emailLabel": "Email",
      "contact.info.phoneLabel": "Telephone",
      "contact.info.hoursLabel": "Hours",
      "contact.info.hours": "Mon–Fri · 09:00–18:00 (GMT+3)",

      /* Footer */
      "footer.tagline": "A textile house uniting heritage craft and engineered performance, woven in Istanbul since 1986.",
      "footer.explore": "Explore",
      "footer.house": "The House",
      "footer.connect": "Connect",
      "footer.newsletter.title": "The Digesh Letter",
      "footer.newsletter.body": "Occasional notes on new cloth, collections and the atelier.",
      "footer.newsletter.ph": "Email address",
      "footer.newsletter.cta": "Subscribe",
      "footer.rights": "All rights reserved.",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",

      /* Meta (per page) */
      "meta.home.title": "Digesh — Luxury Textile House · Istanbul",
      "meta.home.desc": "Digesh is an Istanbul textile house uniting heritage craft and engineered performance — selvedge denim, ceremonial dress and advanced technical fabrics.",
      "meta.collections.title": "Collections — Digesh",
      "meta.collections.desc": "Explore the Digesh collections: selvedge denim, heritage & ceremony, field & tactical, technical essentials and accessories.",
      "meta.technology.title": "Technology — Digesh",
      "meta.technology.desc": "Material science at Digesh: climate-adaptive weaves, protective finishes, woven camouflage and responsible dyeing, engineered in Istanbul.",
      "meta.about.title": "Atelier & Story — Digesh",
      "meta.about.desc": "Three generations of textile craft on the Bosphorus. The story, values and atelier behind Digesh.",
      "meta.contact.title": "Contact — Digesh",
      "meta.contact.desc": "Contact the Digesh atelier in Istanbul for commissions, wholesale, press and visits."
    },

    /* ---------------------- TÜRKÇE ---------------------- */
    tr: {
      "lang.name": "Türkçe",
      "brand.tagline": "Tekstil Atölyesi — İstanbul",
      "nav.home": "Anasayfa",
      "nav.collections": "Koleksiyonlar",
      "nav.technology": "Teknoloji",
      "nav.atelier": "Atölye",
      "nav.contact": "İletişim",
      "nav.menu": "Menüyü aç",
      "nav.close": "Menüyü kapat",
      "a11y.theme": "Açık / koyu tema değiştir",
      "a11y.toTop": "Başa dön",

      "cta.discover": "Digesh’i keşfedin",
      "cta.explore": "Koleksiyonları keşfedin",
      "cta.viewAll": "Tüm koleksiyonlar",
      "cta.viewCollection": "Koleksiyonu görün",
      "cta.enquire": "Talep oluşturun",
      "cta.requestSamples": "Numune talep edin",
      "cta.technology": "Teknolojimiz",
      "cta.story": "Hikâyemiz",
      "cta.send": "Mesajı gönder",

      "home.hero.eyebrow": "İstanbul · Kuruluş 1986",
      "home.hero.title": "Ayrıcalığın<br>Dokusu",
      "home.hero.sub": "Asırlık zanaatin mühendislik performansıyla buluştuğu bir tekstil evi — İstanbul’da dokunur, boyanır ve tamamlanır.",
      "home.hero.scroll": "Başlamak için kaydırın",

      "home.intro.eyebrow": "Digesh Evi",
      "home.intro.title": "Hassasiyetle dokunan miras.",
      "home.intro.body": "Ham selvedge denimden tören kıyafetlerine ve ileri teknik kumaşlara kadar Digesh, tezgâhın sabrını laboratuvarın titizliğiyle birleştirir. Her metre tek bir ölçüye göre tasarlanır, test edilir ve tamamlanır — ödünsüz.",
      "home.intro.stat1.num": "38",
      "home.intro.stat1.label": "Yıllık zanaat",
      "home.intro.stat2.num": "120+",
      "home.intro.stat2.label": "Özgün dokuma",
      "home.intro.stat3.num": "26",
      "home.intro.stat3.label": "Ülkeye hizmet",

      "home.collections.eyebrow": "Koleksiyonlar",
      "home.collections.title": "Beş disiplin, tek standart.",
      "home.collections.body": "Her koleksiyon tek bir malzeme diline adanmış bir çalışmadır — farkı görenler için tasarlanmıştır.",
      "col.denim.name": "Selvedge Denim",
      "col.denim.desc": "Tezgâhta dokunan indigo, elde tamamlanır ve zamanla güzelleşir.",
      "col.heritage.name": "Miras & Tören",
      "col.heritage.desc": "Altın işlemeli, ısmarlama dikilen tören ve takım kıyafetleri.",
      "col.field.name": "Arazi & Taktik",
      "col.field.desc": "Korumayı ve hareketi bir araya getiren her mevsim arazi giyimi.",
      "col.essentials.name": "Teknik Esaslar",
      "col.essentials.desc": "Performans örme ve pamukta sadeleşmiş günlük parçalar.",
      "col.accessories.name": "Aksesuarlar",
      "col.accessories.desc": "Şapka, deri ve donanım — Digesh monogramıyla tamamlanır.",

      "home.tech.eyebrow": "Malzeme Bilimi",
      "home.tech.title": "Lifin içinde mühendislik.",
      "home.tech.body": "Atölyemiz ve laboratuvarımız aynı çatı altında. Isıyı dengeleyen, doğa koşullarına direnen ve sezonları aşan kumaşlar üretiriz — gerçek tekstilin dokusundan asla ödün vermeden.",
      "home.tech.f1.title": "İklime uyumlu dokuma",
      "home.tech.f1.desc": "Sıcakta nefes alan, soğukta yalıtan lif yapıları.",
      "home.tech.f2.title": "Koruyucu yüzeyler",
      "home.tech.f2.desc": "Suya, rüzgâra ve aşınmaya karşı kumaşa işlenmiş direnç.",
      "home.tech.f3.title": "Sorumlu üretim",
      "home.tech.f3.desc": "Az su kullanan boyama ve sertifikalı, izlenebilir lifler.",

      "home.heritage.eyebrow": "Atölye",
      "home.heritage.title": "Boğaz kıyısında, elle üretilir.",
      "home.heritage.body": "Üç kuşak dokumacı, kesici ve nakışçı İstanbul atölyemizde çalışır — altın işlemeli Digesh monogramı her parçaya elle işlenir.",

      "home.marquee.1": "Selvedge Denim",
      "home.marquee.2": "Tören Kıyafetleri",
      "home.marquee.3": "Teknik Kumaşlar",
      "home.marquee.4": "Arazi & Taktik",
      "home.marquee.5": "İstanbul’da Dokundu",

      "home.cta.eyebrow": "Bir sohbet başlatın",
      "home.cta.title": "Olağanüstü olanı ısmarlayın.",
      "home.cta.body": "İster metreyle performans tekstili tedarik edin ister özel bir parça ısmarlayın — atölyemiz hazır.",

      "col.hero.eyebrow": "Koleksiyonlar",
      "col.hero.title": "Malzemeye hâkimiyet.",
      "col.hero.sub": "Her biri kumaşın tek bir disiplinine adanmış beş koleksiyon — indigo selvedge’den mühendislik arazi sistemlerine.",
      "col.materials": "Malzemeler",
      "col.denim.tagline": "Tezgâhtan indigo.",
      "col.denim.long": "Mekikli tezgâhlarda dokunan ve elde tamamlanan selvedge denimimiz, derin indigo tonu ve temiz, dürüst bir solma için eğrilir. Güçlendirilmiş dikişler, deri monogram etiketleri ve her kullanımda karakter kazanan bir kesim.",
      "col.denim.mat": "14–17 oz selvedge · ring-spun pamuk · doğal indigo",
      "col.heritage.tagline": "Törene özel dikim.",
      "col.heritage.long": "Ölçüye göre kesilen tören ve takım kıyafetleri — yün melton, altın sırma işleme ve elle yerleştirilen düğmeler. Resmî kıyafet geleneğinin modern bir devamı; hem özel anlar hem de yüksek standart için.",
      "col.heritage.mat": "Yün melton · altın sırma · boynuz & metal donanım",
      "col.field.tagline": "Doğa koşulları için.",
      "col.field.long": "Hareket ve koruma etrafında tasarlanan arazi ve taktik giyim. Baskı değil, dayanıklı ve su itici kumaşa dokunmuş kamuflaj; eklemli kesimler ve güçlendirilmiş gerilim noktaları.",
      "col.field.mat": "Ripstop · dokuma kamuflaj · DWR yüzey",
      "col.essentials.tagline": "Günlük olanı yükseltmek.",
      "col.essentials.long": "Gardırobun sessiz temeli: ağır gramajlı tişörtler, fırçalanmış kapüşonlular ve performans pamuğunda zarif örme — her biri işlemeli Digesh monogramını taşır.",
      "col.essentials.mat": "Performans pamuğu · fırçalı polar · merino karışım",
      "col.accessories.tagline": "Tamamlayan ayrıntı.",
      "col.accessories.long": "Eşlik ettikleri giysilerle aynı standartta tamamlanan şapka, kemer ve donanımlar — yapılı, özenli ve şüphesiz Digesh.",
      "col.accessories.mat": "Gabardin · tam tabaka deri · fırçalı metal",

      "tech.hero.eyebrow": "Malzeme Bilimi",
      "tech.hero.title": "İçine dokunmuş performans.",
      "tech.hero.sub": "Tekstili bir mühendislik olarak görürüz. Her Digesh kumaşının ardında lif seçimi, yapı ve yüzey disiplini vardır — pazarlanan değil, ölçülen.",
      "tech.intro.title": "Atölye ve laboratuvar, tek çatı altında.",
      "tech.intro.body": "Digesh kumaşlarını uçtan uca geliştirir: lifi seçer ve eğirir, dokumayı tasarlar ve yüzeyi mühendislik eder. Bu kontrol, tek bir kumaşı sıcaklık, hava koşulu, dayanıklılık veya dökümlülük için ayarlamamıza imkân verir — ve kesim masasına ulaşmadan önce standart testlerle kanıtlarız.",
      "tech.f1.title": "İklime Uyumlu Dokuma",
      "tech.f1.desc": "Nemi dışa taşıyan ve sıcak havayı gereken yerde tutan çok katmanlı lif mimarisi — sıcakta nefes alır, soğukta yalıtır.",
      "tech.f2.title": "Koruyucu Yüzey Sistemi",
      "tech.f2.desc": "Lif düzeyinde bağlanan dayanıklı su itici ve aşınma işlemleri; kumaşın doğal dokusunu korurken rüzgâr, yağmur ve yıpranmaya kalkan olur.",
      "tech.f3.title": "Dokuma Kamuflaj",
      "tech.f3.desc": "Üstüne basılmak yerine kumaşın yapısına dokunan gizlenme desenleri — böylece desen asla solmaz, çatlamaz veya aşınmaz.",
      "tech.f4.title": "Sorumlu Boyama",
      "tech.f4.desc": "Az su kullanan indigo ve reaktif boyama süreçleri; tarladan tamamlanmış metreye kadar izlenebilirlik için sertifikalı lifler.",
      "tech.process.eyebrow": "Süreç",
      "tech.process.title": "Liften tamamlanmış metreye.",
      "tech.process.s1.title": "Tedarik & eğirme",
      "tech.process.s1.desc": "Sertifikalı uzun elyaflı lifler belirlenen numara ve bükümde eğrilir.",
      "tech.process.s2.title": "Dokuma & yapı",
      "tech.process.s2.desc": "Kumaş, mekikli ve mermili tezgâhlarda mühendislik desenlerine dokunur.",
      "tech.process.s3.title": "İşleme & yüzey",
      "tech.process.s3.desc": "Fonksiyonel yüzeyler performans şartnamesine göre bağlanır ve kürlenir.",
      "tech.process.s4.title": "Test & sertifika",
      "tech.process.s4.desc": "Her parti dayanım, renk haslığı ve direnç için test edilir.",
      "tech.certs.title": "Test edildi & sertifikalı",
      "tech.certs.body": "Kumaşlarımız kimyasal güvenlik, renk haslığı ve dayanıklılık için tanınmış standartlara göre bağımsız olarak değerlendirilir.",

      "about.hero.eyebrow": "Atölye",
      "about.hero.title": "İstanbul’da dokundu,<br>dünyada giyildi.",
      "about.hero.sub": "Boğaz kıyısında üç kuşak tekstil zanaatı, malzemeye duyulan tutkuyla ileri taşınır.",
      "about.story.eyebrow": "Hikâyemiz",
      "about.story.title": "Tezgâh üzerine kurulu bir ev.",
      "about.story.p1": "Digesh, 1986’da İstanbul’da küçük bir dokuma atölyesi olarak başladı ve şehrin en iyi terzilerine kumaş sağladı. Evi farklı kılan şey hiçbir zaman miktar olmadı — yetersiz tek bir metreyi bile çıkarmama kararlılığıydı.",
      "about.story.p2": "Bu standart, kırk yıl boyunca Digesh’i tezgâhtan tören kıyafetlerine, ham denime ve ileri teknik tekstile taşıdı. Bugün atölye ve laboratuvar yan yana çalışır; el zanaatini malzeme bilimiyle birleştirir.",
      "about.values.eyebrow": "Neyi savunuyoruz",
      "about.values.title": "Üç ilke.",
      "about.values.v1.title": "Önce malzeme",
      "about.values.v1.desc": "Her şey lifle başlar. Kumaşı eğirmeden yüzeye kadar kontrol ederiz; çünkü malzemedeki kısa yollar dikişle telafi edilemez.",
      "about.values.v2.title": "Zanaatin eli",
      "about.values.v2.desc": "Makineler bize hassasiyet verir; eller ruh katar. Altın Digesh monogramı hâlâ ürettiğimiz her parçaya elle işlenir.",
      "about.values.v3.title": "Kalıcı olmak için",
      "about.values.v3.desc": "Trende değil, zamana karşı tasarlarız. Bir Digesh parçası onlarca yıl giyilmek ve yaşlandıkça güzelleşmek için yapılır.",
      "about.istanbul.eyebrow": "Neredeyiz",
      "about.istanbul.title": "İki kıtanın buluştuğu yerde.",
      "about.istanbul.body": "İstanbul, asırlardır Doğu ile Batı arasında kumaş ticareti yaptı. Atölyemiz bu kavşaktan beslenir — geleneksel dokumanın sabrı ile modern performansın gereklerini ürettiği her şeyde buluşturur.",

      "contact.hero.eyebrow": "İletişim",
      "contact.hero.title": "Bir sohbet başlatın.",
      "contact.hero.sub": "Özel üretim, toptan, basın veya atölye ziyaretleri için sizden haber almaktan memnuniyet duyarız.",
      "contact.form.title": "Talep gönderin",
      "contact.form.name": "Ad Soyad",
      "contact.form.namePh": "Adınız",
      "contact.form.email": "E-posta adresi",
      "contact.form.emailPh": "siz@ornek.com",
      "contact.form.company": "Şirket (isteğe bağlı)",
      "contact.form.companyPh": "Şirket veya atölye",
      "contact.form.subject": "Konu",
      "contact.form.subjectPh": "Nasıl yardımcı olabiliriz?",
      "contact.form.message": "Mesaj",
      "contact.form.messagePh": "Projenizden bahsedin…",
      "contact.form.success": "Teşekkürler — talebiniz alındı. Atölyemiz iki iş günü içinde yanıt verecektir.",
      "contact.info.eyebrow": "Atölye",
      "contact.info.addressLabel": "Atölye",
      "contact.info.address": "Bomonti, Şişli\n34381 İstanbul, Türkiye",
      "contact.info.emailLabel": "E-posta",
      "contact.info.phoneLabel": "Telefon",
      "contact.info.hoursLabel": "Çalışma saatleri",
      "contact.info.hours": "Pzt–Cum · 09:00–18:00 (GMT+3)",

      "footer.tagline": "Mirasın zanaatini mühendislik performansıyla birleştiren bir tekstil evi — 1986’dan beri İstanbul’da dokunur.",
      "footer.explore": "Keşfet",
      "footer.house": "Ev",
      "footer.connect": "İletişim",
      "footer.newsletter.title": "Digesh Mektubu",
      "footer.newsletter.body": "Yeni kumaşlar, koleksiyonlar ve atölyeye dair ara sıra notlar.",
      "footer.newsletter.ph": "E-posta adresi",
      "footer.newsletter.cta": "Abone ol",
      "footer.rights": "Tüm hakları saklıdır.",
      "footer.privacy": "Gizlilik",
      "footer.terms": "Koşullar",

      "meta.home.title": "Digesh — Lüks Tekstil Evi · İstanbul",
      "meta.home.desc": "Digesh, mirasın zanaatini mühendislik performansıyla birleştiren bir İstanbul tekstil evidir — selvedge denim, tören kıyafetleri ve ileri teknik kumaşlar.",
      "meta.collections.title": "Koleksiyonlar — Digesh",
      "meta.collections.desc": "Digesh koleksiyonlarını keşfedin: selvedge denim, miras & tören, arazi & taktik, teknik esaslar ve aksesuarlar.",
      "meta.technology.title": "Teknoloji — Digesh",
      "meta.technology.desc": "Digesh’te malzeme bilimi: iklime uyumlu dokumalar, koruyucu yüzeyler, dokuma kamuflaj ve sorumlu boyama — İstanbul’da mühendislik edilir.",
      "meta.about.title": "Atölye & Hikâye — Digesh",
      "meta.about.desc": "Boğaz kıyısında üç kuşak tekstil zanaatı. Digesh’in arkasındaki hikâye, ilkeler ve atölye.",
      "meta.contact.title": "İletişim — Digesh",
      "meta.contact.desc": "Özel üretim, toptan, basın ve ziyaretler için İstanbul’daki Digesh atölyesiyle iletişime geçin."
    },

    /* ---------------------- العربية ---------------------- */
    ar: {
      "lang.name": "العربية",
      "brand.tagline": "دار نسيج — إسطنبول",
      "nav.home": "الرئيسية",
      "nav.collections": "المجموعات",
      "nav.technology": "التقنية",
      "nav.atelier": "الورشة",
      "nav.contact": "تواصل",
      "nav.menu": "فتح القائمة",
      "nav.close": "إغلاق القائمة",
      "a11y.theme": "تبديل المظهر الفاتح / الداكن",
      "a11y.toTop": "العودة إلى الأعلى",

      "cta.discover": "اكتشف دِجِش",
      "cta.explore": "استكشف المجموعات",
      "cta.viewAll": "كل المجموعات",
      "cta.viewCollection": "عرض المجموعة",
      "cta.enquire": "أرسل استفسارًا",
      "cta.requestSamples": "اطلب عيّنات",
      "cta.technology": "تقنيتنا",
      "cta.story": "قصتنا",
      "cta.send": "إرسال الرسالة",

      "home.hero.eyebrow": "إسطنبول · تأسست 1986",
      "home.hero.title": "نسيجُ<br>التميّز",
      "home.hero.sub": "دار نسيج تلتقي فيها حرفةُ القرون بأداءٍ هندسي — تُنسج وتُصبغ وتُتمّ في إسطنبول.",
      "home.hero.scroll": "مرّر للبدء",

      "home.intro.eyebrow": "دار دِجِش",
      "home.intro.title": "إرثٌ يُنسج بدقّة.",
      "home.intro.body": "من دنيم السلفدج الخام إلى الأزياء المراسمية والأقمشة التقنية المتقدمة، تجمع دِجِش صبر النول بدقّة المختبر. كل متر يُصمَّم ويُختبَر ويُتمّ وفق معيار واحد — بلا تنازل.",
      "home.intro.stat1.num": "٣٨",
      "home.intro.stat1.label": "عامًا من الحرفة",
      "home.intro.stat2.num": "+١٢٠",
      "home.intro.stat2.label": "نسجة خاصة",
      "home.intro.stat3.num": "٢٦",
      "home.intro.stat3.label": "دولة نخدمها",

      "home.collections.eyebrow": "المجموعات",
      "home.collections.title": "خمسة تخصّصات، معيارٌ واحد.",
      "home.collections.body": "كل مجموعة دراسةٌ في لغة خامةٍ واحدة — مصمَّمة لمن يدرك الفرق.",
      "col.denim.name": "دنيم سلفدج",
      "col.denim.desc": "نيلةٌ منسوجة على النول، تُتمّ يدويًا وتزداد جمالًا مع الزمن.",
      "col.heritage.name": "الإرث والمراسم",
      "col.heritage.desc": "أزياء مراسمية ورسمية مُطرّزة بالذهب ومفصّلة حسب الطلب.",
      "col.field.name": "الميدان والتكتيك",
      "col.field.desc": "ملابس ميدانية لكل الأحوال، مهندسة للحماية وحرية الحركة.",
      "col.essentials.name": "الأساسيات التقنية",
      "col.essentials.desc": "قطع يومية راقية من الأقمشة والتريكو عالية الأداء.",
      "col.accessories.name": "الإكسسوارات",
      "col.accessories.desc": "قبّعات وجلود وتجهيزات — تُتوَّج بشعار دِجِش.",

      "home.tech.eyebrow": "علم الخامات",
      "home.tech.title": "هندسةٌ في قلب الليف.",
      "home.tech.body": "ورشتنا ومختبرنا تحت سقفٍ واحد. ننسج ونعالج أقمشةً تنظّم الحرارة وتقاوم العناصر وتدوم عبر المواسم — دون التفريط في ملمس النسيج الأصيل.",
      "home.tech.f1.title": "نسجٌ متكيّف مع المناخ",
      "home.tech.f1.desc": "بُنى ليفية تتنفّس في الحرّ وتعزل في البرد.",
      "home.tech.f2.title": "تشطيبات واقية",
      "home.tech.f2.desc": "مقاومةٌ للماء والرياح والاحتكاك مدموجة في القماش.",
      "home.tech.f3.title": "إنتاجٌ مسؤول",
      "home.tech.f3.desc": "صباغة بماءٍ أقل وألياف معتمدة وقابلة للتتبّع.",

      "home.heritage.eyebrow": "الورشة",
      "home.heritage.title": "صُنع يدويًا، على البوسفور.",
      "home.heritage.body": "ثلاثة أجيال من النسّاجين والقصّاصين والمطرّزين يعملون في ورشتنا بإسطنبول — حيث يُوضع شعار دِجِش المطرّز بالذهب يدويًا على كل قطعة.",

      "home.marquee.1": "دنيم سلفدج",
      "home.marquee.2": "أزياء مراسمية",
      "home.marquee.3": "أقمشة تقنية",
      "home.marquee.4": "الميدان والتكتيك",
      "home.marquee.5": "نُسج في إسطنبول",

      "home.cta.eyebrow": "ابدأ حوارًا",
      "home.cta.title": "اطلب الاستثنائي.",
      "home.cta.body": "سواء كنت تورّد أقمشة الأداء بالمتر أو تطلب قطعةً مخصّصة، ورشتنا جاهزة.",

      "col.hero.eyebrow": "المجموعات",
      "col.hero.title": "إتقانُ الخامة.",
      "col.hero.sub": "خمس مجموعات، كلٌّ منها مكرّسة لتخصّصٍ واحد من النسيج — من سلفدج النيلة إلى الأنظمة الميدانية المهندسة.",
      "col.materials": "الخامات",
      "col.denim.tagline": "نيلةٌ من النول.",
      "col.denim.long": "يُنسج دنيم السلفدج لدينا على أنوال المكوك ويُتمّ يدويًا، مغزولًا لعمق النيلة ولبهتانٍ نظيفٍ صادق. خياطاتٌ مقوّاة، ورقعُ شعارٍ جلدية، وقصّةٌ تكتسب شخصيةً مع كل ارتداء.",
      "col.denim.mat": "١٤–١٧ أونصة سلفدج · قطن مغزول حلقيًا · نيلة طبيعية",
      "col.heritage.tagline": "مراسمٌ مفصّلة.",
      "col.heritage.long": "أزياء مراسمية ورسمية تُقصّ على المقاس — جوخ صوفي، تطريز خيوط ذهبية، وأزرار تُركَّب يدويًا. امتدادٌ حديث لتقليد الزيّ الرسمي، يليق بالمناسبة والمعيار معًا.",
      "col.heritage.mat": "جوخ صوفي · خيوط ذهبية · تجهيزات قرن ومعدن",
      "col.field.tagline": "صُمّم للعناصر.",
      "col.field.long": "ملابس ميدانية وتكتيكية مهندسة حول الحركة والحماية. تمويهٌ منسوج — لا مطبوع — في قماشٍ متين مقاوم للماء، بقصّاتٍ مفصّلية ونقاط إجهادٍ مقوّاة.",
      "col.field.mat": "ريبستوب · تمويه منسوج · تشطيب DWR",
      "col.essentials.tagline": "اليومي، مرتقى.",
      "col.essentials.long": "الأساس الهادئ للخزانة: قمصانٌ وزنية، وهوديزٌ مُمشّطة، وتريكو راقٍ من قطنٍ عالي الأداء، كلٌّ منها يحمل شعار دِجِش المطرّز.",
      "col.essentials.mat": "قطن أداء · صوف مُمشّط · مزيج ميرينو",
      "col.accessories.tagline": "اللمسة الختامية.",
      "col.accessories.long": "قبّعاتٌ وأحزمةٌ وتجهيزاتٌ تُتمّ بالمعيار نفسه الذي تُصنع به القطع التي ترافقها — منظَّمة، مدروسة، ودِجِش بلا التباس.",
      "col.accessories.mat": "تويل · جلد كامل الحبيبات · معدن مُمشّط",

      "tech.hero.eyebrow": "علم الخامات",
      "tech.hero.title": "أداءٌ منسوجٌ في الداخل.",
      "tech.hero.sub": "نتعامل مع النسيج بوصفه هندسة. خلف كل قماش دِجِش انضباطٌ في اختيار الليف والبنية والتشطيب — يُقاس، لا يُسوَّق.",
      "tech.intro.title": "الورشة والمختبر، تحت سقفٍ واحد.",
      "tech.intro.body": "تطوّر دِجِش أقمشتها من البداية إلى النهاية: نختار الليف ونغزله، ونصمّم النسج، ونهندس التشطيب. هذا التحكّم يتيح لنا ضبط القماش الواحد للدفء أو الطقس أو المتانة أو الانسدال — ونُثبت ذلك باختباراتٍ معيارية قبل أن يبلغ طاولة القصّ.",
      "tech.f1.title": "نسجٌ متكيّف مع المناخ",
      "tech.f1.desc": "بنيةٌ ليفية متعددة الطبقات تدفع الرطوبة للخارج وتحبس الهواء الدافئ حيث يلزم — تتنفّس في الحرّ وتعزل في البرد.",
      "tech.f2.title": "نظام تشطيبٍ واقٍ",
      "tech.f2.desc": "معالجاتٌ طاردة للماء ومقاومة للاحتكاك تُدمج على مستوى الليف، تحفظ ملمس القماش الطبيعي بينما تقي من الريح والمطر والتآكل.",
      "tech.f3.title": "تمويهٌ منسوج",
      "tech.f3.desc": "أنماط إخفاءٍ تُنسج في بنية القماش بدل طباعتها فوقه — فلا يبهت النمط ولا يتشقّق ولا يزول.",
      "tech.f4.title": "صباغةٌ مسؤولة",
      "tech.f4.desc": "عمليات نيلةٍ وصباغةٍ تفاعلية بماءٍ أقل، بألياف معتمدة للتتبّع من الحقل إلى المتر النهائي.",
      "tech.process.eyebrow": "المسار",
      "tech.process.title": "من الليف إلى المتر النهائي.",
      "tech.process.s1.title": "المصدر والغزل",
      "tech.process.s1.desc": "تُغزل ألياف طويلة معتمدة بعددٍ وبرمٍ محدّدين.",
      "tech.process.s2.title": "النسج والبنية",
      "tech.process.s2.desc": "يُنسج القماش على أنوال المكوك والمقذوف وفق أنماطٍ مهندسة.",
      "tech.process.s3.title": "المعالجة والتشطيب",
      "tech.process.s3.desc": "تُدمج التشطيبات الوظيفية وتُعالَج وفق مواصفة الأداء.",
      "tech.process.s4.title": "الاختبار والاعتماد",
      "tech.process.s4.desc": "تُختبر كل دفعة للمتانة وثبات اللون والمقاومة.",
      "tech.certs.title": "مُختبَرٌ ومعتمَد",
      "tech.certs.body": "تُقيَّم أقمشتنا بشكلٍ مستقل وفق معايير معترف بها للسلامة الكيميائية وثبات اللون والمتانة.",

      "about.hero.eyebrow": "الورشة",
      "about.hero.title": "نُسج في إسطنبول،<br>ويُرتدى في العالم.",
      "about.hero.sub": "ثلاثة أجيال من حرفة النسيج على ضفاف البوسفور، يحملها هوسٌ بالخامة.",
      "about.story.eyebrow": "قصتنا",
      "about.story.title": "دارٌ بُنيت على النول.",
      "about.story.p1": "بدأت دِجِش عام 1986 ورشةَ نسجٍ صغيرة في إسطنبول، تزوّد أرقى خيّاطي المدينة بالقماش. ما ميّز الدار لم يكن الكمّ قط — بل رفضها إطلاق مترٍ واحدٍ دون المستوى.",
      "about.story.p2": "عبر أربعة عقود حمل هذا المعيار دِجِش من النول إلى الأزياء المراسمية والدنيم الخام والنسيج التقني المتقدم. اليوم تعمل الورشة والمختبر جنبًا إلى جنب، تجمعان الحرفة اليدوية بعلم الخامات.",
      "about.values.eyebrow": "ما نؤمن به",
      "about.values.title": "ثلاث قناعات.",
      "about.values.v1.title": "الخامة أولًا",
      "about.values.v1.desc": "كل شيء يبدأ بالليف. نتحكّم في القماش من الغزل إلى التشطيب، لأن اختصارات الخامة لا يمكن تفصيلها لاحقًا.",
      "about.values.v2.title": "يدُ الحرفة",
      "about.values.v2.desc": "تمنحنا الآلات الدقّة؛ وتمنحنا الأيدي الروح. لا يزال شعار دِجِش الذهبي يُوضع يدويًا على كل قطعة نصنعها.",
      "about.values.v3.title": "صُنع ليدوم",
      "about.values.v3.desc": "نصمّم ضد الزمن لا الموضة. تُصنع قطعة دِجِش لتُرتدى عقودًا ولتزداد جمالًا مع التقادم.",
      "about.istanbul.eyebrow": "أين نحن",
      "about.istanbul.title": "عند ملتقى قارتين.",
      "about.istanbul.body": "تاجرت إسطنبول بالقماش بين الشرق والغرب لقرون. تستلهم ورشتنا من هذا الملتقى — صبر النسج التقليدي ومتطلبات الأداء الحديث — في كل ما تصنع.",

      "contact.hero.eyebrow": "تواصل",
      "contact.hero.title": "ابدأ حوارًا.",
      "contact.hero.sub": "للطلبات الخاصة والجملة والصحافة وزيارات الورشة — يسعدنا أن نسمع منك.",
      "contact.form.title": "أرسل استفسارًا",
      "contact.form.name": "الاسم الكامل",
      "contact.form.namePh": "اسمك",
      "contact.form.email": "البريد الإلكتروني",
      "contact.form.emailPh": "you@example.com",
      "contact.form.company": "الشركة (اختياري)",
      "contact.form.companyPh": "شركة أو ورشة",
      "contact.form.subject": "الموضوع",
      "contact.form.subjectPh": "كيف يمكننا المساعدة؟",
      "contact.form.message": "الرسالة",
      "contact.form.messagePh": "حدّثنا عن مشروعك…",
      "contact.form.success": "شكرًا لك — تمّ تسجيل استفسارك. ستردّ ورشتنا خلال يومَي عملٍ.",
      "contact.info.eyebrow": "الورشة",
      "contact.info.addressLabel": "الورشة",
      "contact.info.address": "بومونتي، شيشلي\n34381 إسطنبول، تركيا",
      "contact.info.emailLabel": "البريد الإلكتروني",
      "contact.info.phoneLabel": "الهاتف",
      "contact.info.hoursLabel": "ساعات العمل",
      "contact.info.hours": "الإثنين–الجمعة · ٠٩:٠٠–١٨:٠٠ (GMT+3)",

      "footer.tagline": "دار نسيج تجمع حرفة الإرث بأداءٍ هندسي، تُنسج في إسطنبول منذ 1986.",
      "footer.explore": "استكشف",
      "footer.house": "الدار",
      "footer.connect": "تواصل",
      "footer.newsletter.title": "رسالة دِجِش",
      "footer.newsletter.body": "ملاحظاتٌ من حينٍ لآخر عن الأقمشة الجديدة والمجموعات والورشة.",
      "footer.newsletter.ph": "البريد الإلكتروني",
      "footer.newsletter.cta": "اشترك",
      "footer.rights": "جميع الحقوق محفوظة.",
      "footer.privacy": "الخصوصية",
      "footer.terms": "الشروط",

      "meta.home.title": "دِجِش — دار نسيج فاخرة · إسطنبول",
      "meta.home.desc": "دِجِش دار نسيج في إسطنبول تجمع حرفة الإرث بأداءٍ هندسي — دنيم سلفدج وأزياء مراسمية وأقمشة تقنية متقدمة.",
      "meta.collections.title": "المجموعات — دِجِش",
      "meta.collections.desc": "استكشف مجموعات دِجِش: دنيم سلفدج، الإرث والمراسم، الميدان والتكتيك، الأساسيات التقنية والإكسسوارات.",
      "meta.technology.title": "التقنية — دِجِش",
      "meta.technology.desc": "علم الخامات في دِجِش: نسجٌ متكيّف مع المناخ، تشطيبات واقية، تمويه منسوج وصباغة مسؤولة — مهندَسة في إسطنبول.",
      "meta.about.title": "الورشة والقصة — دِجِش",
      "meta.about.desc": "ثلاثة أجيال من حرفة النسيج على البوسفور. القصة والقيم والورشة خلف دِجِش.",
      "meta.contact.title": "تواصل — دِجِش",
      "meta.contact.desc": "تواصل مع ورشة دِجِش في إسطنبول للطلبات الخاصة والجملة والصحافة والزيارات."
    }
  };

  const RTL_LANGS = ["ar"];
  const SUPPORTED = ["tr", "en", "ar"];
  const STORE_KEY = "digesh-lang";

  function resolveInitial() {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (e) {}
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(nav)) return nav;
    return "en";
  }

  function t(key, lang) {
    const l = lang || window.DigeshI18n.current;
    return (DICT[l] && DICT[l][key]) || (DICT.en && DICT.en[key]) || key;
  }

  function apply(lang) {
    if (!SUPPORTED.includes(lang)) lang = "en";
    const dict = DICT[lang];
    const isRTL = RTL_LANGS.includes(lang);
    const html = document.documentElement;

    html.setAttribute("lang", lang);
    html.setAttribute("dir", isRTL ? "rtl" : "ltr");

    // textContent
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });
    // innerHTML (copy that contains markup such as <br> or <em>)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    // attributes — format: "attr:key, attr2:key2"
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.getAttribute("data-i18n-attr")
        .split(",")
        .forEach((pair) => {
          const [attr, key] = pair.split(":").map((s) => s.trim());
          if (attr && key && dict[key] != null) el.setAttribute(attr, dict[key]);
        });
    });

    // Per-page <title> and meta description
    const page = html.getAttribute("data-page");
    if (page) {
      const tk = "meta." + page + ".title";
      const dk = "meta." + page + ".desc";
      if (dict[tk]) document.title = dict[tk];
      const md = document.querySelector('meta[name="description"]');
      if (md && dict[dk]) md.setAttribute("content", dict[dk]);
    }

    // Active flag state
    document.querySelectorAll("[data-lang]").forEach((el) => {
      const active = el.getAttribute("data-lang") === lang;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem(STORE_KEY, lang);
    } catch (e) {}

    window.DigeshI18n.current = lang;
    document.dispatchEvent(new CustomEvent("digesh:langchange", { detail: { lang, isRTL } }));
  }

  window.DigeshI18n = {
    dict: DICT,
    supported: SUPPORTED,
    current: "en",
    t: t,
    apply: apply,
    resolveInitial: resolveInitial
  };
})();
