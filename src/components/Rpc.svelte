<script>
  import Example from "@/components/Example.svelte";
  import Fields from "@/components/Fields.svelte";
  import Icon from "@/components/Icon.svelte";
  import { rpcId } from "@/lib/reference.js";
  let { group, rpc } = $props();
  const details = $derived(rpc.details);
  const access = $derived([
    rpc.auth === "bootstrap" ? "Needs the setup token." : rpc.auth === "infrastructure" ? "Needs no sign-in."
      : rpc.permission ? `Needs a service token with the permission ${rpc.permission}.` : "Needs a service token.",
    rpc.stepUp && "Needs a step-up token.",
    rpc.actorRequired && "Needs a user behind the call: exchange the token of the user together with the token of your service."
  ].filter(Boolean));
</script>

<details class="call" id={rpcId(group, rpc)}>
  <summary>
    <span class="verb get">RPC</span>
    <code>{rpc.name}</code>
    <p>{details.overview}</p>
    <Icon name="chevron" size={18} />
  </summary>
  <div class="inside">
    <ul class="bullets">{#each [...access, ...details.notes] as note}<li>{note}</li>{/each}</ul>
    <div class="part">
      <h3>Request: {rpc.request}</h3>
      {#if details.requestFields.length}
        <Fields label="Request" rows={details.requestFields} columns={[["Field", "name"], ["Type", "type"], ["Required", "required"], ["Description", "description"]]} />
        <Example value={details.requestExample} />
      {:else}<p>The request has no fields.</p>{/if}
    </div>
    <div class="part">
      <h3>Response: {rpc.response}</h3>
      {#if details.responseFields.length}
        <Fields label="Response" rows={details.responseFields} columns={[["Field", "name"], ["Type", "type"], ["Description", "description"]]} />
        <Example value={details.responseExample} />
      {:else}<p>The response has no fields.</p>{/if}
    </div>
    {#if details.errors.length}<div class="part"><h3>Errors</h3><Fields label="Errors" rows={details.errors} columns={[["Code", "code"], ["When it happens", "description"]]} /></div>{/if}
  </div>
</details>
