const router = require("express").Router();
const ctrl = require("../controllers/bookController");

router.post("/", ctrl.addBook);
router.get("/", ctrl.getBooks);
router.delete("/:id", ctrl.deleteBook);

module.exports = router;