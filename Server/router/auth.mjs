import express from "express"
import * as authController from "../controller/auth.mjs"
import { isAuth } from "../middleware/auth.mjs"
import path from "path"
import { fileURLToPath } from "url"

const router = express.Router()

const __dirname = path.dirname(fileURLToPath(import.meta.url))

router.get("/login", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../../Client/login/index.html")
    )
})

router.get("/signup", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../../Client/signup/signup.html")
    )
})

// 회원가입
// http://127.0.0.1:8080/auth/signup (POST)
router.post("/signup", authController.signup)

// 로그인
// http://127.0.0.1:8080/auth/login (POST)
router.post("/login", authController.login)

// 로그인 유지 체크
// http://127.0.0.1:8080/auth/me (get)
router.get("/me", isAuth, authController.me)

export default router







