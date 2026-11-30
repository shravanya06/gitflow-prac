
import { test } from "node:test";
import assert from "node:assert";
import { add, subtract } from "../src/calculator.js";

test("Addition test", () => {
    assert.strictEqual(add(10, 20), 30);
});

test("Subtraction test", () => {
    assert.strictEqual(subtract(20, 10), 10);
});
