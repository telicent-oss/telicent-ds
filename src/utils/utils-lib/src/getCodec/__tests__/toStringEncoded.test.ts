import { uriComponentCodec } from "../getCodec";
import { toStringEncoded, type URLSearchParamsInit } from "../toStringEncoded";

// Expected queries are react-router-dom 6 createSearchParams output.
describe("toStringEncoded", () => {
  it.each<[string, URLSearchParamsInit, string]>([
    ["a string", "q=a b&x=1", "q=a+b&x=1"],
    ["key/value pairs", [["a", "1"], ["a", "2"]], "a=1&a=2"],
    ["a record with an array value", { q: "a b", t: ["x", "y"] }, "q=a+b&t=x&t=y"],
    ["a record with reserved characters", { q: "é&=" }, "q=%C3%A9%26%3D"],
    ["URLSearchParams", new URLSearchParams([["a", "1"]]), "a=1"],
  ])("encodes %s", (_, params, query) => {
    expect(toStringEncoded(params, uriComponentCodec)).toBe(
      `safe=${encodeURIComponent(query)}`,
    );
  });
});
