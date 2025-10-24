import { DateTime } from "luxon";
import { Type } from "typebox";
import Format from "typebox/format";

Format.Set("date-time", value => DateTime.fromISO(value).isValid);

export const dateTimeSchema = Type.Codec(Type.String({
  description: "Date time in ISO8601 format",
  example: "2000-01-01T00:00:00+00:00",
  format: "date-time"
}))
  .Decode(value => DateTime.fromISO(value, { zone: "UTC" }).toJSDate())
  .Encode(value => value.toISOString());
