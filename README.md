# 旅する日本語｜旅行日語練習室

以繁體中文介面，透過聽力、口說、情境對話與個人復習，找回日本旅行時用得到的日文。純靜態網站，無帳號、無後端、無付費 API。

**正式網站：[開啟旅行日語練習室](https://hsinjuchung.github.io/tabisuru-nihongo/)**

原始碼：[hsinjuchung/tabisuru-nihongo](https://github.com/hsinjuchung/tabisuru-nihongo)。網站已啟用 GitHub Pages 與 HTTPS，可直接在手機或電腦瀏覽器開啟。

## 開啟網站

使用 Node.js 22 以上，在專案資料夾執行：

```powershell
node server.mjs
```

開啟 http://localhost:4173 。若該連接埠已被占用：

```powershell
$env:PORT='5190'
node server.mjs
```

也可執行 `啟動預覽.cmd`。不需要 npm install。請透過伺服器開啟，直接雙擊 index.html 不支援 ES 模組、fetch 與 Service Worker。

## 已實作

- 首頁旅行倒數、每日 5／10／15／30 分鐘或自由計畫、學習進度與上次位置續練。
- 12 種情境、60 組完整三輪會話；餐廳首組有一位／兩位、有預約／未預約的分支。
- 全站共用日文語音：播放／停止、單句／整段、重複兩次、0.75／1／1.15 倍速、自動下一句與角色聲音選擇。切換播放會取消上一段。
- 純聽力五步提示：重播、慢速、日文、假名、中文與解析。包含意思、適當回答、關鍵資訊、敬語及整段對話理解。
- 跟讀、最長 60 秒的本機錄音與回放、日語 SpeechRecognition、文字輸入及自行核對替代流程。
- 中翻日與回答變體核對；未收錄的自由回答不會自動判錯。Level 3 的自由回答延到結束後自評。
- 單字翻卡、中日配對、聽音辨詞、句子重組、填空、句型替換、相似句比較，共七種模式。
- 「日本人可能會這樣問你」專區，含參考回答與常見不同問法。
- 三級難度；Level 3 隱藏提示及過程解析，部分店員問句隨機換用同義問法。
- 「今天在日本」六站隨機聽力／回應挑戰，可選答或口說／輸入；結束後提供雙方紀錄、完成率、掌握題數、提示次數與詞彙復習。
- 收藏單字、句型與完整會話；四級熟悉度；依錯誤、提示與到期時間排序的間隔復習。
- LocalStorage 紀錄、學習時間、答題／聽力／口說練習歷史、JSON 匯出與驗證匯入。匯入前下載舊紀錄備份。
- 急救小抄依情境及中日文／假名搜尋、收藏、播放與放大展示。
- 響應式桌面、平板、手機介面；手機「更多」選單可到所有工具。
- PWA、PNG 安裝圖示、Service Worker 文字題庫快取與離線練習。
- GitHub Pages 自動部署工作流程，所有資源採相對路徑，支援儲存庫子路徑。

## 題庫數量

| 內容 | 每個主題 | 全站 |
|---|---:|---:|
| 完整情境會話 | 5 組，通常每組 3 輪／6 句 | 60 組 |
| 核心實用句型 | 20 句 | 240 句 |
| 常用單字 | 20 個 | 240 個 |
| 聽力練習來源 | 10 題 | 120 題 |
| 口說／中翻日來源 | 10 題 | 120 題 |

不同模式共用題庫，不將重複的練習模式另計為新內容。另有 120 筆對話收尾逐句資料，包含共用的禮貌用語，不計入 240 句核心句型。收尾回應依各情境編寫。假名讀音與中文直接保存在 JSON；漢字振假名由日文與假名對齊，無法對齊時仍保留完整假名行。

## GitHub Pages 部署

1. 建立 GitHub 儲存庫，把此資料夾的原始碼推送到 `main` 分支（包括 `.github/workflows/pages.yml`）。
2. 儲存庫 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。
3. 推送後在 **Actions → Deploy GitHub Pages** 查看執行結果。也可使用 Run workflow。
4. 工作流程執行內容／模組測試，透過 `node scripts/build.mjs` 建立 `site/`，再部署。
5. 網址一般為 `https://你的帳號.github.io/儲存庫名稱/`；專案不需要設定固定 base URL。

此專案已部署至 [GitHub Pages](https://hsinjuchung.github.io/tabisuru-nihongo/)，推送到 `main` 會自動測試、建置及重新發佈。手動部署亦可將 `site/` 的內容放到既有靜態網站主機。

## 原始碼結構

```text
index.html                     網站入口
style.css                      響應式介面與旅行插畫
src/app.js                     導覽、互動介面、練習流程
src/voice.js                   日文 TTS、錄音、辨識
src/practice.js                作答核對、選項、隨機與復習排序
src/store.js                   紀錄、驗證匯入與間隔復習
data/curriculum.json           執行時使用的結構化完整題庫
scripts/build-data.mjs         題庫編寫來源與 JSON 產生器
scripts/scene-closings.mjs     收尾回應與問句變體
scripts/build.mjs              產生可部署的 site/
scripts/browser-test.mjs       Playwright 瀏覽器回歸測試
tests/core.test.mjs            內容、語音、錄音與儲存測試
sw.js / manifest.webmanifest   PWA 與離線設定
.github/workflows/pages.yml    GitHub Pages 工作流程
```

## 修改與測試

```powershell
node scripts/build-data.mjs  # 修改題庫來源後重新產生 JSON
node --test tests/*.test.mjs
node scripts/build.mjs
```

瀏覽器測試需另外可用的 Playwright 與 Chrome（一般環境可自行安裝 Playwright）。先啟動本機伺服器，再執行：

```powershell
$env:TEST_URL='http://127.0.0.1:4173'
node scripts/browser-test.mjs
```

測試瀏覽器使用獨立資料，不會操作個人的 Chrome 學習紀錄；報告與桌面／手機截圖存於 `test-results/`。詳細結果見 [TESTING.md](TESTING.md)。

## 裝置限制與資料處理

- TTS 只選擇 `ja`／`ja-JP` 語音；沒有日文語音時提供下載語音的提示及文字替代。瀏覽器的 Google 語音可能需要連線。本機日文語音的安裝方式依作業系統而異。
- 日文音質由系統／瀏覽器的語音決定，未串接高品質付費 TTS，也沒有收費行為。真實音色自然度仍需使用者在自己的裝置試聽。
- 麥克風只有主動按下錄音／辨識時啟用；需 HTTPS 或 localhost。錄音不由網站上傳，離開練習時釋放。語音辨識可能交給瀏覽器供應商處理，通常需要網路。
- 辨識文字不代表發音正確率。自由回答以參考答案及自行核對為主，系統不評斷未收錄表達的語意等價性。
- 首次需連線快取，之後主要文字題庫與練習可離線。無法保證離線 TTS 或離線辨識。外部字型無法載入時會使用系統日文字型。
- 學習紀錄僅存當前瀏覽器；手機與電腦不自動同步，請使用 JSON 備份轉移。錄音不包含在匯出檔。
- 主畫面安裝、實機 iPhone／iPad Safari 的音訊權限、背景／靜音行為需要實體裝置人工驗證。
- 目前使用固定題庫與有限分支，沒有任意 AI 自由對話、母語者發音評分或帳號雲端同步。羅馬拼音未提供；預設使用假名與振假名。

## 後續擴充

可先請日語母語者審閱題庫與音質，再依實機使用狀況補充自然問法及分支。`JapaneseVoice.play(items, options)` 已集中管理播放；未來可加入音檔或 TTS provider，保留同一個介面。若加入 AI 自由會話或需金鑰的 TTS，應另設安全的伺服器代理與明確使用者授權，不把 API Key 放進公開前端。

更新部署時請調整 `sw.js` 的 CACHE 版本，讓舊快取更新。首次加入新版資源時也需更新 FILES 清單。
