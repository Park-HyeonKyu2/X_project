import express from "express"
import { config } from "./config.mjs"
import { connectDB } from "./db/database.mjs"
import authRouter from "./router/auth.mjs"
import postsRouter from "./router/posts.mjs"
import path from "path"
import { fileURLToPath } from "url"
import dns from "node:dns"

dns.setServers(["8.8.8.8", "1.1.1.1"])
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json())
app.use(express.static(path.join(__dirname, "../Client")))

app.get("/", (req, res) => {
    res.redirect("/auth/login")
})

app.use("/auth", authRouter)
app.use("/post", postsRouter)

app.use((req, res) => {  // auth나 post 경로로 가지 않은 경우 404를 띄운다.
    res.sendStatus(404)
})

connectDB().then(() => {
    app.listen(config.host.port, () => {
        console.log("DB/웹 서버 실행 중...")
    })
}).catch(console.error)





























