import express from 'express';
import AdminController from '../controllers/adminController.js';

export default class AdminRoutes {
  constructor() {
    this.router = express.Router();
    this.adminController = new AdminController();

    this.router.get('/clients', (req, res) => {
      console.log('Getting all clients');
      this.adminController.getAllClients(req, res);
    });
    this.router.get('/clients/:id', (req, res) => {
      console.log(req.params.id);
      this.adminController.getClientById(req, res);
    });
    this.router.post('/clients', (req, res) => {
      console.log(req.body);
      this.adminController.addClient(req, res);
    });
    this.router.put('/clients/:id', (req, res) => {
      console.log(req.params.id, req.body);
      this.adminController.updateClient(req, res);
    });
    this.router.post('/reservations', (req, res) => {
      console.log(req.body);
      this.adminController.reserveRoom(req, res);
    });
    this.router.delete('/reservations/:id', (req, res) => {
      console.log(req.params.id);
      this.adminController.cancelReservation(req, res);
    });
  }
}