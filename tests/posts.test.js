const request = require("supertest")
const app = require("../app")
const { connectDB, disconnectDB } = require("../config/db")

beforeAll(async ()=>{
    await connectDB()
}, 10000)

afterAll(async () => {
    await disconnectDB()
})

test("GET /posts returns 200", async ()=>{
    const response = await request(app).get("/posts")

    expect(response.statusCode).toBe(200)
})

test("POST /posts without JWT returns 401", async ()=>{
    const response = await request(app).post("/posts").send({
        title: "Test post",
        body: "this is a test post"
    })

    expect(response.statusCode).toBe(401)
})

test("POST /posts without title returns 400", async ()=>{
    const response = await request(app).post("/posts").send({
        body: "this is a test post"
    })

    expect(response.statusCode).toBe(400)
})