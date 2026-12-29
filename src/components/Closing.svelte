<script>
  // The last word of a page: one sentence and what to do next.
  let { title, text, actions } = $props();
</script>

<section class="dark">
  <div class="wrap sec col closing">
    <h2 class="h2">{title}</h2>
    <p class="lede">{text}</p>
    <div class="acts">{#each actions as [label, href], i}<a class="btn" class:p={i === 0} {href}>{label}</a>{/each}</div>
  </div>
</section>
