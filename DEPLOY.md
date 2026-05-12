# 💪 運動記錄 App - GitHub Pages 部署指南

## 📱 什麼是這個 App？

一個**完全免費、可愛風格的運動記錄應用**，幫你：
- 📝 記錄每天的運動項目和次數
- 📊 查看運動統計和趨勢
- 💾 所有數據本地存儲（100%隱私，無需伺服器）
- 📲 直接在 iPhone 上使用（就像原生 App）
- ⚡ 離線也能用

---

## ⚡ 快速開始（5分鐘）

### 步驟 1️⃣：創建 GitHub 帳號（如果還沒有）
1. 訪問 [github.com](https://github.com)
2. 點擊 **Sign up** 註冊
3. 使用郵箱和密碼創建帳號

### 步驟 2️⃣：創建 Repository
1. 登錄 GitHub
2. 點擊右上角 **+** → **New repository**
3. Repository 名稱填寫：`fitness-app`
4. 選擇 **Public**
5. 點擊 **Create repository**

### 步驟 3️⃣：上傳文件
現在有 **2 個選擇**：

#### 選項 A：用 Git 命令（推薦，但需要安裝 Git）

```bash
# 1. 在命令行進入 fitness-app 文件夾
cd /path/to/fitness-app

# 2. 初始化 Git
git init

# 3. 添加所有文件
git add .

# 4. 創建第一次提交
git commit -m "Initial commit"

# 5. 添加遠程 repository
git remote add origin https://github.com/[你的用戶名]/fitness-app.git

# 6. 推送到 GitHub
git branch -M main
git push -u origin main
```

#### 選項 B：用 GitHub 網站上傳（最簡單）

1. 進入你剛創建的 repository 頁面
2. 點擊 **Add file** → **Upload files**
3. 拖拽或選擇所有文件和文件夾
4. 點擊 **Commit changes**

### 步驟 4️⃣：啟用 GitHub Pages
1. 進入 Repository 頁面
2. 點擊 **Settings**（設置）
3. 左邊菜單找到 **Pages**
4. 在 **Source** 下拉選擇 **main** 分支
5. 點擊 **Save**
6. 等待 1-2 分鐘，會看到網址：
   ```
   https://[你的用戶名].github.io/fitness-app
   ```

---

## 📲 在 iPhone 上使用

### 方式 1：Add to Home Screen（推薦 ⭐）

1. 用 **Safari** 打開你的 App URL
2. 點擊下方的分享按鈕（方框箭頭 ⬆️）
3. 選擇 **Add to Home Screen** / **加入主畫面**
4. 取名字（默認是"運動記錄本"）
5. 點擊 **Add** / **新增**
6. 完成！主畫面會多一個 App 圖標

### 方式 2：書籤（簡單但不像 App）
1. Safari 打開 URL
2. 點擊 **Bookmarks** → **Add Bookmark**
3. 存在主畫面

---

## ✨ 主要功能

### 🏠 首頁
- 連續運動天數
- 本週運動統計
- 總運動次數
- 今日快速記錄按鈕

### ➕ 記錄
- 選擇運動項目
- 輸入次數和組數
- 添加備註
- 查看今日所有記錄

### 📊 統計
- 7天 / 30天 / 90天視圖
- 運動次數趨勢圖
- 運動類型分布圓餅圖
- 運動項目排行榜

### 📏 身體數據
- 記錄體重、腰圍、胸圍
- 查看歷史數據
- 追蹤變化

### 📅 日曆
- 月視圖
- 標記有運動記錄的日子
- 查看每日詳細記錄

---

## 🔧 修改內容

如果想修改預設的運動項目或其他內容：

1. 在代碼編輯器打開 `js/app.js`
2. 找到 `DEFAULT_EXERCISES` 部分
3. 修改或添加新的運動項目
4. 保存文件
5. 重新上傳或用 Git 推送：
   ```bash
   git add .
   git commit -m "Update exercises"
   git push
   ```

### 修改運動項目示例
```javascript
{
    id: 'my-exercise',        // 唯一 ID
    name: '我的運動',          // 顯示名稱
    emoji: '🤸',              // Emoji 圖標
    description: '運動說明',    // 描述
    tips: '運動技巧'           // 技巧提示
}
```

---

## 💾 數據存儲和隱私

- ✅ **所有數據存儲在你的手機本地**（IndexedDB）
- ✅ **完全隱私**，沒有任何數據上傳到伺服器
- ✅ **不追蹤用戶**，沒有分析或廣告
- ⚠️ 卸載 App 或清除瀏覽器數據會丟失記錄

### 導出數據
如果要備份數據（未來功能），可以：
1. 打開瀏覽器開發者工具（F12）
2. 進入 Application → IndexedDB → FitnessDB
3. 查看你的所有記錄

---

## 🚀 高級功能

### 啟用離線使用
App 已經配置 Service Worker，支持：
- 📴 無網絡情況下使用
- 💾 自動緩存資源
- 🔄 自動同步（未來功能）

### 更新 App
要更新 App 的功能：
1. 修改代碼文件
2. 推送到 GitHub（或重新上傳）
3. GitHub Pages 自動更新（可能需要 F5 刷新）
4. iPhone 上可能需要關閉 Safari 完全重啟

---

## ❓ 常見問題

### Q: 為什麼我的手機打不開 App？
**A:** 
- 檢查 URL 是否正確：`https://[用戶名].github.io/fitness-app`
- 確認 Settings → Pages 已啟用並顯示綠色✅
- 等待 1-2 分鐘後重試

### Q: 數據會丟失嗎？
**A:** 
- 只要不卸載 App 或清除瀏覽器數據就不會丟失
- 定期備份是個好主意（導出功能開發中）

### Q: 可以和朋友分享嗎？
**A:** 
- 完全可以！把你的 GitHub Pages URL 分享給他們
- 他們會得到各自獨立的 App（各有各的數據）

### Q: 怎樣修改 App 的名字或圖標？
**A:** 
- 編輯 `manifest.json` 文件
- 修改 `name` 和 `short_name` 字段
- 圖標使用 emoji，可在 HTML 中修改

### Q: 支持 Android 嗎？
**A:** 是的！同一個 URL 在 Android Chrome 上也能用。用 **Add to Home Screen** 或點擊「安裝」

---

## 📞 需要幫助？

如果遇到問題，你可以：
1. 檢查 GitHub Repository 是否為 Public
2. 檢查 Pages 設置是否正確
3. 刷新瀏覽器（Ctrl+Shift+R 或 Cmd+Shift+R）
4. 清除瀏覽器緩存後重試

---

## 🎉 完成！

現在你有了自己的運動記錄 App！

**下一步：**
- 在 iPhone 上 Add to Home Screen
- 開始記錄你的運動
- 每天堅持，看著數據增長 💪

**祝你運動愉快！** 🏃‍♂️💪🔥
