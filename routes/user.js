import express from 'express';
import UserController from '../controllers/userController.js';

export default class UserRoutes {
  constructor() {
    this.router = express.Router();
    this.userController = new UserController();

    this.router.get('/hotel', (req, res) => {
      console.log('Getting hotel info');
      this.userController.getHotelInfo(req, res);
    });
    this.router.get('/chambres', (req, res) => {
      console.log('Getting all rooms');
      this.userController.getAllRooms(req, res);
    });
    this.router.get('/chambres/:id', (req, res) => {
      console.log(req.params.id);
      this.userController.getRoomById(req, res);
    });
    this.router.post('/reservations', (req, res) => {
      console.log(req.body);
      this.userController.reserveRoom(req, res);
    });
    this.router.delete('/reservations/:id', (req, res) => {
      console.log(req.params.id);
      this.userController.cancelReservation(req, res);
    });
  }
}