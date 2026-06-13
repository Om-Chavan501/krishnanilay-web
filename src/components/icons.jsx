// Centralized icon registry — only what we use, so we don't bundle all of react-icons.
import {
  FaBed, FaBookOpen, FaCalendarAlt, FaCar, FaChild, FaCity, FaCouch,
  FaEnvelope, FaHome, FaLandmark, FaMountain, FaOm, FaPhone, FaPlane,
  FaTimesCircle, FaTrain, FaUmbrellaBeach, FaUsers, FaUtensils, FaWater,
  FaWhatsapp, FaAirbnb,
} from 'react-icons/fa'
import { GiCastle } from 'react-icons/gi'

const REG = {
  FaBed, FaBookOpen, FaCalendarAlt, FaCar, FaChild, FaCity, FaCouch,
  FaEnvelope, FaHome, FaLandmark, FaMountain, FaOm, FaPhone, FaPlane,
  FaTimesCircle, FaTrain, FaUmbrellaBeach, FaUsers, FaUtensils, FaWater,
  FaWhatsapp, FaAirbnb,
  GiCastle,
}

export function Icon({ name, className }) {
  const Cmp = REG[name]
  return Cmp ? <Cmp className={className} /> : null
}

export const ICONS = REG
