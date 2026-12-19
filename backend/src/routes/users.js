// DEV 1 — Profile, Search, Suggestions. Пайваст дар app.js: /api/users
import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import validate from "../middleware/validate.js"
import { updateProfileSchema, experienceSchema, educationSchema, skillSchema } from "../schemas/user.schema.js"
import * as usersController from "../controllers/usersController.js"

const router = express.Router()
router.use(authMiddleware)

// /search, /suggestions ва /me бояд пеш аз /:id бошанд
router.get("/search", usersController.searchUsers)
router.get("/suggestions", usersController.getSuggestions)

router.put("/me", validate(updateProfileSchema), usersController.updateProfile)

router.post("/me/experience", validate(experienceSchema), usersController.addExperience)
router.put("/me/experience/:expId", validate(experienceSchema), usersController.updateExperience)
router.delete("/me/experience/:expId", usersController.deleteExperience)

router.post("/me/education", validate(educationSchema), usersController.addEducation)
router.delete("/me/education/:eduId", usersController.deleteEducation)

router.post("/me/skills", validate(skillSchema), usersController.addSkill)
router.delete("/me/skills", validate(skillSchema), usersController.deleteSkill)

router.get("/:id", usersController.getUserById)
router.post("/:id/follow", usersController.toggleFollow)
router.post("/:id/endorsements", validate(skillSchema), usersController.toggleEndorsement)

export default router
