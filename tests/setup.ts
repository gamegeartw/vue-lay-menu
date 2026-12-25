// 測試環境預設是英文瀏覽器,統一改成正體中文
Object.defineProperty(navigator, 'languages', { value: ['zh-TW'], configurable: true })
