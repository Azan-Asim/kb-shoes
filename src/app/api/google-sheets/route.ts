import { NextRequest, NextResponse } from "next/server";

const upstreamUrl =
  process.env.GOOGLE_SHEETS_API_URL ??
  process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_URL ??
  "";

const apiKey =
  process.env.GOOGLE_SHEETS_API_KEY ??
  process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY ??
  "";

function normalizeGoogleSheetsUrl(value: string) {
  return value.replace(/\/dev(?=($|\?))/i, "/exec");
}

async function forwardRequest(request: NextRequest, method: "GET" | "POST") {
  if (!upstreamUrl) {
    return NextResponse.json(
      { success: false, message: "Missing Google Sheets API URL" },
      { status: 500 },
    );
  }

  const target = new URL(normalizeGoogleSheetsUrl(upstreamUrl));

  if (apiKey) {
    target.searchParams.set("apiKey", apiKey);
  }

  if (method === "GET") {
    request.nextUrl.searchParams.forEach((value, key) => {
      target.searchParams.set(key, value);
    });
  }

  const init: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  };

  if (method === "POST") {
    const text = await request.text();
    if (text) {
      try {
        const payload = JSON.parse(text) as Record<string, unknown>;
        if (apiKey && !payload.apiKey) {
          payload.apiKey = apiKey;
        }
        init.body = JSON.stringify(payload);
      } catch {
        init.body = text;
      }
    }
  }

  const response = await fetch(target, init);
  const contentType = response.headers.get("content-type") ?? "";
  const bodyText = await response.text();

  if (contentType.includes("application/json")) {
    try {
      return NextResponse.json(JSON.parse(bodyText), { status: response.status });
    } catch {
      return new NextResponse(bodyText, {
        status: response.status,
        headers: { "content-type": contentType },
      });
    }
  }

  return new NextResponse(bodyText, {
    status: response.status,
    headers: { "content-type": contentType || "text/plain" },
  });
}

export async function GET(request: NextRequest) {
  return forwardRequest(request, "GET");
}

export async function POST(request: NextRequest) {
  return forwardRequest(request, "POST");
}