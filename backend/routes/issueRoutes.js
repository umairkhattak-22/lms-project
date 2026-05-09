const router = require("express").Router();
const ctrl = require("../controllers/issueController");

router.post("/issue", ctrl.issueBook);
router.get("/", ctrl.getIssued);
router.put("/return/:id", ctrl.returnBook);

module.exports = router;