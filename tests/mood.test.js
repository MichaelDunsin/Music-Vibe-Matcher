import assert from "node:assert/strict";
import test from "node:test";
import handler, { matchMood } from "../api/mood.js";

test("recognizes the sample moods from the app", () => {
  assert.deepEqual(matchMood("I feel nostalgic").labels, ["nostalgic"]);
  assert.deepEqual(matchMood("I’m excited!").labels, ["energetic"]);
  assert.deepEqual(matchMood("I need motivation").labels, ["energetic"]);
});

test("supports stronger, mixed, and negated moods", () => {
  assert.deepEqual(matchMood("happy but nervous").labels, ["happy", "nervous"]);
  assert.deepEqual(matchMood("I'm not happy, I'm worried").labels, ["nervous"]);
  assert.deepEqual(matchMood("Tired, sleepy and sad").labels, ["calm"]);
});

test("signal-free text falls back to calm without claiming a match score", () => {
  assert.deepEqual(matchMood("Hello there"), { labels: ["calm"], scores: [0] });
});

function request(method, body) {
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    json(value) { this.value = value; return this; },
  };
  return handler({ method, body }, res);
}

test("POST handler preserves the Spotify contract with no external calls", () => {
  const result = request("POST", { sentence: "I feel nostalgic" });
  assert.equal(result.code, 200);
  assert.deepEqual(result.value, { emotions: { labels: ["nostalgic"], scores: [1] } });
  assert.equal(result.headers["Cache-Control"], "no-store");
});

test("rejects invalid methods and input", () => {
  assert.equal(request("GET").code, 405);
  for (const body of [undefined, { sentence: "  " }, { sentence: 123 }, { sentence: "a".repeat(501) }]) {
    assert.equal(request("POST", body).code, 400);
  }
});
