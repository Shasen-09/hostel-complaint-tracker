const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const os = require("os");

process.env.JWT_SECRET = "test-secret";
process.env.JWT_EXPIRES_IN = "1h";

const app = require("../server");
const Complaint = require("../models/complaints");

let database;
let token;

const user = {
  name: "Shasen",
  email: "shasen@example.com",
  password: "password123",
  confirmpassword: "password123",
  room: 101,
};

const complaint = {
  title: "Tap leaking",
  category: "plumbing",
  room: 101,
  description: "Water keeps dripping",
};

beforeAll(async () => {
  database = await MongoMemoryServer.create();
  await mongoose.connect(database.getUri(), {
    runtimeAdapters: { os },
  });

  await request(app).post("/api/user/register").send(user);

  const response = await request(app)
    .post("/api/user/login")
    .send({ email: user.email, password: user.password });

  token = response.body.token;
}, 60000);

afterAll(async () => {
  await mongoose.disconnect();
  await database.stop();
});

test("login fails with a wrong password", async () => {
  const res = await request(app).post("/api/user/login").send({ email: user.email, password: "wrongpassword" });

  expect(res.status).toBe(401);
});

test("cannot register same email twice", async () => {
  const res = await request(app).post("/api/user/register").send(user);
  expect(res.status).toBe(409);
})

test("resident can file a complaint", async () => {
  const res = await request(app).post("/api/v1/resident").set("Authorization", "Bearer " + token).send(complaint);
  expect(res.status).toBe(200);
  expect(res.body.complaint.status).toBe("open");
})

test("empty complaint title gets rejected", async () => {
  const res = await request(app).post("/api/v1/resident").set("Authorization", "Bearer " + token).send({ ...complaint, title: "" });
  expect(res.status).toBe(400);
})

test("cannot see complaints without logging in", async () => {
  const res = await request(app).get("/api/v1/resident/getAllComplaint");
  expect(res.status).toBe(401);
})

test("resident cannot open the admin list", async () => {
  const res = await request(app).get("/api/v1/admin/getComplaint").set("Authorization", "Bearer " + token);
  expect(res.status).toBe(403);
})

test("unresolved complaint older than 3 days is overdue", () => {
  const fourDaysAgo = new Date(Date.now() - 4 * 24 * 60 * 60 * 1000);
  const oldComplaint = new Complaint({ status: "open", createdAt: fourDaysAgo });
  expect(oldComplaint.isOverdue).toBe(true);
})