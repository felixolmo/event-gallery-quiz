// app/api/quiz/complete/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { answers } = await req.json();

  const guests = answers?.guests || "";
  const service = answers?.service || "";
  const bar = answers?.bar || "";

  let path = "buffet_celebration";
  const summary: string[] = [];

  if (service === "Plated" && (guests === "Up to 30" || guests === "31–45")) path = "intimate_plated";
  if (service === "Cocktail/Appetizers") path = "cocktail_social";
  if (bar === "BYOB (venue rules apply)") path = "byob_private_event";

  if (path === "intimate_plated") {
    summary.push("Seated layout with elegant tablescape for up to 60 guests.");
    summary.push("Plated 2–3 course menu with coordinated timing.");
  } else if (path === "cocktail_social") {
    summary.push("High-top and lounge layout for a social flow.");
    summary.push("Passed appetizers and grazing stations.");
  } else if (path === "byob_private_event") {
    summary.push("BYOB plan per venue policy with bartender staffing.");
    summary.push("Ice, mixers, and glassware packages available.");
  } else {
    summary.push("Buffet menu with dessert table and simple timeline.");
    summary.push("Room flip and decor support available.");
  }

  summary.push(`Guest range: ${guests || "up to 60"}.`);
  summary.push(`Service style: ${service || "to be decided"}.`);
  summary.push(`Bar: ${bar || "to be decided"}.`);

  return NextResponse.json({ path, summary });
}
