import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const page=readFileSync(new URL("../app/mobile/page.tsx",import.meta.url),"utf8");
const css=readFileSync(new URL("../app/mobile/page.module.css",import.meta.url),"utf8");
const sitemap=readFileSync(new URL("../app/sitemap.ts",import.meta.url),"utf8");
test("mobile sheet has working direct section anchors and uses shared phone, office hours and booking data",()=>{
 const ids=new Set([...page.matchAll(/id="([^"]+)"/g)].map(x=>x[1]));
 for(const [,target] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target),target);
 for(const value of ["clinic.phone","clinic.hours.map","clinic.address","reservationLinks.naverVisit","reservationLinks.naverProcedure"]) assert.ok(page.includes(value),value);
 assert.ok(page.includes('url.searchParams.delete("startDate")'));
});
test("link-only mobile sample is not in sitemap and does not style other pages",()=>{
 assert.match(page,/robots: \{ index: false, follow: true \}/);
 assert.ok(!sitemap.includes('"/mobile"'));
 assert.match(css,/:has\(\.sheet\) > :global\(\.site-header\)/);
 assert.match(css,/min-height:46px/);
});