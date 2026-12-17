const product = require('../module/product');
const multer = require('multer');
const Firm = require('../module/firm');
const path = require('path');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

const addProduct = async (req, res) => {
    try {
        const { productName, price, description, category, bestSeller} = req.body;
        const image = req.file ? req.file.path : undefined; 

        const firmId = req.params.firmId;
        const firm = await Firm.findById(firmId);

        if (!firm) {
            console.log(firmId);
            return res.status(404).json({
                message: 'Firm not found'
            });
            console.log(firmId);
        }
        const Product = new product({
          productName,
          price,
          description,
          category,
          bestSeller,
          image,
          firm: firm._id
        });
        const savedProduct = await Product.save();

        firm.product.push(savedProduct._id);
        await firm.save();
        return res.status(201).json({savedProduct});
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
}

const getProductsByFirm = async (req, res) => {
    try {
        const firmId = req.params.firmId;
        const firm = await Firm.findById(firmId).populate('product');

        if (!firm) {
            return res.status(404).json({
                message: 'Firm not found'
            });
        }
        const RestaurentName = firm.firmName;
        return res.status(200).json({ restaurentName: RestaurentName, products: firm.product });
    }
    catch (error) {
        console.log(error); 
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

const deleteProductById = async (req, res) => {
    try {
        const productId = req.params.productId;
        const deleteProduct = await product.findByIdAndDelete(productId);

        if (!deleteProduct) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports ={ addProduct:[upload.single('image'), addProduct], getProductsByFirm, deleteProductById };