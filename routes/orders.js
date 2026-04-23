import express from 'express';
import { createOrder, getUserOrders, getOrderById, updateOrderStatus, deleteOrder, getAllOrders } from '../controllers/orderController.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, createOrder);
router.get('/admin/all', authMiddleware, adminMiddleware, getAllOrders);
router.get('/', authMiddleware, getUserOrders);
router.get('/:id', authMiddleware, getOrderById);
router.put('/:id/status', authMiddleware, adminMiddleware, updateOrderStatus);
router.delete('/:id', authMiddleware, adminMiddleware, deleteOrder);

export default router;
