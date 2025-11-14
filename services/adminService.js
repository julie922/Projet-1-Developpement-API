import { getClientsData } from './dataService.js';

export default class AdminService {
  getAllClients() {
    const data = getClientsData();
    return data.clients;
  }

  getClientById(id) {
    const data = getClientsData();
    return data.clients.find(c => c.id === id);
  }

  addClient() {
    return { message: 'Client added successfully' };
  }

  updateClient() {
    return { message: 'Client updated successfully' };
  }

  reserveRoom() {
    return { message: 'Room reserved successfully' };
  }

  cancelReservation() {
    return { message: 'Reservation cancelled successfully' };
  }
}