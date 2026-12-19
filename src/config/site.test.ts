import { describe, expect, it } from "vitest";
import { ROUTE_META, getRouteMeta } from "./site";
import { GUIDES } from "../data/guides";

describe("ROUTE_META", () => {
  it("has a unique, leading-slash path for every route", () => {
    const paths = ROUTE_META.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) {
      expect(path.startsWith("/")).toBe(true);
    }
  });

  it("has a non-empty title and a description under 160 characters for every route", () => {
    for (const route of ROUTE_META) {
      expect(route.title.length).toBeGreaterThan(0);
      expect(route.description.length).toBeGreaterThan(0);
      expect(route.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("includes a route for every registered guide, at /<slug>", () => {
    const paths = new Set(ROUTE_META.map((route) => route.path));
    for (const guide of GUIDES) {
      expect(paths.has(`/${guide.slug}`)).toBe(true);
    }
  });
});

describe("getRouteMeta", () => {
  it("returns the matching route for a known path", () => {
    const meta = getRouteMeta("/privacy");
    expect(meta.path).toBe("/privacy");
  });

  it("falls back to the home route for an unknown path", () => {
    const meta = getRouteMeta("/this-route-does-not-exist");
    expect(meta.path).toBe("/");
  });
});
