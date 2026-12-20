export class ServiceUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'Service Unavailable Error';
  }
}