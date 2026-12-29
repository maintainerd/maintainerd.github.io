<script>
  import Example from "@/components/Example.svelte";
  import Fields from "@/components/Fields.svelte";
  import Icon from "@/components/Icon.svelte";
  import { endpointId } from "@/lib/reference.js";
  let { group, endpoint } = $props();
  const details = $derived(endpoint.details);
  const none = (value) => value === null || value === undefined || value === "";
</script>

<details class="call" id={endpointId(group, endpoint)}>
  <summary>
    <span class={`verb ${endpoint.method.toLowerCase()}`}>{endpoint.method}</span>
    <code>{endpoint.path}</code>
    <p>{endpoint.summary}</p>
    <Icon name="chevron" size={18} />
  </summary>
  <div class="inside">
    <p>{details.overview}</p>
    <ul class="bullets"><li>Belongs to the {endpoint.surface}.</li>{#each details.notes as note}<li>{note}</li>{/each}</ul>
    {#if details.parameters?.length}
      <div class="part"><h3>Parameters</h3><Fields label="Parameters" rows={details.parameters} columns={[["Name", "name"], ["In", "in"], ["Type", "type"], ["Required", "required"], ["Description", "description"]]} /></div>
    {/if}
    {#if details.headers.length}
      <div class="part"><h3>Headers</h3><Fields label="Headers" rows={details.headers} columns={[["Name", "name"], ["Value", "value"], ["Required", "required"], ["Description", "description"]]} /></div>
    {/if}
    <div class="part">
      <h3>Request body</h3>
      <p>{details.requestBody.description}</p>
      {#if details.requestBody.fields.length}<Fields label="Request body" rows={details.requestBody.fields} columns={[["Field", "name"], ["Type", "type"], ["Required", "required"], ["Description", "description"]]} />{/if}
      {#if details.requestBody.example}<Example value={details.requestBody.example} />{/if}
    </div>
    <div class="part">
      <h3>Responses</h3>
      {#each details.responses as response, i}
        <details class="reply" open={i === 0}>
          <summary><b>{response.status}</b> <span>{response.description}</span></summary>
          {#if !none(response.example)}<Example value={response.example} />{/if}
        </details>
      {/each}
    </div>
  </div>
</details>
