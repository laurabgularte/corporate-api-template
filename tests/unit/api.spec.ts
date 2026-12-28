process.env.NODE_ENV = "test";
process.env.API_KEY = "test-key";
process.env.LOG_LEVEL = "error";

import request from "supertest";
import { app } from "../../src/app";

const post = () =>
  request(app).post("/api/v1/users").set("X-API-KEY", "test-key");

describe("API", () => {
  it("rejeita requisição sem chave", async () => {
    await request(app).get("/api/v1/users").expect(401);
  });

  it("responde 400 para JSON inválido", async () => {
    await post()
      .set("Content-Type", "application/json")
      .send('{"name":')
      .expect(400);
  });

  it("aplica a role padrão e normaliza o e-mail", async () => {
    const res = await post()
      .send({ name: "Ana", email: " Ana@X.com " })
      .expect(201);
    expect(res.body.data).toMatchObject({ role: "USER", email: "ana@x.com" });
  });
});
