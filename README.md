# twitch-info

Twitch OBS 小工具（透明背景，適合 OBS 瀏覽器來源）：觀看人數＋聊天室，可分開或同時顯示。

- 正式網址：[twitch.corn323.com](https://twitch.corn323.com/)（首頁就是設定說明）
- 只顯示人數：`https://twitch.corn323.com/?channel=<頻道帳號>`
- 只顯示聊天室：`https://twitch.corn323.com/?chat=<頻道帳號>`
- 兩個都顯示：`https://twitch.corn323.com/?channel=<頻道帳號>&chat=<頻道帳號>`（可填不同頻道）
- 沒帶頻道參數：顯示設定說明頁（沒有預設頻道）

## OBS 瀏覽器來源建議尺寸

在 OBS 新增「瀏覽器」來源貼上網址，寬 / 高照下表填，不要用滑鼠拖拉邊框縮放（要改大小改寬 / 高數字，字體自動跟著調整）：

| 模式 | 寬 | 高 |
| --- | --- | --- |
| 只顯示人數 | 200 | 64 |
| 只顯示聊天室 | 400 | 600 |
| 人數＋聊天室 | 400 | 660 |

人數靠來源左上角；聊天室新訊息在最下面，來源框底部就是聊天室底部。來源屬性「不顯示時關閉來源」不要勾。

人數每 15 秒向 Twitch GraphQL 更新，防卡死設計：請求 8 秒逾時放棄、失敗快速重試（3 秒起、上限 15 秒）且永遠持續重試、連續失敗顯示 `--` 而不是假的 0 或舊數字（真的 0 只在 Twitch 確認未開台時顯示）；OBS 切回場景或網路恢復時立刻刷新。
聊天室以匿名唯讀方式連 Twitch IRC（justinfan），不用登入、不能發言；支援名字顏色、Twitch 原生表情符號、第三方表情符號 7TV／BTTV／FFZ（全域＋頻道專屬，每 10 分鐘刷新；同名優先序：頻道專屬＞全域，同層級 7TV＞BTTV＞FFZ）、/me 動作訊息與刪訊息同步。斷線自動重連，並有心跳看門狗：每 60 秒 PING、90 秒無回應判定假死強制重連。

部署：Cloudflare Pages（靜態頁面，push 到 `main` 自動部署）。

## 圖示與 OG 圖

圖示是原創的紫色聊天气泡（`favicon.svg`），不是 Twitch 商標。OG 分享圖（1200×630）與 Apple touch icon（180×180）是 PNG，以 base64 內嵌在 `functions/og.png.js` 與 `functions/apple-touch-icon.png.js`，由 Cloudflare Pages Function 回傳 `/og.png` 與 `/apple-touch-icon.png`；要換圖就把新 PNG 的 base64 貼進對應檔案。
