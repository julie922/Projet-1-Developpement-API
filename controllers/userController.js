import UserService from '../services/userService.js';

export default class UserController {
  constructor() {
    this.userService = new UserService();
    this.getHotelInfo = this.getHotelInfo.bind(this);
    this.getAllRooms = this.getAllRooms.bind(this);
    this.getRoomById = this.getRoomById.bind(this);
    this.reserveRoom = this.reserveRoom.bind(this);
    this.cancelReservation = this.cancelReservation.bind(this);
  }

  getHotelInfo(req, res) {
    const hotelInfo = this.userService.getHotelInfo();
    res.json(hotelInfo);
  }

  getAllRooms(req, res) {
    const rooms = this.userService.getAllRooms();
    res.json(rooms);
  }

  getRoomById(req, res) {
    const room = this.userService.getRoomById(parseInt(req.params.id));
    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  }

  reserveRoom(req, res) {
    const message = this.userService.reserveRoom();
    res.json(message);
  }

  cancelReservation(req, res) {
    const message = this.userService.cancelReservation();
    res.json(message);
  }
}