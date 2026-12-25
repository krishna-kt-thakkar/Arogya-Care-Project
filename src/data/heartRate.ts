// Bluetooth SIG "Heart Rate Measurement" (0x2A37). Pure, so it can be unit tested.
export interface HeartReading { bpm: number; contact: boolean }

/** Returns null for a truncated packet or a value outside 30..250. */
export function parseHeartRate(v: DataView): HeartReading | null {
  if (v.byteLength < 2) return null;
  const flags = v.getUint8(0);
  const wide = (flags & 0x01) !== 0;
  if (wide && v.byteLength < 3) return null;
  const bpm = wide ? v.getUint16(1, true) : v.getUint8(1);
  if (bpm < 30 || bpm > 250) return null;
  // Bit 2 says the sensor reports skin contact; bit 1 says it has contact.
  const contact = (flags & 0x04) === 0 || (flags & 0x02) !== 0;
  return { bpm, contact };
}
