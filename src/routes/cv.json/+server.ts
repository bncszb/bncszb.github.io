import { getCvJson } from "#lib/models/cv-json";

// Written to build/cv.json at build time, as the site is hosted statically.
export const prerender = true;

export function GET() {
  return new Response(JSON.stringify(getCvJson(), null, 2), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
