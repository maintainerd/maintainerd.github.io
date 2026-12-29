// The address of one call inside its page. The old site used the same ones, so keep them.
const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const endpointId = (group, endpoint) => endpoint.id || `${group}-${endpoint.method.toLowerCase()}-${slugify(endpoint.path)}`;
export const rpcId = (group, rpc) => `${group}-${slugify(rpc.name)}`;
export const example = (value) => (typeof value === "string" ? value : JSON.stringify(value, null, 2));
