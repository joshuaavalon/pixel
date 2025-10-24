import type { TSchema } from "typebox";

export class ErrorSchemaHandler {
  private readonly errorSchemas: Record<number | string, TSchema[]>;

  public constructor() {
    this.errorSchemas = {};
  }

  public addSchema(status: number | string, schema: TSchema): void {
    const schemas = this.errorSchemas[status] ?? [];
    if (!schemas.includes(schema)) {
      schemas.push(schema);
    }
    this.errorSchemas[status] = schemas;
  }

  public getSchemas(): Record<string, TSchema[]> {
    return { ...Object.fromEntries(Object.entries(this.errorSchemas).map(([key, schemas]) => [key, [...schemas]])) };
  }
}
