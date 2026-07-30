const express = require("express");
const {createProduct, getAllProducts, updateProduct, deleteProduct } = require("../controllers/productController");
const { userAuth } = require("../middleware/auth");

const router = express.Router();

router.route("/all").get(getAllProducts);
router.route("/:id").put(updateProduct).delete(deleteProduct);
router.route("/create").post(createProduct);

module.exports = router;








