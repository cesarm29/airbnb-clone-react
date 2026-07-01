export class AppException extends Error {
  constructor(public code: number, message: string) {
    super(message);
    this.name = 'AppException';
  }
}
