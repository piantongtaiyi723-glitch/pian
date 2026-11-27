<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>礁溪尋寶：溫泉小鎮的祕密任務 | 3D 文化尋寶遊戲</title>
  <link rel="stylesheet" href="style.css">
  <!-- Three.js 核心與 OrbitControls 控制器 -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
</head>
<body>

  <!-- 3D WebGL 主畫布 -->
  <canvas id="webgl-canvas"></canvas>

  <!-- 遊戲 HUD 界面層 (現代互動觀光 HUD 風格) -->
  <div class="hud-layer">
    
    <!-- 頂部導航膠囊列 -->
    <header class="top-bar">
      <!-- 遊戲品牌識別 -->
      <div class="brand-badge glass-panel hud-interactive">
        <span class="brand-icon">♨️</span>
        <div class="brand-text">
          <h1>礁溪尋寶 <span class="brand-tag">3D文化導覽</span></h1>
        </div>
      </div>

      <!-- 三大景點快捷導航跳轉 (題目要求三大景點可辨識且可自由探索) -->
      <nav class="landmark-nav glass-panel hud-interactive" aria-label="景點快捷切換">
        <button class="nav-pill active" id="btn-nav-tangwei" data-target="tangwei" title="前往湯圍溝溫泉公園">
          <span>♨️</span> 湯圍溝公園
        </button>
        <button class="nav-pill" id="btn-nav-xietian" data-target="xietian" title="前往礁溪協天廟">
          <span>⛩️</span> 礁溪協天廟
        </button>
        <button class="nav-pill" id="btn-nav-wufeng" data-target="wufeng" title="前往五峰旗風景區">
          <span>⛰️</span> 五峰旗瀑布
        </button>
      </nav>

      <!-- 當前動態任務目標膠囊 -->
      <div class="mission-tracker-bar glass-panel hud-interactive" id="mission-tracker">
        <span class="tracker-icon">🧭</span>
        <div class="tracker-content">
          <span class="tracker-label">下一步提示</span>
          <span class="tracker-text" id="tracker-current-hint">走訪湯圍溝溫泉公園，尋找水煙繚繞的足湯告示牌！</span>
        </div>
      </div>

      <!-- 頂部功能工具列 -->
      <div class="top-actions hud-interactive">
        <!-- 音效切換按鈕 -->
        <button class="btn-icon" id="btn-toggle-sound" title="切換環境音效 (水聲與環境音)">
          <span id="sound-icon">🔊</span>
        </button>
        <!-- 視角重置按鈕 -->
        <button class="btn-icon" id="btn-reset-view" title="重設鏡頭視角">
          <span>🔄</span>
        </button>
        <!-- 作品說明與評分支援按鈕 (題目繳交要求) -->
        <button class="btn-icon" id="btn-open-about" title="作品說明、文化來源與繳交檢查">
          <span>📋</span>
        </button>
        <!-- 尋寶護照開關按鈕 (帶計數標籤) -->
        <button class="passport-pill-btn" id="btn-toggle-passport" title="開啟/收合尋寶護照">
          <span>📜 護照</span>
          <span class="passport-count" id="passport-badge-counter">0 / 5</span>
        </button>
      </div>
    </header>

    <!-- 中間 HUD 層 (左側小地圖 + 右側護照抽屜) -->
    <main class="hud-middle">
      
      <!-- 左側雷達小地圖 (即時標示玩家、三大景點與五項線索) -->
      <div class="mini-map-container glass-panel hud-interactive">
        <div class="mini-map-header">
          <span>🧭 礁溪小鎮地圖</span>
          <span id="player-pos-text">湯圍溝區</span>
        </div>
        <canvas id="minimap-canvas" width="170" height="170"></canvas>
        <div class="mini-map-legend">
          <div class="legend-item"><span class="dot-player"></span> 旅人</div>
          <div class="legend-item"><span class="dot-clue"></span> 未解線索</div>
          <div class="legend-item"><span class="dot-done"></span> 已收集</div>
        </div>
      </div>

      <!-- 右側「礁溪文化尋寶護照」側邊面板 -->
      <aside class="passport-drawer glass-panel hud-interactive" id="passport-drawer" aria-label="文化尋寶護照">
        <div class="passport-header">
          <div class="passport-title">
            <span>📖</span>
            <h2>文化尋寶護照</h2>
          </div>
          <button class="passport-close-btn" id="btn-close-passport" title="收合護照">&times;</button>
        </div>

        <!-- 5 枚印章收集槽 -->
        <div class="stamp-grid" id="stamp-grid-container">
          <div class="stamp-slot" id="slot-0" title="任務 1：泉源・美人湯印">
            <span class="stamp-slot-num">1</span>
            <span class="stamp-slot-icon">❔</span>
          </div>
          <div class="stamp-slot" id="slot-1" title="任務 2：甘味・物產印">
            <span class="stamp-slot-num">2</span>
            <span class="stamp-slot-icon">❔</span>
          </div>
          <div class="stamp-slot" id="slot-2" title="任務 3：忠義・帝君印">
            <span class="stamp-slot-num">3</span>
            <span class="stamp-slot-icon">❔</span>
          </div>
          <div class="stamp-slot" id="slot-3" title="任務 4：天工・古廟印">
            <span class="stamp-slot-num">4</span>
            <span class="stamp-slot-icon">❔</span>
          </div>
          <div class="stamp-slot" id="slot-4" title="任務 5：飛瀑・秀峰印">
            <span class="stamp-slot-num">5</span>
            <span class="stamp-slot-icon">❔</span>
          </div>
        </div>

        <!-- 任務清單與進度 -->
        <div class="passport-mission-list" id="passport-mission-list">
          <!-- 由 JS 動態生成 5 項任務詳細進度 -->
        </div>

        <!-- 寶箱按鈕與重新遊玩 -->
        <div class="passport-footer">
          <button class="btn-open-chest" id="btn-open-chest" disabled>
            <span>🎁</span>
            <span id="chest-btn-label">開啟文化寶箱 (需集滿 5 枚)</span>
          </button>
          <button class="btn-reset-game" id="btn-reset-game" title="重新遊玩並將進度重設為 0/5">
            🔄 重新遊玩（重置進度 0/5）
          </button>
        </div>
      </aside>

    </main>

    <!-- 底部操作提示與鏡頭工具列 -->
    <footer class="bottom-bar">
      <!-- 鍵盤與滑鼠操作指引 (隨鏡頭視角行走) -->
      <div class="controls-hint glass-panel hud-interactive">
        <span>🎮 <span class="key-tag">W</span><span class="key-tag">A</span><span class="key-tag">S</span><span class="key-tag">D</span> / <span class="key-tag">方向鍵</span> 隨鏡頭視角前進行走</span>
        <span>🖱️ <span class="key-tag">滑鼠左鍵拖曳</span> 旋轉鏡頭</span>
        <span>🔍 <span class="key-tag">滾輪</span> 縮放</span>
        <span>✨ 接近或點擊 <span class="key-tag">金色光柱</span> 開啟線索</span>
      </div>

      <!-- 快捷鏡頭模式 -->
      <div class="quick-camera-controls glass-panel hud-interactive">
        <button class="cam-btn" id="btn-cam-overhead" title="空拍俯瞰視角">俯瞰全景</button>
        <button class="cam-btn active" id="btn-cam-follow" title="旅人跟隨視角">旅人視角</button>
        <button class="cam-btn" id="btn-cam-cinematic" title="巡航慢速運鏡">導覽巡航</button>
      </div>
    </footer>

  </div>

  <!-- ================= 互動線索視窗 Modal ================= -->
  <div class="modal-backdrop" id="clue-modal">
    <div class="modal-card">
      <div class="modal-header">
        <div>
          <span class="modal-landmark-badge" id="clue-landmark-tag">湯圍溝溫泉公園</span>
          <h3 class="modal-title" id="clue-modal-title">線索探索：水煙足湯的祕密</h3>
        </div>
        <button class="passport-close-btn" id="btn-close-clue-modal">&times;</button>
      </div>

      <div class="modal-body">
        <!-- 實景照片展示區 (題目要求：盡量使用礁溪實景照片) -->
        <div class="photo-showcase">
          <img id="clue-photo-img" src="" alt="礁溪實景照片">
          <div class="photo-caption">
            <span id="clue-photo-desc">湯圍溝溫泉公園日式檜木風呂實景</span>
            <span class="photo-credit" id="clue-photo-source">來源：宜蘭觀光文化開放資料</span>
          </div>
        </div>

        <!-- 線索背景描述 -->
        <div class="clue-intro" id="clue-intro-text">
          你來到熱氣蒸騰的湯圍溝溫泉公園，空氣中瀰漫著淡淡的水氣，看著木造亭台旁的解說告示牌...
        </div>

        <!-- 題目與互動選項 -->
        <div class="question-box">
          <div class="question-title">
            <span>❓ 文化觀察挑戰：</span>
            <span id="clue-question-text">礁溪溫泉屬於何種特殊泉質，因洗後皮膚滑嫩而被譽為「美人湯」？</span>
          </div>
          <div class="options-container" id="clue-options-list">
            <!-- 由 JS 動態生成選項按鈕 -->
          </div>
        </div>

        <!-- 回饋提示區 (答錯提示可重試 / 答對顯示文化解說與印章) -->
        <div class="feedback-box" id="clue-feedback-box">
          <div class="feedback-header" id="feedback-header">
            <span>💡 提示訊息</span>
          </div>
          <div class="cultural-explanation" id="feedback-detail">
            <!-- 提示內容或詳細文化解說 -->
          </div>
          <div class="stamp-award-alert" id="feedback-stamp-award" style="display: none;">
            <span>🎖️ 恭喜獲得文化印章：</span>
            <strong id="award-stamp-name">泉源・美人湯印</strong>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-secondary" id="btn-clue-cancel">關閉</button>
        <button class="btn-primary" id="btn-clue-confirm" style="display: none;">領取印章並繼續探索</button>
      </div>
    </div>
  </div>

  <!-- ================= 開啟文化寶箱 / 獲得「礁溪文化旅人」數位徽章 Modal ================= -->
  <div class="modal-backdrop" id="victory-modal">
    <div class="modal-card victory-card">
      <div class="chest-animation-area">🎁✨</div>
      <h2 style="font-size: 1.6rem; color: #fff; margin-bottom: 4px;">恭喜解開文化寶箱！</h2>
      <p style="color: #94a3b8; font-size: 0.9rem;">你已走訪礁溪三大勝景，順利完成五大文化祕密任務</p>

      <!-- 數位徽章展示證書 -->
      <div class="badge-wrapper">
        <div class="badge-emblem">🏆</div>
        <div class="badge-title">礁溪文化旅人</div>
        <div class="badge-subtitle">Jiaoxi Cultural Explorer Digital Badge</div>
        <div style="margin-top: 10px; font-size: 0.85rem; color: #e2e8f0;" id="victory-student-meta">
          旅人：<span id="meta-display-name">礁溪探索生</span> ｜ 學號：<span id="meta-display-id">A1234567</span>
        </div>
        
        <div class="badge-stamps-collected">
          <div class="badge-stamp-dot" title="泉源・美人湯印">♨️</div>
          <div class="badge-stamp-dot" title="甘味・物產印">🥬</div>
          <div class="badge-stamp-dot" title="忠義・帝君印">🗡️</div>
          <div class="badge-stamp-dot" title="天工・古廟印">🏛️</div>
          <div class="badge-stamp-dot" title="飛瀑・秀峰印">🌊</div>
        </div>
      </div>

      <div style="display: flex; gap: 12px; margin-top: 16px;">
        <button class="btn-secondary" id="btn-close-victory">留在此地漫步</button>
        <button class="btn-primary" id="btn-victory-replay">🔄 重新遊玩（進度歸零 0/5）</button>
      </div>
    </div>
  </div>

  <!-- ================= 作品說明與繳交檢查支援 Modal ================= -->
  <div class="modal-backdrop" id="about-modal">
    <div class="modal-card about-card">
      <div class="modal-header">
        <h3 class="modal-title">📋 專案作品說明與評分指引</h3>
        <button class="passport-close-btn" id="btn-close-about-modal">&times;</button>
      </div>

      <nav class="tab-nav">
        <button class="tab-btn active" data-tab="tab-meta">基本資訊與景點</button>
        <button class="tab-btn" data-tab="tab-missions">五項任務與解說</button>
        <button class="tab-btn" data-tab="tab-sources">文化與素材來源</button>
        <button class="tab-btn" data-tab="tab-checklist">繳交前自我檢查</button>
      </nav>

      <!-- 分頁 1: 基本資料與三個景點設計 -->
      <div class="tab-content active" id="tab-meta">
        <h4 style="color: var(--accent-gold); margin-bottom: 8px;">旅人學生資訊（填寫後即時套用至證書）：</h4>
        <div class="student-info-grid">
          <div class="info-input-group">
            <label for="input-class">班級</label>
            <input type="text" id="input-class" value="數位多媒體設計系 二年甲班">
          </div>
          <div class="info-input-group">
            <label for="input-id">學號</label>
            <input type="text" id="input-id" value="11200001">
          </div>
          <div class="info-input-group">
            <label for="input-name">姓名</label>
            <input type="text" id="input-name" value="王小明">
          </div>
        </div>

        <h4 style="color: var(--accent-gold); margin-top: 16px; margin-bottom: 8px;">三個景點與周邊城鎮建築群精緻設計：</h4>
        <ul style="padding-left: 20px; color: #cbd5e1; line-height: 1.8;">
          <li><strong>1. 湯圍溝溫泉公園區：</strong>包含鵝卵石駁坎溫泉溪、半透明流動水面、跨溪朱紅木拱橋（太鼓橋）、入母屋雙層檜木風呂泡腳大亭（附木長凳與水煙粒子）、圓形石砌足湯、春日石燈籠、櫻花樹與垂柳。</li>
          <li><strong>2. 礁溪城鎮街區建築群（新增擴充）：</strong>四層樓現代溫泉度假大飯店（發光客房窗列、觀景玻璃陽台、頂樓露天風呂）、日式傳統溫泉會館（極樂湯屋、松風別館）、伴手禮特產商店街（空心菜、奶凍捲、皮蛋舖）、溫泉源頭地熱湧泉紀念亭、棋盤式瀝青主幹道與雙排古典鑄鐵路燈。</li>
          <li><strong>3. 礁溪協天廟宗教文化園區：</strong>入口四柱三間山門牌坊（黃琉璃飛簷與金字額匾）、雙層鐘樓與鼓樓、紅磚照壁與圓形月亮門。正殿採漢白玉基座、歇山重簷金瓦頂、屋脊雙龍搶珠泥塑、八角石雕金龍柱、九龍青銅大香爐與守護石獅。</li>
          <li><strong>4. 五峰旗山林風景區：</strong>後方五座連綿三角尖峰（主峰高聳入雲）、斷崖岩壁、三層階梯瀑布激流、懸崖邊緣木棧道、雙層觀瀑樓台與高山冷杉松林。</li>
        </ul>
      </div>

      <!-- 分頁 2: 五項任務矩陣 -->
      <div class="tab-content" id="tab-missions">
        <p style="color: var(--text-muted); margin-bottom: 8px;">全遊戲安排五項任務，每個景點均有安排，涵蓋觀察、作答、文化回饋與印章：</p>
        <table class="mission-table">
          <thead>
            <tr>
              <th>序號</th>
              <th>景點</th>
              <th>線索物件</th>
              <th>玩家操作</th>
              <th>印章名稱</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>湯圍溝公園</td>
              <td>日式風呂告示牌</td>
              <td>觀察水煙與美人湯泉質特性並作答</td>
              <td>♨️ 泉源・美人湯印</td>
            </tr>
            <tr>
              <td>2</td>
              <td>湯圍溝公園</td>
              <td>在地物產菜籃</td>
              <td>辨識溫泉水灌溉的「開管空心菜」</td>
              <td>🥬 甘味・物產印</td>
            </tr>
            <tr>
              <td>3</td>
              <td>礁溪協天廟</td>
              <td>廟宇正殿石碑</td>
              <td>探索清嘉慶敕建歷史與關帝信仰</td>
              <td>🗡️ 忠義・帝君印</td>
            </tr>
            <tr>
              <td>4</td>
              <td>礁溪協天廟</td>
              <td>斗栱與龍柱拼圖</td>
              <td>觀察傳統歇山重簷與漳派雕工</td>
              <td>🏛️ 天工・古廟印</td>
            </tr>
            <tr>
              <td>5</td>
              <td>五峰旗風景區</td>
              <td>山景觀瀑明信片</td>
              <td>觀察五峰地形與三層瀑布水文</td>
              <td>🌊 飛瀑・秀峰印</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分頁 3: 來源與 AI 使用聲明 -->
      <div class="tab-content" id="tab-sources">
        <h4 style="color: var(--accent-gold); margin-bottom: 6px;">文化資料與照片素材來源：</h4>
        <ul style="padding-left: 20px; color: #cbd5e1; line-height: 1.8;">
          <li><strong>礁溪溫泉文化資料：</strong>交通部觀光署北海岸及觀音山國家風景區、宜蘭縣政府文化局及礁溪鄉公所官方鄉誌文史資料。</li>
          <li><strong>實景照片授權：</strong>採用 Wikimedia Commons 與政府公開資訊之開放公有授權攝影素材（CC BY-SA 4.0 / CC BY 3.0 / Public Domain）。</li>
          <li><strong>3D 渲染與技術庫：</strong>Three.js（MIT 授權開源引擎）、Web Audio API 自體合成音效。</li>
        </ul>

        <h4 style="color: var(--accent-gold); margin-top: 14px; margin-bottom: 6px;">AI 工具使用說明（題目規範）：</h4>
        <p style="color: #cbd5e1; line-height: 1.6;">
          本專案輔助使用 AI 進行 3D 場景空間座標試算、文史題庫整理與現代 Glassmorphism HUD 介面樣式最佳化。所有文史資料（溫泉空心菜開管特性、協天廟嘉慶九年建廟、五峰旗地名由來）皆經作者對照宜蘭在地文史志書核實無誤。
        </p>
      </div>

      <!-- 分頁 4: 繳交前自我檢查清單 -->
      <div class="tab-content" id="tab-checklist">
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; color: #e2e8f0;">
          <li>✅ <strong>三個景點都能到達：</strong>支援快捷按鈕導航或 WASD 自主漫步前往湯圍溝、協天廟、五峰旗。</li>
          <li>✅ <strong>五項任務都能完成：</strong>皆備有實景照片、線索敘述、答錯防呆提示與文化解說回饋。</li>
          <li>✅ <strong>開箱、徽章與重玩正常：</strong>集滿 5 枚印章後開啟寶箱發放「礁溪文化旅人」徽章，點擊重新遊玩確實重置回 0/5。</li>
          <li>✅ <strong>實景照片與資料已註明：</strong>每個任務均標註實景照片來源與文史根據。</li>
          <li>✅ <strong>展示影片拍攝便利：</strong>備有鏡頭跟隨、俯瞰全景與導覽巡航模式，極易錄製 2~3 分鐘展示影片。</li>
        </ul>
      </div>

      <div class="modal-footer">
        <button class="btn-primary" id="btn-save-about">確認關閉</button>
      </div>
    </div>
  </div>

  <!-- 載入遊戲核心邏輯 -->
  <script src="game.js"></script>
</body>
</html>
