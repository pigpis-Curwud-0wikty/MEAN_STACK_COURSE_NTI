const request = require("supertest");
const app = require("./app");

jest.mock("./models/User");
const User = require("./models/User");

describe("GET /users/:id", () => {
  it("should return user data if found", async () => {
    const fakeUser = { name: "Omar", email: "omar@mail.com" };
    User.findById.mockResolvedValue(fakeUser);

    const res = await request(app).get("/users/123");
    expect(res.status).toBe(200);
    expect(res.body).toEqual(fakeUser);
  });

  it("should return 404 if user not found", async () => {
    User.findById.mockResolvedValue(null);

    const res = await request(app).get("/users/999");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "User not found" });
  });

  it("should return 500 if server error occurs", async () => {
    User.findById.mockRejectedValue(new Error("DB failed"));

    const res = await request(app).get("/users/500");
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ error: "Server error" });
  });
});
