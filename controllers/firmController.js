
const Firm = require('../module/firm');
const Vendor = require('../module/Vendor');
const multer = require('multer');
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

const addFirm = async (req, res) => {
    try {
        const { firmName, area, category, region, offer } = req.body;
        const image = req.file ? req.file.path : undefined;

        const vendor = await Vendor.findById(req.vendorId);

        if (!vendor) {
            return res.status(404).json({
                message: 'Vendor not found'
            });
        }

        const existingFirm = await Firm.findOne({ firmName });

        if (existingFirm) {
            return res.status(409).json({
                message: 'Firm already exists'
            });
        }

        const firm = new Firm({
            firmName,
            area,
            category,
            region,
            offer,
            image,
            vendor: req.vendorId
        });

        const savedFirm = await firm.save();

        vendor.firm.push(savedFirm._id);
        await vendor.save();

        return res.status(201).json({
            message: 'Firm added successfully',
            firm: savedFirm
        });

    } catch (error) {
        console.log(error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Firm already exists'
            });
        }

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

const deleteFirmById = async (req, res) => {
     try {
            const firmId = req.params.firmId;
            const deleteFirm = await Firm.findByIdAndDelete(firmId);
    
            if (!deleteFirm) {
                return res.status(404).json({
                    message: 'Firm not found'
                });
            }
    
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: 'Internal server error'
            });
        }
};

module.exports = { addFirm: [upload.single('image'), addFirm], deleteFirmById };