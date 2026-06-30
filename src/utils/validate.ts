/**
 * 空文字でないことを検証
 * @param data - 検証する文字列
 * @returns true: 空ではない, false: 空文字
 */
export function validRequired(data: string): boolean {
  return data.trim().length > 0;
}