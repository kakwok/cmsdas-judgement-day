import {test} from "node:test";import assert from "node:assert/strict";import {resolve} from "../src/index.js";
test("plurality wins",()=>assert.equal(resolve({local:3,future:4,wait:1}),"future"));
test("ties preserve current state",()=>assert.equal(resolve({local:4,future:4}),"wait"));
test("no votes preserves current state",()=>assert.equal(resolve({}),"wait"));
