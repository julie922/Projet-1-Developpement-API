import AdminService from '../services/adminService.js';

export default class AdminController {
  constructor() {
    this.adminService = new AdminService();
    this.getAllClients = this.getAllClients.bind(this);
    this.getClientById = this.getClientById.bind(this);
    this.addClient = this.addClient.bind(this);
    this.updateClient = this.updateClient.bind(this);
    this.reserveRoom = this.reserveRoom.bind(this);
    this.cancelReservation = this.cancelReservation.bind(this);
  }

  getAllClients(req, res) {
    const clients = this.adminService.getAllClients();
    res.json(clients);
  }

  getClientById(req, res) {
    const client = this.adminService.getClientById(parseInt(req.params.id));
    if (client) {
      res.json(client);
    } else {
      res.status(404).json({ message: 'Client not found' });
    }
  }

  addClient(req, res) {
    const message = this.adminService.addClient();
    res.json(message);
  }

  updateClient(req, res) {
    const message = this.adminService.updateClient();
    res.json(message);
  }

  reserveRoom(req, res) {
    const message = this.adminService.reserveRoom();
    res.json(message);
  }

  cancelReservation(req, res) {
    const message = this.adminService.cancelReservation();
    res.json(message);
  }
}