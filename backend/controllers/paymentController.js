import Razorpay from 'razorpay';
import crypto from 'crypto';
import dotenv from 'dotenv';
import Order from '../models/Order.js';
import { sendOrderConfirmation } from '../services/emailService.js';

dotenv.config();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_live_dkBywz8CQ8lpa6',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'nMzCinq6XiBlKKB2FDoHqUmB'
});

export const createOrder = async (req, res) => {
  try {
    const { amount, currency, customerName, customerEmail, customerPhone, products } = req.body;

    const options = {
      amount: amount * 100,
      currency: currency || 'INR',
      receipt: `order_${Date.now()}`
    };

    const razorpayOrder = await razorpay.orders.create(options);

    const order = new Order({
      orderId: razorpayOrder.id,
      razorpayOrderId: razorpayOrder.id,
      amount,
      currency: currency || 'INR',
      customerName,
      customerEmail,
      customerPhone,
      products,
      status: 'pending'
    });

    await order.save();

    res.json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_live_dkBywz8CQ8lpa6'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'nMzCinq6XiBlKKB2FDoHqUmB')
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      const order = await Order.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { 
          status: 'completed',
          razorpayPaymentId: razorpay_payment_id
        },
        { new: true }
      );

      if (order) {
        await sendOrderConfirmation({
          customerEmail: order.customerEmail,
          customerName: order.customerName,
          orderId: order.orderId,
          amount: order.amount,
          products: order.products
        });
      }

      res.json({ success: true, message: 'Payment verified successfully' });
    } else {
      await Order.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { status: 'failed' }
      );

      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
