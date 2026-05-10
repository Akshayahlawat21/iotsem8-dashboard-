/**
 * Realistic IoT telemetry simulator.
 * Produces smooth, physically-plausible fluctuations for an Indian household meter.
 */

let state = {
  voltage: 228 + Math.random() * 4,
  current: 2.8 + Math.random() * 0.5,
  power: 0,
  energy: 14.72 + Math.random() * 0.1,
  frequency: 50.0 + (Math.random() - 0.5) * 0.1,
  powerFactor: 0.92 + Math.random() * 0.05,
};

// Smoothing factor — smaller = smoother transitions
const ALPHA = 0.15;

function lerp(current, target, alpha) {
  return current + (target - current) * alpha;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Simulate time-of-day load profile.
 * Returns a multiplier for current draw.
 */
function getLoadMultiplier() {
  const hour = new Date().getHours();
  // Morning peak 7-9, Evening peak 18-22, Night low 0-5
  if (hour >= 18 && hour <= 22) return 1.4 + Math.random() * 0.3; // evening peak
  if (hour >= 7 && hour <= 9) return 1.1 + Math.random() * 0.2;   // morning peak
  if (hour >= 0 && hour <= 5) return 0.4 + Math.random() * 0.15;  // night low
  return 0.8 + Math.random() * 0.3; // normal daytime
}

/**
 * Generate next telemetry sample with realistic drift.
 */
export function getNextSample() {
  const loadMult = getLoadMultiplier();

  // Voltage: Indian grid ~220-240V with minor sags/swells
  const vTarget = 225 + Math.random() * 15 + (Math.random() > 0.95 ? (Math.random() - 0.5) * 10 : 0);
  state.voltage = clamp(lerp(state.voltage, vTarget, ALPHA), 210, 250);

  // Current: depends on load profile
  const iTarget = (2.0 + Math.random() * 3.5) * loadMult;
  state.current = clamp(lerp(state.current, iTarget, ALPHA), 0.1, 15);

  // Power: V * I * PF (with small noise)
  state.power = state.voltage * state.current * state.powerFactor;
  state.power = clamp(state.power + (Math.random() - 0.5) * 5, 0, 4000);

  // Energy: accumulates slowly (kWh) — tiny increment per 3s tick
  state.energy += (state.power / 1000) * (3 / 3600); // 3-second interval
  state.energy = parseFloat(state.energy.toFixed(4));

  // Frequency: 50Hz ± 0.15 Hz
  const fTarget = 50.0 + (Math.random() - 0.5) * 0.3;
  state.frequency = clamp(lerp(state.frequency, fTarget, ALPHA * 0.5), 49.5, 50.5);

  // Power Factor: 0.85 – 0.99
  const pfTarget = 0.90 + Math.random() * 0.09;
  state.powerFactor = clamp(lerp(state.powerFactor, pfTarget, ALPHA * 0.3), 0.80, 0.99);

  return {
    voltage: parseFloat(state.voltage.toFixed(1)),
    current: parseFloat(state.current.toFixed(2)),
    power: parseFloat(state.power.toFixed(1)),
    energy: state.energy,
    frequency: parseFloat(state.frequency.toFixed(2)),
    powerFactor: parseFloat(state.powerFactor.toFixed(2)),
    timestamp: Date.now(),
  };
}

/**
 * Generate historical data for charts (last N minutes).
 */
export function generateHistory(minutes = 10, intervalSec = 3) {
  const points = Math.floor((minutes * 60) / intervalSec);
  const history = [];
  // Temporarily run the simulator to build history
  for (let i = 0; i < points; i++) {
    history.push(getNextSample());
  }
  return history;
}

/**
 * Generate daily energy data for bar charts (last 7 days).
 */
export function generateDailyEnergy() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day) => ({
    day,
    energy: parseFloat((8 + Math.random() * 12).toFixed(1)),
    cost: parseFloat((8 + Math.random() * 12).toFixed(1)) * 7.5,
  }));
}

/**
 * Generate monthly bill prediction data (12 months).
 */
export function generateMonthlyPrediction() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonth = new Date().getMonth();
  return months.map((month, i) => {
    const base = 1200 + Math.random() * 800;
    return {
      month,
      actual: i <= currentMonth ? parseFloat(base.toFixed(0)) : null,
      predicted: parseFloat((base + (Math.random() - 0.3) * 200).toFixed(0)),
    };
  });
}

/**
 * Generate weekly consumption data.
 */
export function generateWeeklyConsumption() {
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  return weeks.map((week) => ({
    week,
    consumption: parseFloat((45 + Math.random() * 35).toFixed(1)),
    target: 60,
  }));
}
