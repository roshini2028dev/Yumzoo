
const express = require('express');
const firmController = require('../controllers/firmController');
const verifyToken = require('../middleware/verifyToken');


const router = express.Router();

router.post('/add-firm', verifyToken, firmController.addFirm);
console.log('Testing middleware import');

 
console.log('Middleware imported successfully');


router.get('/uploads/:imageName', (req, res) => {
    const imageName = req.params.imageName;
    res.headersSent('Content-Type', 'image/jpeg');
    res.sendFile(path.join(__dirname, '../uploads', imageName));
});

router.delete("/delete-firm/:firmId", firmController.deleteFirmById);

module.exports = router;