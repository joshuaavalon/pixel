import { Type } from "typebox";


export const network = Type.Object({
  ipHeader: Type.Optional(Type.String({
    description: "Determine which header to use for client ip.",
    minLength: 1,
    title: "Client IP header"
  })),
  port: Type.Number({ minimum: 1 }),
  trustProxy: Type.Boolean({
    description: "Enable if the upstream services are trusted, i.e. reverse proxies.",
    title: "Trust proxy headers"
  })
}, { additionalProperties: false });
