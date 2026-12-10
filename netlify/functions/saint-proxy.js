export async function handler(event) {
  const path = event.path.replace(/^\/\.netlify\/functions\/saint-proxy/, "") || "/health";
  const targetUrl = `${process.env.SAINTAI_API_URL}${path}`;

  const response = await fetch(targetUrl, {
    method: event.httpMethod,
    headers: {
      "Content-Type": "application/json",
      "X-API-Key": process.env.SAINTAI_API_KEY,
    },
    body: event.httpMethod === "POST" ? event.body : undefined,
  });

  const text = await response.text();
  return {
    statusCode: response.status,
    headers: { "Content-Type": response.headers.get("content-type") || "application/json" },
    body: text,
  };
}
