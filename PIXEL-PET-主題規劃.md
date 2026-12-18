# PIXEL PET 像素寵物圖鑑 — 主題規劃

> Bootstrap 5.1.1 練習專案｜主檔：`index.html`｜一頁式網站，每個元件一個 `<section>`

## 1. 主題概念

收集各種像素風寵物的線上圖鑑。訪客可以瀏覽寵物、依屬性分類、查看詳情，並留言預約領養。

- 目標：練習 Bootstrap 常用元件，做出有個性的作品
- 目標使用者：喜歡復古遊戲、可愛角色的人

## 2. 視覺風格

| 項目 | 規劃 |
|---|---|
| 整體氛圍 | 復古像素、街機感，白底搭配高彩度色塊與棋盤格（參考圖） |
| 背景 | 白 `#ffffff` |
| 文字／邊框 | 深紫黑 `#1a1033` |
| 藍 | `#00A6E8` |
| 紫 | `#9303F2` |
| 粉 | `#FF3C80` |
| 黃 | `#FFF200` |
| 英文標題字體 | Press Start 2P |
| 中文內文字體 | Noto Sans TC |
| 圓角 | 0（直角，像素感） |
| 邊框 | 4px 實線 + 偏移硬陰影 |
| 裝飾 | 粉黃棋盤格條（`.pp-checker`） |
| 寵物圖 | 16x16 像素 SVG，放在 `images/pets/` |
| 漂浮裝飾 | 愛心、星星、寶石、閃光、金幣（8x8 SVG，`images/deco/`），固定在畫面上緩慢漂浮 |

## 3. 網站結構（由上到下）

1. Navbar：Logo、選單、手機收合
2. Hero：大標題、副標、行動按鈕
3. 精選輪播：本週明星寵物
4. 圖鑑區：分類頁籤 + 寵物卡片牆
5. 寵物詳情：點卡片跳出 Modal
6. 養成小百科：Accordion（FAQ、餵養須知）
7. 領養預約：表單
8. Footer

## 4. 元件實作步驟

| 步驟 | 元件 | 練習重點 | 狀態 |
|---|---|---|---|
| 0 | 骨架（CDN、字體、CSS 變數、`.pixel-box`） | `<head>` 設定、`:root` 變數 | 完成 |
| 1 | Navbar | `navbar-expand-lg`、`collapse` | 完成 |
| 2 | Hero | 排版、`btn`、間距工具 class | 完成 |
| 3 | Grid + Card | `row` / `col-*` 響應式 | 完成 |
| 4 | Nav tabs | 分類切換（屬性：火、水、草…） | 完成 |
| 5 | Carousel | 輪播、指示點、控制鍵 | 完成 |
| 6 | Modal | 寵物詳情彈窗 | 完成 |
| 7 | Accordion | FAQ、養成須知 | 完成 |
| 8 | Form | `form-control`、`form-select`、驗證樣式 | 完成 |
| 9 | Badge / Progress / Toast | 屬性標籤、能力值條、送出回饋 | 完成 |
| 10 | Footer + 響應式檢查 | 手機／平板／桌機三種寬度 | 完成 |
| 11 | 動物莊園（多層視差場景） | 14 層像素 SVG（天空、雪山、丘陵、穀倉、風車、草地、柵欄、前景花草）＋ 寵物散步，每層 `data-speed` 不同 | 完成 |

## 4.5 視差（Parallax）

- Hero 背景的像素色塊，捲動速度比內容慢，形成景深
- 漂浮裝飾依整頁捲動進度位移，每個圖的位移範圍不同
- 使用 CSS `translate` + CSS 變數 `--py`，由 JS 在捲動時更新
- 系統設定「減少動態效果」時自動關閉

## 5. 資料草案（寵物卡片欄位）

- 名稱（中英文）
- 屬性（Badge）：火 / 水 / 草 / 電 / 一般
- 能力值（Progress）：HP、攻擊、防禦、可愛度
- 簡介（約 40 字）
- 圖片：像素圖（先用 `picsum` 或自繪 SVG 佔位）

## 6. Git 流程

- 每完成一個步驟 commit 一次
- commit 訊息格式：`step N: 元件名稱`（例：`step 1: add navbar`）

## 7. 完成標準

- 手機寬度（375px）與桌機寬度都不會跑版
- 每個元件都能正常互動（收合、切換、彈窗）
- 配色只透過 `:root` 變數控制

## 8. 程式碼結構（重構後）

```
index.html        頁面結構（HTML）
css/style.css     全站樣式，依區塊分段，顏色集中在 :root
js/main.js        資料（PETS / TYPES）、畫面產生、互動、視差
images/pets/      寵物像素圖（檔名 = PETS 的 id）
images/deco/      漂浮裝飾小圖
images/farm/      動物莊園各層場景圖（天空、雪山、穀倉…）
```

- 寵物資料只寫在 `js/main.js` 最上面的 `PETS`，卡片、輪播、下拉選單、Modal、Hero 小動物都由它產生
- 新增一隻寵物：在 `PETS` 加一筆資料，並放一張 `images/pets/{id}.svg`
- 屬性顏色由 CSS 的 `[data-type="..."]` 決定，JS 只負責設定 `data-type`
- `index.html` 要先載入 Bootstrap 的 JS，再載入 `js/main.js`
