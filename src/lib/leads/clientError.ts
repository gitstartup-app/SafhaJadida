export class LeadSubmitError extends Error {
  readonly code: string;
  readonly status: number;
  readonly fields: Record<string, string>;

  constructor(
    code: string,
    status: number,
    fields: Record<string, string> = {}
  ) {
    super(code);
    this.name = "LeadSubmitError";
    this.code = code;
    this.status = status;
    this.fields = fields;
  }
}
