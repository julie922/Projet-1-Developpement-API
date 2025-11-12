import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hotelPath = path.join(__dirname, '..', 'hotel.json');
const clientsPath = path.join(__dirname, '..', 'clients.json');

function getHotelData() {
  const data = fs.readFileSync(hotelPath, 'utf8');
  return JSON.parse(data);
}

function getClientsData() {
  const data = fs.readFileSync(clientsPath, 'utf8');
  return JSON.parse(data);
}

export { getHotelData, getClientsData };