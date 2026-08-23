export class HttpError extends Error {
  public readonly status: number;
  public readonly payload?: unknown;

  constructor(
    status: number,
    message: string,
    payload?: unknown,
  ) {
    super(message);
    this.status = status;
    this.payload = payload;
    this.name = "HttpError";
  }
}
