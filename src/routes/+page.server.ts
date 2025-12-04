import { formSchema, parseAndTransformYaml, yamlSchema } from "$lib/schema";
import type { Actions, PageServerLoad } from "./$types";
import { fail, setMessage, superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";

export const load: PageServerLoad = async () => {
  const adapter = zod4(formSchema);
  const form = await superValidate(
    { yaml: "key: value\nnested:\n  key: nested value" },
    adapter
  );
  return { form };
};

export const actions: Actions = {
  default: async (event) => {
    const form = await superValidate(event, zod4(formSchema));
    if (!form.valid) {
      console.log(form.errors);
      return fail(400, { form });
    }
    const yamlAsJson = parseAndTransformYaml(form.data.yaml);
    console.log({ yaml: form.data.yaml, yamlAsJson });
    return setMessage(form, { yamlAsJson });
  },
};
