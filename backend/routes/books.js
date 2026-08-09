const express = require("express");

const router = express.Router();
const validatebook=require("../middleware/validation")
const authenticatuser = require("../middleware/authenticate")
const bookController = require("../controllers/bookController");


router.get("/",authenticatuser,validatebook, bookController.getAllBooks);
router.post("/",authenticatuser,validatebook,bookController.addbook);
router.get("/:id",authenticatuser,bookController.getbook);
router.put("/:id",authenticatuser,bookController.updatebook);
router.delete("/:id",authenticatuser,bookController.deleteBook)
module.exports = router;