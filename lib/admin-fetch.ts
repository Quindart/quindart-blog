// Sends JSON from an admin form and throws an Error whose message can be shown as it is.
export async function send(method: string, url: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "same-origin",
  }).catch(() => {
    throw new Error("Could not reach the server. Check your connection.");
  });
  const data = await res.json().catch(() => null);
  if (res.ok) return data;
  if (data?.error === "Unauthorized")
    throw new Error(
      "Your session has ended. Sign in again in another tab, then retry.",
    );
  throw new Error(data?.error || "Something went wrong. Please try again.");
}
