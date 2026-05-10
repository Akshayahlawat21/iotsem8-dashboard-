import axios from 'axios';
import { CONFIG } from '../config';

const api = axios.create({
  baseURL: CONFIG.BLYNK_BASE_URL,
  timeout: 5000,
});

/**
 * Fetch all virtual pin values from Blynk Cloud.
 * Returns { V0, V1, V2, V3, V4, V5 }
 */
export async function fetchSensorData() {
  try {
    const response = await api.get(`/getAll`, {
      params: { token: CONFIG.BLYNK_TOKEN },
    });
    return {
      success: true,
      data: {
        voltage: parseFloat(response.data.v0 || response.data.V0) || 0,
        current: parseFloat(response.data.v1 || response.data.V1) || 0,
        power: parseFloat(response.data.v2 || response.data.V2) || 0,
        energy: parseFloat(response.data.v3 || response.data.V3) || 0,
        frequency: parseFloat(response.data.v4 || response.data.V4) || 0,
        powerFactor: parseFloat(response.data.v5 || response.data.V5) || 0,
      },
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Check device connectivity status.
 */
export async function checkDeviceStatus() {
  try {
    const response = await api.get(`/isHardwareConnected`, {
      params: { token: CONFIG.BLYNK_TOKEN },
    });
    return { online: response.data === true };
  } catch {
    return { online: false };
  }
}

export default api;
