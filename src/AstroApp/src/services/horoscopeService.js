import { MOCKAPIDATA } from "./mockData";

export const getHoroscope = async (sign = "aries") => {
  try {
    return MOCKAPIDATA[sign].description
  } catch (error) {
    return 'Failed to fetch horoscope.';
  }
};
