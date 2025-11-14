import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const hotelPath = path.join(__dirname, '..', 'hotel.json');
const clientsPath = path.join(__dirname, '..', 'clients.json');

// Cache data to avoid reading files repeatedly
let hotelData = null;
let clientsData = null;

function loadHotelData() {
  if (!hotelData) {
    hotelData = JSON.parse(fs.readFileSync(hotelPath, 'utf8'));
  }
  return hotelData;
}

function loadClientsData() {
  if (!clientsData) {
    clientsData = JSON.parse(fs.readFileSync(clientsPath, 'utf8'));
  }
  return clientsData;
}

function getHotelData() {
  return loadHotelData();
}

function getClientsData() {
  return loadClientsData();
}

export { getHotelData, getClientsData };