import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { products, fabricProducts, accessories, searchProducts } from "@/lib/catalogue";
import { updateBag, bagSubtotal, restoreBag } from "@/lib/bag";
describe("Six-product demonstration", () => {
  it("contains exactly six unique products", () => {
    assert.equal(fabricProducts.length, 6);
    assert.equal(accessories.length, 6);
    assert.equal(products.length, 12);
    assert.equal(new Set(products.map((p) => p.id)).size, 12);
  });
  it("searches only the same six products", () => {
    assert.deepEqual(
      searchProducts("").map((p) => p.id),
      products.map((p) => p.id),
    );
    assert.deepEqual(
      searchProducts("VLS7115.003").map((p) => p.id),
      ["vls7115-003"],
    );
    assert.equal(searchProducts("not-a-print").length, 0);
  });
  it("adjusts quantity and calculates subtotal", () => {
    const bag = updateBag([], "vls7115-003", 2);
    assert.equal(bagSubtotal(bag), 144);
    assert.deepEqual(updateBag(bag, "vls7115-003", 3), [
      { id: "vls7115-003", quantity: 3 },
    ]);
  });
  it("removes products at zero quantity", () => {
    assert.deepEqual(updateBag([{ id: "vls7115-003", quantity: 2 }], "vls7115-003", 0), []);
  });
  it("restores valid bag items and rejects foreign products", () => {
    assert.deepEqual(
      restoreBag([
        { id: "vls7115-003", quantity: 2 },
        { id: "fake", quantity: 1 },
      ]),
      [{ id: "vls7115-003", quantity: 2 }],
    );
  });
});
