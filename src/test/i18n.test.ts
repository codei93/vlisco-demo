import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { defaultLocale, isLocale, localizedHref, stripLocale, switchLocalePath } from "../lib/i18n";

describe("i18n route helpers", () => {
  it("validates supported locales", () => {
    assert.equal(isLocale("en"), true);
    assert.equal(isLocale("fr"), true);
    assert.equal(isLocale("de"), false);
    assert.equal(isLocale(undefined), false);
  });

  it("defaults to the configured fallback locale", () => {
    assert.ok(defaultLocale === "en" || defaultLocale === "fr");
  });

  it("prefixes internal paths once", () => {
    assert.equal(localizedHref("en", "/"), "/en");
    assert.equal(localizedHref("fr", "/products"), "/fr/products");
    assert.equal(localizedHref("fr", "/products/vls1"), "/fr/products/vls1");
    assert.equal(localizedHref("fr", "/fr/products"), "/fr/products");
    assert.equal(localizedHref("en", "https://vlisco.com"), "https://vlisco.com");
    assert.equal(localizedHref("en", "#main-content"), "#main-content");
  });

  it("strips the locale prefix", () => {
    assert.equal(stripLocale("/en"), "/");
    assert.equal(stripLocale("/fr/account/orders"), "/account/orders");
    assert.equal(stripLocale("/products"), "/products");
    assert.equal(stripLocale("/english"), "/english");
  });

  it("switches locale while preserving the path", () => {
    assert.equal(switchLocalePath("/en/products", "fr"), "/fr/products");
    assert.equal(switchLocalePath("/fr", "en"), "/en");
    assert.equal(switchLocalePath("/en/account/orders/1", "fr"), "/fr/account/orders/1");
  });
});
