// Builds the full entry of an endpoint from its facts, with the headers and errors that
// every endpoint of the same API has. A field is [name, type, required, description].
const MANAGEMENT = "Internal management API";
const PUBLIC = "Public identity API";

const field = ([name, type, required, description]) => ({ name, type, required, description });
const parameter = (place) => ([name, type, required, description]) => ({ name, in: place, type, required, description });
const failure = (status, error, description) => ({ status, description, example: { success: false, error } });

export function endpoint({
  method, path, summary, overview, notes = [], permission = "", stepUp = false, session = true, open = false,
  parameters = [], query = [], bodyType = "JSON object", contentType = "application/json", body, fields = [], example = null,
  status = "200 OK", done, data = null, message = "", result, errors = []
}) {
  const access = [
    permission && `Requires the ${permission} permission.`,
    stepUp && "Requires a step-up session (acr=2)."
  ].filter(Boolean);
  const headers = [
    { name: "Accept", value: "application/json", required: false, description: "Use when the caller wants an explicit JSON response." },
    open
      ? { name: "Authorization", value: "Not required", required: false, description: "This endpoint is called before anybody is signed in." }
      : { name: "Authorization", value: "Bearer <access_token>", required: true, description: "The token of the signed-in caller. It also decides the tenant." }
  ];
  if (body) headers.unshift({ name: "Content-Type", value: contentType, required: true, description: "The format of the request body." });
  return {
    method, path, summary,
    surface: permission ? MANAGEMENT : PUBLIC,
    details: {
      overview,
      notes: [...access, ...notes],
      parameters: [...parameters.map(parameter("path")), ...query.map(parameter("query"))],
      headers,
      requestBody: body
        ? { type: bodyType, description: body, fields: fields.map(field), example }
        : { type: "None", description: "This endpoint does not accept a request body.", fields: [], example: null },
      responses: [
        { status, description: done, example: result === undefined ? { success: true, data, message } : result },
        ...errors.map((error) => failure(...error)),
        ...(open || !session ? [] : [failure("401 Unauthorized", "Unauthorized", "The token is missing, expired or not valid.")]),
        ...(permission ? [failure("403 Forbidden", "Forbidden", "The caller does not have the permission.")] : []),
        ...(stepUp ? [{ status: "403 Forbidden", description: "The caller has to confirm with a second factor first.", example: { success: false, error: "Step-up authentication required", code: "step_up_required" } }] : []),
        failure("500 Internal Server Error", "Internal server error", "Something unexpected went wrong. The answer does not say more than that.")
      ]
    }
  };
}
