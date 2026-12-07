/* 04 — İnkişaf strategiyası. Source: Strateji İnkişaf Planı (2027–2031) foreword, introduction and sections VII–VIII, XI. */
(function () {
  'use strict';

  const AUTHORS = 'Dövlət Statistika Komitəsinin məlumatları və müəllif hesablamaları əsasında';

  window.Agdash.content.push({
    id: 'strategiya',
    kicker: 'Strateji sənəd',
    title: 'İnkişaf strategiyası',
    intro: '“Ağdaş: Strateji İnkişaf Planı (2027–2031-ci illər)” — elmi əsaslarla hazırlanmış diaqnostika, SWOT, PESTEL və VRIO təhlilləri, prioritetlər və icra mexanizmi.',
    subs: [
      {
        id: 'strategiya-layihe',
        title: 'Layihə haqqında',
        blocks: [
          { t: 'quote', text: 'Mən çox şadam ki, Ağdaşda işlər yaxşı gedir, gözəl obyektlər istifadəyə verilir. Əminəm ki, Ağdaşda gözəl açılışlar hələ çox olacaqdır.', cite: 'İlham Əliyev, Azərbaycan Respublikasının Prezidenti' },
          { t: 'p', text: 'Ağdaş rayonunun uzunmüddətli sosial-iqtisadi inkişaf istiqamətlərinin elmi əsaslarla müəyyənləşdirilməsi və özəl investisiyalar üçün cəlbediciliyinin artırılması məqsədilə “Ağdaş rayonunun özəl investisiyalar üçün cəlbediciliyinin artırılmasına təşviq və dəstək mexanizmlərinin hazırlanması” adlı elmi-tədqiqat layihəsi həyata keçirilmişdir.' },
          { t: 'p', text: 'Tədqiqatın icrası üçün Elm və Təhsil Nazirliyinin İqtisadiyyat İnstitutunda 14 mütəxəssisdən ibarət tədqiqat qrupu formalaşdırılmışdır. Layihənin elmi rəhbəri İnstitutun baş direktoru, professor Nazim Müzəffərli (İmanov), koordinatoru professor Tərbiz Əliyevdir.' },
          { t: 'p', text: 'Layihənin əsas məqsədi rayonun mövcud təbii, iqtisadi, istehsal, əmək və infrastruktur potensialından səmərəli istifadə etməklə dayanıqlı iqtisadi artımın təmin olunması, iqtisadi strukturun şaxələndirilməsi, məhsuldar məşğulluğun genişləndirilməsi və əhalinin rifah səviyyəsinin yüksəldilməsi üçün əsas inkişaf istiqamətlərinin müəyyən edilməsidir.' },
        ],
      },
      {
        id: 'strategiya-hedefler',
        title: '2027–2031-ci illər üzrə hədəflər',
        blocks: [
          { t: 'lead', text: 'Strateji xətt: “daha çox eyni istehsal” modelindən “mövcud üstünlüklərdən daha çox əlavə dəyər” modelinə keçid.' },
          { t: 'cards', numbered: true, title: 'Özəl investisiyalar üçün cəlbediciliyin yüksəldilməsinin altı prioriteti', items: [
            { title: 'Demoqrafik vəziyyətin yaxşılaşdırılması', text: 'Əhalinin və gənclərin rayon daxilində saxlanması üçün iş və yaşayış imkanları.' },
            { title: 'Kadr axınının azaldılması', text: 'Kadrların başqa regionlara və xarici ölkələrə axınının azaldılması.' },
            { title: 'Mütərəqqi biznes infrastrukturu', text: 'KOB klasteri, sənaye parkı, aqropark, klaster və müştərək müəssisələrin yaradılması.' },
            { title: 'Aqrar-emal müəssisələri', text: 'Dəyər zənciri prinsipi əsasında emal müəssisələri və aqrar sferanın əhatəsinin genişləndirilməsi.' },
            { title: 'Turizm infrastrukturu', text: 'Yeni turizm infrastrukturunun yaradılması və mövcud olanın müasirləşdirilməsi.' },
            { title: 'İnvestisiya imici', text: 'Mütərəqqi təşviq mexanizminin tətbiqi ilə investisiya imicinin formalaşdırılması.' },
          ] },
          { t: 'steps', numbered: true, title: 'Mərhələlər', items: [
            { title: 'Baza və hazırlıq', text: 'Su, enerji, internet, investisiya sahələri və məlumat bazasının inventarlaşdırılması; investor və sahibkar xidmətlərinin “vahid pəncərə” prinsipi üzrə təşkili.' },
            { title: 'Dəyər zəncirinin qurulması', text: 'Emal, qablaşdırma, soyuducu anbar, logistika, keyfiyyət laboratoriyası, sertifikatlaşdırma və bazara çıxış infrastrukturu.' },
            { title: 'Miqyaslanma və diversifikasiya', text: 'İxrac, e-ticarət, rəqəmsal xidmətlər, turizm, peşəkar xidmətlər, yeni sənaye və texnoloji fəaliyyətlər.' },
          ] },
          { t: 'chain', title: 'İcra məntiqi', items: ['İnfrastruktur', 'Müəssisə', 'Bazar', 'İnsan kapitalı', 'Gəlir'] },
        ],
      },
      {
        id: 'strategiya-prioritetler',
        title: 'Prioritet inkişaf istiqamətləri',
        blocks: [
          { t: 'p', text: 'Ağdaş üçün məqsədəuyğun model “əlaqəli diversifikasiya”dır: kənd təsərrüfatının çəkisini inzibati şəkildə azaltmaq yox, aqrar üstünlüyün ətrafında emal, logistika, texnologiya, peşəkar xidmət, bazar və maliyyə infrastrukturu yaratmaq.' },
          { t: 'table', caption: 'Əlaqəli diversifikasiya və struktur transformasiya prioritetləri', head: ['Prioritet', 'İqtisadi məzmun', 'Gözlənilən struktur təsir'], source: 'Strateji İnkişaf Planı, cədvəl 8.4', rows: [
            ['1. Aqrar emal və qida sənayesi', 'Meyvə-tərəvəz, çəltik, süd, ət və digər yerli məhsulların çeşidlənməsi, emalı, qablaşdırılması və brendləşməsi.', 'Yerli əlavə dəyər və formal iş yerləri artır; mövsümi aqrar gəlirlərin sabitliyi güclənir.'],
            ['2. Logistika və saxlama', 'Soyuducu anbar, tədarük məntəqələri, distribusiya, topdansatış və rəqəmsal izləmə.', 'Nəqliyyat-anbar sahəsinin payı yüksəlir, məhsul itkisi və bazar məsafəsi azalır.'],
            ['3. Sənayenin keyfiyyətcə böyüməsi', 'Texnoloji yenilənmə, məhsuldarlıq, yerli xammal, ixrac və əmək tutumu.', 'Sənayenin əməkhaqqı və məşğulluğa ötürülməsi güclənir.'],
            ['4. Tikinti və investisiya infrastrukturu', 'Emal zonaları, kiçik istehsal sahələri, anbar-logistika obyektləri və investor üçün hazır sahələr.', 'Tikintinin aşağı payı istehsal və xidmət güclərinə çevrilir.'],
            ['5. Rəqəmsallaşma və İKT', 'Rəqəmsal kənd təsərrüfatı, e-ticarət, rəqəmsal mühasibat, e-logistika, distant xidmətlər.', 'Bütün sektorların məhsuldarlığı artır.'],
            ['6. Gənclərin iqtisadi inteqrasiyası', 'Aqrotexnologiya, qida təhlükəsizliyi, laboratoriya işi, logistika və texniki xidmət üzrə peşə hazırlığı.', 'Gənc əhalinin rayonda məhsuldar məşğulluğu və gəliri artır.'],
            ['7. Su və enerji səmərəliliyi', 'Suvarmanın modernləşdirilməsi, enerji səmərəli avadanlıq, bərpa olunan enerji.', 'Maya dəyəri və ekoloji risk azalır.'],
            ['8. Müasir xidmətlər və turizm', 'Biznes xidmətləri, təhsil, səhiyyə, kənd turizmi, yerli məhsullar və regional brend.', 'Qadın və gənclər üçün qeyri-aqrar məşğulluq genişlənir.'],
            ['9. Sahibkarlığın miqyaslanması', 'Maliyyə, məsləhət, ixrac, sertifikatlaşdırma və kooperasiya alətlərinin nəticə əsaslı tətbiqi.', 'Mikro və kiçik biznesin orta miqyaslı müəssisələrə keçidi sürətlənir.'],
          ] },
        ],
      },
      {
        id: 'strategiya-tehliller',
        title: 'Təhlillər və hesabatlar',
        blocks: [
          { t: 'cards', title: 'İnteqrə olunmuş SWOT diaqnostikası', items: [
            { tone: 'strength', tag: 'Üstünlüklər', title: 'Baza resursları', text: '2025-ci ildə 47 010,3 ton meyvə-giləmeyvə və 2 875,5 ton çəltik (ölkədə 1-ci yer, Mərkəzi Aranda 32,8% pay); Bakı–Qazax və Bakı–Şamaxı–Yevlax yolları, dəmir yolu, 2025-ci ildə açılmış 600 tonluq anbar; 24,4 min nəfərlik gənc əhali; 17 yerli əhəmiyyətli tarixi abidə.' },
            { tone: 'weakness', tag: 'Zəifliklər', title: 'Dəyər zəncirinin həlqələri', text: 'Suvarma və drenajın yaxşılaşdırılması zəruridir; kənd təsərrüfatı və ticarətin birgə payı 78,8%, sənaye ilə birlikdə 97,0%, nəqliyyat-anbar təsərrüfatının payı isə 1,8%; hotellərin tutumu cəmi 35 yer; emal məşğulluğu aşağıdır.' },
            { tone: 'opportunity', tag: 'İmkanlar', title: 'Yeni fəaliyyətlər', text: 'Aqrar-emal dəyər zəncirləri; soyuducu anbar və distribusiya; e-ticarət; sənaye və aqro-logistika infrastrukturu; kənd və ekoturizm; enerji və su səmərəliliyi.' },
            { tone: 'risk', tag: 'Risklər', title: 'İdarə olunmalı amillər', text: 'Suya tələbat, quraqlıq, şoranlaşma və çay daşqınları; 2020–2025-ci illərdə iribuynuzlu mal-qaranın 7 347, qoyun-keçinin 11 652 baş azalması; gənclərin miqrasiyası, regionlararası rəqabət və qiymət həssaslığı.' },
          ] },
          { t: 'table', caption: 'Resursların VRIO qiymətləndirməsi: dəyər (V), nadirlik (R), təqlidin çətinliyi (İ), təşkilatlanma (O)', head: ['Resurs', 'V', 'R', 'İ', 'O', 'Strateji şərh'], source: 'Strateji İnkişaf Planı, cədvəl 11.3', rows: [
            ['Torpaq, su və aqroiqlim', 'Qismən', 'Qismən', 'Qismən', 'Aşağı', 'Nəticə su və torpaq idarəçiliyindən asılıdır.'],
            ['Çəltik və meyvə istehsalçı şəbəkəsi', 'Yüksək', 'Yüksək', 'Qismən', 'Qismən', 'Mərkəzi Aran üzrə nisbi üstünlük potensialı var; davamlılıq təşkilatlanmadan asılıdır.'],
            ['Emal və qida istehsalı bazası', 'Qismən', 'Aşağı', 'Aşağı', 'Qismən', 'Mövcud istehsal qabiliyyəti var; cəmlənmə fərqlənmə imkanını məhdudlaşdırır.'],
            ['Nəqliyyat bağlantısı və saxlama', 'Qismən', 'Qismən', 'Qismən', 'Aşağı', 'Coğrafi potensialın logistika üstünlüyünə çevrilməsi yükün əlaqələndirilməsindən asılıdır.'],
            ['Mədəni irs və turizm təklifi', 'Qismən', 'Qismən', 'Qismən', 'Aşağı', 'Fərqlənmə potensialı var; xidmət şəbəkəsi və tələb məhdud miqyasdadır.'],
            ['Dövlət proqramı və yerli koordinasiya', 'Qismən', 'Aşağı', 'Aşağı', 'Qismən', 'İcra qabiliyyəti üçün əsas yaradır; təsiri layihə nəticələri ilə ölçülür.'],
          ] },
          { t: 'table', caption: 'PESTEL: layihələrə təsir edən amillər', head: ['Amil', 'Fakt və təsir', 'Planlaşdırma tələbi'], source: 'Strateji İnkişaf Planı, cədvəl 11.2', rows: [
            ['Siyasi və institusional', '2026–2030-cu illər üzrə Dövlət Proqramı və Ağdaşda yaradılmış icra qərargahı koordinasiyaya əsas verir; layihənin maliyyələşməsi ayrıca təsdiq tələb edir.', 'Məsul qurumu, icraçını, büdcə mənbəyini, müddəti və nəticə göstəricisini müəyyən etmək.'],
            ['İqtisadi', '2025-ci ildə məhsul buraxılışı 525 879,5 min manat; kənd təsərrüfatı və ticarətin birgə payı 78,8%, sənaye ilə birlikdə 97,0%.', 'Emal və qeyri-ərzaq istehsalında məhsuldarlığı, yerli əlavə dəyəri, daimi iş yerlərini və satış müqavilələrini ölçmək.'],
            ['Sosial', '2025-ci ilin sonunda əhali 108,1 min, kənd əhalisi 73,7 min, gənclər 24,4 min nəfər; hotellərin birdəfəlik tutumu 35 yer.', 'Mövsümdənkənar məşğulluğu, peşə bacarıqlarını, fermer xidmətlərinə və turizmə tələbi qiymətləndirmək.'],
            ['Texnoloji', '2025-ci ildə 2 875,5 ton çəltik istehsal edilib; informasiya və rabitə üzrə məhsul buraxılışı 536,3 min manat olub.', 'Sensorlardan, rəqəmsal satışdan və aqrar məsləhətdən istifadəni faktiki tətbiq və təsərrüfat nəticələri ilə ölçmək.'],
            ['Ekoloji', 'Suvarılmayan və şoranlaşmış sahələr, Kür–Türyançay daşqın riski və tullantıların idarə olunması aqrar investisiyaların dayanıqlığına təsir edir.', 'Su balansını, drenajı, torpaq analizini və daşqın riskini sahə seçimində nəzərə almaq; yan məhsul və tullantı axınını hesablamaq.'],
            ['Hüquqi', 'Torpaq və su istifadəsi, ƏMTQ, investisiya müqavilələri və mədəni irsin qorunması sahə seçiminə və icazələrin ardıcıllığına təsir edir.', 'Torpağın təyinatını, su hüququnu, ƏMTQ tələblərini, tikinti və irsin mühafizəsi üzrə icazələri layihə növünə uyğun yoxlamaq.'],
          ] },
          { t: 'p', text: 'Layihəyə başlamazdan əvvəl su təminatı, torpağın istifadə rejimi, kommunal qoşulmalar, bazar tələbi, keyfiyyət tələbləri və əməliyyat xərcləri birgə yoxlanmalıdır. Suya və enerjiyə həssas layihələrdə bu amillər gücün və istehsal mövsümünün seçilməsinə birbaşa təsir edir.' },
          { t: 'bars', caption: 'Əsas kapitala yönəldilən investisiyalar (milyon manat)', source: 'Strateji İnkişaf Planı, qrafik 7.1. 2022–2023-cü illərdə həcm 16–18 milyon manat intervalında olmuşdur', items: [
            { l: '2020', v: 61.2 }, { l: '2021', v: 15.4 }, { l: '2024', v: 48.1 }, { l: '2025', v: 63.2, hl: true },
          ] },
          { t: 'stats', title: 'Sorğuların əsas nəticələri', source: 'Sahibkarlar və mütəxəssislər arasında aparılmış sorğu', items: [
            { v: '66', u: '%', l: 'sahibkar güzəştli kreditləri mühüm dəstək sayır' },
            { v: '70', u: '%', l: 'mütəxəssis eyni fikirdədir' },
            { v: '50', u: '%', l: 'sahibkar infrastruktur zəifliyini maneə sayır' },
            { v: '53,3', u: '%', l: 'mütəxəssis eyni maneəni qeyd edir' },
          ] },
          { t: 'list', title: 'Planın bölmələri', cols: true, items: [
            'I. Coğrafi mövqe və insan potensialı', 'II. İqtisadiyyatın sahəvi strukturu', 'III. İqtisadi diversifikasiya səviyyəsi',
            'IV. Əmək bazarı, gəlirlər və insan kapitalı', 'V. Sahibkarlığın inkişaf vəziyyəti', 'VI. Sahibkar və mütəxəssis sorğuları',
            'VII. İqtisadiyyata yatırılmış investisiyalar', 'VIII. Problemlər, üstün və zəif tərəflər, prioritetlər',
            'IX. İnvestisiya cəlbediciliyi', 'X. Niyə investor Ağdaşı seçməlidir?', 'XI. SWOT, PESTEL və VRIO təhlili',
            'XII. Prioritet investisiya layihələri',
          ] },
        ],
      },
      {
        id: 'strategiya-monitorinq',
        title: 'İcra və monitorinq',
        blocks: [
          { t: 'lead', text: 'Monitorinq ayrılmış vəsaitin və keçirilmiş tədbirlərin sayı ilə deyil, iqtisadi və sosial nəticələr üzrə aparılmalıdır.' },
          { t: 'table', caption: 'Ağdaş üçün seçilmiş prioritet tədbirlər', head: ['Əsas problem', 'İnkişaf imkanı', 'Tövsiyə olunan istiqamət'], source: 'Strateji İnkişaf Planı, cədvəl 11.7', rows: [
            ['Aqrar xammalın rayon daxilində tam dəyərə çevrilməməsi', 'Geniş xammal bazası; meyvə-tərəvəz, çəltik, süd və ət istehsalı', 'Emal, qablaşdırma, keyfiyyət laboratoriyası, soyuducu anbar və müqaviləli satış şəbəkəsi qurmaq.'],
            ['Aşağı formal məşğulluq və əməkhaqqı', 'Gənc əmək potensialı və özəl təşəbbüs', 'Dəstək layihələrini formal iş yeri, məhsuldarlıq və əməkhaqqı göstəricilərinə bağlamaq; emal və xidmətlərdə daimi iş yerlərini artırmaq.'],
            ['İKT və rəqəmsal xidmətlərin aşağı çəkisi', 'Gənc əhali və rəqəmsal texnologiyaların geniş tətbiq potensialı', 'Yüksək sürətli internet, e-ticarət, rəqəmsal mühasibat, e-logistika, distant təhsil və səhiyyəni genişləndirmək.'],
            ['Peşə hazırlığı ilə müəssisə tələbi arasında uyğunsuzluq', 'Təhsil infrastrukturu və iş təcrübəli sahibkar bazası', 'Müəssisə sifarişi əsasında qısa peşə proqramları, dual təhsil və sertifikatlaşdırma mexanizmləri tətbiq etmək.'],
            ['İnvestisiya layihələrinin parçalanması', 'Mövcud investisiya marağı və dövlət proqramları təcrübəsi', 'Hazır investisiya portfeli, prioritet sahələr, torpaq/infrastruktur paketi və vahid investor xidməti formalaşdırmaq.'],
          ] },
          { t: 'p', text: '2027–2031-ci illərdə ilk prioritet istehsalçıların, emal müəssisələrinin, logistika operatorlarının və alıcıların fəaliyyətini əlaqələndirməkdir. Ağıllı tədarük və logistika mərkəzinin, soyuducu anbarın və bazar-yarmarka kompleksinin əlaqəli fəaliyyəti mövsümi itkiləri azalda və fermerlərin sabit satış kanallarına çıxışını yaxşılaşdıra bilər.' },
          { t: 'p', text: 'Bu istiqamətlərin ardıcıl həyata keçirilməsi Ağdaşın 2040-cı ilədək Mərkəzi Aranın aparıcı aqrar-emal, logistika və sahibkarlıq mərkəzlərindən birinə çevrilməsi üçün zəmin yarada bilər. İrəliləyiş rayon daxilində emal olunan yerli xammalın payı, məhsul itkilərinin səviyyəsi, cəlb edilən özəl sərmayənin həcmi, yaradılan daimi iş yerlərinin sayı, satış coğrafiyası və əhalinin real gəlirlərinin dinamikası ilə qiymətləndirilir.' },
          { t: 'table', caption: 'Nəticə indikatorları və monitorinq çərçivəsi', head: ['Monitorinq bloku', 'Əsas indikatorlar', 'Qiymətləndirmə məntiqi'], source: AUTHORS, rows: [
            ['Emal sənayesi', 'Emalda məşğulluğun payı; yerli xammalın rayon daxilində emal dərəcəsi; emal müəssisələrinin dövriyyəsi', 'Aqrar xammal–emal əlaqəsinin güclənməsi'],
            ['Əmək bazarı', 'Formal muzdlu iş yerlərinin sayı; gənc və qadınların formal məşğulluğu; orta əməkhaqqının regional səviyyəyə nisbəti', 'Məşğulluğun keyfiyyətinin və gəlirin yüksəlməsi'],
            ['Logistika', 'Saxlama və soyuducu güclər; istifadə səviyyəsi; nəqliyyat-anbarın payı', 'Məhsul itkisinin və bazar məsafəsinin azalması'],
            ['Rəqəmsallaşma', 'Genişzolaqlı internetin keyfiyyəti; e-ticarətə qoşulan bizneslər; İKT payı', 'Rəqəmsal məhsuldarlığın artması'],
            ['Sahibkarlıq', 'Mikro və kiçik müəssisələrin dövriyyəsi, işçi sayı, ixracı və investisiyası', 'Subyekt sayından keyfiyyət və miqyas artımına keçid'],
            ['Aqrar dayanıqlılıq', 'Suvarılan torpaqların əhatəsi; su itkisi; məhsuldarlıq; müasir suvarma tətbiqi', 'Resurs səmərəliliyi və iqlim davamlılığı'],
            ['Xidmət və rifah', 'Adambaşına ödənişli xidmətlər; real əməkhaqqı; ev təsərrüfatlarının sərəncamda qalan gəliri', 'İqtisadi artımın rifaha ötürülməsi'],
            ['Diversifikasiya', 'Diversifikasiya indeksinin dinamikası; tikinti, logistika və İKT-nin struktur payı', 'Daha balanslı iqtisadi struktur'],
          ] },
          { t: 'p', text: 'Monitorinq Dövlət Statistika Komitəsi, Ağdaş Rayon İcra Hakimiyyəti, sahə qurumları, təhsil müəssisələri və yerli biznes arasında məlumat uyğunluğunu təmin etməlidir. Hər indikator üçün başlanğıc səviyyə, illik hədəf, məlumat mənbəyi və məsul qurum müəyyənləşdirilir.' },
        ],
      },
    ],
  });
})();
