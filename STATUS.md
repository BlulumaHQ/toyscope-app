# STATUS — toyscope-app

最後更新：2026-12-30

## 一句話
ToyScope：用 AI 掃描玩具、整理收藏、在 Showcase 分享與 Marketplace 交易的收藏家 app（PWA）。

## 正式網址
- https://app.toyscope.app（repo 內 landing 頁連結）

## 目前狀態
公開 beta：2026-11-17 起每個人都免費享有 Pro（掃描、賣出皆無付費牆），app 內有 BETA 旗標，資料庫有 `private.beta_mode()`。

## 已完成的主要功能
- 掃描玩具並得到結果（結果可編輯）；訪客掃描前請先登入，登入後以同一批照片接續。
- 集套進度（已儲存分頁；目標數字由使用者自填，只存在該裝置）、收藏等級 Lv.1–10、鎮櫃之寶（最多 3 件）、收藏徽章（系列專家／盒況守護者／稀有發現），程式在 `public/collection.js`。
- Trending（2026-12-30）：Showcase 頂部橫向熱門列，只做自然排序（7 天內讚＋收藏×2，不足 4 件放寬到 30 天，不足 3 件不顯示，每人最多 3 件，敏感照片一律不上），7 種語言；付費置頂未做。
- 收藏與資料夾、Showcase 動態（含真實收藏家的收藏照片）、Marketplace 與 Open to offers、Save / Share / Sell。
- 登入：預設 email + 密碼（立即建立帳號），email 驗證碼為備援；Google 登入（旗標控制）。
- 7 種語言介面；依手機自動偵測語言；10 種貨幣切換（即時匯率，刊登保留賣家幣別）；刊登可 AI 翻譯（每日 100 次，快取在裝置）。
- 社群規則：AI 內容分級、敏感照片模糊、18+ 開關、擋圖、strikes；徽章（Top Contributor、Most Saved、Active Seller、Streak、Beta Tester，每小時計算）。
- 1 分鐘導覽與各頁 (?) 說明；app 內支援對話（可附截圖，回覆顯示在 app，並以 Resend 寄信）；回報問題／想法表單餵給管理端 Feedback 頁。
- 歡迎信（7 種語言，經 `/api/welcome`）；app 使用紀錄寫入共用的 Bluluma 會員中心（2026-12-07）。
- 安裝輔助：Android 一鍵安裝、iOS 步驟、app 內瀏覽器偵測（`?install=1`）。

## 已知問題 / 未完成
- 創始者優惠：2026-11-19 commit 寫「用 1 張照片鎖定，優惠開放到 12 月 15 日（無 200 名上限）」；該日期已過，後續處理在 repo 內沒有記載。
- 計畫價格：CA$49.99/年（創始者 CA$24.99）；beta 期間不收費。

- 分享到其他 App、資料夾改名／刪除還沒有實際功能。
- 「複製連結」會實際複製到剪貼簿（2026-12-28）；複製失敗時顯示失敗訊息，不顯示已複製。

## 下一步
- 用真的 iPhone 從主畫面開一次，確認新的啟動畫面（2026-12-22 上線，還沒用真機測）。

## 架構與部署
- 靜態前端在 `public/`（`index.html`、`live.js`、`real.js`、`tour.js`、`sw.js`、manifest），後端使用 Supabase。
- Netlify：`netlify.toml` 的 publish 目錄是 `public`，另有 edge functions（`identify`、`moderate`、`support`、`translate`、`welcome`）；有嚴格的 CSP 與安全標頭。
- Web 版付款用 Paddle 當 merchant of record（法律頁已填商家資訊）。
- 根目錄不在公開目錄內，STATUS.md / DECISIONS.md 不會被部署。
