/**
 * 這個按鍵是不是輸入法選字中的（注音、拼音按 Enter 確定、↑↓ 挑字、Esc 取消）。
 * Safari 確定選字的 Enter 已經不算選字中（isComposing 是 false），只看得出 keyCode 229，兩個都要看。
 */
export function isImeKey(event: KeyboardEvent): boolean {
  return event.isComposing || event.keyCode === 229;
}
