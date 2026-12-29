<script>
  // The layered artwork: a mark with parallel outlines around it. With `tile`, an icon
  // of a product sits on a square. With `connected`, products hang on the cloud.
  import Icon from "@/components/Icon.svelte";
  import { DARK, LIGHT, marks } from "@/lib/marks.js";

  let { shape = "cloud", icon = "", connected = false, label = "" } = $props();

  const LAYERS = [
    [118, "#273449", "#111b30"],
    [84, "#334155", "#131f38"],
    [52, "#1d4ed8", "#152449"],
    [24, "#2563eb", "#172a5c"]
  ];
  const TILES = [
    [60, 96, "rocket", 150], [60, 196, "container", 196], [60, 296, "server", 262], [60, 396, "database", 330],
    [600, 96, "mail", 180], [600, 196, "chat", 222], [600, 296, "video", 272], [600, 396, "document", 318]
  ];

  const mark = $derived(marks[shape]);
  const wide = $derived(shape === "cloud");
  const size = $derived(wide ? [660, 500] : [560, 560]);
  const scale = $derived({ cloud: 9.4, shield: 10, lock: 9.6, tile: 8.4 }[shape]);
  const x = $derived(size[0] / 2 - mark.center[0] * scale);
  const y = $derived((wide ? 248 : 280) - mark.center[1] * scale);
  const line = ([tx, ty, , target]) =>
    tx < 330 ? `M${tx + 28} ${ty}H136V${target}H212` : `M${tx - 28} ${ty}H524V${target}H448`;
</script>

<svg viewBox={`0 0 ${size[0]} ${size[1]}`} width={size[0]} height={size[1]} fill="none" role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : "true"}>
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {#each LAYERS as [distance, stroke, fill]}
      <path d={mark.outline} {fill} {stroke} stroke-width={(2 * distance + 4) / scale} stroke-linejoin="round" />
      <path d={mark.outline} {fill} stroke={fill} stroke-width={(2 * distance) / scale} stroke-linejoin="round" />
    {/each}
    <path d={mark.left} fill={DARK} />
    <path d={mark.right} fill={LIGHT} />
  </g>
  {#if icon}
    <g transform="translate(220 220)" color="#ffffff"><Icon name={icon} size={120} strokeWidth={1.4} /></g>
  {/if}
  {#if connected}
    {#each TILES as tile}
      <path d={line(tile)} stroke="#64748b" stroke-width="1.5" stroke-linejoin="round" />
      <circle cx={tile[0] < 330 ? 212 : 448} cy={tile[3]} r="4" fill="#ffffff" />
      <rect x={tile[0] - 28} y={tile[1] - 28} width="56" height="56" rx="12" fill="#1e293b" stroke="#475569" stroke-width="1.5" />
      <g transform={`translate(${tile[0] - 13} ${tile[1] - 13})`} color="#bfd0fb"><Icon name={tile[2]} size={26} /></g>
    {/each}
  {/if}
</svg>
