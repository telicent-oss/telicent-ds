import { Codec } from "./getCodec";

// Same shape react-router-dom 6 exported; kept public so consumers still compile.
export type URLSearchParamsInit =
  | string
  | [string, string][]
  | Record<string, string | string[]>
  | URLSearchParams;

// Array values in a record expand to repeated keys (`t=x&t=y`), as
// react-router's createSearchParams did. Native URLSearchParams would join them.
const toSearchParams = (init: URLSearchParamsInit) =>
  typeof init === "string" ||
  Array.isArray(init) ||
  init instanceof URLSearchParams
    ? new URLSearchParams(init)
    : new URLSearchParams(
        Object.entries(init).flatMap(([key, value]) =>
          (Array.isArray(value) ? value : [value]).map(
            (v): [string, string] => [key, v],
          ),
        ),
      );

export const toStringEncoded = (params: URLSearchParamsInit, codec: Codec) =>
  `${codec.param}=${codec.encode(`${toSearchParams(params)}`)}`;
