// 1. تسجيل Service Worker لتشغيل التطبيق والملفات الصوتية بدون إنترنت
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(() => {
      const badgeText = document.getElementById('offlineText');
      if (badgeText) badgeText.textContent = 'محفوظ بدون نت';
    }).catch((err) => console.warn('SW registration error:', err));
  });
}

// 2. بيانات المقاطع الصوتية الثلاثة بالنص الكامل والتوقيتات الدقيقة لأجزاء الثانية
const TRACKS = [
  {
    id: 0,
    src: './assets/audio1.mp3',
    paragraphs: [
      {
        id: 't1_p1',
        start: 0.0,
        end: 24.4,
        titleFr: 'La terminologie juridique • Définition du droit',
        titleAr: 'المصطلحات القانونية • تعريف القانون',
        textFr: 'La terminologie juridique. Définition du droit : Le droit est l’ensemble des règles juridiques qui régissent le comportement des individus au sein de la société et dont la violation est assortie d’une sanction.',
        textAr: 'المصطلحات القانونية. تعريف القانون: القانون هو مجموعة القواعد القانونية التي تنظم سلوك الأفراد داخل المجتمع وتقترن بجزاء عند المخالفة.'
      },
      {
        id: 't1_p2',
        start: 24.4,
        end: 42.2,
        titleFr: 'Droit objectif',
        titleAr: 'القانون الموضوعي',
        textFr: 'Droit objectif : Le droit objectif désigne l’ensemble des règles juridiques générales et obligatoires qui régissent la vie en société.',
        textAr: 'القانون الموضوعي: القانون الموضوعي هو مجموعة القواعد القانونية العامة والملزمة التي تنظم الحياة داخل المجتمع.'
      },
      {
        id: 't1_p3',
        start: 42.2,
        end: 54.3,
        titleFr: 'Les droits subjectifs',
        titleAr: 'الحقوق الذاتية',
        textFr: 'Les droits subjectifs : Ce sont les prérogatives individuelles que le droit objectif reconnaît aux personnes.',
        textAr: 'الحقوق الذاتية: هي الصلاحيات التي يمنحها القانون الموضوعي للأشخاص.'
      },
      {
        id: 't1_p4',
        start: 54.3,
        end: 84.9,
        titleFr: 'Les caractères de la règle juridique • a. Une règle de conduite sociale',
        titleAr: 'خصائص القاعدة القانونية • أ. قاعدة سلوك اجتماعي',
        textFr: 'Les caractères de la règle juridique. a. Une règle de conduite sociale : La règle juridique est une règle de conduite sociale. Elle organise les relations sociales, économiques et politiques au sein de l’État, ainsi que les relations entre les États.',
        textAr: 'خصائص القاعدة القانونية. أ. قاعدة سلوك اجتماعي: القاعدة القانونية قاعدة سلوك اجتماعي، إذ تنظم العلاقات الاجتماعية والاقتصادية والسياسية داخل الدولة، كما تنظم العلاقات بين الدول.'
      },
      {
        id: 't1_p5',
        start: 84.9,
        end: 117.75,
        titleFr: 'b. Une règle générale et abstraite',
        titleAr: 'ب. قاعدة عامة ومجردة',
        textFr: 'b. Une règle générale et abstraite : La règle juridique est générale et abstraite. Elle ne s’adresse pas à une personne déterminée, mais à toutes les personnes qui remplissent les conditions qu’elle prévoit. Elle s’adresse aux personnes en raison de leur qualité et non de leur identité.',
        textAr: 'ب. قاعدة عامة ومجردة: القاعدة القانونية عامة ومجردة، فهي لا تخاطب شخصاً معيناً بذاته، وإنما تخاطب جميع من تتوافر فيهم الشروط التي تحددها، كما تخاطب الأشخاص بصفاتهم لا بذواتهم.'
      },
      {
        id: 't1_p6',
        start: 117.75,
        end: 134.8,
        titleFr: 'c. Une règle permanente',
        titleAr: 'ج. قاعدة دائمة',
        textFr: 'c. Une règle permanente : La règle juridique est permanente. Elle demeure applicable dans le temps tant qu’elle n’a pas été abrogée ou modifiée.',
        textAr: 'ج. قاعدة دائمة: القاعدة القانونية دائمة، فهي تستمر في التطبيق عبر الزمن ما لم يقع إلغاؤها أو تعديلها.'
      },
      {
        id: 't1_p7',
        start: 134.8,
        end: 176.38,
        titleFr: 'd. Une règle obligatoire',
        titleAr: 'د. قاعدة ملزمة',
        textFr: 'd. Une règle obligatoire : La règle juridique est obligatoire. Les personnes auxquelles elle s’applique sont tenues de la respecter. Son caractère obligatoire est assuré par la sanction juridique. La sanction varie selon la gravité de l’acte commis et la nature de la règle violée : civile, pénale ou administrative.',
        textAr: 'د. قاعدة ملزمة: القاعدة القانونية ملزمة، إذ يجب على الأشخاص المخاطبين بها احترامها، ويتحقق طابعها الإلزامي عن طريق الجزاء القانوني. يختلف الجزاء القانوني بحسب خطورة الفعل المرتكب وطبيعة القاعدة القانونية التي لم يقع احترامها، سواء كانت مدنية أو جنائية أو إدارية.'
      }
    ]
  },
  {
    id: 1,
    src: './assets/audio2.mp3',
    paragraphs: [
      {
        id: 't2_p1',
        start: 0.0,
        end: 15.75,
        titleFr: '1. Les sanctions civiles',
        titleAr: '1. الجزاءات المدنية',
        textFr: '1. Les sanctions civiles : Les principales sanctions civiles sont la nullité, la résolution du contrat et les dommages-intérêts.',
        textAr: '1. الجزاءات المدنية: تتمثل أهم الجزاءات المدنية في البطلان وفسخ العقد والتعويض.'
      },
      {
        id: 't2_p2',
        start: 15.75,
        end: 53.3,
        titleFr: '2. Les sanctions pénales',
        titleAr: '2. الجزاءات الجنائية',
        textFr: '2. Les sanctions pénales : Les sanctions pénales résultent de la violation des règles pénales. Elles sont plus graves car elles visent à protéger l’ordre public et la société, et non seulement les intérêts particuliers. C’est pourquoi l’État détient le pouvoir de les prononcer et de les faire exécuter par les autorités compétentes.',
        textAr: '2. الجزاءات الجنائية: تترتب الجزاءات الجنائية على مخالفة القواعد الجنائية، وهي أشد خطورة لأنها تهدف إلى حماية النظام العام والمجتمع لا مصالح الأفراد فقط، ولذلك تختص الدولة بتوقيعها وتنفيذها بواسطة السلطات المختصة.'
      },
      {
        id: 't2_p3',
        start: 53.3,
        end: 73.35,
        titleFr: '3. Les sanctions administratives',
        titleAr: '3. الجزاءات الإدارية',
        textFr: '3. Les sanctions administratives : Les sanctions administratives sont prises par l’administration pour assurer le bon fonctionnement du service public et y maintenir la discipline.',
        textAr: '3. الجزاءات الإدارية: تتخذ الإدارة الجزاءات الإدارية لضمان حسن سير المرفق العام وفرض الانضباط داخله.'
      },
      {
        id: 't2_p4',
        start: 73.35,
        end: 132.9,
        titleFr: 'II. Les éléments de la règle juridique (a & b)',
        titleAr: 'ثانياً: عناصر القاعدة القانونية (الفرض والحكم أو الحل)',
        textFr: 'II. Les éléments de la règle juridique : Du point de vue de sa structure logique, la règle de droit se compose de deux éléments essentiels et liés entre eux qui constituent la base de sa construction juridique : l’hypothèse et la solution.\na. L’hypothèse : L’hypothèse est le fait dont la réalisation entraîne l’application de la solution ou de la conséquence prévue par la règle juridique.\nb. La conséquence juridique ou la solution : La conséquence juridique est l’effet de droit qui résulte de la réalisation de l’hypothèse.',
        textAr: 'ثانياً: عناصر القاعدة القانونية: تتكون القاعدة القانونية من حيث بنائها المنطقي من عنصرين أساسيين مترابطين يشكلان أساس بنائها القانوني وهما الفرض والحل.\nأ. الفرض: الفرض هو الواقعة التي يؤدي حصولها إلى تطبيق الحل أو الحكم الذي تتضمنه القاعدة القانونية.\nب. الحكم أو الحل: الحكم أو الحل هو الأثر القانوني الذي يترتب على تحقق الفرض.'
      },
      {
        id: 't2_p5',
        start: 132.9,
        end: 212.55,
        titleFr: 'III. Les différentes catégories (a & b)',
        titleAr: 'ثالثاً: أنواع القواعد القانونية (من حيث الطبيعة والمصدر)',
        textFr: 'III. Les différentes catégories de règles juridiques : Selon les juristes, les règles juridiques se divisent en plusieurs catégories.\na. Selon leur nature : Selon leur nature, on distingue les règles de droit substantiel, comme celles du droit civil et du droit commercial, et les règles de droit processuel, qui organisent les procédures judiciaires en matière civile, commerciale, pénale ou administrative.\nb. Selon leur source : Selon leur source, on distingue les règles législatives, c’est-à-dire les règles de droit écrites, et les règles coutumières, qui résultent de pratiques répétées et que les individus considèrent comme obligatoires.',
        textAr: 'ثالثاً: أنواع القواعد القانونية: تنقسم القواعد القانونية حسب فقهاء القانون إلى عدة أنواع.\nأ. من حيث طبيعتها: فمن حيث طبيعة القاعدة القانونية، نميز بين قواعد القانون الموضوعي كقواعد القانون المدني أو التجاري، وقواعد القانون الإجرائي التي تنظم إجراءات التقاضي المدني أو التجاري أو الجنائي أو الإداري.\nب. من حيث مصدرها: ومن حيث مصدر القاعدة القانونية، نفرق بين القواعد التشريعية أي القواعد القانونية المكتوبة، والقواعد العرفية وهي العادات المتواترة التي يشعر الأفراد بإلزاميتها.'
      },
      {
        id: 't2_p6',
        start: 212.55,
        end: 246.94,
        titleFr: 'c. Selon leur force obligatoire',
        titleAr: 'ج. من حيث قوتها الإلزامية',
        textFr: 'c. Selon leur force obligatoire : La distinction fondamentale des règles de droit au regard de leur force obligatoire repose sur la différenciation entre les règles impératives et les règles supplétives d’une part, et entre les règles rigides et les règles flexibles d’autre part.',
        textAr: 'ج. من حيث قوتها الإلزامية: تتمثل التفرقة الأساسية بين القواعد القانونية من حيث قوتها الإلزامية في التمييز بين القواعد الآمرة والقواعد المكملة من جهة، والقواعد الجامدة والقواعد المرنة من جهة أخرى.'
      }
    ]
  },
  {
    id: 2,
    src: './assets/audio3.mp3',
    paragraphs: [
      {
        id: 't3_p1',
        start: 0.0,
        end: 56.65,
        titleFr: '1. Les règles impératives et les règles supplétives',
        titleAr: '1. القواعد الآمرة والقواعد المكملة',
        textFr: '1. Les règles impératives et les règles supplétives :\n• Les règles impératives : Les règles impératives doivent être respectées par les individus. Les parties ne peuvent ni y déroger par convention ni les modifier par leur volonté.\n• Les règles supplétives : Les règles supplétives sont des règles juridiques auxquelles les parties peuvent déroger par un accord contraire. Elles peuvent les remplacer par d’autres conditions qu’elles s’engagent à respecter et qui tiennent lieu de loi entre elles.',
        textAr: '1. القواعد الآمرة والقواعد المكملة:\n• القواعد الآمرة: القواعد الآمرة هي القواعد التي يجب على الأفراد احترامها، ولا يجوز لهم الاتفاق على مخالفتها أو تعديلها بإرادتهم.\n• القواعد المكملة (المتممة): القواعد المتممة هي القواعد التي يجوز للأطراف الاتفاق على خلافها وتعويضها بشروط أخرى يلتزمون بها وتقوم مقام القانون فيما بينهم.'
      },
      {
        id: 't3_p2',
        start: 56.65,
        end: 113.25,
        titleFr: '2. Les règles rigides et les règles flexibles',
        titleAr: '2. القواعد الجامدة والقواعد المرنة',
        textFr: '2. Les règles rigides et les règles flexibles : Cette distinction permet de déterminer l’étendue du pouvoir d’appréciation du juge dans l’application des règles juridiques.\n• Les règles flexibles : Une règle est flexible lorsqu’elle laisse au juge une marge d’appréciation dans son application.\n• Les règles rigides : Une règle est rigide lorsqu’elle régit une situation de manière précise et complète sans laisser au juge de marge d’appréciation.',
        textAr: '2. القواعد الجامدة والقواعد المرنة: تبرز أهمية هذا التمييز في تحديد مدى السلطة التقديرية للقاضي عند تطبيق القواعد القانونية.\n• القواعد المرنة: تكون القاعدة القانونية مرنة إذا تركت للقاضي مجالاً لممارسة سلطته التقديرية عند تطبيقها.\n• القواعد الجامدة: تكون القاعدة القانونية جامدة إذا تولت تنظيم المسألة بصورة دقيقة وكاملة دون أن تترك للقاضي مجالاً للتقدير.'
      },
      {
        id: 't3_p3',
        start: 113.25,
        end: 212.65,
        titleFr: 'IV. La règle juridique et les autres règles • a. Le droit et la morale',
        titleAr: 'رابعاً: القاعدة القانونية والقواعد الأخرى • أ. القانون والأخلاق',
        textFr: 'IV. La règle juridique et les autres règles de conduite sociale : La société n’est pas régie par le droit seul. Les règles juridiques font partie d’un ensemble plus large de règles qui organisent le comportement des individus et leurs relations, notamment les règles morales, religieuses et les usages sociaux.\na. Le droit et la morale : Le droit et la morale se rejoignent sur plusieurs points. De nombreuses règles juridiques s’inspirent de la morale. Ainsi, la force obligatoire du contrat, consacrée par le droit civil, repose sur le principe selon lequel chacun doit respecter ses engagements. Toutefois, la source de l’obligation diffère. La règle juridique tire sa force obligatoire de l’autorité compétente, tandis que la règle morale trouve sa source dans la conscience individuelle.',
        textAr: 'رابعاً: القاعدة القانونية والقواعد الأخرى المنظمة للسلوك الاجتماعي: لا تخضع المجتمعات للقانون وحده، فالقواعد القانونية جزء من مجموعة أوسع من القواعد التي تنظم سلوك الأفراد وعلاقاتهم، ومنها القواعد الأخلاقية والدينية والعادات الاجتماعية.\nأ. القانون والأخلاق: يلتقي القانون والأخلاق في عدة نواح، فالعديد من القواعد القانونية مستمد من الأخلاق، ومنها قاعدة القوة الملزمة للعقد المقررة في القانون المدني والتي تجد أساسها في مبدأ وجوب وفاء الإنسان بما تعهد به. غير أن مصدر الإلزام يختلف بينهما، فالقاعدة القانونية تستمد إلزاميتها من السلطة المختصة بينما تستمد القاعدة الأخلاقية إلزاميتها من الضمير.'
      },
      {
        id: 't3_p4',
        start: 212.65,
        end: 245.0,
        titleFr: 'b. Le droit et la religion',
        titleAr: 'ب. القانون والدين',
        textFr: 'b. Le droit et la religion : Les règles religieuses sont des prescriptions issues des révélations divines. Leur caractère obligatoire repose sur la volonté divine qui commande aux individus d’adopter une conduite déterminée envers leur Créateur et envers autrui.',
        textAr: 'ب. القانون والدين: القواعد الدينية هي مجموعة الأحكام المستمدة من الرسالات السماوية، ويستند إلزامها إلى الإرادة الإلهية التي تقضي باتباع الإنسان سلوكاً معيناً تجاه خالقه وتجاه الغير.'
      },
      {
        id: 't3_p5',
        start: 245.0,
        end: 279.98,
        titleFr: 'c. Le droit et les usages sociaux',
        titleAr: 'ج. القانون والعادات الاجتماعية',
        textFr: 'c. Le droit et les usages sociaux : Les usages sociaux sont des règles de conduite que les individus ont l’habitude de suivre dans leurs relations sociales. Ils comprennent les règles de courtoisie telles que les salutations, les visites familiales, la présentation des condoléances et la participation aux événements heureux.',
        textAr: 'ج. القانون والعادات الاجتماعية: العادات الاجتماعية هي قواعد سلوك اعتاد الأفراد اتباعها في علاقاتهم الاجتماعية، وتشمل قواعد المجاملة كالتحية وزيارات الأقارب وتقديم التعازي والمشاركة في المناسبات السعيدة.'
      }
    ]
  }
];

const state = {
  trackIndex: 0,
  activeParaIndex: -1,
  repeatTarget: 0,
  repeatDone: 0,
  repeatGapSec: 0,
  waitingGap: false,
  baseSpeed: 1.0,
  isTurboHold: false
};

const audio = document.getElementById('audioPlayer');
audio.preservesPitch = true;

const paragraphsContainer = document.getElementById('paragraphsContainer');
const playPauseBtn = document.getElementById('playPauseBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const turboBadge = document.getElementById('turboBadge');
const seekBar = document.getElementById('seekBar');
const currentTimeLabel = document.getElementById('currentTimeLabel');
const durationLabel = document.getElementById('durationLabel');
const activeParaTitle = document.getElementById('activeParaTitle');
const repeatCounterBadge = document.getElementById('repeatCounterBadge');
const speedGestureBtn = document.getElementById('speedGestureBtn');
const speedValueLabel = document.getElementById('speedValueLabel');
const speedDrawer = document.getElementById('speedDrawer');
const smoothSpeedSlider = document.getElementById('smoothSpeedSlider');

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function escapeHtmlWithBreaks(str) {
  return str.replace(/\n/g, '<br>');
}

function applyPlaybackRate(rate) {
  const clamped = Math.min(3.0, Math.max(0.5, Number(rate.toFixed(2))));
  audio.playbackRate = clamped;
  speedValueLabel.textContent = `${clamped.toFixed(2)}x`;
  smoothSpeedSlider.value = clamped;
  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.classList.toggle('active', Number(chip.dataset.speed) === clamped);
  });
}

function updateRepeatBadge() {
  if (state.repeatTarget === 0) {
    repeatCounterBadge.textContent = 'التكرار: متوقف (قراءة متواصلة)';
  } else if (state.repeatTarget === 'inf') {
    repeatCounterBadge.textContent = `التكرار: مستمر ∞ (المرة ${state.repeatDone + 1})`;
  } else {
    repeatCounterBadge.textContent = `التكرار: ${state.repeatDone + 1} من ${state.repeatTarget}`;
  }
}

function renderParagraphs() {
  const track = TRACKS[state.trackIndex];
  paragraphsContainer.innerHTML = '';

  track.paragraphs.forEach((para, idx) => {
    const isActive = idx === state.activeParaIndex;
    const isLoopingThis = isActive && state.repeatTarget !== 0;
    const card = document.createElement('article');
    card.className = `para-card${isActive ? ' active' : ''}`;
    card.id = `card_${para.id}`;

    card.innerHTML = `
      <div class="para-header">
        <div class="para-titles">
          <div class="para-title-fr">${para.titleFr}</div>
          <div class="para-title-ar">${para.titleAr}</div>
        </div>
        <div class="para-actions">
          <button class="para-repeat-btn ${isLoopingThis ? 'looping' : ''}" data-action="loop-para" data-idx="${idx}" type="button" title="تكرار هذه الفقرة">
            🔁 ${isLoopingThis ? (state.repeatTarget === 'inf' ? '∞' : state.repeatTarget + 'x') : 'تكرار'}
          </button>
          <button class="para-play-btn" data-action="play-para" data-idx="${idx}" type="button">
            <span>${isActive && !audio.paused ? '⏸ إيقاف' : '▶ استماع'}</span>
          </button>
        </div>
      </div>
      <p class="para-text-fr">${escapeHtmlWithBreaks(para.textFr)}</p>
      <p class="para-text-ar">${escapeHtmlWithBreaks(para.textAr)}</p>
    `;
    paragraphsContainer.appendChild(card);
  });
}

function selectTrack(index, autoPlay = false) {
  state.trackIndex = index;
  state.activeParaIndex = 0;
  state.repeatDone = 0;
  state.waitingGap = false;

  document.querySelectorAll('.track-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === index);
  });

  audio.pause();
  audio.src = TRACKS[index].src;
  audio.load();
  applyPlaybackRate(state.baseSpeed);
  activeParaTitle.textContent = TRACKS[index].paragraphs[0].titleAr;
  updateRepeatBadge();
  renderParagraphs();

  if (autoPlay) {
    playParagraph(0);
  }
}

function playParagraph(idx) {
  const track = TRACKS[state.trackIndex];
  const para = track.paragraphs[idx];
  if (!para) return;

  state.activeParaIndex = idx;
  state.repeatDone = 0;
  state.waitingGap = false;
  activeParaTitle.textContent = para.titleAr;
  updateRepeatBadge();
  renderParagraphs();

  const card = document.getElementById(`card_${para.id}`);
  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  const seekAndPlay = () => {
    const safeStart = Number.isFinite(audio.duration)
      ? Math.min(para.start, Math.max(0, audio.duration - 0.3))
      : para.start;
    audio.currentTime = safeStart;
    audio.play().catch(() => {});
  };

  if (audio.readyState >= 1) {
    seekAndPlay();
  } else {
    audio.addEventListener('loadedmetadata', seekAndPlay, { once: true });
  }
}

audio.addEventListener('loadedmetadata', () => {
  if (Number.isFinite(audio.duration)) {
    seekBar.max = audio.duration;
    durationLabel.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener('timeupdate', () => {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
  seekBar.max = audio.duration;
  seekBar.value = audio.currentTime;
  currentTimeLabel.textContent = formatTime(audio.currentTime);
  durationLabel.textContent = formatTime(audio.duration);

  const track = TRACKS[state.trackIndex];
  if (state.activeParaIndex < 0) state.activeParaIndex = 0;
  const currentPara = track.paragraphs[state.activeParaIndex];
  if (!currentPara || state.waitingGap) return;

  const isLastParagraph = state.activeParaIndex === track.paragraphs.length - 1;
  const effectiveEnd = isLastParagraph
    ? audio.duration - 0.08
    : Math.min(currentPara.end, audio.duration - 0.08);

  if (audio.currentTime >= effectiveEnd) {
    const shouldRepeat =
      state.repeatTarget === 'inf' ||
      (typeof state.repeatTarget === 'number' && state.repeatTarget > 0 && state.repeatDone + 1 < state.repeatTarget);

    if (shouldRepeat) {
      state.repeatDone += 1;
      updateRepeatBadge();
      if (state.repeatGapSec > 0) {
        state.waitingGap = true;
        audio.pause();
        setTimeout(() => {
          state.waitingGap = false;
          audio.currentTime = currentPara.start;
          audio.play().catch(() => {});
        }, state.repeatGapSec * 1000);
      } else {
        audio.currentTime = currentPara.start;
      }
    } else if (state.repeatTarget !== 0) {
      state.repeatDone = 0;
      updateRepeatBadge();
      audio.pause();
      audio.currentTime = currentPara.start;
    } else if (!isLastParagraph) {
      const nextIdx = track.paragraphs.findIndex(
        (p) => audio.currentTime >= p.start && audio.currentTime < p.end
      );
      if (nextIdx !== -1 && nextIdx !== state.activeParaIndex) {
        state.activeParaIndex = nextIdx;
        activeParaTitle.textContent = track.paragraphs[nextIdx].titleAr;
        renderParagraphs();
      }
    }
  }
});

audio.addEventListener('ended', () => {
  const track = TRACKS[state.trackIndex];
  const currentPara = track.paragraphs[state.activeParaIndex];
  if (!currentPara) return;

  const shouldRepeat =
    state.repeatTarget === 'inf' ||
    (typeof state.repeatTarget === 'number' && state.repeatTarget > 0 && state.repeatDone + 1 < state.repeatTarget);

  if (shouldRepeat) {
    state.repeatDone += 1;
    updateRepeatBadge();
    audio.currentTime = currentPara.start;
    audio.play().catch(() => {});
  } else {
    state.repeatDone = 0;
    updateRepeatBadge();
  }
});

audio.addEventListener('play', () => {
  playIcon.classList.add('hidden');
  pauseIcon.classList.remove('hidden');
  renderParagraphs();
});

audio.addEventListener('pause', () => {
  playIcon.classList.remove('hidden');
  pauseIcon.classList.add('hidden');
  renderParagraphs();
});

paragraphsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const idx = Number(btn.dataset.idx);

  if (action === 'play-para') {
    if (state.activeParaIndex === idx && !audio.paused) {
      audio.pause();
    } else {
      playParagraph(idx);
    }
  } else if (action === 'loop-para') {
    if (state.activeParaIndex === idx && state.repeatTarget !== 0) {
      state.repeatTarget = 0;
      document.querySelectorAll('#repeatModeGroup .pill-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.repeat === '0');
      });
    } else {
      if (state.repeatTarget === 0) {
        state.repeatTarget = 'inf';
        document.querySelectorAll('#repeatModeGroup .pill-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.repeat === 'inf');
        });
      }
      playParagraph(idx);
    }
    updateRepeatBadge();
    renderParagraphs();
  }
});

seekBar.addEventListener('input', () => {
  audio.currentTime = Number(seekBar.value);
});

document.querySelectorAll('.track-tab').forEach((tab) => {
  tab.addEventListener('click', () => selectTrack(Number(tab.dataset.track), false));
});

document.querySelectorAll('#repeatModeGroup .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#repeatModeGroup .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const val = btn.dataset.repeat;
    state.repeatTarget = val === 'inf' ? 'inf' : Number(val);
    state.repeatDone = 0;
    updateRepeatBadge();
    renderParagraphs();
  });
});

document.querySelectorAll('#repeatGapGroup .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#repeatGapGroup .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.repeatGapSec = Number(btn.dataset.gap);
  });
});

document.getElementById('prevParaBtn').addEventListener('click', () => {
  const prev = Math.max(0, state.activeParaIndex - 1);
  playParagraph(prev);
});

document.getElementById('nextParaBtn').addEventListener('click', () => {
  const max = TRACKS[state.trackIndex].paragraphs.length - 1;
  const next = Math.min(max, state.activeParaIndex + 1);
  playParagraph(next);
});

let playHoldTimer = null;

playPauseBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  playHoldTimer = setTimeout(() => {
    state.isTurboHold = true;
    playPauseBtn.classList.add('turbo-active');
    turboBadge.classList.remove('hidden');
    if (audio.paused) audio.play().catch(() => {});
    applyPlaybackRate(2.0);
  }, 260);
});

function releasePlayButton() {
  clearTimeout(playHoldTimer);
  if (state.isTurboHold) {
    state.isTurboHold = false;
    playPauseBtn.classList.remove('turbo-active');
    turboBadge.classList.add('hidden');
    applyPlaybackRate(state.baseSpeed);
  } else {
    if (audio.paused) {
      if (state.activeParaIndex < 0) playParagraph(0);
      else audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }
}

playPauseBtn.addEventListener('pointerup', releasePlayButton);
playPauseBtn.addEventListener('pointercancel', () => {
  clearTimeout(playHoldTimer);
  if (state.isTurboHold) {
    state.isTurboHold = false;
    playPauseBtn.classList.remove('turbo-active');
    turboBadge.classList.add('hidden');
    applyPlaybackRate(state.baseSpeed);
  }
});

const SPEED_OPTIONS = [0.5, 0.75, 0.9, 1.0, 1.15, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0];
const speedPresetsContainer = document.getElementById('speedPresets');

SPEED_OPTIONS.forEach((sp) => {
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.className = `preset-chip${sp === 1.0 ? ' active' : ''}`;
  chip.dataset.speed = sp;
  chip.textContent = `${sp.toFixed(2)}x`;
  chip.addEventListener('click', () => {
    state.baseSpeed = sp;
    applyPlaybackRate(sp);
  });
  speedPresetsContainer.appendChild(chip);
});

smoothSpeedSlider.addEventListener('input', () => {
  state.baseSpeed = Number(smoothSpeedSlider.value);
  applyPlaybackRate(state.baseSpeed);
});

let speedDragStartX = 0;
let speedDragStartVal = 1.0;
let speedDragged = false;

speedGestureBtn.addEventListener('pointerdown', (e) => {
  speedGestureBtn.setPointerCapture(e.pointerId);
  speedDragStartX = e.clientX;
  speedDragStartVal = state.baseSpeed;
  speedDragged = false;
  speedGestureBtn.classList.add('dragging');
});

speedGestureBtn.addEventListener('pointermove', (e) => {
  if (!speedGestureBtn.hasPointerCapture(e.pointerId)) return;
  const deltaX = e.clientX - speedDragStartX;
  if (Math.abs(deltaX) > 6) {
    speedDragged = true;
    const deltaSpeed = (-deltaX / 120) * 1.0;
    const nextSpeed = Math.round((speedDragStartVal + deltaSpeed) * 20) / 20;
    state.baseSpeed = Math.min(3.0, Math.max(0.5, nextSpeed));
    applyPlaybackRate(state.baseSpeed);
  }
});

speedGestureBtn.addEventListener('pointerup', (e) => {
  if (speedGestureBtn.hasPointerCapture(e.pointerId)) {
    speedGestureBtn.releasePointerCapture(e.pointerId);
  }
  speedGestureBtn.classList.remove('dragging');
  if (!speedDragged) {
    speedDrawer.classList.toggle('hidden');
  }
});

selectTrack(0, false);
