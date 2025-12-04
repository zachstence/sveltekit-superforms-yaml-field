import { z } from "zod";
import yaml, { YAMLException } from "js-yaml";

type YamlValue = string | { [key: string]: YamlValue };

const yamlValueSchema: z.ZodType<YamlValue> = z.union([
  z.string(),
  z.record(
    z.string(),
    z.lazy(() => yamlValueSchema)
  ),
]);
export const yamlSchema = z.record(z.string(), yamlValueSchema);

export const parseAndTransformYaml = (
  value: string
): z.infer<typeof yamlSchema> => {
  return yamlSchema.parse(yaml.load(value));
};

export const formSchema = z.object({
  yaml: z.string().superRefine((value, ctx) => {
    try {
      parseAndTransformYaml(value);
    } catch (e) {
      if (e instanceof YAMLException) {
        console.log(e);
        ctx.addIssue("Invalid YAML");
      } else if (e instanceof z.ZodError) {
        ctx.addIssue("YAML doesn't match schema");
      } else {
        console.error("Parsing failed unexpectedly", e);
        ctx.addIssue("Unexpected error");
      }
    }
  }),
});
