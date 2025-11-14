import { getHotelData } from './dataService.js';

export default class UserService {
  getHotelInfo() {
    const data = getHotelData();
    const { rooms, ...hotelInfo } = data;
    return hotelInfo;
  }

  getAllRooms() {
    const data = getHotelData();
    return data.rooms;
  }

  getRoomById(id) {
    const data = getHotelData();
    return data.rooms.find(r => r.id === id);
  }

  reserveRoom() {
    return { message: 'Room reserved successfully' };
  }

  cancelReservation() {
    return { message: 'Reservation cancelled successfully' };
  }
}