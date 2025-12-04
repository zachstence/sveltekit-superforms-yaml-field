<script lang="ts">
  import { superForm } from "sveltekit-superforms";
  import type { PageProps } from "./$types";
  import { zod4 } from "sveltekit-superforms/adapters";
  import { formSchema } from "$lib/schema";

  let { data }: PageProps = $props();

  const { form, enhance, message, errors } = superForm(data.form, {
    validators: zod4(formSchema),
  });
</script>

<form method="POST" use:enhance>
  <label for="yaml">YAML</label>
  <textarea
    name="yaml"
    bind:value={$form.yaml}
    style="width:500px;height:200px;"
  ></textarea>

  <button type="submit">submit</button>
</form>

{#if Object.entries($errors).length}
  <pre style="color:red">Errors: {JSON.stringify($errors, null, 2)}</pre>
{/if}

{#if $message}
  <pre style="color:green">Success!<br />{JSON.stringify(
      $message.yamlAsJson,
      null,
      2
    )}</pre>
{/if}
