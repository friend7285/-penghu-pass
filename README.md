# 澎湖TOP旅行通｜電子航班卡產生器

Pier3 三號港免稅商店 × 澎湖TOP旅行通  
自動產生旅客專用電子航班卡（含條碼），可直接下載 PNG 傳送給客戶。

---

## 功能

- 輸入客戶姓名、交通方式（飛機/輪船）、條碼號碼
- 自動產生 CODE128 條碼（與原卡格式相同）
- 填入離境日期、時間、航班、目的地
- 自訂溫馨提醒文字
- 底部日系卡通插圖：澎湖跨海大橋 + Pier3 免稅商店建築
- 一鍵下載 PNG，或複製 Base64 連結傳給客戶

---

## 部署到 GitHub Pages（免費靜態主機）

### 步驟一：建立 Repository

1. 登入 [github.com](https://github.com)
2. 點右上角「+」→「New repository」
3. Repository name：`penghu-pass`（或任意名稱）
4. 勾選「Public」
5. 點「Create repository」

### 步驟二：上傳檔案

將以下三個檔案上傳到 Repository 根目錄：
```
index.html
style.css
card.js
```

方法 A（網頁拖曳）：
- 進入 Repository → 點「Add file」→「Upload files」
- 拖曳三個檔案 → 點「Commit changes」

方法 B（Git 指令）：
```bash
git clone https://github.com/你的帳號/penghu-pass.git
cd penghu-pass
# 複製三個檔案進來
git add .
git commit -m "首次上傳"
git push
```

### 步驟三：開啟 GitHub Pages

1. 進入 Repository → 點上方「Settings」
2. 左側找「Pages」
3. Source 選「Deploy from a branch」
4. Branch 選「main」，資料夾選「/ (root)」
5. 點「Save」

等待約 1～3 分鐘後，你的網址會出現：
```
https://你的帳號.github.io/penghu-pass/
```

這就是可以分享給同事或自己使用的短連結！

---

## 使用方式

1. 開啟網址
2. 填入旅客資料
3. 點「✦ 產生電子航班卡」
4. 點「↓ 下載 PNG 圖片」儲存後傳給客戶（Line / Email）
5. 或點「複製連結」取得 Base64 Data URL

---

## 檔案結構

```
penghu-pass/
├── index.html   # 主頁面（表單 + 預覽）
├── style.css    # 樣式
├── card.js      # Canvas 繪圖 + 條碼產生邏輯
└── README.md    # 說明文件
```

---

## 技術依賴

- [JsBarcode](https://github.com/lindell/JsBarcode) — 條碼產生（CDN，無需安裝）
- HTML5 Canvas API — 卡片繪圖
- 純靜態網頁，無需後端伺服器

---

## 客製化

| 修改項目 | 位置 |
|---------|------|
| 卡片尺寸 | `card.js` 第 `W = 420, H = 780` |
| 插圖樣式 | `card.js` → `drawIllustration()` 函式 |
| 品牌顏色 | `style.css` → `:root` 變數 |
| 預設提醒文字 | `index.html` → `<textarea id="reminder">` |

---

Made with ❤️ for 澎湖TOP旅行通 × Pier3 三號港
