# Taiwan Mobility Atlas：工作Session交接筆記
（供跨裝置接續工作用。更新時間：2026-12-09，由Claude Chat雲端session更新）

## 這是什麼
台灣道路交通安全資料視覺化網站（非官方倡議專案），與「還路於民Vision Zero Taiwan × TCAN台灣氣候行動網絡」。
- **原始碼／資料**：GitHub `yunching0513/taiwan-mobility-atlas`（main 分支）
- **線上網站**：https://yunching0513.github.io/taiwan-mobility-atlas/
- 本機工作目錄：`/Users/yunching0513/Taitung_Mobility/taiwan-mobility-atlas`

## 資料口徑（最重要的觀念）
- 全站主數據＝ **A1（當場或24小時內死亡）**，十年（2016–2025）合計 **17,175人**。這是唯一逐案、含經緯度與運具的開放資料，所有地圖都靠它。
- 官方頭條用 **30日死亡**口徑（國際標準），同期約 **29,018（≈29,000）人**。差額約11,843＝車禍後24小時–30日間死亡者（歸A2）。A1÷30日 ≈ 0.59，內部一致。
- 首頁 §01有「為什麼是17,175」對照模組完整說明。資料來源：內政部警政署A1開放資料；30日數字roadsafety.tw／tadd.org.tw。

## 首頁（index.html）章節結構（目前01–16）
01十年總覽 · 02傷亡趨勢 · 03縣市深度地圖 · 04行政區面量圖 · 05縣市熱力圖 ·
**06全國事故點位與最危險路段**（點點圖＋最危險十路段合併，可切點位／熱力／兩者，按運具＋年份篩選；點事故點看細節彈窗；點排行列在上方地圖定位＋看街景）·
07年齡×事故態樣 · 08性別視角 · 09人行道健檢 · 10街道給了誰 · 11結構的代價 · 12國際比較 · 13全球四象限 · 14氣候證據 · 15雙齊零願景 · 16資料說明

**compound.html「轉型的複利」**（2026-12-09新增）：給地方政府與市民的倡議頁。每月N天綠色運輸日的情境模擬，參數與vision.html的CF模型相同；年份滑桿同步驅動四張街景（assets/compound/street-2026/2034/2042/2050.jpg，AI生成示意，由同一張底圖以nano-banana-2-edit改出，建築與視角不變）、月曆格、25年階梯、四張數字卡與街道斷面概念圖。首頁§15下方有入口卡片。

其他頁：city.html（22縣市互動頁）、moto.html（機車十年解析）、vision.html（雙齊零＋五大訴求）、climate.html、international.html、whitepaper.html、nearby.html、三張列印頁。

## 資料建置腳本（node執行，於工作目錄）
- `build_national_points.js` → `data/national_points.js`（13,708 個可定位 A1 點；含日期/時間/傷亡/地點；per-county bbox 過濾跑掉座標）
- `build_hotspots.js` → `data/hotspots_national.js`（全國最危險 top10 路段，按運具；已過濾地理編碼「中心點傾印」假熱點）
- `build_moto.js` → `data/moto.json` / `moto.js`

## 中文文案三規則（每批修訂都要套用，中英同步）
1. **中文標點一律全形**：，。、：；？！（）「」。例外不動：數字千分位（17,175）、小數（0.59）、年份（2016–2025）、網址、英文、程式碼。
2. **「死亡口徑／口徑」→「資料分類／分類」**（英文calibre→classification）。
3. **少用破折號「——」**，改用「：」。英文的em-dash保留。

## 目前進度：全站「論述」10批次逐段修訂
- **Batch 1首頁開場＋§01資料分類框架：✅ 已完成**（commit ac09085，三規則已套用）
- **Batch 2 §02–§06：✅ 主要完成**（2026-12-09）：⑱⑲㉑小修已入main；§02政策論述已依「溫和化原則」整段改寫定稿（中英同步）。其餘⑰–㉚如需再微調仍可提出。
- **全站三規則掃描：✅ 已完成**（2026-12-09，使用者決定一次掃全站）：全形標點約1,300處、散文式破折號→冒號/逗號約55處（章節標籤「01 —」與載入佔位符「— 事件明細」依設計保留）、「口徑」→「資料分類/分類」12處、中文與數字/英文間空格移除（含行內標籤<b>/<strong>旁的補掃）。保留空格的設計例外：章節標籤「01 — Decade Overview全國十年總覽」的英中標題之間、英文句子（Designed by吳昀慶）、中英並列品牌名。括號規則：內容含中文用全形（），純英數維持半形()。JS字串內文案依規則排除未動，後續批次處理各頁時再順手調整。
- **語氣原則（使用者2026-12-09決定，適用Batch 3–10）**：更溫和。定性詞改描述性（危險→高風險）、指責句改問題陳述（主詞轉向制度/政策工具）、段尾落在可行改善方向、不用反問句與驚嘆號，保留數據強度。
- **D項公民參與強化**：規格文件`ROADMAP_D_公民參與強化.md`已建立（D1互動元件、D1-2空間換算器、D2「你可以做的三件事」文案初稿、D3同感設計）。實作需在本機Claude Code派工（Codex/Antigravity分工見文件末節）。
- **Batch 3 §07–§11（年齡、性別、人行道、街道空間、結構）：✅ 已完成**（2026-12-09）：經檢視多數文案已屬描述性，僅改兩句。§07「解方不在…而在」→「解方不只在…更在」；§11「公共運輸愈不足」→「公共運輸市佔愈低」（對應圖表實際變項）。其餘維持原文。
- **Batch 4 §12–§16（國際、全球、氣候、雙齊零、資料說明、頁尾）：✅ 已完成**（2026-12-09）：僅改一句。§12「差異不在地理，而在基礎設施投資」→「差異不只在地理，更在基礎設施投資」（英文同步為owes more to infrastructure than to geography）。§13已有「恐怕」留餘地、§16資料說明為中性方法敘述，維持原文。首頁（index.html）論述修訂至此全數完成。
- Batch 5–7 moto.html（§01–04／§05–08／§09–11倡議＋方法）※ 批7價值論述最敏感
- Batch 8 vision.html雙齊零＋五大訴求
- Batch 9 whitepaper.html ＋ international.html
- Batch 10 climate.html ＋ city.html模板敘事 ＋ nearby ＋ 列印頁

## 如何接續（在手機Claude上）
把這份筆記貼給Claude，說「接續Taiwan Mobility Atlas的論述修訂，從Batch 2待辦或我指定的批次開始」。實際改檔仍需在有repo的環境（本機Claude Code）進行；手機上可先討論／確認要改的語意，再回到Claude Code執行、預覽、commit、push。

## 已決事項（2026-12-09）
1. 標點全形：一次掃全站 ✅ 已執行。
2. §02政策論述語氣：更溫和 ✅ 已改寫，原則沿用至後續批次。

## 下一步
- Batch 5–7（moto.html）：套用溫和化原則逐段修訂；批7價值論述最敏感，改寫前先列清單給使用者確認。注意moto.html有文案寫在JS字串內（如heroCap），標點與破折號尚未處理。
- Batch 9提醒：international.html第235行「差異不在地理、不在文化，而在基礎設施投資與制度選擇」與首頁§12同一論點，屆時比照處理。
- D項實作派工（回本機Claude Code）：D2行動區塊→Codex；D1-2換算器→Antigravity起稿＋Codex整合；驗收回Claude。

## 地圖金鑰（2026-12-09）
- **CARTO底圖**：自2026-09-25起圖磚必須帶`?key=`。四個地圖頁（index、city、international、sidewalk）改由`data/carto_key.js`的`cartoTiles(style)`產生圖磚網址。`window.CARTO_KEY`目前留空，自動退回OpenStreetMap標準圖磚；填入金鑰後即恢復CARTO樣式。金鑰到carto.com/basemaps/apikey申請，並在Basemaps dashboard限制host為yunching0513.github.io、visionzerotaiwan.github.io、localhost。
- **Google Maps金鑰**（`data/gmaps_key.js`）：要讓VZT網域可用，需在Google Cloud Console的Credentials把`https://visionzerotaiwan.github.io/*`加入Website restrictions。程式不需改。
- **同步VZT repo**：`Visionzerotaiwan/taiwan-mobility-atlas`與本repo已分岔（VZT另有合併紀錄），需以合併方式同步（GitHub「Sync fork」或另開session處理）。

## UI/UX修訂（2026-12-10）
全站11頁依ui-review的14項發現修訂，三種寬度（375/768/1440）重新渲染驗證：橫向溢出0、JS錯誤0、小於44px的點擊目標0、非列印頁小於11px的文字0（city.html剩16處由JS產生的熱力圖格內字）。
- **共用樣式層`assets/ui.css`**（各頁在`</head>`前載入，晚於頁內`<style>`）：文字安全色token（`--lime-ink`#687000、`--red-ink`#C73E2D、`--blue-ink`#2E6CB0、`--gold-ink`#8A6100，白底對比皆≥4.5:1）、44px點擊目標、語言切換（改為不隨捲動固定）、返回連結、標題`text-wrap: balance`、手機版連署列（貼底細條）、`.ico`線條圖示。
- **用色規則**：亮底上的品牌色「文字」一律用`-ink`色；`--lime`、`--red`等原色只用在色塊、邊框與黑底上的字。各頁`<style id="ink-on-light">`是依此規則產生的覆寫。
- **字級下限**：11px（英文小標）、12px（中文內文與註解）。新增樣式請勿低於此。
- **各頁`<style id="page-fixes">`**：該頁專屬的版面修正（city手機單欄與縣市選單、moto手機頁首、首頁手冊列、vision-zero螢幕閱讀版等）。
- **首頁第一屏**：合作單位區塊移到頁尾，手冊橫幅縮成一行。
- 語言切換全站改`<button>`加`aria-pressed`；emoji圖示改inline SVG；`sw.js`快取版本升至v5。
- 未處理：climate.html的大型裝飾章節數字（96px萊姆色）與分隔點「·」屬裝飾，未加深；SVG圖表內的文字大小未動；三個`print-*`頁未審。
