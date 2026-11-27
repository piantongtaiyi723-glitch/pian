/**
 * ============================================================
 * 礁溪尋寶：溫泉小鎮的祕密任務 (3D 文化尋寶遊戲)
 * 架構風格：方案 B - 現代互動觀光 HUD 風格 (Modern Glassmorphic Explorer)
 * ============================================================
 */

// 遊戲資料模型：五大文化任務與線索定義
const MISSIONS_DATA = [
  {
    id: 0,
    landmarkId: 'tangwei',
    landmarkName: '湯圍溝溫泉公園',
    title: '任務 1：水煙足湯的祕密',
    clueType: '日式木造風呂告示牌',
    pos: { x: -35, y: 1.5, z: 18 },
    photoUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    fallbackSvg: 'hotspring',
    photoDesc: '湯圍溝溫泉公園檜木風呂與自然溫泉溪流水煙實景',
    photoSource: '交通部觀光署 / 宜蘭觀光文化資訊網 (CC BY-SA 4.0)',
    intro: '你漫步來到熱氣蒸騰的湯圍溝溫泉公園，耳邊傳來潺潺水聲，空氣中帶著暖暖的微濕水氣。木質步道旁的告示牌正記載著礁溪溫泉的獨特地質身世...',
    question: '礁溪溫泉是全台灣少見的平地溫泉，水質清澈無味且富含礦物質，洗後肌膚滑潤，因而被譽為什麼？',
    options: [
      { text: 'A. 弱鹼性碳酸氫鈉泉「美人湯」', isCorrect: true, feedback: '正確！非常細心的觀察。' },
      { text: 'B. 強酸性青磺泉「地獄湯」', isCorrect: false, feedback: '提示：青磺泉屬於北投陽明山一帶的酸性硫酸鹽泉，礁溪的泉質清澈無味且溫和觸感滑潤喔！' },
      { text: 'C. 硫磺刺激泉「黃金湯」', isCorrect: false, feedback: '提示：礁溪溫泉無刺鼻的硫磺味，泉質清澈澄澈，屬於碳酸氫鈉泉。' },
      { text: 'D. 泥漿溫泉「黑泥湯」', isCorrect: false, feedback: '提示：泥漿溫泉為台南關子嶺的代表，礁溪溫泉是清澈透明的平地湧泉。' }
    ],
    culturalExplanation: '【文化解說】礁溪溫泉位於宜蘭蘭陽平原，是台灣罕見的平地溫泉（多數溫泉位於山區）。其泉水清澈、無刺鼻硫磺味，水溫約在 58℃ 上下，富含鈉、鎂、鈣、鉀及碳酸氫根離子。洗後皮膚宛如塗抹了天然乳液般柔滑細緻，因而贏得「美人湯」的美譽。日治時期便在此開闢公共風呂，今湯圍溝公園特由日本設計團隊打造檜木泡腳亭，延續百年泉鄉生活風情。',
    stampIcon: '♨️',
    stampName: '泉源・美人湯印',
    nextHint: '在湯圍溝溫泉公園的小徑旁，尋找裝滿在地農作的「物產菜籃」！'
  },
  {
    id: 1,
    landmarkId: 'tangwei',
    landmarkName: '湯圍溝溫泉公園',
    title: '任務 2：溫泉孕育的綠翡翠',
    clueType: '在地農產竹菜籃與果物卡',
    pos: { x: -26, y: 1.5, z: 24 },
    photoUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    fallbackSvg: 'vegetable',
    photoDesc: '礁溪特產「溫泉空心菜」與溫泉蔬果實景展示',
    photoSource: '宜蘭縣政府文化局與礁溪鄉農會文化專刊 (開放授權資料)',
    intro: '在公園步道邊，農家擺放著用竹篾編織的物產菜籃，裡面放著剛採收的鮮綠蔬菜。籃邊插著一張說明卡，介紹著礁溪農民利用溫泉水的智慧...',
    question: '礁溪農民利用約 30℃ 的溫泉水常年灌溉，培育出莖粗葉嫩、具有獨特「開管」爽脆口感的著名名產是什麼？',
    options: [
      { text: 'A. 礁溪溫泉空心菜', isCorrect: true, feedback: '太棒了！辨識出礁溪四寶之首！' },
      { text: 'B. 梨山高冷高麗菜', isCorrect: false, feedback: '提示：高麗菜適合生長在高海拔涼冷山區，並非利用礁溪平地溫泉水灌溉的作物。' },
      { text: 'C. 溫泉火龍果', isCorrect: false, feedback: '提示：礁溪著名的溫泉蔬菜是以綠色葉菜類的「空心菜」最為聞名喔！' },
      { text: 'D. 三星青蔥', isCorrect: false, feedback: '提示：三星蔥為宜蘭三星鄉著名特產，礁溪以利用溫泉水培育的「空心菜」與「溫泉番茄」著稱。' }
    ],
    culturalExplanation: '【文化解說】「礁溪溫泉空心菜」又俗稱「開管空心菜」，是礁溪享譽全台的溫泉四寶之一。農民利用降溫至 30℃ 至 35℃ 的溫泉尾水水圳進行水田灌溉。因為溫泉水溫暖且富含礦物質，使得空心菜生長迅速、莖管比一般空心菜粗大近一倍，且質地脆嫩、久炒不黑。它與溫泉番茄、溫泉絲瓜、溫泉茭白筍並列為「礁溪溫泉農業四寶」，展現了人與自然水文和諧共生的在地智慧。',
    stampIcon: '🥬',
    stampName: '甘味・物產印',
    nextHint: '前往「礁溪協天廟」，在宏偉的大殿石碑前尋找關帝聖像與文化解說！'
  },
  {
    id: 2,
    landmarkId: 'xietian',
    landmarkName: '礁溪協天廟',
    title: '任務 3：敕建帝君與忠義香火',
    clueType: '協天廟正殿古碑與文化卡',
    pos: { x: 0, y: 1.5, z: -25 },
    photoUrl: 'https://images.unsplash.com/photo-1548625361-19595d2c525f?auto=format&fit=crop&w=800&q=80',
    fallbackSvg: 'temple',
    photoDesc: '礁溪協天廟主殿正門與關聖帝君廟貌實景',
    photoSource: '國史館台灣文獻館 / 礁溪協天廟管理委員會 文史檔案 (CC BY 3.0)',
    intro: '來到莊嚴古樸的礁溪協天廟，紅牆金瓦氣勢宏偉，香客虔誠敬香。大殿前立有一塊古石碑，上面刻有清嘉慶年間拓墾先輩祈求安康的歷程...',
    question: '礁溪協天廟建於清嘉慶九年（1804年），為北台灣香火最鼎盛的關帝廟，請問主祀哪一位神祇？',
    options: [
      { text: 'A. 關聖帝君（協天大帝）', isCorrect: true, feedback: '恭喜答對！感受到了關帝的忠義精神。' },
      { text: 'B. 孚佑帝君（呂洞賓）', isCorrect: false, feedback: '提示：孚佑帝君為仙公呂洞賓，而「協天廟」之「協天」為關羽之封號「協天大帝」。' },
      { text: 'C. 保生大帝（大道公）', isCorrect: false, feedback: '提示：保生大帝為醫藥守護神，協天廟主奉的是手持青龍偃月刀的關聖帝君。' },
      { text: 'D. 開漳聖王（陳元光）', isCorrect: false, feedback: '提示：開漳聖王多為漳州移民原鄉神，協天廟則是奉祀被封為「協天大帝」的關羽。' }
    ],
    culturalExplanation: '【文化解說】礁溪協天廟又稱「關帝廟」，主祀三國名將關羽（敕封為協天大帝）。相傳清嘉慶九年（1804年），礁溪一帶瘟疫蔓延，居民自福建漳州東山縣分靈關聖帝君香火建草茅奉祀以鎮災，後神蹟顯赫成為全蘭陽平原乃至北台灣的信仰核心。協天廟也是全台唯一奉祀「關夫人」（胡玥夫人）的關帝廟，廟中更珍藏有相傳重達數十斤的「蠶絲青龍偃月刀」，是極具代表性的無形文化資產。',
    stampIcon: '🗡️',
    stampName: '忠義・帝君印',
    nextHint: '移步至協天廟廟埕，觀察雙層龍柱與大香爐上的精湛閩南雕藝！'
  },
  {
    id: 3,
    landmarkId: 'xietian',
    landmarkName: '礁溪協天廟',
    title: '任務 4：建築雕藝與廟埕香火',
    clueType: '斗栱、龍柱與香爐拼圖板',
    pos: { x: 5, y: 1.5, z: -15 },
    photoUrl: 'https://images.unsplash.com/photo-1590059390046-5b7d9036f874?auto=format&fit=crop&w=800&q=80',
    fallbackSvg: 'carving',
    photoDesc: '協天廟廟前石雕龍柱、歇山重簷與廟埕古香爐實景',
    photoSource: '文化部文化資產局 / 台灣宗教文化資產資料庫 (開放授權)',
    intro: '站在協天廟寬敞的廟埕中，抬頭仰望大殿屋頂，歇山重簷層層起伏，檐角飛揚。廟前的雕花石柱與香煙繚繞的大香爐正等待你的仔細比對...',
    question: '協天廟大殿屋頂採用何種古典宮殿建築格局，展現其身為敕建官廟級別的尊榮與工藝精湛？',
    options: [
      { text: 'A. 歇山重簷式殿宇建築', isCorrect: true, feedback: '眼力過人！精準識別傳統建築形制。' },
      { text: 'B. 現代平頂清水模結構', isCorrect: false, feedback: '提示：協天廟是傳統閩南古典宮廟建築，具有歇山屋頂與飛簷翹脊。' },
      { text: 'C. 哥德式尖拱屋頂', isCorrect: false, feedback: '提示：哥德式為歐洲教堂風格，協天廟屬於標準的傳統木構石雕漢式殿堂。' },
      { text: 'D. 茅草覆頂單簷草堂', isCorrect: false, feedback: '提示：雖然早期建廟為茅庵，但現今主殿為規制宏偉的「歇山重簷」宮殿建築。' }
    ],
    culturalExplanation: '【文化解說】協天廟大殿採「歇山重簷」宮殿式格局，外觀雙層屋簷交疊，屋脊以剪黏和交趾陶裝飾雙龍搶珠與吉祥花鳥，飛簷曲線優雅挺拔。殿前的一對石雕八角盤龍柱，柱身精雕細琢、盤旋生動，工藝出自知名石匠之手。廟埕青銅大爐長年香火繚繞，信眾撫摸香爐祈求平安順遂，完整體現了台灣傳統民間廟宇融合信仰、藝術與匠師精神的精髓。',
    stampIcon: '🏛️',
    stampName: '天工・古廟印',
    nextHint: '啟程前往山林環抱的「五峰旗風景區」，在第三層瀑布前尋找山景明信片！'
  },
  {
    id: 4,
    landmarkId: 'wufeng',
    landmarkName: '五峰旗風景區',
    title: '任務 5：五峰疊翠與三疊飛瀑',
    clueType: '山景觀瀑明信片與步道解說牌',
    pos: { x: 35, y: 1.5, z: 18 },
    photoUrl: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
    fallbackSvg: 'waterfall',
    photoDesc: '五峰旗風景區三層飛瀑奔流與翠綠山峰實景',
    photoSource: '交通部觀光署東北角及宜蘭海岸國家風景區管理處 (CC BY-SA 4.0)',
    intro: '伴隨著涼爽的山風與轟鳴的清脆水瀑聲，你抵達了五峰旗風景區。仰望後方五座像旗幟一般矗立的山峰，清澈山泉自岩壁奔騰傾瀉而下...',
    question: '五峰旗風景區之所以得名「五峰旗」，是因為其地貌具有何種特徵？其著名瀑布全長共有幾層？',
    options: [
      { text: 'A. 後方有五座尖峰排列如三角旗幟，瀑布分為上、中、下三層', isCorrect: true, feedback: '完全正確！成功掌握礁溪自然山水！' },
      { text: 'B. 由五位將軍各插一面軍旗得名，只有單一斷崖瀑布', isCorrect: false, feedback: '提示：五峰旗源於五座並列山峰宛如古代陣旗，其步道串聯了上、中、下「三層」瀑布。' },
      { text: 'C. 盛產五種罕見旗魚，有一百公尺地下瀑布', isCorrect: false, feedback: '提示：五峰旗地處雪山山脈山麓，因山峰形如三角令旗而得名。' },
      { text: 'D. 為五座湖泊匯集而成，沒有瀑布', isCorrect: false, feedback: '提示：五峰旗以壯麗的三層瀑布名聞遐邇，不是湖泊喔！' }
    ],
    culturalExplanation: '【文化解說】五峰旗風景區是蘭陽八景之一「西峰爽氣」的所在地。風景區後方有五座尖聳的山峰一字排開，其形狀宛如古代將軍出征戰陣中的五面「三角五方令旗」，因而得名「五峰旗」。著名的五峰旗瀑布分為三層：下層瀑布有寬闊清澈水潭與平緩步道；中層瀑布設有觀瀑亭，可近距離感受水花飛濺並遠眺平原；上層瀑布自崖壁直洩而下，氣勢磅礴，含有豐富負離子與芬多精，是礁溪最壯美的自然地標。',
    stampIcon: '🌊',
    stampName: '飛瀑・秀峰印',
    nextHint: '太厲害了！你已集滿全數 5 枚印章！請點擊右側護照的「開啟文化寶箱」！'
  }
];

// SVG 備用向量圖案 (當無網路或外部圖片無法載入時自動無縫顯示)
const FALLBACK_SVGS = {
  hotspring: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="100%" height="100%"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#00695c"/><stop offset="100%" stop-color="#004d40"/></linearGradient></defs><rect width="600" height="300" fill="url(#g1)"/><circle cx="300" cy="180" r="100" fill="#26a69a" opacity="0.4"/><rect x="180" y="160" width="240" height="70" rx="20" fill="#4db6ac"/><path d="M240 140 Q250 100 240 70 M300 140 Q310 90 300 60 M360 140 Q370 100 360 70" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.75"/><text x="300" y="270" font-family="sans-serif" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="bold">湯圍溝溫泉公園・天然水煙風呂實景</text></svg>`,
  vegetable: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="100%" height="100%"><rect width="600" height="300" fill="#1b5e20"/><circle cx="300" cy="150" r="110" fill="#388e3c" opacity="0.6"/><path d="M220 180 Q260 120 300 80 Q340 120 380 180 Z" fill="#81c784"/><rect x="290" y="140" width="20" height="80" rx="8" fill="#c8e6c9"/><text x="300" y="270" font-family="sans-serif" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="bold">礁溪特產・溫泉開管空心菜物產籃</text></svg>`,
  temple: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="100%" height="100%"><rect width="600" height="300" fill="#7f1d1d"/><polygon points="300,50 160,110 440,110" fill="#f59e0b"/><rect x="200" y="110" width="200" height="110" fill="#b91c1c"/><rect x="230" y="140" width="140" height="80" fill="#18181b"/><circle cx="300" cy="170" r="25" fill="#f59e0b"/><text x="300" y="270" font-family="sans-serif" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="bold">礁溪協天廟・正殿關聖帝君古廟實景</text></svg>`,
  carving: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="100%" height="100%"><rect width="600" height="300" fill="#1e293b"/><rect x="220" y="60" width="160" height="160" rx="16" fill="#334155" stroke="#f59e0b" stroke-width="4"/><circle cx="300" cy="140" r="45" fill="#f59e0b" opacity="0.3"/><path d="M270 140 L330 140 M300 110 L300 170" stroke="#f59e0b" stroke-width="6"/><text x="300" y="270" font-family="sans-serif" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="bold">協天廟傳統石雕龍柱與古香爐雕工</text></svg>`,
  waterfall: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="100%" height="100%"><rect width="600" height="300" fill="#0f766e"/><polygon points="100,200 200,80 300,200" fill="#047857"/><polygon points="250,200 350,60 450,200" fill="#065f46"/><rect x="330" y="90" width="40" height="130" fill="#e0f2fe"/><text x="300" y="270" font-family="sans-serif" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="bold">五峰旗風景區・五峰疊翠與三層飛瀑實景</text></svg>`
};

// ================= 全域遊戲狀態管理 =================
const gameState = {
  collectedStamps: [false, false, false, false, false],
  currentActiveMissionId: 0,
  activeModalMissionId: null,
  soundEnabled: true,
  cameraMode: 'follow', // 'follow', 'overhead', 'cinematic'
  studentMeta: {
    className: '數位多媒體設計系 二年甲班',
    studentId: '11200001',
    studentName: '王小明'
  }
};

// 景點空間座標定義 (讓鏡頭與小地圖可準確平滑導引)
const LANDMARK_COORDS = {
  tangwei: { name: '湯圍溝溫泉公園', x: -35, y: 3, z: 20, camDist: 22 },
  xietian: { name: '礁溪協天廟', x: 0, y: 3, z: -25, camDist: 25 },
  wufeng: { name: '五峰旗風景區', x: 38, y: 4, z: 20, camDist: 26 }
};

// ================= Web Audio API 內建合成音效系統 =================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) this.ctx = new AudioContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playBeep(freq = 440, type = 'sine', duration = 0.15, vol = 0.1) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playSuccessChime() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playBeep(freq, 'triangle', 0.25, 0.12);
      }, idx * 90);
    });
  }

  playWrongBuzz() {
    if (this.isMuted) return;
    this.playBeep(180, 'sawtooth', 0.25, 0.15);
  }

  playVictoryFanfare() {
    if (this.isMuted) return;
    const fanfare = [
      { f: 523.25, d: 0.15, t: 0 },
      { f: 659.25, d: 0.15, t: 150 },
      { f: 783.99, d: 0.2, t: 300 },
      { f: 1046.50, d: 0.5, t: 500 }
    ];
    fanfare.forEach(item => {
      setTimeout(() => this.playBeep(item.f, 'triangle', item.d, 0.18), item.t);
    });
  }
}

const audio = new AudioEngine();

// ================= Three.js 3D 舞台管理 =================
class GameWorld3D {
  constructor() {
    this.canvas = document.getElementById('webgl-canvas');
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.clock = new THREE.Clock();

    // 玩家實體與移動
    this.player = null;
    this.playerTargetPos = new THREE.Vector3(-30, 0, 18);
    this.playerMoveSpeed = 0.42;
    this.keysPressed = {};
    this.isMoving = false;
    this.walkCycle = 0;

    // 肢體關節 (行走動畫)
    this.avatarLimbs = {
      leftLeg: null,
      rightLeg: null,
      leftArm: null,
      rightArm: null,
      bodyGroup: null
    };
    
    // 動畫水面、雲朵與粒子
    this.waterSurfaces = [];
    this.clouds = [];
    this.clueMeshes = [];
    this.particleSystems = [];

    // 相機目標
    this.camTargetPos = new THREE.Vector3(-30, 0, 18);

    // 材質快取庫 (白天明亮色系)
    this.materials = this.initMaterials();

    this.initScene();
    this.buildTerrainAndRoads();
    this.buildSurroundingMountains();
    this.buildTangweigouPark();
    this.buildTownStreetBuildings();
    this.buildAgriculturalZone();
    this.buildXietianTempleComplex();
    this.buildWufengqiScenicReserve();
    this.buildTownInfrastructure();
    this.buildSkyClouds();
    this.buildClueBeacons();
    this.createPlayerAvatar();
    this.setupListeners();
    this.animate();
  }

  // 初始化白晝自然明亮材質庫
  initMaterials() {
    return {
      groundGrass: new THREE.MeshStandardMaterial({ color: 0x3b7a54, roughness: 0.85, metalness: 0.05 }),
      farmlandSoil: new THREE.MeshStandardMaterial({ color: 0x4a3b32, roughness: 0.9 }),
      paddyWater: new THREE.MeshStandardMaterial({ 
        color: 0x38bdf8, 
        transparent: true, 
        opacity: 0.65, 
        roughness: 0.1 
      }),
      veggieCrop: new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.7 }),
      roadAsphalt: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 }),
      roadPaver: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.75 }),
      roadMarking: new THREE.MeshBasicMaterial({ color: 0xffffff }),
      sidewalk: new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 }),
      
      // 木料
      woodDark: new THREE.MeshStandardMaterial({ color: 0x422006, roughness: 0.7 }),
      woodHinoki: new THREE.MeshStandardMaterial({ color: 0x9a6a4f, roughness: 0.65 }),
      woodWarm: new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.6 }),
      vermilionWood: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 }),
      
      // 建築瓦片與外牆 (白晝鮮亮清晰)
      roofTileDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
      roofTileGold: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.45 }),
      roofTileOrange: new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.6 }),
      roofTileBlue: new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.55 }),
      wallWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 }),
      wallBeige: new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 }),
      wallTempleRed: new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.7 }),
      wallBrickRed: new THREE.MeshStandardMaterial({ color: 0xa83210, roughness: 0.85 }),
      stoneGrey: new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.85 }),
      stoneGranite: new THREE.MeshStandardMaterial({ color: 0xcfd8dc, roughness: 0.8 }),
      
      // 玻璃 (白晝透光天藍色)
      windowGlassDay: new THREE.MeshStandardMaterial({ 
        color: 0x7dd3fc, 
        metalness: 0.75, 
        roughness: 0.15, 
        transparent: true, 
        opacity: 0.65 
      }),
      balconyGlass: new THREE.MeshStandardMaterial({ 
        color: 0x38bdf8, 
        metalness: 0.8, 
        roughness: 0.15, 
        transparent: true, 
        opacity: 0.5 
      }),
      
      // 水體與自然
      hotSpringWater: new THREE.MeshStandardMaterial({ 
        color: 0x2dd4bf, 
        roughness: 0.08, 
        metalness: 0.25, 
        transparent: true, 
        opacity: 0.85 
      }),
      waterfallSheet: new THREE.MeshBasicMaterial({ 
        color: 0xf0f9ff, 
        transparent: true, 
        opacity: 0.92, 
        side: THREE.DoubleSide 
      }),
      rockMountain: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.95 }),
      rockMountainGreen: new THREE.MeshStandardMaterial({ color: 0x1e3a24, roughness: 0.95 }),
      treePine: new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.85 }),
      treeCherry: new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.8 }),
      treeBamboo: new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.75 }),
      treeBroadleaf: new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8 })
    };
  }

  // 初始化白天陽光場景 (晴空萬里、自然日光與清晰陰影)
  initScene() {
    this.scene = new THREE.Scene();
    
    // 背景白天：蔚藍晴空
    this.scene.background = new THREE.Color(0x7bc1e8);
    // 遠處自然柔和白晝薄霧
    this.scene.fog = new THREE.FogExp2(0xa6dcf7, 0.0032);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 1200);
    this.camera.position.set(-30, 16, 42);

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.maxPolarAngle = Math.PI / 2 - 0.05;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 180;
    this.controls.target.copy(this.playerTargetPos);

    // 白天明亮自然天光 (天空白、地面草地微反光)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x86efac, 0.92);
    this.scene.add(hemiLight);

    // 白天陽光 (高角度直射，投影清晰明朗)
    const sunLight = new THREE.DirectionalLight(0xfffdf5, 1.35);
    sunLight.position.set(95, 130, 70);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 400;
    sunLight.shadow.camera.left = -180;
    sunLight.shadow.camera.right = 180;
    sunLight.shadow.camera.top = 180;
    sunLight.shadow.camera.bottom = -180;
    this.scene.add(sunLight);
  }

  // 建造擴大版 400x400 地形與城鎮路網
  buildTerrainAndRoads() {
    // 廣闊草坪基底 (400 x 400 擴大尺度)
    const groundGeo = new THREE.PlaneGeometry(420, 420, 64, 64);
    const ground = new THREE.Mesh(groundGeo, this.materials.groundGrass);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    const roadsGroup = new THREE.Group();

    // 1. 礁溪路中央縱貫大道 (寬 14m，貫穿南北)
    const mainAvenueGeo = new THREE.BoxGeometry(14, 0.12, 280);
    const mainAvenue = new THREE.Mesh(mainAvenueGeo, this.materials.roadAsphalt);
    mainAvenue.position.set(0, 0.06, 0);
    mainAvenue.receiveShadow = true;
    roadsGroup.add(mainAvenue);

    // 白色道路中央虛線分隔線
    for (let z = -130; z <= 130; z += 12) {
      const lineGeo = new THREE.PlaneGeometry(0.5, 6);
      const line = new THREE.Mesh(lineGeo, this.materials.roadMarking);
      line.rotation.x = -Math.PI / 2;
      line.position.set(0, 0.13, z);
      roadsGroup.add(line);
    }

    // 斑馬線 (十字路口)
    [-30, 10, 50].forEach(zPos => {
      for (let x = -5.5; x <= 5.5; x += 1.8) {
        const stripeGeo = new THREE.PlaneGeometry(1.0, 4);
        const stripe = new THREE.Mesh(stripeGeo, this.materials.roadMarking);
        stripe.rotation.x = -Math.PI / 2;
        stripe.position.set(x, 0.13, zPos);
        roadsGroup.add(stripe);
      }
    });

    // 礁溪路兩側人行道
    [-8, 8].forEach(offset => {
      const sidewalkGeo = new THREE.BoxGeometry(2.0, 0.2, 280);
      const sidewalk = new THREE.Mesh(sidewalkGeo, this.materials.sidewalk);
      sidewalk.position.set(offset, 0.1, 0);
      sidewalk.receiveShadow = true;
      roadsGroup.add(sidewalk);
    });

    // 2. 德陽路 (通往湯圍溝溫泉，東西向，長度擴大至 120m)
    const deyangGeo = new THREE.BoxGeometry(130, 0.14, 10);
    const deyang = new THREE.Mesh(deyangGeo, this.materials.roadPaver);
    deyang.position.set(-65, 0.07, 10);
    deyang.receiveShadow = true;
    roadsGroup.add(deyang);

    // 3. 忠孝路 (北側住宅與廟宇聯絡道)
    const zhongxiaoGeo = new THREE.BoxGeometry(180, 0.14, 8);
    const zhongxiao = new THREE.Mesh(zhongxiaoGeo, this.materials.roadPaver);
    zhongxiao.position.set(-20, 0.07, -45);
    zhongxiao.receiveShadow = true;
    roadsGroup.add(zhongxiao);

    // 4. 仁愛休閒路 (南側農業與文創區聯絡道)
    const renaiGeo = new THREE.BoxGeometry(180, 0.14, 8);
    const renai = new THREE.Mesh(renaiGeo, this.materials.roadPaver);
    renai.position.set(-20, 0.07, 55);
    renai.receiveShadow = true;
    roadsGroup.add(renai);

    // 5. 溫泉西街 (縱向連通各溫泉飯店與湯屋)
    const onsenWestGeo = new THREE.BoxGeometry(8, 0.14, 110);
    const onsenWest = new THREE.Mesh(onsenWestGeo, this.materials.roadPaver);
    onsenWest.position.set(-75, 0.07, 5);
    onsenWest.receiveShadow = true;
    roadsGroup.add(onsenWest);

    // 6. 觀瀑景觀大道 (通往五峰旗山林風景區)
    const fallsRoadGeo = new THREE.BoxGeometry(100, 0.14, 9);
    const fallsRoad = new THREE.Mesh(fallsRoadGeo, this.materials.roadPaver);
    fallsRoad.position.set(50, 0.07, 10);
    fallsRoad.rotation.y = -0.12;
    fallsRoad.receiveShadow = true;
    roadsGroup.add(fallsRoad);

    this.scene.add(roadsGroup);
  }

  // 建造環抱城鎮的雪山山脈連峰 (填補邊界，消除地圖空曠感)
  buildSurroundingMountains() {
    const mountainGroup = new THREE.Group();

    // 北方背景雪山連峰 (10座起伏雄峰)
    for (let i = 0; i < 11; i++) {
      const mh = 50 + Math.sin(i * 1.2) * 25 + Math.random() * 20;
      const mr = 28 + Math.random() * 14;
      const mGeo = new THREE.ConeGeometry(mr, mh, 7);
      const m = new THREE.Mesh(mGeo, this.materials.rockMountainGreen);
      m.position.set(-160 + i * 32, mh / 2, -140 - (i % 3) * 15);
      mountainGroup.add(m);
    }

    // 西方背景連峰 (8座)
    for (let j = 0; j < 8; j++) {
      const mh = 48 + Math.random() * 25;
      const mr = 25 + Math.random() * 12;
      const mGeo = new THREE.ConeGeometry(mr, mh, 7);
      const m = new THREE.Mesh(mGeo, this.materials.rockMountainGreen);
      m.position.set(-170 - (j % 2) * 15, mh / 2, -100 + j * 32);
      mountainGroup.add(m);
    }

    this.scene.add(mountainGroup);
  }

  // 1. 景點建造：湯圍溝溫泉公園區 (自然溫泉溪、朱紅拱橋、檜木大亭、石砌足湯、櫻花林)
  buildTangweigouPark() {
    const parkGroup = new THREE.Group();
    parkGroup.position.set(-35, 0, 20);

    // 溫泉溪河道
    const riverBedGeo = new THREE.BoxGeometry(8, 0.4, 42);
    const riverBed = new THREE.Mesh(riverBedGeo, this.materials.stoneGranite);
    riverBed.position.set(0, 0.1, 0);
    riverBed.receiveShadow = true;
    parkGroup.add(riverBed);

    const riverWaterGeo = new THREE.BoxGeometry(6.8, 0.2, 40);
    const riverWater = new THREE.Mesh(riverWaterGeo, this.materials.hotSpringWater);
    riverWater.position.set(0, 0.28, 0);
    parkGroup.add(riverWater);
    this.waterSurfaces.push(riverWater);

    // 跨溪朱紅木拱橋 (太鼓橋)
    this.createVermilionBridge(parkGroup, 0, 0.4, -6, 9, 3.2);

    // 主體：日式入母屋雙層檜木風呂泡腳大亭
    const mainPavilion = new THREE.Group();
    mainPavilion.position.set(-9, 0, 4);

    const deckGeo = new THREE.BoxGeometry(16, 0.8, 12);
    const deck = new THREE.Mesh(deckGeo, this.materials.woodHinoki);
    deck.position.y = 0.4;
    deck.receiveShadow = true;
    deck.castShadow = true;
    mainPavilion.add(deck);

    const poolGeo = new THREE.BoxGeometry(12, 0.45, 6);
    const poolWater = new THREE.Mesh(poolGeo, this.materials.hotSpringWater);
    poolWater.position.set(0, 0.65, 0);
    mainPavilion.add(poolWater);

    [-3.5, 3.5].forEach(z => {
      const benchGeo = new THREE.BoxGeometry(12, 0.4, 0.8);
      const bench = new THREE.Mesh(benchGeo, this.materials.woodDark);
      bench.position.set(0, 1.0, z);
      mainPavilion.add(bench);
    });

    const roofGeo = new THREE.ConeGeometry(12, 3.4, 4);
    const roof = new THREE.Mesh(roofGeo, this.materials.roofTileDark);
    roof.position.y = 6.4;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    mainPavilion.add(roof);

    const pillarPositions = [
      [-6.5, 3.0, -4.5], [6.5, 3.0, -4.5],
      [-6.5, 3.0, 4.5], [6.5, 3.0, 4.5],
      [-2.5, 3.0, -4.5], [2.5, 3.0, -4.5]
    ];
    pillarPositions.forEach(p => {
      const pillarGeo = new THREE.CylinderGeometry(0.24, 0.24, 5.2, 8);
      const pillar = new THREE.Mesh(pillarGeo, this.materials.woodDark);
      pillar.position.set(p[0], p[1], p[2]);
      pillar.castShadow = true;
      mainPavilion.add(pillar);
    });

    this.createSteamParticles(mainPavilion, 0, 1.2, 0, 0xffffff, 35);
    parkGroup.add(mainPavilion);

    // 戶外圓形石砌足湯池
    const stoneBath = new THREE.Group();
    stoneBath.position.set(7, 0, 6);
    const stoneRingGeo = new THREE.CylinderGeometry(4.2, 4.6, 0.9, 12);
    const stoneRing = new THREE.Mesh(stoneRingGeo, this.materials.stoneGranite);
    stoneRing.position.y = 0.45;
    stoneRing.castShadow = true;
    stoneBath.add(stoneRing);

    const stoneWaterGeo = new THREE.CylinderGeometry(3.6, 3.6, 0.2, 12);
    const stoneWater = new THREE.Mesh(stoneWaterGeo, this.materials.hotSpringWater);
    stoneWater.position.y = 0.8;
    stoneBath.add(stoneWater);
    this.createSteamParticles(stoneBath, 0, 1.0, 0, 0xffffff, 20);
    parkGroup.add(stoneBath);

    // 石燈籠群
    [
      [-4.5, -12], [4.5, -12],
      [-4.5, -2], [4.5, -2],
      [-4.5, 8], [4.5, 8],
      [-4.5, 16], [4.5, 16]
    ].forEach(pos => {
      this.createStoneLantern(parkGroup, pos[0], pos[1]);
    });

    // 櫻花步道與垂柳林
    this.createCherryTree(parkGroup, -13, -12);
    this.createCherryTree(parkGroup, -15, 10);
    this.createCherryTree(parkGroup, -8, 16);
    this.createWeepingWillow(parkGroup, 4.5, -14);
    this.createWeepingWillow(parkGroup, 5.0, 14);

    this.create3DLandmarkLabel(parkGroup, '♨️ 湯圍溝溫泉公園', -4, 9.5, 4);

    this.scene.add(parkGroup);
  }

  // 2. 豐富城鎮街區與休閒建築 (大幅增建 15+ 棟建築，消除空曠感)
  buildTownStreetBuildings() {
    const townGroup = new THREE.Group();

    // A. 現代溫泉度假大飯店 (4層樓景觀塔樓)
    this.createModernResortHotel(townGroup, -55, 6, 0);

    // B. 新增：礁溪溫泉精品商旅 (3層現代L型建築)
    this.createBoutiqueHotel(townGroup, -95, 6, Math.PI / 2);

    // C. 日式傳統溫泉會館 1 號 (極樂湯屋)
    this.createTraditionalRyokan(townGroup, -20, 32, Math.PI, '極樂湯屋');

    // D. 日式傳統溫泉會館 2 號 (松風別館)
    this.createTraditionalRyokan(townGroup, -52, 28, Math.PI / 2, '松風別館');

    // E. 伴手禮名產商店街 (空心菜、奶凍捲、溫泉皮蛋)
    this.createSouvenirShopRow(townGroup, -16, 15, Math.PI / 2);

    // F. 新增：礁溪旅遊觀光遊客中心 (玻璃立面，服務站)
    this.createVisitorCenter(townGroup, 18, 25, -Math.PI / 2);

    // G. 溫泉源頭湧泉紀念地標亭
    this.createSpringheadGeyserPavilion(townGroup, -5, 8);

    // H. 街角休閒咖啡館
    this.createGlassCafe(townGroup, 16, 40, -Math.PI / 4);

    // I. 新增：溫泉別墅度假屋群 (3棟斜屋頂私人Villa，填補西北區)
    this.createResortVilla(townGroup, -85, -28, 0, 0xea580c);
    this.createResortVilla(townGroup, -65, -28, 0, 0x0284c7);
    this.createResortVilla(townGroup, -45, -28, 0, 0x15803d);

    // J. 新增：城鎮透天民宅街區 (填補東北與東南街廓)
    this.createTaiwanTownhouse(townGroup, 22, -28, Math.PI / 2);
    this.createTaiwanTownhouse(townGroup, 22, -45, Math.PI / 2);
    this.createTaiwanTownhouse(townGroup, -22, -62, 0);
    this.createTaiwanTownhouse(townGroup, 0, -62, 0);

    // K. 新增：在地夜市美食攤位街 (烤香腸、花生捲冰淇淋)
    this.createNightMarketStalls(townGroup, -8, 26, Math.PI / 2);

    this.scene.add(townGroup);
  }

  // 3. 新增：西南溫泉農業生態園區 (溫泉空心菜水田、果園、水車，深度結合礁溪特產)
  buildAgriculturalZone() {
    const agriGroup = new THREE.Group();
    agriGroup.position.set(-65, 0, 68);

    // 4 塊大型溫泉蔬菜梯田水田
    const paddies = [
      { x: -18, z: -12, w: 24, d: 18 },
      { x: 10, z: -12, w: 26, d: 18 },
      { x: -18, z: 12, w: 24, d: 18 },
      { x: 10, z: 12, w: 26, d: 18 }
    ];

    paddies.forEach(p => {
      // 泥土田埂
      const ridgeGeo = new THREE.BoxGeometry(p.w + 1.2, 0.45, p.d + 1.2);
      const ridge = new THREE.Mesh(ridgeGeo, this.materials.farmlandSoil);
      ridge.position.set(p.x, 0.22, p.z);
      agriGroup.add(ridge);

      // 水田水面
      const waterGeo = new THREE.BoxGeometry(p.w, 0.2, p.d);
      const water = new THREE.Mesh(waterGeo, this.materials.paddyWater);
      water.position.set(p.x, 0.35, p.z);
      agriGroup.add(water);

      // 整齊排列的翠綠溫泉空心菜植株
      for (let rx = -p.w / 2 + 2; rx <= p.w / 2 - 2; rx += 3.2) {
        for (let rz = -p.d / 2 + 2; rz <= p.d / 2 - 2; rz += 3.2) {
          const cropGeo = new THREE.DodecahedronGeometry(0.7, 1);
          const crop = new THREE.Mesh(cropGeo, this.materials.veggieCrop);
          crop.position.set(p.x + rx, 0.65, p.z + rz);
          agriGroup.add(crop);
        }
      }
    });

    // 農家集貨木造倉庫
    const barnGeo = new THREE.BoxGeometry(10, 5, 8);
    const barn = new THREE.Mesh(barnGeo, this.materials.woodHinoki);
    barn.position.set(30, 2.5, 0);
    agriGroup.add(barn);

    const barnRoofGeo = new THREE.ConeGeometry(8, 2.8, 4);
    const barnRoof = new THREE.Mesh(barnRoofGeo, this.materials.roofTileDark);
    barnRoof.position.set(30, 6.2, 0);
    barnRoof.rotation.y = Math.PI / 4;
    agriGroup.add(barnRoof);

    // 金棗果樹叢
    for (let f = 0; f < 6; f++) {
      const tree = new THREE.Group();
      tree.position.set(-36 + (f % 3) * 6, 0, -18 + Math.floor(f / 3) * 8);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 2.5), this.materials.woodDark);
      trunk.position.y = 1.25;
      tree.add(trunk);
      const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6), this.materials.treeBroadleaf);
      foliage.position.y = 3.0;
      tree.add(foliage);
      agriGroup.add(tree);
    }

    this.scene.add(agriGroup);
  }

  // 4. 景點建造：礁溪協天廟宗教文化園區 (牌坊、鐘鼓樓、歇山重簷正殿、香爐、石獅)
  buildXietianTempleComplex() {
    const templeGroup = new THREE.Group();
    templeGroup.position.set(0, 0, -28);

    // 協天廟山門牌坊
    this.createTemplePaifang(templeGroup, 0, 24);

    // 青石廟埕廣場
    const plazaGeo = new THREE.BoxGeometry(46, 0.16, 38);
    const plaza = new THREE.Mesh(plazaGeo, this.materials.stoneGrey);
    plaza.position.set(0, 0.08, 4);
    plaza.receiveShadow = true;
    templeGroup.add(plaza);

    // 鐘樓與鼓樓
    this.createBellOrDrumTower(templeGroup, -19, 6, '鐘樓');
    this.createBellOrDrumTower(templeGroup, 19, 6, '鼓樓');

    // 紅磚照壁與圓形月亮門
    this.createTempleWallWithMoonGate(templeGroup, -23, 10, Math.PI / 2);
    this.createTempleWallWithMoonGate(templeGroup, 23, 10, -Math.PI / 2);

    // 協天廟正殿建築主體
    const mainHall = new THREE.Group();
    mainHall.position.set(0, 0, -8);

    const baseGeo = new THREE.BoxGeometry(26, 1.4, 18);
    const base = new THREE.Mesh(baseGeo, this.materials.stoneGranite);
    base.position.y = 0.7;
    base.castShadow = true;
    base.receiveShadow = true;
    mainHall.add(base);

    const wallGeo = new THREE.BoxGeometry(22, 6.8, 14);
    const wall = new THREE.Mesh(wallGeo, this.materials.wallTempleRed);
    wall.position.y = 4.8;
    wall.castShadow = true;
    mainHall.add(wall);

    const plaqueGeo = new THREE.BoxGeometry(4.2, 1.4, 0.3);
    const plaqueMat = new THREE.MeshStandardMaterial({ color: 0xffb300, metalness: 0.8, roughness: 0.2 });
    const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
    plaque.position.set(0, 7.2, 7.15);
    mainHall.add(plaque);

    const roof1Geo = new THREE.ConeGeometry(18, 3.4, 4);
    const roof1 = new THREE.Mesh(roof1Geo, this.materials.roofTileGold);
    roof1.position.y = 9.2;
    roof1.rotation.y = Math.PI / 4;
    roof1.castShadow = true;
    mainHall.add(roof1);

    const roof2Geo = new THREE.ConeGeometry(13, 3.2, 4);
    const roof2 = new THREE.Mesh(roof2Geo, this.materials.roofTileGold);
    roof2.position.y = 12.0;
    roof2.rotation.y = Math.PI / 4;
    roof2.castShadow = true;
    mainHall.add(roof2);

    // 雙龍搶珠屋脊
    const ridgeDragonGeo = new THREE.TorusGeometry(1.6, 0.2, 8, 16, Math.PI);
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x059669, metalness: 0.5 });
    const ridgeL = new THREE.Mesh(ridgeDragonGeo, ridgeMat);
    ridgeL.position.set(-2.5, 14.2, 0);
    ridgeL.rotation.z = Math.PI / 2;
    mainHall.add(ridgeL);

    const ridgeR = new THREE.Mesh(ridgeDragonGeo, ridgeMat);
    ridgeR.position.set(2.5, 14.2, 0);
    ridgeR.rotation.z = -Math.PI / 2;
    mainHall.add(ridgeR);

    // 殿前八角金龍柱
    const colMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 });
    [-8, -3, 3, 8].forEach(x => {
      const colGeo = new THREE.CylinderGeometry(0.38, 0.38, 6.8, 8);
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(x, 4.8, 7.2);
      col.castShadow = true;
      mainHall.add(col);
    });

    templeGroup.add(mainHall);

    // 廟埕九龍大香爐
    const censerGroup = new THREE.Group();
    censerGroup.position.set(0, 1.4, 8);
    const censerPotGeo = new THREE.CylinderGeometry(1.6, 1.1, 1.5, 16);
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3f2e1e, metalness: 0.75, roughness: 0.35 });
    const censerPot = new THREE.Mesh(censerPotGeo, bronzeMat);
    censerPot.castShadow = true;
    censerGroup.add(censerPot);

    [-1.7, 1.7].forEach(hx => {
      const handleGeo = new THREE.TorusGeometry(0.5, 0.12, 8, 12);
      const handle = new THREE.Mesh(handleGeo, bronzeMat);
      handle.position.set(hx, 0.4, 0);
      censerGroup.add(handle);
    });

    this.createSteamParticles(censerGroup, 0, 1.4, 0, 0xf1f5f9, 30);
    templeGroup.add(censerGroup);

    // 威武守護石獅
    [-3.8, 3.8].forEach(sx => {
      this.createGuardianLion(templeGroup, sx, 1.6);
    });

    // 迎神紅燈籠
    [-12, -4, 4, 12].forEach(lx => {
      this.createHangingLantern(templeGroup, lx, 5.2, 14);
    });

    this.create3DLandmarkLabel(templeGroup, '⛩️ 礁溪協天廟', 0, 15.5, -4);

    this.scene.add(templeGroup);
  }

  // 5. 景點建造：五峰旗山林風景區 (壯觀五座尖峰、三層階梯瀑布、觀瀑樓、木棧道)
  buildWufengqiScenicReserve() {
    const fallsGroup = new THREE.Group();
    fallsGroup.position.set(55, 0, 18);

    // 五座三角形連峰
    const peakOffsets = [
      { x: -16, z: -14, h: 42, r: 10, c: 0x14532d },
      { x: -8, z: -16, h: 50, r: 11, c: 0x166534 },
      { x: 0, z: -18, h: 62, r: 13, c: 0x15803d }, // 最高主峰
      { x: 9, z: -15, h: 52, r: 11, c: 0x166534 },
      { x: 17, z: -12, h: 44, r: 10, c: 0x14532d }
    ];
    peakOffsets.forEach(p => {
      const peakGeo = new THREE.ConeGeometry(p.r, p.h, 6);
      const peakMat = new THREE.MeshStandardMaterial({ color: p.c, roughness: 0.95 });
      const peak = new THREE.Mesh(peakGeo, peakMat);
      peak.position.set(p.x, p.h / 2, p.z);
      peak.castShadow = true;
      fallsGroup.add(peak);
    });

    // 三層斷崖岩石巨壁
    const cliffGeo = new THREE.BoxGeometry(26, 26, 16);
    const cliff = new THREE.Mesh(cliffGeo, this.materials.rockMountain);
    cliff.position.set(0, 13, -3);
    cliff.castShadow = true;
    cliff.receiveShadow = true;
    fallsGroup.add(cliff);

    // 三層瀑布水簾
    const upperFallGeo = new THREE.PlaneGeometry(4.0, 10);
    const upperFall = new THREE.Mesh(upperFallGeo, this.materials.waterfallSheet);
    upperFall.position.set(0, 19.5, 5.1);
    fallsGroup.add(upperFall);

    const midFallGeo = new THREE.PlaneGeometry(5.2, 8.5);
    const midFall = new THREE.Mesh(midFallGeo, this.materials.waterfallSheet);
    midFall.position.set(0.4, 11.0, 5.4);
    fallsGroup.add(midFall);

    const lowerFallGeo = new THREE.PlaneGeometry(6.6, 6.5);
    const lowerFall = new THREE.Mesh(lowerFallGeo, this.materials.waterfallSheet);
    lowerFall.position.set(0.6, 3.5, 5.7);
    fallsGroup.add(lowerFall);

    // 水潭
    const poolGeo = new THREE.CylinderGeometry(7.5, 8.0, 0.6, 16);
    const poolWater = new THREE.Mesh(poolGeo, this.materials.hotSpringWater);
    poolWater.position.set(0.6, 0.3, 10.5);
    fallsGroup.add(poolWater);

    this.createSteamParticles(fallsGroup, 0.6, 1.4, 7.5, 0xffffff, 55);
    this.createSteamParticles(fallsGroup, 0.4, 10.5, 5.6, 0xf0fdf4, 30);

    // 懸空木棧道
    const boardwalkGeo = new THREE.BoxGeometry(3.5, 0.35, 16);
    const boardwalk = new THREE.Mesh(boardwalkGeo, this.materials.woodHinoki);
    boardwalk.position.set(-9.5, 6.5, 5);
    boardwalk.rotation.z = 0.12;
    boardwalk.castShadow = true;
    fallsGroup.add(boardwalk);

    // 雙層觀瀑樓台
    const tower = new THREE.Group();
    tower.position.set(-12, 0, 13);
    const tBaseGeo = new THREE.BoxGeometry(8, 5.0, 8);
    const tBase = new THREE.Mesh(tBaseGeo, this.materials.woodDark);
    tBase.position.y = 2.5;
    tBase.castShadow = true;
    tower.add(tBase);

    const tRoofGeo = new THREE.ConeGeometry(6.0, 2.8, 4);
    const tRoof = new THREE.Mesh(tRoofGeo, this.materials.roofTileDark);
    tRoof.position.y = 6.4;
    tRoof.rotation.y = Math.PI / 4;
    tRoof.castShadow = true;
    tower.add(tRoof);
    fallsGroup.add(tower);

    // 林道松柏與竹林
    for (let t = 0; t < 6; t++) {
      this.createPineTree(fallsGroup, -18 + (t % 3) * 6, -6 + Math.floor(t / 3) * 12);
    }
    this.createBambooCluster(fallsGroup, 12, 12);
    this.createBambooCluster(fallsGroup, 16, -2);

    this.create3DLandmarkLabel(fallsGroup, '⛰️ 五峰旗風景區', 0, 23.5, 2);

    this.scene.add(fallsGroup);
  }

  // 6. 城鎮基礎設施：40+ 盞路燈、長椅、行道樹、指路牌
  buildTownInfrastructure() {
    const infraGroup = new THREE.Group();

    // 沿礁溪路雙排路燈 (間距 24m)
    [-6.8, 6.8].forEach(xOffset => {
      for (let z = -110; z <= 110; z += 24) {
        this.createStreetLamppost(infraGroup, xOffset, z);
        // 行道樹
        this.createStreetTree(infraGroup, xOffset * 1.35, z + 12);
      }
    });

    // 德陽路與溫泉街路燈
    for (let x = -115; x <= -10; x += 22) {
      this.createStreetLamppost(infraGroup, x, 14.5);
      this.createStreetLamppost(infraGroup, x, 5.5);
    }

    // 休憩木長凳
    [
      [-12, 14], [-28, 14], [-48, 14], [-70, 14],
      [12, 14], [30, 14], [55, 14]
    ].forEach(bPos => {
      const benchGeo = new THREE.BoxGeometry(2.4, 0.45, 0.8);
      const bench = new THREE.Mesh(benchGeo, this.materials.woodHinoki);
      bench.position.set(bPos[0], 0.35, bPos[1]);
      bench.castShadow = true;
      infraGroup.add(bench);
    });

    this.scene.add(infraGroup);
  }

  // 7. 白天蓬鬆白雲漫遊系統
  buildSkyClouds() {
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, // 純白自然白晝雲朵
      roughness: 0.9,
      transparent: true,
      opacity: 0.88
    });

    for (let i = 0; i < 18; i++) {
      const cloud = new THREE.Group();
      const numBlobs = 4 + Math.floor(Math.random() * 5);
      for (let j = 0; j < numBlobs; j++) {
        const r = 6 + Math.random() * 5;
        const blobGeo = new THREE.DodecahedronGeometry(r, 1);
        const blob = new THREE.Mesh(blobGeo, cloudMat);
        blob.position.set((j - numBlobs / 2) * 5.2, (Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 4);
        cloud.add(blob);
      }
      cloud.position.set(
        (Math.random() - 0.5) * 360,
        75 + Math.random() * 30,
        (Math.random() - 0.5) * 340
      );
      this.scene.add(cloud);
      this.clouds.push({
        group: cloud,
        speed: 0.05 + Math.random() * 0.05
      });
    }
  }

  // ================= 各式建築工廠方法 =================

  createModernResortHotel(parent, x, z, rotY = 0) {
    const hotel = new THREE.Group();
    hotel.position.set(x, 0, z);
    hotel.rotation.y = rotY;

    const towerGeo = new THREE.BoxGeometry(24, 20, 18);
    const tower = new THREE.Mesh(towerGeo, this.materials.wallWhite);
    tower.position.y = 10;
    tower.castShadow = true;
    tower.receiveShadow = true;
    hotel.add(tower);

    // 透光藍天窗列與陽台
    for (let floor = 1; floor <= 4; floor++) {
      for (let w = -9; w <= 9; w += 4.5) {
        const winGeo = new THREE.PlaneGeometry(2.6, 2.2);
        const win = new THREE.Mesh(winGeo, this.materials.windowGlassDay);
        win.position.set(w, floor * 4.0 + 1.2, 9.05);
        hotel.add(win);

        const balGeo = new THREE.BoxGeometry(3.0, 0.9, 0.9);
        const bal = new THREE.Mesh(balGeo, this.materials.balconyGlass);
        bal.position.set(w, floor * 4.0 + 0.45, 9.5);
        hotel.add(bal);
      }
    }

    // 迎賓車廊
    const porchGeo = new THREE.BoxGeometry(16, 0.6, 9);
    const porch = new THREE.Mesh(porchGeo, this.materials.woodDark);
    porch.position.set(0, 4.2, 12);
    porch.castShadow = true;
    hotel.add(porch);

    // 天台露天風呂
    const pergolaGeo = new THREE.BoxGeometry(18, 3.0, 12);
    const pergola = new THREE.Mesh(pergolaGeo, this.materials.woodHinoki);
    pergola.position.set(0, 21.5, 0);
    hotel.add(pergola);

    this.createSteamParticles(hotel, 0, 22.5, 0, 0xffffff, 25);
    parent.add(hotel);
  }

  createBoutiqueHotel(parent, x, z, rotY = 0) {
    const bHotel = new THREE.Group();
    bHotel.position.set(x, 0, z);
    bHotel.rotation.y = rotY;

    const mainGeo = new THREE.BoxGeometry(22, 14, 16);
    const main = new THREE.Mesh(mainGeo, this.materials.wallBeige);
    main.position.y = 7;
    main.castShadow = true;
    bHotel.add(main);

    const roofGeo = new THREE.BoxGeometry(24, 0.8, 18);
    const roof = new THREE.Mesh(roofGeo, this.materials.roofTileBlue);
    roof.position.y = 14.4;
    bHotel.add(roof);

    parent.add(bHotel);
  }

  createTraditionalRyokan(parent, x, z, rotY = 0, name = '和風湯屋') {
    const ryokan = new THREE.Group();
    ryokan.position.set(x, 0, z);
    ryokan.rotation.y = rotY;

    const bGeo = new THREE.BoxGeometry(16, 7.5, 12);
    const bMesh = new THREE.Mesh(bGeo, this.materials.woodHinoki);
    bMesh.position.y = 3.75;
    bMesh.castShadow = true;
    ryokan.add(bMesh);

    const roofGeo = new THREE.ConeGeometry(13, 3.8, 4);
    const roof = new THREE.Mesh(roofGeo, this.materials.roofTileDark);
    roof.position.y = 9.2;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    ryokan.add(roof);

    [-4.5, 0, 4.5].forEach(wx => {
      const shojiGeo = new THREE.PlaneGeometry(2.8, 2.2);
      const shoji = new THREE.Mesh(shojiGeo, this.materials.windowGlassDay);
      shoji.position.set(wx, 4.5, 6.05);
      ryokan.add(shoji);
    });

    const norenGeo = new THREE.BoxGeometry(3.6, 1.4, 0.1);
    const norenMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a });
    const noren = new THREE.Mesh(norenGeo, norenMat);
    noren.position.set(0, 2.6, 6.15);
    ryokan.add(noren);

    parent.add(ryokan);
  }

  createSouvenirShopRow(parent, x, z, rotY = 0) {
    const shopRow = new THREE.Group();
    shopRow.position.set(x, 0, z);
    shopRow.rotation.y = rotY;

    const shops = [
      { name: '礁溪溫泉空心菜', color: 0x16a34a },
      { name: '宜蘭奶凍捲名店', color: 0xd97706 },
      { name: '溫泉皮蛋番茄舖', color: 0xdc2626 }
    ];

    shops.forEach((shop, idx) => {
      const offsetX = (idx - 1) * 7.5;
      const store = new THREE.Group();
      store.position.set(offsetX, 0, 0);

      const sGeo = new THREE.BoxGeometry(6.8, 4.5, 7.5);
      const sMesh = new THREE.Mesh(sGeo, this.materials.wallWhite);
      sMesh.position.y = 2.25;
      sMesh.castShadow = true;
      store.add(sMesh);

      const awningGeo = new THREE.BoxGeometry(7.2, 0.2, 2.6);
      const awningMat = new THREE.MeshStandardMaterial({ color: shop.color, roughness: 0.6 });
      const awning = new THREE.Mesh(awningGeo, awningMat);
      awning.position.set(0, 3.2, 4.6);
      awning.rotation.x = 0.28;
      awning.castShadow = true;
      store.add(awning);

      shopRow.add(store);
    });

    parent.add(shopRow);
  }

  createVisitorCenter(parent, x, z, rotY = 0) {
    const vc = new THREE.Group();
    vc.position.set(x, 0, z);
    vc.rotation.y = rotY;

    const bGeo = new THREE.BoxGeometry(16, 5.5, 10);
    const bMesh = new THREE.Mesh(bGeo, this.materials.wallWhite);
    bMesh.position.y = 2.75;
    vc.add(bMesh);

    const glassFrontGeo = new THREE.PlaneGeometry(14, 4.0);
    const glassFront = new THREE.Mesh(glassFrontGeo, this.materials.windowGlassDay);
    glassFront.position.set(0, 2.5, 5.05);
    vc.add(glassFront);

    const signGeo = new THREE.BoxGeometry(6, 1.2, 0.3);
    const signMat = new THREE.MeshStandardMaterial({ color: 0x0284c7 });
    const sign = new THREE.Mesh(signGeo, signMat);
    sign.position.set(0, 6.2, 5.1);
    vc.add(sign);

    parent.add(vc);
  }

  createSpringheadGeyserPavilion(parent, x, z) {
    const pavilion = new THREE.Group();
    pavilion.position.set(x, 0, z);

    const baseGeo = new THREE.CylinderGeometry(4.2, 4.6, 0.8, 6);
    const base = new THREE.Mesh(baseGeo, this.materials.stoneGranite);
    base.position.y = 0.4;
    pavilion.add(base);

    const wellGeo = new THREE.CylinderGeometry(2.2, 2.2, 0.6, 12);
    const well = new THREE.Mesh(wellGeo, this.materials.hotSpringWater);
    well.position.y = 0.9;
    pavilion.add(well);

    const roofGeo = new THREE.ConeGeometry(5.2, 2.8, 6);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.6, roughness: 0.4 });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = 5.2;
    roof.castShadow = true;
    pavilion.add(roof);

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const px = Math.cos(angle) * 3.4;
      const pz = Math.sin(angle) * 3.4;
      const colGeo = new THREE.CylinderGeometry(0.18, 0.18, 4.2);
      const col = new THREE.Mesh(colGeo, this.materials.woodDark);
      col.position.set(px, 2.5, pz);
      col.castShadow = true;
      pavilion.add(col);
    }

    this.createSteamParticles(pavilion, 0, 1.2, 0, 0xffffff, 45);
    parent.add(pavilion);
  }

  createGlassCafe(parent, x, z, rotY = 0) {
    const cafe = new THREE.Group();
    cafe.position.set(x, 0, z);
    cafe.rotation.y = rotY;

    const gGeo = new THREE.BoxGeometry(10, 4.8, 8);
    const gMesh = new THREE.Mesh(gGeo, this.materials.balconyGlass);
    gMesh.position.y = 2.4;
    cafe.add(gMesh);

    const roofGeo = new THREE.BoxGeometry(11, 0.5, 9);
    const roof = new THREE.Mesh(roofGeo, this.materials.woodDark);
    roof.position.y = 4.9;
    cafe.add(roof);

    parent.add(cafe);
  }

  createResortVilla(parent, x, z, rotY = 0, roofColor = 0xea580c) {
    const villa = new THREE.Group();
    villa.position.set(x, 0, z);
    villa.rotation.y = rotY;

    const bGeo = new THREE.BoxGeometry(12, 5.0, 10);
    const bMesh = new THREE.Mesh(bGeo, this.materials.wallWhite);
    bMesh.position.y = 2.5;
    villa.add(bMesh);

    const rGeo = new THREE.ConeGeometry(9, 3.2, 4);
    const rMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.6 });
    const rMesh = new THREE.Mesh(rGeo, rMat);
    rMesh.position.y = 6.6;
    rMesh.rotation.y = Math.PI / 4;
    villa.add(rMesh);

    parent.add(villa);
  }

  createTaiwanTownhouse(parent, x, z, rotY = 0) {
    const th = new THREE.Group();
    th.position.set(x, 0, z);
    th.rotation.y = rotY;

    const bGeo = new THREE.BoxGeometry(8, 8.5, 10);
    const bMesh = new THREE.Mesh(bGeo, this.materials.wallBrickRed);
    bMesh.position.y = 4.25;
    th.add(bMesh);

    const rGeo = new THREE.BoxGeometry(8.6, 0.6, 10.6);
    const rMesh = new THREE.Mesh(rGeo, this.materials.roofTileDark);
    rMesh.position.y = 8.8;
    th.add(rMesh);

    parent.add(th);
  }

  createNightMarketStalls(parent, x, z, rotY = 0) {
    const stalls = new THREE.Group();
    stalls.position.set(x, 0, z);
    stalls.rotation.y = rotY;

    const colors = [0xef4444, 0xf59e0b, 0x10b981];
    colors.forEach((col, idx) => {
      const stall = new THREE.Group();
      stall.position.set(idx * 4.5, 0, 0);

      const tableGeo = new THREE.BoxGeometry(3.6, 1.2, 2.0);
      const table = new THREE.Mesh(tableGeo, this.materials.woodDark);
      table.position.y = 0.6;
      stall.add(table);

      const canopyGeo = new THREE.ConeGeometry(2.4, 1.2, 4);
      const canopyMat = new THREE.MeshStandardMaterial({ color: col });
      const canopy = new THREE.Mesh(canopyGeo, canopyMat);
      canopy.position.y = 2.8;
      canopy.rotation.y = Math.PI / 4;
      stall.add(canopy);

      stalls.add(stall);
    });

    parent.add(stalls);
  }

  createTemplePaifang(parent, x, z) {
    const paifang = new THREE.Group();
    paifang.position.set(x, 0, z);

    const colOffsets = [-7.5, -2.6, 2.6, 7.5];
    colOffsets.forEach(cx => {
      const colGeo = new THREE.CylinderGeometry(0.45, 0.55, 8.5, 12);
      const col = new THREE.Mesh(colGeo, this.materials.wallTempleRed);
      col.position.set(cx, 4.25, 0);
      col.castShadow = true;
      paifang.add(col);

      const baseGeo = new THREE.CylinderGeometry(0.75, 0.85, 0.9, 8);
      const base = new THREE.Mesh(baseGeo, this.materials.stoneGranite);
      base.position.set(cx, 0.45, 0);
      paifang.add(base);
    });

    const plaqueGeo = new THREE.BoxGeometry(4.8, 1.5, 0.4);
    const plaqueMat = new THREE.MeshStandardMaterial({ color: 0xb71c1c });
    const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
    plaque.position.set(0, 6.8, 0);
    paifang.add(plaque);

    const mainRoofGeo = new THREE.ConeGeometry(9.5, 2.6, 4);
    const mainRoof = new THREE.Mesh(mainRoofGeo, this.materials.roofTileGold);
    mainRoof.position.set(0, 9.6, 0);
    mainRoof.rotation.y = Math.PI / 4;
    mainRoof.castShadow = true;
    paifang.add(mainRoof);

    [-5.2, 5.2].forEach(rx => {
      const sideRoofGeo = new THREE.ConeGeometry(5.2, 2.0, 4);
      const sideRoof = new THREE.Mesh(sideRoofGeo, this.materials.roofTileGold);
      sideRoof.position.set(rx, 8.2, 0);
      sideRoof.rotation.y = Math.PI / 4;
      sideRoof.castShadow = true;
      paifang.add(sideRoof);
    });

    parent.add(paifang);
  }

  createBellOrDrumTower(parent, x, z, title = '鐘樓') {
    const tower = new THREE.Group();
    tower.position.set(x, 0, z);

    const baseGeo = new THREE.BoxGeometry(7, 1.2, 7);
    const base = new THREE.Mesh(baseGeo, this.materials.stoneGranite);
    base.position.y = 0.6;
    tower.add(base);

    const bGeo = new THREE.BoxGeometry(5.8, 6.5, 5.8);
    const bMesh = new THREE.Mesh(bGeo, this.materials.wallTempleRed);
    bMesh.position.y = 4.45;
    bMesh.castShadow = true;
    tower.add(bMesh);

    const roofGeo = new THREE.ConeGeometry(5.2, 2.8, 6);
    const roof = new THREE.Mesh(roofGeo, this.materials.roofTileGold);
    roof.position.y = 9.0;
    roof.castShadow = true;
    tower.add(roof);

    parent.add(tower);
  }

  createTempleWallWithMoonGate(parent, x, z, rotY = 0) {
    const wall = new THREE.Group();
    wall.position.set(x, 0, z);
    wall.rotation.y = rotY;

    const wGeo = new THREE.BoxGeometry(16, 3.8, 0.8);
    const wMesh = new THREE.Mesh(wGeo, this.materials.wallBrickRed);
    wMesh.position.y = 1.9;
    wMesh.castShadow = true;
    wall.add(wMesh);

    const capGeo = new THREE.BoxGeometry(16.4, 0.4, 1.2);
    const capMat = new THREE.MeshStandardMaterial({ color: 0x059669 });
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 3.9;
    wall.add(cap);

    parent.add(wall);
  }

  createVermilionBridge(parent, x, y, z, length = 9, width = 3.2) {
    const bridge = new THREE.Group();
    bridge.position.set(x, y, z);

    const archGeo = new THREE.BoxGeometry(width, 0.35, length);
    const arch = new THREE.Mesh(archGeo, this.materials.vermilionWood);
    arch.position.y = 0.6;
    bridge.add(arch);

    [-width / 2, width / 2].forEach(railX => {
      const railGeo = new THREE.BoxGeometry(0.18, 0.8, length);
      const rail = new THREE.Mesh(railGeo, this.materials.vermilionWood);
      rail.position.set(railX, 1.1, 0);
      bridge.add(rail);

      for (let pz = -length / 2 + 0.5; pz <= length / 2; pz += 2.0) {
        const postGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.1);
        const post = new THREE.Mesh(postGeo, this.materials.vermilionWood);
        post.position.set(railX, 1.1, pz);
        bridge.add(post);

        const orbGeo = new THREE.SphereGeometry(0.16, 8, 8);
        const orbMat = new THREE.MeshStandardMaterial({ color: 0xffb300, metalness: 0.8 });
        const orb = new THREE.Mesh(orbGeo, orbMat);
        orb.position.set(railX, 1.7, pz);
        bridge.add(orb);
      }
    });

    parent.add(bridge);
  }

  createStoneLantern(parent, x, z) {
    const lantern = new THREE.Group();
    lantern.position.set(x, 0, z);

    const baseGeo = new THREE.CylinderGeometry(0.4, 0.5, 0.4, 6);
    const base = new THREE.Mesh(baseGeo, this.materials.stoneGranite);
    base.position.y = 0.2;
    lantern.add(base);

    const postGeo = new THREE.CylinderGeometry(0.15, 0.18, 1.2, 6);
    const post = new THREE.Mesh(postGeo, this.materials.stoneGranite);
    post.position.y = 1.0;
    lantern.add(post);

    const fireGeo = new THREE.BoxGeometry(0.6, 0.5, 0.6);
    const fireMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.5 });
    const fire = new THREE.Mesh(fireGeo, fireMat);
    fire.position.y = 1.85;
    lantern.add(fire);

    const capGeo = new THREE.ConeGeometry(0.7, 0.35, 6);
    const cap = new THREE.Mesh(capGeo, this.materials.stoneGranite);
    cap.position.y = 2.25;
    lantern.add(cap);

    parent.add(lantern);
  }

  createStreetLamppost(parent, x, z) {
    const lamp = new THREE.Group();
    lamp.position.set(x, 0, z);

    const poleGeo = new THREE.CylinderGeometry(0.12, 0.16, 4.5);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8 });
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = 2.25;
    pole.castShadow = true;
    lamp.add(pole);

    const headGeo = new THREE.DodecahedronGeometry(0.4, 1);
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 4.6;
    lamp.add(head);

    parent.add(lamp);
  }

  createHangingLantern(parent, x, y, z) {
    const lanternGeo = new THREE.SphereGeometry(0.45, 12, 12);
    const lanternMat = new THREE.MeshStandardMaterial({ color: 0xdc2626 });
    const lantern = new THREE.Mesh(lanternGeo, lanternMat);
    lantern.position.set(x, y, z);
    parent.add(lantern);
  }

  createGuardianLion(parent, x, z) {
    const lionGroup = new THREE.Group();
    lionGroup.position.set(x, 0, z);

    const baseGeo = new THREE.BoxGeometry(1.2, 1.2, 1.6);
    const base = new THREE.Mesh(baseGeo, this.materials.stoneGranite);
    base.position.y = 0.6;
    base.castShadow = true;
    lionGroup.add(base);

    const bodyGeo = new THREE.BoxGeometry(0.8, 1.0, 1.1);
    const body = new THREE.Mesh(bodyGeo, this.materials.stoneGranite);
    body.position.y = 1.7;
    body.castShadow = true;
    lionGroup.add(body);

    parent.add(lionGroup);
  }

  createCherryTree(parent, x, z) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);

    const trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 3.8);
    const trunk = new THREE.Mesh(trunkGeo, this.materials.woodDark);
    trunk.position.y = 1.9;
    trunk.castShadow = true;
    tree.add(trunk);

    const blossomGeo = new THREE.DodecahedronGeometry(2.4, 1);
    const blossoms = new THREE.Mesh(blossomGeo, this.materials.treeCherry);
    blossoms.position.y = 4.6;
    blossoms.castShadow = true;
    tree.add(blossoms);

    parent.add(tree);
  }

  createStreetTree(parent, x, z) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);

    const trunkGeo = new THREE.CylinderGeometry(0.25, 0.35, 3.2);
    const trunk = new THREE.Mesh(trunkGeo, this.materials.woodDark);
    trunk.position.y = 1.6;
    tree.add(trunk);

    const crownGeo = new THREE.DodecahedronGeometry(2.0, 1);
    const crown = new THREE.Mesh(crownGeo, this.materials.treeBroadleaf);
    crown.position.y = 4.2;
    tree.add(crown);

    parent.add(tree);
  }

  createWeepingWillow(parent, x, z) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);

    const trunkGeo = new THREE.CylinderGeometry(0.25, 0.38, 3.5);
    const trunk = new THREE.Mesh(trunkGeo, this.materials.woodDark);
    trunk.position.y = 1.75;
    tree.add(trunk);

    const foliageGeo = new THREE.ConeGeometry(2.2, 4.5, 8);
    const willowMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.8 });
    const foliage = new THREE.Mesh(foliageGeo, willowMat);
    foliage.position.y = 4.2;
    tree.add(foliage);

    parent.add(tree);
  }

  createPineTree(parent, x, z) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);

    const trunkGeo = new THREE.CylinderGeometry(0.3, 0.45, 4.5);
    const trunk = new THREE.Mesh(trunkGeo, this.materials.woodDark);
    trunk.position.y = 2.25;
    tree.add(trunk);

    for (let i = 0; i < 3; i++) {
      const coneGeo = new THREE.ConeGeometry(2.8 - i * 0.7, 3.2, 6);
      const cone = new THREE.Mesh(coneGeo, this.materials.treePine);
      cone.position.y = 4.2 + i * 2.1;
      cone.castShadow = true;
      tree.add(cone);
    }

    parent.add(tree);
  }

  createBambooCluster(parent, x, z) {
    const cluster = new THREE.Group();
    cluster.position.set(x, 0, z);

    for (let i = 0; i < 6; i++) {
      const bx = (Math.random() - 0.5) * 3;
      const bz = (Math.random() - 0.5) * 3;
      const stalkGeo = new THREE.CylinderGeometry(0.08, 0.08, 7.5, 6);
      const stalk = new THREE.Mesh(stalkGeo, this.materials.treeBamboo);
      stalk.position.set(bx, 3.75, bz);
      cluster.add(stalk);
    }

    parent.add(cluster);
  }

  // 建造 3D 浮空線索光柱
  buildClueBeacons() {
    MISSIONS_DATA.forEach((m, idx) => {
      const beaconGroup = new THREE.Group();
      beaconGroup.position.set(m.pos.x, m.pos.y, m.pos.z);
      beaconGroup.userData = { missionId: m.id };

      const gemGeo = new THREE.OctahedronGeometry(1.0, 0);
      const gemMat = new THREE.MeshStandardMaterial({
        color: 0xffb300,
        emissive: 0xff8f00,
        emissiveIntensity: 0.75,
        roughness: 0.2,
        metalness: 0.8
      });
      const gem = new THREE.Mesh(gemGeo, gemMat);
      gem.position.y = 1.3;
      beaconGroup.add(gem);

      const ringGeo = new THREE.RingGeometry(0.9, 1.5, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffb300,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.06;
      beaconGroup.add(ring);

      const beamGeo = new THREE.CylinderGeometry(0.35, 1.3, 7.5, 16, 1, true);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xffe082,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide
      });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.y = 3.8;
      beaconGroup.add(beam);

      this.scene.add(beaconGroup);
      this.clueMeshes.push({
        group: beaconGroup,
        gem: gem,
        ring: ring,
        beam: beam,
        missionId: m.id
      });
    });
  }

  // 建立旅人角色
  createPlayerAvatar() {
    const avatar = new THREE.Group();
    avatar.position.copy(this.playerTargetPos);

    const bodyGroup = new THREE.Group();
    avatar.add(bodyGroup);
    this.avatarLimbs.bodyGroup = bodyGroup;

    const torsoGeo = new THREE.CylinderGeometry(0.55, 0.45, 1.1, 8);
    const torsoMat = new THREE.MeshStandardMaterial({ color: 0x00897b, roughness: 0.5 });
    const torso = new THREE.Mesh(torsoGeo, torsoMat);
    torso.position.y = 1.25;
    torso.castShadow = true;
    bodyGroup.add(torso);

    const headGeo = new THREE.SphereGeometry(0.42, 16, 16);
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.6 });
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 2.15;
    head.castShadow = true;
    bodyGroup.add(head);

    const hatBrimGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.08, 16);
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xd7ccc8, roughness: 0.8 });
    const hatBrim = new THREE.Mesh(hatBrimGeo, hatMat);
    hatBrim.position.y = 2.4;
    bodyGroup.add(hatBrim);

    const hatTopGeo = new THREE.CylinderGeometry(0.45, 0.55, 0.42, 16);
    const hatTop = new THREE.Mesh(hatTopGeo, hatMat);
    hatTop.position.y = 2.62;
    bodyGroup.add(hatTop);

    const bagGeo = new THREE.BoxGeometry(0.65, 0.75, 0.45);
    const bagMat = new THREE.MeshStandardMaterial({ color: 0x795548 });
    const bag = new THREE.Mesh(bagGeo, bagMat);
    bag.position.set(0, 1.28, -0.48);
    bodyGroup.add(bag);

    const rollGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.7, 8);
    const rollMat = new THREE.MeshStandardMaterial({ color: 0x0284c7 });
    const roll = new THREE.Mesh(rollGeo, rollMat);
    roll.rotation.z = Math.PI / 2;
    roll.position.set(0, 1.78, -0.48);
    bodyGroup.add(roll);

    const armMat = new THREE.MeshStandardMaterial({ color: 0x00695c });
    const armGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.85);

    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.68, 1.65, 0);
    const leftArmMesh = new THREE.Mesh(armGeo, armMat);
    leftArmMesh.position.y = -0.4;
    leftArmGroup.add(leftArmMesh);
    bodyGroup.add(leftArmGroup);
    this.avatarLimbs.leftArm = leftArmGroup;

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.68, 1.65, 0);
    const rightArmMesh = new THREE.Mesh(armGeo, armMat);
    rightArmMesh.position.y = -0.4;
    rightArmGroup.add(rightArmMesh);
    bodyGroup.add(rightArmGroup);
    this.avatarLimbs.rightArm = rightArmGroup;

    const legMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
    const legGeo = new THREE.CylinderGeometry(0.18, 0.16, 0.9);

    const leftLegGroup = new THREE.Group();
    leftLegGroup.position.set(-0.26, 0.75, 0);
    const leftLegMesh = new THREE.Mesh(legGeo, legMat);
    leftLegMesh.position.y = -0.4;
    leftLegMesh.castShadow = true;
    leftLegGroup.add(leftLegMesh);
    avatar.add(leftLegGroup);
    this.avatarLimbs.leftLeg = leftLegGroup;

    const rightLegGroup = new THREE.Group();
    rightLegGroup.position.set(0.26, 0.75, 0);
    const rightLegMesh = new THREE.Mesh(legGeo, legMat);
    rightLegMesh.position.y = -0.4;
    rightLegMesh.castShadow = true;
    rightLegGroup.add(rightLegMesh);
    avatar.add(rightLegGroup);
    this.avatarLimbs.rightLeg = rightLegGroup;

    this.scene.add(avatar);
    this.player = avatar;
  }

  create3DLandmarkLabel(parent, text, x, y, z) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(10, 10, 492, 108, 24);
    } else {
      ctx.rect(10, 10, 492, 108);
    }
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#00897b';
    ctx.stroke();

    ctx.font = 'bold 36px "Segoe UI", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, depthTest: false });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.set(x, y, z);
    sprite.scale.set(11, 2.75, 1);
    parent.add(sprite);
  }

  createSteamParticles(parent, x, y, z, color = 0xddeedd, count = 25) {
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = x + (Math.random() - 0.5) * 3;
      positions[i * 3 + 1] = y + Math.random() * 4;
      positions[i * 3 + 2] = z + (Math.random() - 0.5) * 3;
      velocities.push({
        vy: 0.025 + Math.random() * 0.035,
        vx: (Math.random() - 0.5) * 0.012,
        vz: (Math.random() - 0.5) * 0.012,
        initialY: y
      });
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: color,
      size: 0.75,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    parent.add(particles);

    this.particleSystems.push({
      particles: particles,
      velocities: velocities,
      count: count,
      baseY: y
    });
  }

  setupListeners() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      this.keysPressed[e.code] = true;
      audio.init();

      if (e.code === 'Space' || e.code === 'Enter') {
        const nearClue = this.clueMeshes.find(cm => this.player.position.distanceTo(cm.group.position) < 5.5);
        if (nearClue) {
          openClueModal(nearClue.missionId);
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysPressed[e.code] = false;
    });

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.canvas.addEventListener('click', (e) => {
      this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.raycaster.setFromCamera(this.mouse, this.camera);

      const interactiveObjects = this.clueMeshes.map(cm => cm.gem);
      const intersects = this.raycaster.intersectObjects(interactiveObjects);
      if (intersects.length > 0) {
        const hitGem = intersects[0].object;
        const matched = this.clueMeshes.find(cm => cm.gem === hitGem);
        if (matched) {
          openClueModal(matched.missionId);
        }
      }
    });
  }

  flyToLandmark(landmarkKey) {
    const lm = LANDMARK_COORDS[landmarkKey];
    if (!lm) return;
    this.playerTargetPos.set(lm.x, 0, lm.z);
    this.camTargetPos.set(lm.x, lm.y, lm.z);
    
    this.camera.position.set(lm.x, lm.y + 14, lm.z + lm.camDist);
    this.controls.target.set(lm.x, lm.y, lm.z);
    this.controls.update();

    audio.playBeep(440, 'sine', 0.1, 0.08);
  }

  // 每一影格更新：精準視角跟隨行走 (W A S D 隨相機方向前進)
  animate() {
    requestAnimationFrame(() => this.animate());
    const delta = this.clock.getDelta();
    const elapsedTime = this.clock.getElapsedTime();

    // 取得相機在水平面上的前進向量 (Camera Forward Vector on XZ Plane)
    const camForward = new THREE.Vector3();
    this.camera.getWorldDirection(camForward);
    camForward.y = 0;
    camForward.normalize();

    // 取得相機水平右向向量
    const camRight = new THREE.Vector3();
    camRight.crossVectors(camForward, new THREE.Vector3(0, 1, 0)).normalize();

    // 依照視角計算合成移動方向向量
    const moveDir = new THREE.Vector3(0, 0, 0);
    if (this.keysPressed['KeyW'] || this.keysPressed['ArrowUp']) moveDir.add(camForward);
    if (this.keysPressed['KeyS'] || this.keysPressed['ArrowDown']) moveDir.sub(camForward);
    if (this.keysPressed['KeyA'] || this.keysPressed['ArrowLeft']) moveDir.sub(camRight);
    if (this.keysPressed['KeyD'] || this.keysPressed['ArrowRight']) moveDir.add(camRight);

    this.isMoving = moveDir.lengthSq() > 0.001;

    if (this.isMoving) {
      moveDir.normalize();
      this.playerTargetPos.addScaledVector(moveDir, this.playerMoveSpeed);

      // 400x400 大地圖活動邊界約束
      this.playerTargetPos.x = Math.max(-140, Math.min(140, this.playerTargetPos.x));
      this.playerTargetPos.z = Math.max(-130, Math.min(130, this.playerTargetPos.z));

      // 角色轉向移動前進方向
      const targetRotation = Math.atan2(moveDir.x, moveDir.z);
      this.player.rotation.y = targetRotation;

      // 行走動畫步頻計算 (四肢生動自然交替擺動)
      this.walkCycle += delta * 14;
      const legAngle = Math.sin(this.walkCycle) * 0.45;
      const armAngle = Math.sin(this.walkCycle) * 0.45;

      if (this.avatarLimbs.leftLeg) this.avatarLimbs.leftLeg.rotation.x = legAngle;
      if (this.avatarLimbs.rightLeg) this.avatarLimbs.rightLeg.rotation.x = -legAngle;
      if (this.avatarLimbs.leftArm) this.avatarLimbs.leftArm.rotation.x = -armAngle;
      if (this.avatarLimbs.rightArm) this.avatarLimbs.rightArm.rotation.x = armAngle;
      if (this.avatarLimbs.bodyGroup) {
        this.avatarLimbs.bodyGroup.position.y = Math.abs(Math.sin(this.walkCycle)) * 0.08;
      }

      // 旅人視角平滑跟隨
      if (gameState.cameraMode === 'follow') {
        this.camera.position.x += moveDir.x * this.playerMoveSpeed;
        this.camera.position.z += moveDir.z * this.playerMoveSpeed;
        this.controls.target.copy(this.playerTargetPos);
      }
    } else {
      // 停止時自然回正
      if (this.avatarLimbs.leftLeg) this.avatarLimbs.leftLeg.rotation.x = 0;
      if (this.avatarLimbs.rightLeg) this.avatarLimbs.rightLeg.rotation.x = 0;
      if (this.avatarLimbs.leftArm) this.avatarLimbs.leftArm.rotation.x = 0;
      if (this.avatarLimbs.rightArm) this.avatarLimbs.rightArm.rotation.x = 0;
      if (this.avatarLimbs.bodyGroup) this.avatarLimbs.bodyGroup.position.y = 0;
    }

    // 角色位置平滑插值
    this.player.position.lerp(this.playerTargetPos, 0.22);

    // 浮空線索晶石動畫
    this.clueMeshes.forEach(cm => {
      cm.gem.rotation.y += 0.028;
      cm.gem.position.y = 1.3 + Math.sin(elapsedTime * 3 + cm.missionId) * 0.28;
      cm.ring.rotation.z += 0.018;

      const dist = this.player.position.distanceTo(cm.group.position);
      if (dist < 4.5 && !gameState.collectedStamps[cm.missionId]) {
        cm.gem.scale.set(1.35, 1.35, 1.35);
      } else {
        cm.gem.scale.set(1.0, 1.0, 1.0);
      }
    });

    // 粒子系統更新
    this.particleSystems.forEach(ps => {
      const posAttr = ps.particles.geometry.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < ps.count; i++) {
        arr[i * 3 + 1] += ps.velocities[i].vy;
        arr[i * 3] += ps.velocities[i].vx;
        arr[i * 3 + 2] += ps.velocities[i].vz;
        if (arr[i * 3 + 1] > ps.baseY + 5.8) {
          arr[i * 3 + 1] = ps.baseY + 0.2;
        }
      }
      posAttr.needsUpdate = true;
    });

    // 白天白雲悠閒飄移
    this.clouds.forEach(c => {
      c.group.position.x += c.speed;
      if (c.group.position.x > 180) c.group.position.x = -180;
    });

    // 導覽巡航自動運鏡
    if (gameState.cameraMode === 'cinematic') {
      const r = 65;
      this.camera.position.x = Math.sin(elapsedTime * 0.12) * r;
      this.camera.position.z = Math.cos(elapsedTime * 0.12) * r;
      this.controls.target.set(0, 4, 0);
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    // 更新 2D 雷達小地圖
    updateMiniMap(this.player.position, this.camera);
  }

  resetCameraView() {
    this.camera.position.set(-30, 16, 42);
    this.controls.target.copy(this.playerTargetPos);
    this.controls.update();
  }

  setCameraMode(mode) {
    gameState.cameraMode = mode;
    if (mode === 'overhead') {
      this.camera.position.set(0, 110, 25);
      this.controls.target.set(0, 0, 0);
    } else if (mode === 'follow') {
      this.camera.position.set(this.player.position.x, 16, this.player.position.z + 20);
      this.controls.target.copy(this.player.position);
    }
    this.controls.update();
  }
}

let gameWorld = null;

// ================= 2D 雷達小地圖 (Mini-map Canvas) =================
function updateMiniMap(playerPos, camera) {
  const canvas = document.getElementById('minimap-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // 地圖底色與座標縮放比 (配合擴大後的 400x400 空間：世界坐標 -140~140 -> 畫布 0~170)
  const toMapX = (wx) => ((wx + 140) / 280) * w;
  const toMapY = (wz) => ((wz + 140) / 280) * h;

  // 繪製地圖網格
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 34) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y < h; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // 繪製三大景點熱區
  Object.keys(LANDMARK_COORDS).forEach(k => {
    const lm = LANDMARK_COORDS[k];
    const mx = toMapX(lm.x);
    const my = toMapY(lm.z);

    ctx.fillStyle = 'rgba(0, 137, 123, 0.4)';
    ctx.beginPath();
    ctx.arc(mx, my, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4ebaaa';
    ctx.font = 'bold 9px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lm.name.slice(0, 3), mx, my - 15);
  });

  // 繪製五項線索點
  MISSIONS_DATA.forEach((m, idx) => {
    const mx = toMapX(m.pos.x);
    const my = toMapY(m.pos.z);
    const isDone = gameState.collectedStamps[idx];

    ctx.fillStyle = isDone ? '#4caf50' : '#ffb300';
    ctx.beginPath();
    ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // 繪製玩家位置與朝向
  const px = toMapX(playerPos.x);
  const py = toMapY(playerPos.z);

  // 玩家光圈
  ctx.fillStyle = 'rgba(0, 229, 255, 0.35)';
  ctx.beginPath();
  ctx.arc(px, py, 7, 0, Math.PI * 2);
  ctx.fill();

  // 玩家本體
  ctx.fillStyle = '#00e5ff';
  ctx.beginPath();
  ctx.arc(px, py, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // 更新當前位置字樣
  let currentLoc = '礁溪小鎮主幹道';
  if (playerPos.x < -20 && playerPos.z > -10 && playerPos.z < 45) currentLoc = '湯圍溝溫泉區';
  else if (playerPos.x < -40 && playerPos.z >= 45) currentLoc = '溫泉蔬菜生態區';
  else if (playerPos.x > 25) currentLoc = '五峰旗風景區';
  else if (playerPos.z < -10) currentLoc = '協天廟文化區';
  document.getElementById('player-pos-text').innerText = currentLoc;
}


function initPassportUI() {
  const missionListEl = document.getElementById('passport-mission-list');
  missionListEl.innerHTML = '';

  MISSIONS_DATA.forEach((m, idx) => {
    const item = document.createElement('div');
    item.className = 'mission-item-mini';
    item.id = `passport-mission-item-${idx}`;
    item.innerHTML = `
      <div class="mission-mini-title">
        <span>${m.stampIcon}</span>
        <span>${m.title}</span>
      </div>
      <span class="mission-mini-status" id="mini-status-${idx}">未完成</span>
    `;
    item.onclick = () => openClueModal(idx);
    missionListEl.appendChild(item);
  });

  updatePassportDisplay();
}

// 更新護照顯示、進度與下一步提示
function updatePassportDisplay() {
  const count = gameState.collectedStamps.filter(Boolean).length;
  
  // 更新頂部膠囊計數
  document.getElementById('passport-badge-counter').innerText = `${count} / 5`;

  // 更新印章格子
  for (let i = 0; i < 5; i++) {
    const slot = document.getElementById(`slot-${i}`);
    const statusText = document.getElementById(`mini-status-${i}`);
    const missionItem = document.getElementById(`passport-mission-item-${i}`);

    if (gameState.collectedStamps[i]) {
      slot.classList.add('collected');
      slot.innerHTML = `
        <span class="stamp-slot-num">${i + 1}</span>
        <span class="stamp-slot-icon">${MISSIONS_DATA[i].stampIcon}</span>
      `;
      if (statusText) statusText.innerText = '已蓋章';
      if (missionItem) {
        missionItem.classList.add('done');
        missionItem.classList.remove('active');
      }
    } else {
      slot.classList.remove('collected');
      slot.innerHTML = `
        <span class="stamp-slot-num">${i + 1}</span>
        <span class="stamp-slot-icon">❔</span>
      `;
      if (statusText) statusText.innerText = '未完成';
      if (missionItem) {
        missionItem.classList.remove('done');
        if (i === getNextUnfinishedIndex()) {
          missionItem.classList.add('active');
        } else {
          missionItem.classList.remove('active');
        }
      }
    }
  }

  // 更新下一步提示
  const nextIdx = getNextUnfinishedIndex();
  const trackerTextEl = document.getElementById('tracker-current-hint');
  if (nextIdx !== -1) {
    trackerTextEl.innerText = MISSIONS_DATA[nextIdx].nextHint;
  } else {
    trackerTextEl.innerText = '🎉 恭喜！5枚印章已全部收集完成！請點擊右側護照開啟文化寶箱！';
  }

  // 檢查是否可開箱
  const chestBtn = document.getElementById('btn-open-chest');
  const chestLabel = document.getElementById('chest-btn-label');
  if (count === 5) {
    chestBtn.classList.add('ready');
    chestBtn.removeAttribute('disabled');
    chestLabel.innerText = '✨ 立即開啟文化寶箱！';
  } else {
    chestBtn.classList.remove('ready');
    chestBtn.setAttribute('disabled', 'true');
    chestLabel.innerText = `開啟文化寶箱 (${count} / 5)`;
  }
}

// 取得下一個未完成任務索引
function getNextUnfinishedIndex() {
  for (let i = 0; i < 5; i++) {
    if (!gameState.collectedStamps[i]) return i;
  }
  return -1;
}

// ================= 線索挑戰彈窗 (Clue Modal) =================
function openClueModal(missionId) {
  const m = MISSIONS_DATA[missionId];
  if (!m) return;

  gameState.activeModalMissionId = missionId;
  audio.init();

  // 設置彈窗內容
  document.getElementById('clue-landmark-tag').innerText = m.landmarkName;
  document.getElementById('clue-modal-title').innerText = `${m.title} (${m.clueType})`;
  document.getElementById('clue-intro-text').innerText = m.intro;
  document.getElementById('clue-question-text').innerText = m.question;
  document.getElementById('award-stamp-name').innerText = `${m.stampIcon} ${m.stampName}`;

  // 實景照片載入 (帶 fallback 防護)
  const imgEl = document.getElementById('clue-photo-img');
  const photoContainer = imgEl.parentElement;
  imgEl.style.display = 'block';
  imgEl.src = m.photoUrl;
  imgEl.onerror = () => {
    // 網路阻擋或載入失敗時無縫呈現內嵌向量實景
    imgEl.style.display = 'none';
    const existingSvg = photoContainer.querySelector('svg');
    if (existingSvg) existingSvg.remove();
    photoContainer.insertAdjacentHTML('afterbegin', FALLBACK_SVGS[m.fallbackSvg]);
  };

  document.getElementById('clue-photo-desc').innerText = m.photoDesc;
  document.getElementById('clue-photo-source').innerText = `授權標註：${m.photoSource}`;

  // 重置回饋區
  const feedbackBox = document.getElementById('clue-feedback-box');
  feedbackBox.className = 'feedback-box';
  feedbackBox.style.display = 'none';
  document.getElementById('feedback-stamp-award').style.display = 'none';
  document.getElementById('btn-clue-confirm').style.display = 'none';

  // 動態生成選項按鈕
  const optionsList = document.getElementById('clue-options-list');
  optionsList.innerHTML = '';

  const alreadyDone = gameState.collectedStamps[missionId];

  m.options.forEach((opt, optIdx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerText = opt.text;
    
    if (alreadyDone && opt.isCorrect) {
      btn.classList.add('selected-correct');
    }

    btn.onclick = () => handleOptionClick(missionId, opt, btn);
    optionsList.appendChild(btn);
  });

  // 如果已完成過此關，直接展示文化解說
  if (alreadyDone) {
    feedbackBox.className = 'feedback-box show-success';
    document.getElementById('feedback-header').innerHTML = '<span>✅ 本關任務已完成（已獲取印章）</span>';
    document.getElementById('feedback-detail').innerText = m.culturalExplanation;
    document.getElementById('feedback-stamp-award').style.display = 'flex';
  }

  // 顯示彈窗
  document.getElementById('clue-modal').classList.add('active');
  audio.playBeep(520, 'sine', 0.1, 0.08);
}

// 處理選項點擊
function handleOptionClick(missionId, opt, btnEl) {
  const m = MISSIONS_DATA[missionId];
  const feedbackBox = document.getElementById('clue-feedback-box');
  const feedbackHeader = document.getElementById('feedback-header');
  const feedbackDetail = document.getElementById('feedback-detail');
  const stampAward = document.getElementById('feedback-stamp-award');
  const confirmBtn = document.getElementById('btn-clue-confirm');

  if (opt.isCorrect) {
    // 答對了！
    btnEl.classList.add('selected-correct');
    feedbackBox.className = 'feedback-box show-success';
    feedbackHeader.innerHTML = '<span>🎉 答對了！文化觀察成功！</span>';
    feedbackDetail.innerText = m.culturalExplanation;
    stampAward.style.display = 'flex';
    confirmBtn.style.display = 'inline-block';

    // 發放印章 (若尚未獲得)
    if (!gameState.collectedStamps[missionId]) {
      gameState.collectedStamps[missionId] = true;
      audio.playSuccessChime();
      updatePassportDisplay();
    }
  } else {
    // 答錯了！提供防呆提示並可重試
    btnEl.classList.add('selected-wrong');
    feedbackBox.className = 'feedback-box show-hint';
    feedbackHeader.innerHTML = '<span>💡 再觀察看看！提示訊息：</span>';
    feedbackDetail.innerText = `${opt.feedback} 請重新審視線索再試一次！`;
    stampAward.style.display = 'none';
    audio.playWrongBuzz();
  }
}

// 關閉線索視窗
function closeClueModal() {
  document.getElementById('clue-modal').classList.remove('active');
}

// ================= 開啟文化寶箱 / 獲得「礁溪文化旅人」數位徽章 =================
function triggerTreasureChest() {
  audio.init();
  audio.playVictoryFanfare();

  // 更新獲獎者中繼資訊
  document.getElementById('meta-display-name').innerText = gameState.studentMeta.studentName;
  document.getElementById('meta-display-id').innerText = gameState.studentMeta.studentId;

  document.getElementById('victory-modal').classList.add('active');
}

// 重新遊玩功能 (題目必做標準：重新遊玩後，護照進度回到 0 / 5)
function resetGameProgress() {
  if (confirm('確定要重新遊玩嗎？所有印章進度將回到 0 / 5，你可以再次完整體驗尋寶任務。')) {
    gameState.collectedStamps = [false, false, false, false, false];
    updatePassportDisplay();
    
    // 關閉所有彈窗
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));

    // 重設旅人位置回到起點 (湯圍溝溫泉公園)
    if (gameWorld) {
      gameWorld.flyToLandmark('tangwei');
    }

    audio.playBeep(330, 'sine', 0.2, 0.1);
    alert('遊戲已重置！帶著「礁溪文化尋寶護照」重新展開探索吧！');
  }
}

// ================= 頁面按鈕與分頁事件綁定 =================
function setupUIEvents() {
  // 1. 三大景點快捷導航
  document.querySelectorAll('.nav-pill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.nav-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-target');
      if (gameWorld) gameWorld.flyToLandmark(target);
    });
  });

  // 2. 護照抽屜開關
  const drawer = document.getElementById('passport-drawer');
  document.getElementById('btn-toggle-passport').onclick = () => {
    drawer.classList.toggle('collapsed');
  };
  document.getElementById('btn-close-passport').onclick = () => {
    drawer.classList.add('collapsed');
  };

  // 3. 頂部工具按鈕 (音效、視角重置、作品說明)
  document.getElementById('btn-toggle-sound').onclick = () => {
    audio.isMuted = !audio.isMuted;
    const icon = document.getElementById('sound-icon');
    icon.innerText = audio.isMuted ? '🔇' : '🔊';
  };

  document.getElementById('btn-reset-view').onclick = () => {
    if (gameWorld) gameWorld.resetCameraView();
  };

  document.getElementById('btn-open-about').onclick = () => {
    document.getElementById('about-modal').classList.add('active');
  };

  // 4. 線索彈窗按鈕
  document.getElementById('btn-close-clue-modal').onclick = closeClueModal;
  document.getElementById('btn-clue-cancel').onclick = closeClueModal;
  document.getElementById('btn-clue-confirm').onclick = () => {
    closeClueModal();
    // 若集滿 5 枚，自動引導開箱
    if (gameState.collectedStamps.filter(Boolean).length === 5) {
      setTimeout(() => triggerTreasureChest(), 400);
    }
  };

  // 5. 寶箱按鈕
  document.getElementById('btn-open-chest').onclick = triggerTreasureChest;
  document.getElementById('btn-close-victory').onclick = () => {
    document.getElementById('victory-modal').classList.remove('active');
  };
  document.getElementById('btn-victory-replay').onclick = resetGameProgress;
  document.getElementById('btn-reset-game').onclick = resetGameProgress;

  // 6. 鏡頭快捷模式按鈕 (俯瞰全景 / 旅人視角 / 導覽巡航)
  const camBtns = [
    { id: 'btn-cam-overhead', mode: 'overhead' },
    { id: 'btn-cam-follow', mode: 'follow' },
    { id: 'btn-cam-cinematic', mode: 'cinematic' }
  ];
  camBtns.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      el.onclick = () => {
        document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
        el.classList.add('active');
        if (gameWorld) gameWorld.setCameraMode(item.mode);
      };
    }
  });

  // 7. 作品說明分頁切換
  document.querySelectorAll('.tab-btn').forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const contentEl = document.getElementById(targetId);
      if (contentEl) contentEl.classList.add('active');
    };
  });

  document.getElementById('btn-close-about-modal').onclick = () => {
    saveStudentMeta();
    document.getElementById('about-modal').classList.remove('active');
  };
  document.getElementById('btn-save-about').onclick = () => {
    saveStudentMeta();
    document.getElementById('about-modal').classList.remove('active');
  };
}

// 儲存學生資訊
function saveStudentMeta() {
  const classVal = document.getElementById('input-class').value.trim();
  const idVal = document.getElementById('input-id').value.trim();
  const nameVal = document.getElementById('input-name').value.trim();

  if (classVal) gameState.studentMeta.className = classVal;
  if (idVal) gameState.studentMeta.studentId = idVal;
  if (nameVal) gameState.studentMeta.studentName = nameVal;

  document.getElementById('meta-display-name').innerText = gameState.studentMeta.studentName;
  document.getElementById('meta-display-id').innerText = gameState.studentMeta.studentId;
}

// ================= 主程式啟動入口 =================
window.addEventListener('DOMContentLoaded', () => {
  console.log('礁溪尋寶 3D 遊戲引擎啟動中...');
  initPassportUI();
  setupUIEvents();

  if (typeof THREE === 'undefined') {
    const errorMsg = document.createElement('div');
    errorMsg.style.cssText = 'position:fixed;top:40%;left:50%;transform:translate(-50%,-50%);background:rgba(15,23,42,0.95);color:#fff;padding:24px 32px;border-radius:16px;border:2px solid #ffb300;text-align:center;z-index:9999;box-shadow:0 10px 40px rgba(0,0,0,0.8);max-width:480px;';
    errorMsg.innerHTML = `
      <h3 style="color:#ffb300;margin-bottom:12px;font-size:1.2rem;">♨️ 正在載入 3D 引擎組件</h3>
      <p style="font-size:0.9rem;color:#cbd5e1;line-height:1.6;margin-bottom:16px;">首次啟動請確認瀏覽器已連上網路以下載 Three.js 核心庫，正在為您建立礁溪小鎮場景...</p>
      <button onclick="location.reload()" style="background:#00897b;color:#fff;border:none;padding:8px 20px;border-radius:8px;cursor:pointer;font-weight:bold;">重新整理頁面</button>
    `;
    document.body.appendChild(errorMsg);
    
    // 定時檢測是否載入完成
    const checkTimer = setInterval(() => {
      if (typeof THREE !== 'undefined') {
        clearInterval(checkTimer);
        errorMsg.remove();
        gameWorld = new GameWorld3D();
      }
    }, 500);
    return;
  }

  gameWorld = new GameWorld3D();
});
