import assert from "node:assert/strict";
import test from "node:test";
import { searchKey } from "../src/components/discovery/search.ts";

test("las búsquedas ignoran espacios externos, mayúsculas y tildes", () => {
  assert.equal(searchKey("  TECNOLOGÍA  "), searchKey("tecnologia"));
  assert.equal(searchKey("Café"), searchKey("cafe\u0301"));
});

test("se conservan los símbolos de nombres técnicos", () => {
  assert.equal(searchKey("C++"), "c++");
  assert.notEqual(searchKey("C#"), searchKey("C++"));
});
