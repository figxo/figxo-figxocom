interface AssetFetcher {
  fetch(input: Request | URL | string, init?: RequestInit): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetFetcher;
  API_ORIGIN?: string;
  APP_URL?: string;
}

const HOP_BY_HOP_REQUEST_HEADERS = new Set([
  "host",
  "connection",
  "content-length",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
]);

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

async function proxyApiRequest(
  request: Request,
  env: { API_ORIGIN?: string }
): Promise<Response> {
  const rawOrigin = (env.API_ORIGIN || "").trim();

  if (!rawOrigin) {
    return jsonResponse(
      {
        error:
          "API_ORIGIN is not configured on Cloudflare. Set API_ORIGIN to your deployed Node.js server.ts HTTPS URL to enable /api/* endpoints.",
      },
      503
    );
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(rawOrigin);
  } catch {
    return jsonResponse({ error: "API_ORIGIN must be a valid HTTPS URL." }, 500);
  }

  if (parsedOrigin.protocol !== "https:") {
    return jsonResponse({ error: "API_ORIGIN must use the https:// protocol." }, 500);
  }

  const incomingUrl = new URL(request.url);
  if (parsedOrigin.origin === incomingUrl.origin) {
    return jsonResponse(
      { error: "API_ORIGIN must not point to the same Cloudflare origin." },
      500
    );
  }

  const targetUrl = `${parsedOrigin.origin}${incomingUrl.pathname}${incomingUrl.search}`;
  const forwardHeaders = new Headers();

  request.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (HOP_BY_HOP_REQUEST_HEADERS.has(lower) || lower.startsWith("cf-")) {
      return;
    }
    forwardHeaders.set(key, value);
  });

  forwardHeaders.set("x-forwarded-host", incomingUrl.host);
  forwardHeaders.set("x-forwarded-proto", incomingUrl.protocol.replace(":", ""));

  const hasBody = request.method !== "GET" && request.method !== "HEAD";

  try {
    const upstream = await fetch(targetUrl, {
      method: request.method,
      headers: forwardHeaders,
      body: hasBody ? request.body : undefined,
      redirect: "manual",
    });

    const responseHeaders = new Headers(upstream.headers);
    responseHeaders.delete("transfer-encoding");
    responseHeaders.delete("content-length");

    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch {
    return jsonResponse(
      { error: "Unable to reach the configured FIGXO API backend." },
      502
    );
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      return proxyApiRequest(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
