import { NextRequest, NextResponse } from "next/server";

const FORMSUBMIT_EMAIL =
  process.env.FORMSUBMIT_EMAIL || "nassar.advisory.group@gmail.com";

const FORMSUBMIT_TOKEN = process.env.FORMSUBMIT_TOKEN || "";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nassar-group-ll69.vercel.app"
).replace(/\/$/, "");

function formsubmitTarget(): string {
  return FORMSUBMIT_TOKEN
    ? `https://formsubmit.co/ajax/${FORMSUBMIT_TOKEN}`
    : `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const res = await fetch(formsubmitTarget(), {
      method: "POST",
      headers: {
        Accept: "application/json",
        Referer: `${SITE_URL}/`,
        Origin: SITE_URL,
      },
      body: formData,
    });

    const data = await res.json().catch(() => null);

    return NextResponse.json(
      data ?? {
        success: "false",
        message: "Invalid response from FormSubmit.",
      },
      { status: res.status }
    );
  } catch {
    return NextResponse.json(
      { success: "false", message: "Server error while submitting the form." },
      { status: 500 }
    );
  }
}