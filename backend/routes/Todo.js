
const {get_all_todo,update_todo} = require("../controllers/AdminController.js");
const router = require("express").Router();

router.get("/api/get_all_todo",get_all_todo);
router.put("/api/update_todo/:id",update_todo);

module.exports = router;
