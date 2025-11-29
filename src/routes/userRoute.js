import {Router} from 'express'
import { registeruser } from '../controller/contRegisteruser.js'
import {upload} from "../middlewares/multerMiddleware.js"
import { login } from '../controller/contRegisteruser.js'
import { logout } from '../controller/contRegisteruser.js'
import { verifyJWT } from '../middlewares/authMiddleware.js'

const userrouter = Router()

userrouter.route("/register").post(
    upload.fields([
        {
            name:"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),registeruser
)
userrouter.route("/login").post(login)

//secured routes
userrouter.route("/logout").post(verifyJWT, logout)

export default userrouter