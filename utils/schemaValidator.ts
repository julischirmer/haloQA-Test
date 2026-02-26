import Ajv from "ajv";

const ajv = new Ajv({ allErrors: true, strict: false });

export function validateSchema(schema: object, data: unknown) {
  const validate = ajv.compile(schema);
  const isSchemaValid = validate(data);

  if (!isSchemaValid)
    console.error("Schema validation errors:", validate.errors);

  return isSchemaValid;
}
