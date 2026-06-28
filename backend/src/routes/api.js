const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const bikeController = require('../controllers/bikeController');
const reservationController = require('../controllers/reservationController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rotas de Autenticação (Públicas)
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Rotas de Catálogo (Público para Leitura, Protegido para Inserção)
router.get('/bikes', bikeController.getAllBikes);
router.post('/bikes', authMiddleware, bikeController.addBike);

// Rotas de Reservas (Protegidas)
router.post('/reservations', authMiddleware, reservationController.createReservation);
router.get('/reservations/my', authMiddleware, reservationController.getUserReservations);
router.put('/reservations/:id/cancel', authMiddleware, reservationController.cancelReservation);

// Painel e Gestão do Administrador (Elevadas)
router.get('/admin/reservations', authMiddleware, reservationController.getAllReservationsForAdmin);
router.put('/admin/reservations/:id/status', authMiddleware, reservationController.updateStatusByAdmin);

module.exports = router;