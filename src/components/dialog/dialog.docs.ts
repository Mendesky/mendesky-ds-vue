import type { ComponentApi } from '../../docs/component-doc';

export const dialogDoc: ComponentApi = {
  id: 'dialog',
  selector: '<DsDialog>',
  summary: 'isOpen header content propClass: Warning|Normal confirmText confirmIcon showCancel cancelText loading · @cancel @confirm',
  props: [
    {
      name: 'isOpen',
      type: 'boolean',
      desc: '控制顯示/隱藏',
    },
    {
      name: 'header',
      type: 'string',
      desc: '標題文字',
    },
    {
      name: 'content',
      type: 'string',
      desc: '內容說明文字',
    },
    {
      name: 'propClass',
      type: "'Warning' | 'Normal'",
      desc: 'Warning：紅色危險按鈕；Normal：藍色主要按鈕。注意 Warning 僅控制顏色，圖示由 confirmIcon 決定',
    },
    {
      name: 'confirmText',
      type: 'string',
      desc: '確認按鈕文字',
    },
    {
      name: 'confirmIcon',
      type: 'string',
      default: "'Trash-Del'",
      desc: 'Warning 按鈕的 leftIcon。預設垃圾桶供刪除類使用；告知型/非刪除確認 dialog 傳 "" 移除圖示（紅色仍保留）',
    },
    {
      name: 'showCancel',
      type: 'boolean',
      default: 'true',
      desc: '是否顯示取消（次要）按鈕；設為 false 可做單按鈕 alert 模式',
    },
    {
      name: 'cancelText',
      type: 'string',
      default: "'取消並關閉'",
      desc: '取消（次要）按鈕文字。預設「取消並關閉」維持既有外觀；可依情境覆寫（如 wizard 取消新建確認改「繼續新建」）',
    },
    {
      name: 'loading',
      type: 'boolean',
      default: 'false',
      desc: '讀取中（API 飛行中）整個對話框鎖住：確認按鈕顯示 loading spinner、點了沒有作用；取消按鈕停用，點了顯示「處理中，完成後才能關閉」；按 Esc 也不送出 cancel。請求成功、失敗都要設回 false（寫在 finally），請求可能懸著時加逾時：沒設回 false，使用者只能重新整理頁面',
    },
    {
      name: '@cancel',
      type: '() => void',
      desc: '取消/關閉事件。按取消鈕或 Esc 送出；按住 Esc、Enter 不放只算一次，放開再按才算下一次（Angular 版只擋讀取中按下的那一次）',
      isOutput: true,
    },
    {
      name: '@confirm',
      type: '() => void',
      desc: '確認事件',
      isOutput: true,
    },
  ],
  usage: [
    {
      label: '基本用法（confirm 模式）',
      code: `<DsDialog
  :isOpen="showDialog"
  header="確認刪除"
  content="此操作無法復原，確定要刪除這筆資料嗎？"
  propClass="Warning"
  confirmText="刪除"
  @cancel="showDialog=false"
  @confirm="onDelete()"
></DsDialog>`,
    },
    {
      label: 'Alert 模式（單按鈕）',
      code: `<DsDialog
  :isOpen="showErrorDialog()"
  header="登入失敗"
  :content="errorMsg()"
  propClass="Normal"
  confirmText="重新登入"
  :showCancel="false"
  @cancel="closeDialog()"
  @confirm="closeDialog()"
></DsDialog>`,
    },
  ],
};
