// Application Configuration

export const CONFIG = {
  // ─── Blynk Cloud Setup ───
  // Paste your Blynk Auth Token here. 
  // You can find this in your Blynk Console under Device Info.
  BLYNK_TOKEN: 'wUhY0jXAMUyR5BqpOko1VAObhCUODORd',

  // Choose your regional server if necessary (usually the default works)
  // e.g., 'https://blr1.blynk.cloud/external/api' for India/Bangalore server
  BLYNK_BASE_URL: 'https://blr1.blynk.cloud/external/api',

  // ─── Electricity Tariff Configuration ───
  // Cost per unit (kWh) in INR (₹). 
  // Different states have different tariff slabs. Update this value
  // according to your local electricity board's rates.
  // 
  // Examples:
  // Maharashtra (MSEDCL): ~ ₹10 - ₹12 per unit
  // Delhi (BSES): ~ ₹3 - ₹8 per unit
  // Karnataka (BESCOM): ~ ₹7 - ₹8.15 per unit
  // Tamil Nadu (TANGEDCO): ~ ₹4.5 - ₹8 per unit
  UNIT_COST_INR: 7.5, // Default average cost per kWh
};
