const mongoose = require('mongoose');

const sellerAuthSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'User name is required'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'User name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address']
  },
  mobileNumber: {
    type: Number,
    required: [true, 'Mobile number is required'],
    unique: true,
    trim: true,
    match: [/^\+?[0-9]{7,15}$/, 'Please enter a valid mobile number']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  confirmPassword: {
    type: String,
    required: [true, 'Confirm password is required'],
    validate: {
      validator: function (value) {
        // this only works on save() and create()
        return value === this.password;
      },
      message: 'Passwords do not match' 
    }
  },
  isSeller: {
    type: Boolean,
    required: [true, 'isSeller is required'],
  },
}, { timestamps: true });

module.exports = mongoose.model('userAuths', sellerAuthSchema);
