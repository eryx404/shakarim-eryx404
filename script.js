// 15 ОЙ ҚОЗҒАУ ЖӘНЕ ТАЛДАУ СҰРАҒЫ (8-сынып оқулығы негізінде)
const QUESTIONS = [
  {
    id: 1,
    category: "«Жастарға» өлеңі • Метафора",
    image: "images/q1.jpg",
    imageHint: "Ұсыныс: Абай мен жас Шәкәрім бейнеленген иллюстрация немесе кітаптар мен шырақ суреті",
    question:
      "«Өткізе алмай, еліне қайтса көшіп, / Қаламыз асыл түгіл ине алмастан» деген жолдарда Шәкәрім Абайдың білімін неге теңеп, жастарға қандай қауіпті ескертеді?",
    options: [
      "Абайдың шетелге көшіп кететінін айтып, оны елде ұстап қалуға шақырады",
      "Абайдың даналығын өз замандастары бағаламаған «асыл пұлға» теңеп, жастар үйренбесе рухани мұрадан құр қалатынын ескертеді",
      "Сауда-саттық өнерін меңгермеген адамның кедей болып қалатынын айтады",
      "Ескі дәстүрлерден бас тартып, басқа елге қоныс аударуды ұсынады"
    ],
    correct: 1,
    explanation:
      "Ақын «Пұлы өтсе, үміті бар қуанбақтан...» деп Абайдың асыл сөзін баға жетпес қазынаға теңейді. Замандастары ұқпаған даналықты жастар дер кезінде алмаса, бәрінен құр қаламыз деп дабыл қағады.",
    discussion:
      "Бүгінгі заманда жастар қолында тұрған қандай «асыл мүмкіндіктерді» байқамай, уақыт өткізіп алуы мүмкін?"
  },
  {
    id: 2,
    category: "«Жастарға» өлеңі • Философия",
    image: "images/q2.jpg",
    imageHint: "Ұсыныс: Ақыл (ми) мен жүрек, әділдік таразысын бейнелейтін символдық сурет",
    question:
      "Өлең соңындағы «Мидағы ой-тамыр жол салалық, / Жүрекке оймен сынап апаралық! / Ақ жүректің ғадалат қылған ісін...» тармақтарындағы «ғадалат» сөзінің мәні мен ақын ұсынған формула қандай?",
    options: [
      "«Ғадалат» — байлық; тек пайда әкелетін істі ғана таңдау керек",
      "«Ғадалат» — батылдық; ойланбастан тек жүрек сезіміне ерік беру керек",
      "«Ғадалат» — әділдік; мидағы ойды ақ жүрек сүзгісінен өткізіп, тек әділ істі қабылдау керек",
      "«Ғадалат» — даңқ; ел алдында танымал болатын әрекетке ұмтылу керек"
    ],
    correct: 2,
    explanation:
      "«Ғадалат» — әділ, әділетті деген мағына береді. Шәкәрім суық ақыл мен таза жүректі ұштастырып, әр шешімді әділдік өлшемімен сынауға шақырады.",
    discussion:
      "Адамда білім мен ақыл көп болып, бірақ «ақ жүрек пен ғадалат» болмаса, оның ісі қоғамға қалай әсер етеді?"
  },
  {
    id: 3,
    category: "«Жастарға» өлеңі • Заман талабы",
    image: "images/q3.jpg",
    imageHint: "Ұсыныс: Болашаққа жол, компас немесе уақытты бейнелейтін құмсағат суреті",
    question:
      "«Надандықтан еліріп босқа жүрсек, / Мына заман көрсетер бізге тарлық!» деу арқылы ақын қандай ойды меңзейді?",
    options: [
      "Білім мен өнерді меңгермей бос жүрген жастар жаңа заманның талабы мен бәсекесіне төтеп бере алмай, қиындыққа тап болады",
      "Қазақ даласындағы жер көлемі азайып, қоныс тарыла бастады",
      "Жастарға ауылдан көшіп, тек үлкен қалаларда өмір сүру қажет",
      "Адамдардың мінезі өзгеріп, қонақжайлылық азаяды"
    ],
    correct: 0,
    explanation:
      "Шәкәрім «күн болады ойланарлық, білім, әдет, ақылды ойға аларлық» деп, надандықтың келешекте елді де, жеке адамды да тығырыққа тірейтінін көрегендікпен ескертті.",
    discussion:
      "XIX ғасырдың соңында айтылған бұл ескерту XXI ғасырдағы жасанды интеллект дәуірінде неге тіпті өзекті бола түсті?"
  },
  {
    id: 4,
    category: "«Жастарға» өлеңі • Ұстаз бейнесі",
    image: "images/q4.jpg",
    imageHint: "Ұсыныс: Абай Құнанбайұлының портреті немесе Жидебайдағы Абай мұражайы",
    question:
      "1897 жылы жазылған «Жастарға» өлеңінде ақын неліктен «Жүз айтқанмен, өзгенің бәрі надан, / Жалыналық Абайға, жүр, баралық!» деп кесіп айтады?",
    options: [
      "Абай болыс болғандықтан, жастарға билік пен лауазым алып береді деп сенгендіктен",
      "Абайдың жасы бәрінен үлкен болғандықтан ғана",
      "Өзге ақындармен айтысып жеңу үшін Абайдан көмек сұрағысы келгендіктен",
      "Қоғамдағы үлкендердің көбі қулық пен ұрлық-қарлыққа салынып, тек Абай ғана шын ғылым мен тура жолды көрсете алатын дана болғандықтан"
    ],
    correct: 3,
    explanation:
      "Өлеңде Шәкәрім «Үлкендерде мінез жоқ таңданарлық, олардың қылған ісі ұрлық-қарлық» деп қоғамды сынап, жол көрсетер жалғыз ғалым әрі рухани басшы ретінде Абайды ұсынады.",
    discussion:
      "Өмірде шын ұстаз бен жай ғана танымал адамды қалай ажыратуға болады?"
  },
  {
    id: 5,
    category: "«Жастарға» өлеңі • Ар-ұждан",
    image: "images/q5.jpg",
    imageHint: "Ұсыныс: Шындық пен өтірік жолының айырығын бейнелейтін сурет",
    question:
      "«Арамдықпен, алдаумен күн өткізбей, / Өтірікке өлгенше, шынға өлелік» деген жолдардың астарында қандай рухани ұстаным жатыр?",
    options: [
      "Өмірде кездесетін кез келген қиындықтан бас тарту керек",
      "Жалғандық пен арам жол арқылы оңай пайда тапқаннан гөрі, шындық пен адалдық жолында күресіп өту әлдеқайда биік",
      "Адам ешқашан қателік жасамауы тиіс, әйтпесе кешірілмейді",
      "Ел алдында бедел жинау үшін ғана шын сөйлеу қажет"
    ],
    correct: 1,
    explanation:
      "Шәкәрім жастарды қулық-сұмдыққа еліктемей, «тапқан іске таласпай, шын көнуге», адал еңбекпен және шындықпен өмір сүруге үндейді.",
    discussion:
      "Кейде «кішкентай өтірік зиянсыз» деп ойлайтындар бар. Шәкәрім осы пікірге не деп жауап берер еді?"
  },
  {
    id: 6,
    category: "«Жастарға» өлеңі • Құндылықтар",
    image: "images/q6.jpg",
    imageHint: "Ұсыныс: Екі қарама-қарсы ұғым — кітап/білім мен маска/алдау бейнесі",
    question:
      "Ақын «Асыл сол — ақыл, білім бойда барлық» деп нағыз қасиетті атайды. Ал өлеңде «өнер емес» деп сыналатын жалған қылықтар қатары қайсы?",
    options: [
      "Айла, өтірік, арсыздық",
      "Саятшылық, күй тарту, сурет салу",
      "Еңбекқорлық, сабыр, үнемшілдік",
      "Ұялшақтық, үндемеу, көп ойлану"
    ],
    correct: 0,
    explanation:
      "Өлеңде «Айла, өтірік, арсыздық өнер емес, / Мен де анаудай болсам деп таласарлық» деп, қоғамдағы келеңсіз мінездерді «өнер» санайтындарды әшкерелейді.",
    discussion:
      "Қазіргі әлеуметтік желілерде кейде «өнер» немесе «табыс» ретінде көрсетіліп жүрген, бірақ шын мәнінде өнер емес қандай әрекеттер бар?"
  },
  {
    id: 7,
    category: "Өмірбаяны • «Мұтылғанның өмірі»",
    image: "images/q7.jpg",
    imageHint: "Ұсыныс: Шәкәрім Құдайбердіұлының портреті (1858–1931)",
    question:
      "Шәкәрім «Мұтылғанның өмірі» атты ғұмырнамалық өлеңінде атасы Құнанбайдың өзін еркін әрі еркелетіп өсіргенін неліктен өкінішпен еске алады?",
    options: [
      "Атасы оған домбыра мен гармонь тартуға тыйым салғандықтан",
      "Ауыл молдасынан мүлде сабақ алмағандықтан",
      "«Жетім» деп аяп, қысып оқыта алмағандықтан, бала шағында ойына келгенін істеп, жүйелі ғылымсыз өскеніне өкінеді",
      "Оны жас кезінде болыс сайлап қойғанына ренжігендіктен"
    ],
    correct: 2,
    explanation:
      "«Қажы марқұм мені „жетім“ деп аяп, қысып оқыта алмай, жетімді сылтау етіп, ойыма не келсе, соны істеп, ғылымсыз өстім» деп өзіне сын көзбен қарайды. Дегенмен зеректігінің арқасында 7 жасынан өлеңге бейімділігін танытты.",
    discussion:
      "Ата-ананың немесе үлкендердің баланы тым еркелетіп, талап қоймауы болашақта пайдалы ма, әлде зиянды ма?"
  },
  {
    id: 8,
    category: "Ғалымдық қыры • Тарих пен шежіре",
    image: "images/q8.jpg",
    imageHint: "Ұсыныс: Көне шежіре ағашы, ескі кітаптар мен тарихи қолжазбалар",
    question:
      "Абайдың тапсырмасымен қазақ шежіресін жазу кезінде Шәкәрімнің тек ел аузындағы аңыздармен шектелмей, Әбілғазы, Жүсіп Баласағұни, Радлов, Левшин және қытай-араб-парсы ғалымдарының еңбектерін салыстыруы нені дәлелдейді?",
    options: [
      "Ел ішіндегі аңыздарды мүлде ұнатпағанын",
      "Шежірені тек шетелдіктерге арнап жазғанын",
      "Кітаптың көлемін жасанды түрде үлкейтуді мақсат еткенін",
      "Деректерді сыни тұрғыдан сараптап, ғылыми дәлдікке сүйенетін нағыз тарихшы-зерттеуші болғанын"
    ],
    correct: 3,
    explanation:
      "Шәкәрім «Түрік, қырғыз, қазақ һәм хандар шежіресі» еңбегінде Батыс пен Шығыс ғалымдарының тұжырымдарын сараптай отырып, ғылыми негізделген еңбек жазып шықты.",
    discussion:
      "Қазіргі кезде ғаламтордан бір ақпарат оқығанда, Шәкәрім сияқты бірнеше дереккөзді салыстырып тексеру неге маңызды?"
  },
  {
    id: 9,
    category: "Шығармашылық сапар • 1905–1906 жж.",
    image: "images/q9.jpg",
    imageHint: "Ұсыныс: Стамбұлдың көне кітапханасы немесе Мекке/Шығыс сәулеті суреті",
    question:
      "Шәкәрімнің 1905–1906 жылдары Араб, Түрік, Еуропа елдерін аралап, Меккеге қажылыққа баруы және Стамбұл кітапханасында болуы шығармашылығына қалай ықпал етті?",
    options: [
      "Ол тек аудармамен айналысып, өз өлеңдерін жазуды тоқтатты",
      "Шығыс пен Батыс әдебиетімен, мәдениетімен терең танысып, өмір мен қоғамға жаңа көзқараспен баға беруіне жол ашты",
      "Қазақтың халық ауыз әдебиетінен алшақтап кетті",
      "Тек саяхат күнделігін ғана жазып қалдырды"
    ],
    correct: 1,
    explanation:
      "Бұл сапар Шәкәрімнің ой-өрісін кеңейтіп, Шығыстың ұлы ақыны Хафизді ұстаз тұтуына, терең философиялық және жаңа мазмұнды туындылар жазуына себепкер болды.",
    discussion:
      "Басқа елдердің мәдениеті мен тілін білу адамның өз ұлтына деген көзқарасын қалай байытады?"
  },
  {
    id: 10,
    category: "Әлем әдебиетімен байланыс",
    image: "images/q10.jpg",
    imageHint: "Ұсыныс: Л. Толстой мен А. Пушкин кітаптары немесе аудармашы үстелі",
    question:
      "Шәкәрімнің Л. Толстойдың «Үш сауал», «Крез патша», «Ассирия патшасы Асархаддон» әңгімелерін аударып, «Танбаймын, шәкіртімін Толстойдың» деуінің басты сыры неде?",
    options: [
      "Толстойдың адамзатты сүю (гуманизм) және ар-ұждан идеялары Шәкәрімнің өз дүниетанымымен терең үндесті",
      "Толстой оған қазақ тілінде өлең жазуды үйретті",
      "Сол заманда Толстойды аудару міндетті талап болды",
      "Толстой мен Шәкәрім бір мектепте оқыған болатын"
    ],
    correct: 0,
    explanation:
      "Шәкәрім Пушкиннің «Дубровский» романын өлеңмен жазып, Толстой әңгімелерін аударды. Әсіресе Толстойдың адамзатты сүю, мейірім мен әділдік идеясы ақын жанына жақын болды.",
    discussion:
      "Екі түрлі халықтың ұлы ойшылдарының идеялары неліктен бір арнада тоғысады деп ойлайсыңдар?"
  },
  {
    id: 11,
    category: "«Еңлік-Кебек» дастаны • Талдау",
    image: "images/q11.jpg",
    imageHint: "Ұсыныс: Шыңғыстау даласы немесе Еңлік-Кебек кесенесінің суреті",
    question:
      "Шәкәрім «Еңлік-Кебек» дастанында қос ғашықтың қаза болуын жай ғана махаббат оқиғасы емес, қандай әлеуметтік-қоғамдық дертпен байланыстырады?",
    options: [
      "Кебектің батырлыққа немқұрайлы қарауымен",
      "Табиғат апаты мен қыстың қаталдығымен ғана",
      "Найман (Матай) мен Тобықты арасындағы жер дауы, жесір дауы және ру намысы деген жалған мүддемен",
      "Еңліктің өз елінен алысқа кеткісі келмеуімен"
    ],
    correct: 2,
    explanation:
      "Ақын трагедия себебін қоғамдық-әлеуметтік жағдайдан іздейді: таза махаббат иелері өшіккен екі рудың дауы мен «ел жақсыларының» қатал шешімінің құрбаны болды.",
    discussion:
      "Кебектің «жақсы әйел жаман ерді түзетпей ме?» деген сөзіне Еңліктің көнбеуі оның мінезі туралы нені білдіреді?"
  },
  {
    id: 12,
    category: "Дастандарының идеясы • Ғибрат",
    image: "images/q12.jpg",
    imageHint: "Ұсыныс: «Қалқаман-Мамыр», «Еңлік-Кебек», «Ләйлі-Мәжнүн» кітап мұқабасы немесе дала бейнесі",
    question:
      "«Еңлік-Кебек» соңында ақын: «Қас қайсы, қаза қайсы, таза қайсы? / Аларсың, көп ғибрат, байқағаның... / Құр ғана қызығымен қызын алма» дейді. Осы арқылы оқырманнан нені талап етеді?",
    options: [
      "Дастанды тек әнге салып, көңіл көтеру үшін ғана оқуды",
      "Өткен тарихты ұмытып, ескі оқиғаларды мүлде еске алмауды",
      "Шығарманың тек қызықты оқиғасын ғана жаттап алуды",
      "Оқиғаның тек сыртына қызықпай, жақсы мен жаманды, әділ мен залымды айыра біліп, терең ғибрат алуды"
    ],
    correct: 3,
    explanation:
      "«Қалқаман-Мамыр» да, «Еңлік-Кебек» те әділетсіз қоғамдағы адал махаббатты жырлай отырып, оқырманды салт-дәстүр мен адам ісінің түп-төркініне ой жүгіртуге шақырады.",
    discussion:
      "Көркем шығарманы оқығанда сюжеттің қызығынан бөлек, оның астарындағы ойды қалай табуға болады?"
  },
  {
    id: 13,
    category: "«Адамдық борышың» • Өмір мәні",
    image: "images/q13.jpg",
    imageHint: "Ұсыныс: Шыңға өрлеу, өмір жолы немесе ұрпақтар сабақтастығы бейнесі",
    question:
      "Шәкәрімнің бар өмірі мен өнерінің нысанасы саналатын «Адамдық борышың» өлеңі бойынша адамды «мәңгілік өлмейтін» шын бақытқа жеткізетін нәрсе не?",
    options: [
      "Өзі үшін мол дүние-мүлік жинап, тыныш өмір сүру",
      "Өмірін келешек қамына арнап, артына ғибрат алар із қалдыру",
      "Тек атақты адамдармен дос болу",
      "Ешқандай қиындық көрмей, ұзақ жасау"
    ],
    correct: 1,
    explanation:
      "«Ғибрат алар артыңа із қалдырсаң, / Шын бақыт, / Осыны ұқ, / Мәңгілік өлмейсің!» — ақын нағыз бақытты қоғамға, келер ұрпаққа пайдалы мұра қалдырудан көреді.",
    discussion:
      "Сенің ойыңша, «ғибрат алар із қалдыру» деген міндетті түрде атақты болу ма, әлде қарапайым адам да із қалдыра ала ма?"
  },
  {
    id: 14,
    category: "Ақын тағдыры • Шыңғыстау",
    image: "images/q14.jpg",
    imageHint: "Ұсыныс: Шыңғыстау таулары мен тыныш табиғат көрінісі",
    question:
      "73 жасқа қараған шағында Шәкәрім «Елу бес жыл жинаған қазынамды, оңашада қорытам ойға салып» деп Шыңғыстауға кетеді. Мұндағы «елу бес жыл жинаған қазына» дегені не?",
    options: [
      "Өмір бойы жинаған білімі, философиялық ойлары мен рухани-шығармашылық мұрасы",
      "Болыс болған кезінде жинаған алтын-күмісі",
      "Мекке сапарынан әкелген сирек бұйымдары",
      "Ауылдағы мал-мүлкі мен жер телімдері"
    ],
    correct: 0,
    explanation:
      "Шәкәрім табиғат тыныштығында өмірлік ой-толғамдарын, ғылыми-философиялық еңбектерін қорытуды мақсат еткен. Алайда 1931 жылы Қызыл әскер жендеттерінің қолынан қаза тапты.",
    discussion:
      "Адамға кейде у-шудан алыстап, оңашада өз өмірі мен ойларын қорытып отыру неге қажет?"
  },
  {
    id: 15,
    category: "Тарихи әділдік • Мұраның оралуы",
    image: "images/q15.jpg",
    imageHint: "Ұсыныс: Семейдегі Шәкәрім ескерткіші немесе Шәкәрім университеті мен «Шәкәрім» журналы",
    question:
      "Қатаң саяси қуғын-сүргін құрбаны болған Шәкәрім Құдайбердіұлының есімі мен өлмес мұрасы ресми түрде қай жылы ақталып, халқына қайта оралды?",
    options: [
      "1958 жылы",
      "1971 жылы",
      "1988 жылы",
      "2001 жылы"
    ],
    correct: 2,
    explanation:
      "1988 жылы Шәкәрім ресми түрде ақталып, өлеңдері мен ән жинақтары жарық көрді. Семейдегі жоғары оқу орнына, даңғыл мен мектептерге есімі беріліп, «Шәкәрім», «Шәкәрім әлемі» журналдары шыға бастады.",
    discussion:
      "Ақынның сүйегі 30 жылдай құдықта жатса да, есімі жарты ғасырдан астам уақыт тыйым салынса да, мұрасы неліктен өшпей, бізге жетті?"
  }
];

// ЖАЙ-КҮЙ (STATE)
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let streak = 0;
let bestStreak = 0;
let timeLimit = 35;
let timeLeft = 35;
let timerInterval = null;
let isPaused = false;
let answered = false;
let soundEnabled = true;

// Топтық режим
let gameMode = "class";
let teamCount = 2;
let teams = [];
let activeTeamIndex = 0;

// Қолмен жүктелген суреттерді сессия бойы сақтау
const customImages = {};

// DOM ЭЛЕМЕНТТЕРІ
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const timeSelect = document.getElementById("time-select");
const modeSelect = document.getElementById("mode-select");
const teamsConfig = document.getElementById("teams-config");
const teamInputs = document.getElementById("team-inputs");
const cntBtns = document.querySelectorAll(".cnt-btn");

const startBtn = document.getElementById("start-btn");
const fullscreenStartBtn = document.getElementById("fullscreen-start-btn");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const soundBtn = document.getElementById("sound-btn");
const pauseBtn = document.getElementById("pause-btn");
const homeBtn = document.getElementById("home-btn");

const qCounter = document.getElementById("q-counter");
const qCategory = document.getElementById("q-category");
const scoreBadge = document.getElementById("score-badge");
const timerWrap = document.getElementById("timer-wrap");
const timerDisplay = document.getElementById("timer-display");
const progressBar = document.getElementById("progress-bar");
const teamBar = document.getElementById("team-bar");

const qImage = document.getElementById("q-image");
const imagePlaceholder = document.getElementById("image-placeholder");
const placeholderPath = document.getElementById("placeholder-path");
const placeholderHint = document.getElementById("placeholder-hint");
const inlineUpload = document.getElementById("inline-upload");
const changeUpload = document.getElementById("change-upload");
const changeImgBtn = document.getElementById("change-img-btn");

const questionText = document.getElementById("question-text");
const answerBtns = document.querySelectorAll(".answer-btn");

const feedbackPanel = document.getElementById("feedback-panel");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackExplanation = document.getElementById("feedback-explanation");
const feedbackDiscussion = document.getElementById("feedback-discussion");
const nextBtn = document.getElementById("next-btn");

const resultSubtitle = document.getElementById("result-subtitle");
const resultStats = document.getElementById("result-stats");
const teamPodium = document.getElementById("team-podium");
const restartBtn = document.getElementById("restart-btn");
const backHomeBtn = document.getElementById("back-home-btn");

// ДЫБЫС (Web Audio API — интернетсіз жұмыс істейді)
let audioCtx = null;
function playTone(freq, duration, type = "sine", vol = 0.14) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function playCorrectSound() {
  playTone(523.25, 0.14, "triangle", 0.16);
  setTimeout(() => playTone(659.25, 0.14, "triangle", 0.16), 100);
  setTimeout(() => playTone(783.99, 0.28, "triangle", 0.18), 200);
}

function playWrongSound() {
  playTone(220, 0.18, "sawtooth", 0.12);
  setTimeout(() => playTone(165, 0.3, "sawtooth", 0.12), 140);
}

function playTickSound() {
  playTone(880, 0.05, "sine", 0.06);
}

// ТОП АТАУЛАРЫН БАПТАУ
const DEFAULT_TEAMS = [
  "Абай ізбасарлары",
  "Шәкәрім тағылымы",
  "Ақ жүрек",
  "Ғадалат"
];

function renderTeamInputs() {
  teamInputs.innerHTML = "";
  for (let i = 0; i < teamCount; i++) {
    const inp = document.createElement("input");
    inp.type = "text";
    inp.value = DEFAULT_TEAMS[i];
    inp.placeholder = `${i + 1}-топ атауы`;
    teamInputs.appendChild(inp);
  }
}

modeSelect.addEventListener("change", () => {
  gameMode = modeSelect.value;
  teamsConfig.classList.toggle("hidden", gameMode !== "teams");
  if (gameMode === "teams") renderTeamInputs();
});

cntBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    cntBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    teamCount = Number(btn.dataset.count);
    renderTeamInputs();
  });
});

// ТОЛЫҚ ЭКРАН
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}
fullscreenStartBtn.addEventListener("click", toggleFullscreen);
fullscreenBtn.addEventListener("click", toggleFullscreen);

soundBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
});

// ОЙЫНДЫ БАСТАУ
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

homeBtn.addEventListener("click", goHome);
backHomeBtn.addEventListener("click", goHome);

function goHome() {
  clearInterval(timerInterval);
  switchScreen(startScreen);
}

function switchScreen(target) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.remove("active"));
  target.classList.add("active");
}

function startGame() {
  timeLimit = Number(timeSelect.value);
  gameMode = modeSelect.value;
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  streak = 0;
  bestStreak = 0;
  activeTeamIndex = 0;

  if (gameMode === "teams") {
    const inputs = teamInputs.querySelectorAll("input");
    teams = Array.from(inputs).map((inp, idx) => ({
      name: inp.value.trim() || DEFAULT_TEAMS[idx],
      score: 0
    }));
    teamBar.classList.remove("hidden");
    scoreBadge.classList.add("hidden");
    renderTeamBar();
  } else {
    teams = [];
    teamBar.classList.add("hidden");
    scoreBadge.classList.remove("hidden");
    scoreBadge.textContent = "Ұпай: 0";
  }

  switchScreen(quizScreen);
  loadQuestion();
}

function renderTeamBar() {
  teamBar.innerHTML = "";
  teams.forEach((t, idx) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "team-chip" + (idx === activeTeamIndex ? " active-team" : "");
    chip.innerHTML = `<span>${t.name}</span><span class="t-score">${t.score}</span>`;
    chip.title = "Жауап беретін топты таңдау";
    chip.addEventListener("click", () => {
      activeTeamIndex = idx;
      renderTeamBar();
    });
    teamBar.appendChild(chip);
  });
}

// СҰРАҚТЫ ЖҮКТЕУ
function loadQuestion() {
  clearInterval(timerInterval);
  answered = false;
  isPaused = false;
  pauseBtn.textContent = "⏸";

  const q = QUESTIONS[currentIndex];
  qCounter.textContent = `Сұрақ ${currentIndex + 1} / ${QUESTIONS.length}`;
  qCategory.textContent = q.category;
  questionText.textContent = q.question;
  progressBar.style.width = `${(currentIndex / QUESTIONS.length) * 100}%`;

  // Суретті жүктеу немесе орын қалдыру
  setupImage(q);

  // Жауап батырмалары
  answerBtns.forEach((btn, idx) => {
    btn.disabled = false;
    btn.classList.remove("dimmed", "correct-choice", "wrong-choice");
    btn.querySelector(".ans-text").textContent = q.options[idx];
  });

  feedbackPanel.classList.add("hidden");
  nextBtn.textContent =
    currentIndex === QUESTIONS.length - 1 ? "Нәтижені көру 🏆" : "Келесі сұрақ →";

  // Таймер
  if (timeLimit > 0) {
    timerWrap.classList.remove("hidden", "danger");
    pauseBtn.classList.remove("hidden");
    timeLeft = timeLimit;
    timerDisplay.textContent = timeLeft;
    startTimer();
  } else {
    timerWrap.classList.add("hidden");
    pauseBtn.classList.add("hidden");
  }
}

function setupImage(q) {
  placeholderPath.textContent = q.image;
  placeholderHint.textContent = q.imageHint;

  const srcToTry = customImages[q.id] || q.image;

  qImage.onload = () => {
    qImage.classList.remove("hidden");
    imagePlaceholder.classList.add("hidden");
    changeImgBtn.classList.remove("hidden");
  };

  qImage.onerror = () => {
    qImage.classList.add("hidden");
    imagePlaceholder.classList.remove("hidden");
    changeImgBtn.classList.add("hidden");
  };

  qImage.src = srcToTry;
}

// Қолмен сурет жүктеу (тақтада бірден қою үшін)
function handleFileUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const q = QUESTIONS[currentIndex];
  const objectUrl = URL.createObjectURL(file);
  customImages[q.id] = objectUrl;
  setupImage(q);
  e.target.value = "";
}
inlineUpload.addEventListener("change", handleFileUpload);
changeUpload.addEventListener("change", handleFileUpload);

// ТАЙМЕР
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    if (isPaused || answered) return;
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 5 && timeLeft > 0) {
      timerWrap.classList.add("danger");
      playTickSound();
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

pauseBtn.addEventListener("click", () => {
  if (answered || timeLimit === 0) return;
  isPaused = !isPaused;
  pauseBtn.textContent = isPaused ? "▶" : "⏸";
});

// ЖАУАПТЫ ТЕКСЕРУ
answerBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (answered) return;
    selectAnswer(Number(btn.dataset.index));
  });
});

// Пернетақта арқылы басқару (1-4 нұсқалар, Enter - келесі)
document.addEventListener("keydown", (e) => {
  if (!quizScreen.classList.contains("active")) return;
  if (!answered && ["1", "2", "3", "4"].includes(e.key)) {
    selectAnswer(Number(e.key) - 1);
  } else if (answered && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    goNext();
  }
});

function selectAnswer(choiceIndex) {
  answered = true;
  clearInterval(timerInterval);
  const q = QUESTIONS[currentIndex];
  const isCorrect = choiceIndex === q.correct;

  answerBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) {
      btn.classList.add("correct-choice");
    } else if (idx === choiceIndex && !isCorrect) {
      btn.classList.add("wrong-choice");
    } else {
      btn.classList.add("dimmed");
    }
  });

  if (isCorrect) {
    correctCount++;
    streak++;
    if (streak > bestStreak) bestStreak = streak;
    const speedBonus = timeLimit > 0 ? Math.round((timeLeft / timeLimit) * 50) : 25;
    const earned = 100 + speedBonus;
    score += earned;

    if (gameMode === "teams") {
      teams[activeTeamIndex].score += earned;
      renderTeamBar();
      feedbackStatus.textContent = `✅ Дұрыс! «${teams[activeTeamIndex].name}» тобы +${earned} ұпай алды`;
    } else {
      scoreBadge.textContent = `Ұпай: ${score}`;
      feedbackStatus.textContent = `✅ Дұрыс жауап! +${earned} ұпай`;
    }
    feedbackStatus.className = "feedback-status ok";
    playCorrectSound();
  } else {
    streak = 0;
    feedbackStatus.textContent = "❌ Қате! Дұрыс жауап жасыл түспен белгіленді";
    feedbackStatus.className = "feedback-status bad";
    playWrongSound();
  }

  showFeedback(q);
}

function handleTimeout() {
  answered = true;
  streak = 0;
  const q = QUESTIONS[currentIndex];

  answerBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) {
      btn.classList.add("correct-choice");
    } else {
      btn.classList.add("dimmed");
    }
  });

  feedbackStatus.textContent = "⏰ Уақыт аяқталды! Дұрыс жауаппен танысайық:";
  feedbackStatus.className = "feedback-status timeout";
  playWrongSound();
  showFeedback(q);
}

function showFeedback(q) {
  feedbackExplanation.textContent = q.explanation;
  feedbackDiscussion.textContent = q.discussion;
  feedbackPanel.classList.remove("hidden");
  progressBar.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
}

nextBtn.addEventListener("click", goNext);

function goNext() {
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    if (gameMode === "teams") {
      activeTeamIndex = (activeTeamIndex + 1) % teams.length;
      renderTeamBar();
    }
    loadQuestion();
  } else {
    showResults();
  }
}

// ҚОРЫТЫНДЫ ЭКРАН
function showResults() {
  clearInterval(timerInterval);
  switchScreen(resultScreen);

  const percent = Math.round((correctCount / QUESTIONS.length) * 100);
  if (percent >= 85) {
    resultSubtitle.textContent = "Керемет нәтиже! Сынып Шәкәрім мұрасын терең меңгерген!";
  } else if (percent >= 60) {
    resultSubtitle.textContent = "Жақсы нәтиже! Ой қозғау сұрақтары бойынша мықты талдау жасалды.";
  } else {
    resultSubtitle.textContent = "Жақсы бастама! Шәкәрім шығармаларын тағы бір талқылап шығуға болады.";
  }

  resultStats.innerHTML = `
    <div class="stat-box">
      <div class="stat-val">${correctCount} / ${QUESTIONS.length}</div>
      <div class="stat-lbl">Дұрыс жауап (${percent}%)</div>
    </div>
    <div class="stat-box">
      <div class="stat-val">${score}</div>
      <div class="stat-lbl">Жалпы ұпай</div>
    </div>
    <div class="stat-box">
      <div class="stat-val">${bestStreak}</div>
      <div class="stat-lbl">Үздік қатар (серия)</div>
    </div>
  `;

  if (gameMode === "teams") {
    teamPodium.classList.remove("hidden");
    const sorted = [...teams].sort((a, b) => b.score - a.score);
    const maxScore = sorted[0]?.score ?? 0;
    teamPodium.innerHTML = sorted
      .map((t, i) => {
        const isWin = t.score === maxScore && maxScore > 0;
        const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "⭐";
        return `
          <div class="podium-item ${isWin ? "winner" : ""}">
            <div style="font-size:1.8rem">${medal}</div>
            <div style="font-weight:800;font-size:1.15rem;margin:6px 0">${t.name}</div>
            <div style="color:#f5b700;font-weight:900;font-size:1.3rem">${t.score} ұпай</div>
          </div>
        `;
      })
      .join("");
  } else {
    teamPodium.classList.add("hidden");
  }
}