
const mongoose = require('mongoose');

const firmSchema = new mongoose.Schema({
  firmName: { 
    type: String, 
    required: true,
    
  },
  
  area: { 
    type: String, 
   
  },
  category: { 
    type: [{
      type: String,
      enum:['veg', 'non-veg']
    }], 
    
  },
  region: {
    type: [{
      type: String,
      enum:['north-indian', 'south-indian'] 
    }]
  },
  offer: {
    type: String,
  },
  image: {
    type: String,
  },

  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor'
    
  },
  product: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }]
});
const Firm = mongoose.model('Firm', firmSchema);
module.exports = Firm;