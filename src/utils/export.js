/**
 * Export utilities for CSV and report generation.
 */
import { CONFIG } from '../config';

/**
 * Convert telemetry history to CSV and trigger download.
 */
export function downloadCSV(history) {
  if (!history || history.length === 0) return;

  const headers = ['Timestamp', 'Voltage (V)', 'Current (A)', 'Power (W)', 'Energy (kWh)', 'Frequency (Hz)', 'Power Factor'];
  const rows = history.map((d) => [
    new Date(d.timestamp).toLocaleString(),
    d.voltage,
    d.current,
    d.power,
    d.energy,
    d.frequency,
    d.powerFactor,
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `energy_report_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Generate a simple text report and download.
 */
export function downloadReport(current, history) {
  const now = new Date();
  const avgVoltage = (history.reduce((s, d) => s + d.voltage, 0) / history.length).toFixed(1);
  const avgCurrent = (history.reduce((s, d) => s + d.current, 0) / history.length).toFixed(2);
  const avgPower = (history.reduce((s, d) => s + d.power, 0) / history.length).toFixed(1);
  const maxPower = Math.max(...history.map((d) => d.power)).toFixed(1);
  const totalEnergy = current?.energy?.toFixed(3) || '0';

  const report = `
═══════════════════════════════════════════════════
    SMART ENERGY MONITORING SYSTEM — REPORT
═══════════════════════════════════════════════════

Generated:     ${now.toLocaleString()}
Device Status: Online
Report Period: Last ${history.length} readings

───────────────────────────────────────────────────
  CURRENT READINGS
───────────────────────────────────────────────────
  Voltage:      ${current?.voltage || 0} V
  Current:      ${current?.current || 0} A
  Power:        ${current?.power || 0} W
  Energy:       ${totalEnergy} kWh
  Frequency:    ${current?.frequency || 0} Hz
  Power Factor: ${current?.powerFactor || 0}

───────────────────────────────────────────────────
  SESSION AVERAGES
───────────────────────────────────────────────────
  Avg Voltage:  ${avgVoltage} V
  Avg Current:  ${avgCurrent} A
  Avg Power:    ${avgPower} W
  Peak Power:   ${maxPower} W

───────────────────────────────────────────────────
  AI PREDICTIONS
───────────────────────────────────────────────────
  Est. Monthly Bill:    ₹${(totalEnergy * CONFIG.UNIT_COST_INR * 30).toFixed(0)}
  Daily Avg Usage:      ${(totalEnergy / Math.max(1, now.getHours())).toFixed(2)} kWh
  Efficiency Score:     ${current?.powerFactor >= 0.9 ? 'Good' : 'Needs Improvement'}

═══════════════════════════════════════════════════
  AI-Powered Smart Energy Monitoring System
  Final Year Major Project
═══════════════════════════════════════════════════
`.trim();

  const blob = new Blob([report], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `energy_report_${now.toISOString().split('T')[0]}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}
