const express = require("express");
const auth = require("../middlewares/auth");
const { list, create, update, remove, report } = require("../controllers/expenseController");

const router = express.Router();

router.use(auth);
router.get("/", list);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);
router.get("/report", report);

module.exports = router;
