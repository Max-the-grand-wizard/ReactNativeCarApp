import axios from 'axios';

const API_URL = 'http://192.168.81.1:5000/bilar';

export const getBilar = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;  // Returnerar listan med bilar
  } catch (error) {
    console.error('Fel vid hämtning av bilar:', error);
    return [];
  }
};
