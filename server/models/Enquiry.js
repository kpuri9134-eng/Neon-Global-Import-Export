const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    source: { type: String, enum: ['hero-panel', 'global-cta'], required: true },
    enquiryType: { type: String, required: true, trim: true },
    transportMethod: { type: String, trim: true, default: '' },
    originCountry: { type: String, trim: true, default: '' },
    destinationCountry: { type: String, trim: true, default: '' },
    productCategory: { type: String, trim: true, default: '' },
    companyName: { type: String, trim: true, default: '' },
    email: { type: String, required: true, trim: true, lowercase: true },
    details: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
