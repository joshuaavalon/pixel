# @pixel/plugin-error

Plugin for handling global errors formatting and error schemas

## Usage

### Error Formatter

This plugin try to format error to JSON using error formatter.  
If the formatter cannot handle it (return null), it tries another formatter and fallback to 500 error.

Error formatter is tried on latest added first. So more generic formatter should be added first.  
It can be added by using `addErrorFormatter`.

```ts
app.addErrorFormatter(fastifyErrorFormatter);
app.addErrorFormatter(httpErrorFormatter);
```

### Global Error Schemas

This plugin add error schemas to all routes response schemas.  
It can be disabled by setting `disableGlobalErrorSchemas` to true.

It can be controlled by route level option `globalErrorSchemas`.

- disable: Disable add error schemas to current route
- merge: Both global error schemas and route schemas are merged by `Type.Union` if same status code exists
- overwrite: Route schemas are used if same status code exists

```ts
app.addErrorSchema(415, emptyJsonBodyErrorSchema);
app.addErrorSchema(415, invalidMediaTypeErrorSchema);
app.addErrorSchema("4xx", httpErrorSchema);
app.addErrorSchema("5xx", httpErrorSchema);
```
