import { createApi, createRequestApi } from "../index";

describe("createRequestApi", () => {
  it("creates an axios instance that sends cookies to the base URL", () => {
    const { instance } = createRequestApi("https://api.example.telicent.live");

    expect(instance.defaults.withCredentials).toBe(true);
    expect(instance.defaults.baseURL).toBe("https://api.example.telicent.live");
  });

  it("returns the same instance from build", () => {
    const api = createRequestApi();

    expect(api.build().instance).toBe(api.instance);
  });

  it("no longer offers withSessionHandling", () => {
    expect(createRequestApi()).not.toHaveProperty("withSessionHandling");
  });

  it("keeps createApi as an alias", () => {
    expect(createApi).toBe(createRequestApi);
  });
});
