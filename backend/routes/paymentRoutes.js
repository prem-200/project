import express from 'express';
import { createOrder, verifyPayment, getAllOrders } from '../controllers/paymentController.js';

const router = express.Router();

router.post('/create-order', createOrder);
router.post('/verify-payment', verifyPayment);
router.get('/orders', getAllOrders);

export default router;
