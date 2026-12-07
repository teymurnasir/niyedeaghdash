/* 03 — İnvestisiya layihələri. Source: Strateji İnkişaf Planı (2027–2031), section XII (projects 12.1–12.12). */
(function () {
  'use strict';

  Object.assign(window.Agdash.projects, {
    senaye: {
      code: '12.1', title: 'Ağdaş Özəl Sənaye və Logistika Məhəlləsi', image: 'senaye-mehellesi.jpg',
      imageAlt: 'Sənaye və logistika məhəlləsinin konseptual görünüşü',
      summary: 'Ləki qəsəbəsində, Bakı–Yevlax yolunun və İpək yolunun yaxınlığında, sənaye təyinatlı torpaqlarda kiçik və orta sahibkarlıq üçün sənaye məhəlləsi.',
      facts: [['İnvestisiya dəyəri', '150–200 mln ₼'], ['Ərazi', '200 ha'], ['Dövr', '2027–2031']],
      details: [
        { title: 'Əsaslandırma', items: [
          'Ağdaş aqrar rayon olduğu üçün kənd təsərrüfatı məhsullarının emalını genişləndirmək və əlavə dəyər yaratmaq zəruridir.',
          'Özəl idarəetmə modeli məqsədəuyğun sayılır; uğurlu olacağı təqdirdə məhəllə gələcəkdə sənaye parkına çevrilə bilər.',
        ] },
        { title: 'Sahibkarlar üçün imtiyazlar', items: [
          'Hazır infrastrukturda istehsalın qısa müddətdə yerləşdirilməsi, gömrük rejimlərindən səmərəli istifadə və logistika mərkəzinin xidmətləri.',
          'Azərbaycan Biznesin İnkişafı Fondundan güzəştli kreditlər.',
          'Rezidentlik şəhadətnaməsi ilə İnvestisiya Təşviqi Sənədi üzrə 7 il: mənfəət vergisinin 50%-i həcmində güzəşt, avadanlıq idxalında gömrük rüsumu və ƏDV-dən 100% azadolma, əmlak və torpaq vergilərindən tam azadolma.',
          '2025-ci il yanvarın 1-dən Vergi Məcəlləsinə edilmiş dəyişikliklərlə idarəedici təşkilat (operator) məhəllə ərazisindəki əmlak və torpaqlara görə əmlak və torpaq vergilərindən azaddır.',
        ] },
        { title: 'Gözlənilən nəticələr', items: [
          '2030-cu ildə 25–30 rezident fəaliyyət göstərir, ilk ixrac məhsulları bazara çıxarılır, təxminən 800–1 000 iş yeri yaradılır.',
          '2031-ci ilin sonuna 40–50 rezident; 1 500–2 000 daimi və 800–1 000 mövsümi iş yeri; təxminən 150–300 milyon manat investisiya cəlb olunur.',
        ] },
      ],
    },
    soyuducu: {
      code: '12.6', title: 'Multifunksional soyuducu anbar kompleksi', image: 'soyuducu-anbar.jpg',
      imageAlt: 'Soyuq zəncir (cold chain) proses axını',
      summary: 'Məhsulun qəbulundan çeşidləmə, qablaşdırma, saxlama, topdansatış və ixrac hazırlığına qədər prosesləri bir mərkəzdə birləşdirən kompleks.',
      facts: [['Tutum', '1 000 ton'], ['İlkin investisiya', '≈5,5 mln USD'], ['Geriödəmə', '7–8 il']],
      details: [
        { title: 'İlkin parametrlər', items: [
          'Temperatur zonaları: 0…+4 °C və −18…−20 °C; 3 000–5 000 tona mərhələli genişlənmə imkanı.',
          'Enerji modeli: şəbəkə + günəş PV + BESS + ehtiyat generator; hibrid sistem illik enerji xərclərini 30–40% azalda bilər.',
          'Rəqəmsal idarəetmə: WMS, SCADA, IoT, RFID və ERP inteqrasiyası; HACCP / ISO 22000 istiqaməti.',
        ] },
        { title: 'Gözlənilən nəticələr', items: ['35–45 daimi iş yeri və mövsümi dövrlərdə əlavə məşğulluq.', 'Mövsüm pikində (sentyabr–noyabr) kütləvi toplanma səbəbindən yaranan 20–35%-lik məhsul itkisinin qarşısının alınması və məhsulun ilboyu bazara nizamlı çıxarılması.'] },
      ],
    },
    tedaruk: {
      code: '12.12', title: 'Ağıllı tədarük və logistika mərkəzi', image: 'tedaruk-merkezi.jpg',
      imageAlt: 'Tədarük və logistika mərkəzinin konsepti',
      summary: 'Fermer–tədarük–saxlama–emal–logistika–bazar zəncirinin əsas halqası: məhsulun vahid mərkəzdə qəbulu, çeşidlənməsi, ilkin emalı və bazara yönəldilməsi.',
      facts: [['Xammal ehtiyatı', '93 mln ₼/il (4 məhsul)'], ['Logistika', 'Ləki dəmir yolu stansiyası']],
      details: [
        { title: 'Əsaslandırma', items: [
          'Təkcə baş soğan, kələm, yerkökü və kartof üzrə Ağdaş və ətraf rayonlarda illik 93 milyon manat həcmində ehtiyat var.',
          '2026-cı ildə Ağdaş Rayon İcra Hakimiyyəti ilə Kənd Təsərrüfatı Nazirliyinin müzakirələrində tədarük məntəqələrinin yaradılması ayrıca gündəmə gətirilib.',
        ] },
        { title: 'Yeni model', items: ['Fermer “istehsal etdim – alıcı axtarıram” prinsipindən “istehsal etdim – tədarük məntəqəsi qəbul edir – çeşidləyir – saxlayır – bazara çıxarır” modelinə keçir.'] },
      ],
    },
    pavloniya: {
      code: '12.7', title: 'Pavloniya sənaye meşəçiliyi və ağac emalı klasteri', image: 'pavloniya.jpg',
      imageAlt: 'Pavloniya klasterinin dəyər zənciri',
      summary: 'Tingçilik, plantasiya, ağac emalı, logistika və satışı vahid dəyər zəncirində birləşdirən yaşıl sənaye layihəsi.',
      facts: [['Pilot mərhələ', '50 ha'], ['Geriödəmə (yalnız plantasiya)', '8–10 il']],
      details: [
        { title: 'Üstünlüklər', items: [
          'Azərbaycanda ağac materiallarına artan tələbat və idxaldan asılılıq.',
          'Ağdaşın 8 min hektar zəif şorlaşmış ehtiyat torpaqları, Bakı–Qazax magistralı və Ləki stansiyasına yaxınlıq.',
          'Yaşıl iqtisadiyyat siyasətinə uyğunluq və yüksək karbon udma potensialı.',
        ] },
        { title: 'Mərhələlər', items: ['50 hektarda pilot əkin və 2 illik monitorinq.', 'Tingçilik mərkəzi, sonra ağac emalı zavodu və mebel istehsalı — emal ilə inteqrasiya gəlirliliyi əhəmiyyətli artırır.'] },
      ],
    },
    turyancay: {
      code: '12.2', title: '“Türyançay” fermer təsərrüfatı bazasında özəl aqro-klaster', image: 'turyancay.jpg',
      imageAlt: '“Türyançay” təsərrüfatında iribuynuzlu mal-qaranın sayı: faktiki və hədəf',
      summary: '2007-ci ildən Yuxarı Nemətabad kəndində fəaliyyət göstərən təsərrüfatın bazasında süd-ət, yem və emalı birləşdirən klaster.',
      facts: [['Ərazi', '3 000 ha'], ['Mal-qara', '1 700 baş → 5 000'], ['Yeni iş yeri', '+220 daimi']],
      details: [
        { title: 'Mövcud baza', items: [
          '2 500 hektara yaxın ərazidə taxılçılıq, yem bitkiləri, günəbaxan, tərəvəz istehsalı və bağçılıq.',
          'Avropadan gətirilmiş yüksək məhsuldar cins inəklər: bir inəkdən orta illik süd sağımı ≈7,3 ton (ölkə üzrə ≈1,9 ton).',
          'Hədəf — baş sayını 1 700-dən 5 000-ə, süd istehsalını 9 500 tondan 30 000 tona çatdırmaq.',
          'Hazırda 80 daimi işçi; 2031-ci ilədək baytar, zootexnik, aqronom, süd texnoloqu və operatorlar daxil olmaqla daimi iş yerlərinin sayının 300-dən artıq olması hədəflənir.',
        ] },
        { title: 'Klaster modeli', items: ['Emal, saxlama və logistika obyektlərinin aqropark statusu ilə qeydiyyatı vergi və gömrük güzəştlərinə çıxış verir.'] },
      ],
    },
    camis: {
      code: '12.3', title: 'Ağdaş Özəl Camışçılıq Aqroparkı', image: 'camisciliq.jpg',
      imageAlt: 'Camışçılıq aqroparkının konsepti',
      summary: 'Camışçılıq + yem bazası + süd emalı + damazlıq + ət istehsalı + logistika + brend məhsullar üzrə tam dəyər zənciri.',
      facts: [['Model', 'Tam dəyər zənciri'], ['Rayonun əkin sahəsi', '34 min ha-dan çox']],
      details: [
        { title: 'Nə üçün Ağdaşda?', items: [
          'Ağdaş Aran zonasında yerləşir — camış əsasən aran və dağətəyi rayonlarda yetişdirilir.',
          'Kür, Türyançay və Yuxarı Şirvan kanalı camışçılıq üçün vacib olan su amilini təmin edir.',
          '2026-cı ildə rayonun aqrar inkişafı ilə bağlı rəsmi müzakirələrdə camışçılığın perspektivləri ayrıca qeyd olunub.',
        ] },
      ],
    },
    celtik: {
      code: '12.4', title: 'Özəl Çəltik Aqroparkı (aqro-klaster)', image: 'celtik.jpg',
      imageAlt: 'Çəltik aqro-klasterinin konsepti',
      summary: 'Çəltik istehsalına görə ölkədə birinci olan (2025: 2 875,5 ton) rayonda “Ağdaş düyüsü” brendi ətrafında əkin, emal və qablaşdırma klasteri.',
      facts: [['Əkin sahəsi', '1 306 ha'], ['Emal potensialı', '7–8 min ton/il'], ['Əkənlər', '35 kənddə 175 təsərrüfat']],
      details: [
        { title: 'Bazar', items: [
          'Ölkənin düyüyə tələbatı 40 min tondan çoxdur; 2025-ci ildə özünütəminat səviyyəsi 28% olmuşdur.',
          '2020–2025-ci illərdə rayonda çəltiyin əkin sahəsi 691 hektar, istehsalı 902 ton artmışdır.',
        ] },
        { title: 'Yerli sortlar', items: ['“Yerli bezon”, “Ağ mirvari”, “Qırmızı mirvari”, “Çappa”, “Ağ gilə”.'] },
      ],
    },
    istixana: {
      code: '12.5', title: 'Ağıllı İstixana Kompleksi', image: 'istixana.jpg',
      imageAlt: 'Ağıllı istixana kompleksinin sxemi',
      summary: 'Pomidor və xiyar üzrə ixtisaslaşan, istehsal, çeşidləmə, qablaşdırma, daxili satış və ixracı birləşdirən yarımqapalı çoxaşırımlı ağıllı istixana kompleksi.',
      facts: [['Əsas məhsul', 'Pomidor, xiyar'], ['Örtülü torpaq istehsalı (2025)', '5 005,7 ton (+13,1%)'], ['Su qənaəti', '40–50%']],
      details: [
        { title: 'Texnologiya', items: [
          'IoT, süni intellekt və avtomatlaşdırılmış idarəetmə; Ağdaş üçün optimal seçim — yarımqapalı çoxaşırımlı ağıllı istixana.',
          'Ağıllı suvarma və damlama sistemləri: su sərfiyyatı 40–50%, gübrə istifadəsi 30%-dək azalır.',
        ] },
        { title: 'Bazar', items: [
          'Ağdaşda örtülü torpaqda tərəvəz istehsalı 2024-cü ildəki 4 426,1 tondan 2025-ci ildə 5 005,7 tona yüksəlmişdir.',
          'Satış kanalları: topdansatış, supermarket şəbəkələri, iaşə və emal müəssisələri, ixrac — bir alıcıdan asılı olmayan portfel.',
        ] },
        { title: 'Faydalar', items: [
          'Bakı–Qazax magistralı və dəmir yolu üzərində yerləşmə ixracı sürətli və az xərcli edir.',
          'Aqronomlar, İT mütəxəssisləri və mühəndislər üçün sabit iş yerləri; Ağdaşın “AgroTech” mərkəzi kimi brendləşməsi.',
        ] },
      ],
    },
    turizm: {
      code: '12.10', title: 'Turizmin inkişafı', image: 'turizm-model.jpg',
      imageAlt: 'Ağdaş turizminin gələcək inkişaf modeli',
      summary: 'Aqroturizm, ekoturizm, qastronomiya və festival turizmi — Türyançay qoruğu, tarixi Karvansaray və yerli məhsullar üzərində qurulan turizm məhsulu.',
      facts: [['Mehmanxana bazası', '3 obyekt, 22 otaq, 35 yer'], ['Turistlər', '520 → 1 106 (2021–2025)'], ['Abidələr', '17 yerli əhəmiyyətli']],
      details: [
        { title: 'Mövcud vəziyyət', items: [
          'Turistlərin və gecələmələrin 98–100%-i ölkə vətəndaşlarıdır; turist rayonda orta hesabla bir gecə qalır.',
          '2021–2025-ci illərdə iaşə dövriyyəsi 2,4 dəfə artaraq 6,2 milyon manata, iaşə subyektlərinin sayı 264-dən 301-ə çatmışdır.',
        ] },
        { title: 'Təkliflər', items: [
          '100–120 yerlik üç ulduzlu mehmanxanalar, sənaye-xidmət məhəlləsində motel və şəhər mərkəzindəki köhnə mehmanxananın təmiri.',
          '“Türyançay Ekoturizm Mərkəzi”, eko-kempinq zonaları və ən azı 5 kənddə qonaq evləri.',
          'Karvansarayın muzey, sərgi və mədəni tədbirlər mərkəzinə çevrilməsi.',
        ] },
        { title: 'Festivallar', items: ['Beynəlxalq Kamança Festivalı, Heyva və Çəltik festivalları; Göyçayın “Nar Yolu” təcrübəsinə bənzər “Heyva Yolu” marşrutu.'] },
      ],
    },
    data: {
      code: '12.9', title: 'Ağdaş Data Mərkəzi (Rəqəmsal-Enerji Parkı)', image: 'data-merkezi.jpg',
      imageAlt: '100 MVt İT gücündə data mərkəzi: enerji təchizatı və illik balans',
      summary: 'Enerji, qaz, rabitə və nəqliyyat dəhlizlərinin kəsişməsində mərhələli şəkildə 100 MVt İT gücünə çatan data mərkəzi — enerjinin rəqəmsal xidmət şəklində ixracı.',
      facts: [['İT gücü', '100 MVt (5 → 20 → 50 → 100)'], ['Pik yük', '≈135 MVt'], ['Mingəçevir qovşağına', '≈38 km']],
      details: [
        { title: 'Nə üçün Ağdaşda?', items: [
          'Mingəçevir enerji qovşağı (≈4 104 MVt), 220 kV-luq “Ağdaş” yarımstansiyası və orada yaradılan batareya enerji saxlanc mərkəzi.',
          'Qazıməmməd–Qazax və Bakı–Tbilisi–Ərzurum magistral qaz kəmərləri — dizel əvəzinə qazla ehtiyat generasiya imkanı.',
          'Bakı–Gəncə–Tbilisi fiber dəhlizi, Yevlaxdakı Tier III data mərkəzinə 28 km məsafə və 300 hektarlıq potensial günəş sahəsi.',
        ] },
        { title: 'Mərhələlər', items: [
          'I mərhələ (5 MVt): kolokasiya, ehtiyat mərkəzi, aqrar və peyk məlumatlarının emalı.',
          'II–III mərhələlər (20–50 MVt): GPU icarəsi və süni intellekt modelləri.',
          'IV mərhələ (100 MVt): Ağdaş GES reallaşarsa, illik istehlakın 44–48%-i günəş enerjisi ilə ödənilə bilər.',
        ] },
        { title: 'Dəqiqləşdirilməli', items: ['Qoşulma gücünün “AzərEnerji”, rabitə marşrutlarının operatorlar, su təminatının isə kənd təsərrüfatı ehtiyacları ilə razılaşdırılması.'] },
      ],
    },
    enerji: {
      code: '12.8', title: 'Bərpa olunan enerji mənbələrindən istifadə', image: 'gunes-enerjisi.jpg',
      imageAlt: 'Günəş elektrik stansiyası',
      summary: 'Ağdaş GES, bioenerji, üzən günəş panelləri və yaşıl hidrogen — ildə 2 200–2 400 günəşli saat və şoranlaşmış torpaqlar üzərində qurulan enerji portfeli.',
      facts: [['Ağdaş GES', '200 MVt DC / 140 MVt AC'], ['Sahə', '300,7 ha'], ['Kapital xərci', '≈132 mln USD']],
      details: [
        { title: 'Ağdaş günəş elektrik stansiyası', items: [
          'Bərpa Olunan Enerji Mənbələri Dövlət Agentliyi (AREA) stansiyanın layihələndirilməsi barədə qərar qəbul edib; icraçı hərrac yolu ilə seçiləcək.',
          'Əmirarx və Ağcaqovaq kəndləri yaxınlığında, M2 yolu ilə dəmir yolu arasında, əkin sahəsi olmayan şoranlaşmış ərazidə.',
          '300 mln kVt·saat yaşıl elektrik ildə təxminən 65–70 mln m³ təbii qazın yandırılmasının qarşısını alır; CO₂ atılması ildə 130–140 min ton azalır.',
          'Rayonda GES tikintisi üçün 7 275 hektar perspektiv ərazi müəyyənləşdirilib.',
        ] },
        { title: 'Əlavə istiqamətlər', items: [
          'Bioenerji: heyvandarlıq və bitkiçilik tullantılarından bioqaz və üzvi gübrə — tətbiqi ən tez baş tuta biləcək sahə.',
          'Üzən günəş panelləri: Türyançay su qovşağı, Yuxarı Şirvan kanalı və suvarma göllərində (2–4 il).',
          'Yaşıl hidrogen: artıq günəş enerjisi ilə — 2030-cu ildən sonrakı perspektiv.',
        ] },
      ],
    },
    bazar: {
      code: '12.11', title: 'Müasir Bazar-Yarmarka Kompleksi', image: 'bazar-yarmarka.jpg',
      imageAlt: 'Bazar-yarmarka kompleksinin konseptual görünüşü',
      summary: 'Topdan və pərakəndə satışı, tədarükü, saxlamanı və laboratoriya nəzarətini bir məkanda birləşdirən “tarladan masaya” kompleksi.',
      facts: [['Ərazi', '10+ ha'], ['Ümumi sahə', '100 min m²'], ['Model', 'Dövlət–özəl tərəfdaşlığı']],
      details: [
        { title: 'Şərtləndirən amillər', items: [
          'Mövcud bazar məhdud ərazidə yerləşir, maddi-texniki bazası zəifdir və sanitar standartlara cavab vermir.',
          'Fermerlər məhsulunu vasitəçisiz, birbaşa istehlakçıya təklif edə biləcək.',
          'Soyuducu anbarlar və çeşidləmə məntəqələri məhsul itkisini minimuma endirəcək.',
        ] },
        { title: 'Tərkibi', items: ['Qapalı hissə — 10 min m²; AQTA laboratoriyası, soyuducu anbar, tədarük-logistika ərazisi, aqroservis və bank filialı.', 'Yüzlərlə yeni iş yeri; yerli brendlər üçün turizm cazibə mərkəzi.'] },
        { title: 'Rəqəmsal həllər', items: ['B2B elektron platforma — fermerlərin anbardakı məhsullarını və qiymətlərini onlayn elan etdiyi rəqəmsal yarmarka.', 'WMS — anbardakı məhsulların miqdarına və son istifadə tarixinə nəzarət edən proqram təminatı.'] },
      ],
    },
  });

  window.Agdash.content.push({
    id: 'layiheler',
    kicker: 'Layihə portfeli',
    title: 'İnvestisiya layihələri',
    intro: 'Strateji İnkişaf Planında işlənmiş on iki prioritet layihə: hər biri iqtisadi əsaslandırma, ilkin parametrlər və gözlənilən nəticələrlə.',
    subs: [
      { id: 'layiheler-senaye', title: 'Sənaye və logistika', blocks: [
        { t: 'p', text: 'Aqrar xammalı emala, saxlamaya və bazara bağlayan infrastruktur layihələri — rayonun əsas struktur boşluğunu doldurur.' },
        { t: 'projects', ids: ['senaye', 'soyuducu', 'tedaruk', 'pavloniya'] },
      ] },
      { id: 'layiheler-aqrar', title: 'Kənd təsərrüfatı və emal', blocks: [
        { t: 'p', text: 'Rayonun müqayisəli üstünlüyünə — süd-ət, çəltik və örtülü qrunt məhsullarına söykənən klaster və aqropark layihələri.' },
        { t: 'projects', ids: ['turyancay', 'camis', 'celtik', 'istixana'] },
      ] },
      { id: 'layiheler-turizm', title: 'Turizm', blocks: [
        { t: 'p', text: 'Qadın və gənclər üçün qeyri-aqrar məşğulluğu genişləndirən tamamlayıcı diversifikasiya istiqaməti.' },
        { t: 'projects', ids: ['turizm'] },
      ] },
      { id: 'layiheler-enerji', title: 'Enerji və rəqəmsal infrastruktur', blocks: [
        { t: 'p', text: 'Emal, soyutma, istixana və data mərkəzi investisiyaları enerji xərclərinə həssasdır — yaşıl enerji həm ayrıca sektor, həm də digər layihələrin maya dəyərini azaldan vasitədir. Ağdaşın enerji qovşağı mövqeyi isə elektrik enerjisini rəqəmsal xidmət şəklində ixrac etməyə imkan verir.' },
        { t: 'projects', ids: ['enerji', 'data'] },
      ] },
      { id: 'layiheler-ticaret', title: 'Ticarət və bazar infrastrukturu', blocks: [
        { t: 'p', text: 'Pərakəndə yönümlü ticarətdən topdansatış, distribusiya və regional bazar funksiyasına keçid.' },
        { t: 'projects', ids: ['bazar'] },
      ] },
    ],
  });
})();
