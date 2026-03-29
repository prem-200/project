import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true
  },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'INR'
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  products: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number
  }]
}, {
  timestamps: true
});

export default mongoose.model('Order', orderSchema);
