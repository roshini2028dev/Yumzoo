const express = require("express");

const productController = require("../controllers/productController");

const router = express.Router();

router.post("/add-Product/:firmId", productController.addProduct);
router.get("/products/:firmId", productController.getProductsByFirm);


router.get('/uploads/:imageName', (req, res) => {
    const imageName = req.params.imageName;
    res.headersSent('Content-Type', 'image/jpeg');
    res.sendFile(path.join(__dirname, '../uploads', imageName));
});

router.delete("/delete-product/:productId", productController.deleteProductById);


module.exports = router;