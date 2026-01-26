import { Router } from "express";
import {
    getAllVideo,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
} from "../controller/videoController.js";
import { verifyJWT } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/multerMiddleware.js";

const videorouter = Router();
videorouter.use(verifyJWT)
videorouter.route("/")
.get(getAllVideo)
.post(upload.fields([
    {
        name:"videoFile",
        maxCount:1
    },
    {
        name:"thumbnail",
        maxCount:1
    }
]),publishAVideo)

videorouter.route("/:videoId")
.get(getVideoById)
.delete(deleteVideo)
.patch(upload.single("thumbnail"),updateVideo)

videorouter.route("/toggle/publish/:videoId").patch(togglePublishStatus)

export default videorouter
