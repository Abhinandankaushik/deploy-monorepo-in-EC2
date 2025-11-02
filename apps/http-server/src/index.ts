import express from "express"
import { client } from "@repo/db/client"
const app = express();

app.get("/", (req, res) => {
    res.send("hello from http server")
})

app.get("/signup", async (req, res) => {

    const { username, password } = req.body
    const user = await client.user.create({
        data: {
            username,
            password
        }
    })

    res.json({
        message: "signup successful",
        user
    })
})

app.listen(3000, () => console.log("http server runnig on 3000"))