const router = require("express").Router();
const ctrl = require("../controllers/studentController");

router.post("/", ctrl.addStudent);
router.get("/", ctrl.getStudents);
router.delete("/:id", ctrl.deleteStudent);
router.put("/:id", ctrl.updateStudent);

module.exports = router;