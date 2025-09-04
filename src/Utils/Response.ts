export function createResponse<T>(code: number, message: string, data: T) {
  return {
    code,
    message,
    data,
  };
}
