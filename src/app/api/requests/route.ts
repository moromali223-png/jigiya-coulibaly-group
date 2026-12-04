import { NextResponse } from "next/server";
import { z } from "zod";
import { createClientRequest } from "@/lib/site-data";

const requestSchema = z.object({
  requestType: z.enum(["info", "quote"]).default("info"),
  fullName: z.string().trim().min(2).max(120),
  organization: z.string().trim().max(150).optional().default(""),
  phone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(150),
  requesterCategory: z.enum([
    "individual",
    "company",
    "ngo",
    "association",
    "institution",
    "partner",
  ]),
  domainSlug: z.string().trim().min(2).max(100),
  serviceTitle: z.string().trim().max(200).optional().default(""),
  description: z.string().trim().min(10).max(4000),
  website: z.string().optional().default(""), // Honeypot
});

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 8) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept to avoid tipping off bots, without storing
    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        reference: "JCG-RECEIVED",
      });
    }

    const created = createClientRequest({
      requestType: parsed.data.requestType,
      fullName: parsed.data.fullName,
      organization: parsed.data.organization,
      phone: parsed.data.phone,
      email: parsed.data.email,
      requesterCategory: parsed.data.requesterCategory,
      domainSlug: parsed.data.domainSlug,
      serviceTitle: parsed.data.serviceTitle,
      description: parsed.data.description,
    });

    return NextResponse.json(
      { success: true, reference: created.reference },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request" },
      { status: 500 }
    );
  }
}
