import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

export function errorMessage(
  error: FetchBaseQueryError | SerializedError | undefined
): string {
  if (!error) return '';
  
  if ('status' in error) {
    if (error.status === 'FETCH_ERROR') {
      return 'Сервер недоступен';
    }
    if (error.status === 'PARSING_ERROR') {
      return 'Не удалось прочитать ответ сервера';
    }
    if (typeof error.status === 'number') {
      return `Сервер ответил ошибкой ${error.status}`;
    }
  }
  
  return 'Сервер вернул данные в неверном формате';
}
