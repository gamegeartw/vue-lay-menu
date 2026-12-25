import type { LocaleId } from './locale'

/** layui-vue 只內建簡中與英文,這裡補上正體中文 */
export const layuiLocales = [{
  name: 'zh_TW',
  locale: {
    input: { placeholder: '請輸入' },
    page: { previous: '上一頁', next: '下一頁', goTo: '到第', confirm: '確認', page: '頁', item: '筆', total: '共' },
    table: { filter: '篩選', export: '匯出', print: '列印' },
    datePicker: {
      year: '年', month: '月',
      sunday: '日', monday: '一', tuesday: '二', wednesday: '三', thursday: '四', friday: '五', saturday: '六',
      january: '1月', february: '2月', march: '3月', april: '4月', may: '5月', june: '6月',
      july: '7月', august: '8月', september: '9月', october: '10月', november: '11月', december: '12月',
      selectDate: '選擇日期', selectTime: '選擇時間', selectYear: '選擇年份', selectMonth: '選擇月份',
      confirm: '確認', cancel: '取消', now: '現在', startTime: '開始時間', endTime: '結束時間',
    },
    empty: { description: '沒有資料' },
    upload: {
      text: '上傳檔案',
      dragText: '點擊上傳,或將檔案拖曳到這裡',
      defaultErrorMsg: '上傳失敗',
      urlErrorMsg: '上傳網址格式不正確',
      numberErrorMsg: '上傳的檔案超過規定數量',
      cutInitErrorMsg: '裁切外掛初始化失敗',
      uploadSuccess: '上傳成功',
      cannotSupportCutMsg: '目前版本不支援一次裁切多個檔案,請將 multiple 設為 false,並透過 @done 取得回傳的檔案物件',
      occurFileSizeErrorMsg: '檔案太大,不可超過 size 屬性設定的 KB 數',
      startUploadMsg: '開始上傳',
      confirmBtn: '確認',
      cancelBtn: '取消',
      title: '標題',
    },
  },
}]

export const layuiLocaleOf: Record<LocaleId, string> = { 'zh-Hant': 'zh_TW', 'zh-Hans': 'zh_CN', 'en-US': 'en_US' }
