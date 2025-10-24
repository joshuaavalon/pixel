import { listQueryParamSchemaDefaultPage, listQueryParamSchemaDefaultSize } from "#model/input";

export function mapListQueryParam<T extends { page?: number; size?: number }>(param: T): { skip: number; take: number } & Omit<T, "page" | "size"> {
  const { page = listQueryParamSchemaDefaultPage, size: take = listQueryParamSchemaDefaultSize, ...others } = param;
  const skip = page - 1 >= 0 ? (page - 1) * take : 0;
  return { skip, take, ...others };
}
