import { listQueryParamSchemaDefaultPage, listQueryParamSchemaDefaultSize } from "#model/input";
import type { ListMetadata } from "#model/output";

type Input = {
  count: number;
  page?: number;
  size?: number;
};

export function calListMetadata(input: Input): ListMetadata {
  const { count, page = listQueryParamSchemaDefaultPage, size = listQueryParamSchemaDefaultSize } = input;
  const totalPage = Math.ceil(count / size);
  return { hasNext: page < totalPage, hasPrev: page > 1, page, size, totalPage, totalSize: count };
}
