// The whole crew stays until the last order is complete, with no pay rounding.
const crewPayPerHour = 6 * 42;
export const maxMinutes = 90;
export const shifts = [
  { day: 'Monday', slack: 60 },
  { day: 'Friday', slack: 15 },
];

function finishTime(offsetMinutes: number) {
  const minutes = 4 * 60 + offsetMinutes;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')} pm`;
}

export function compareFinish(delay: number, slack: number) {
  const overtime = Math.max(0, delay - slack);
  const pay = (minutes: number) => (minutes * crewPayPerHour) / 60;
  const percent = (minutes: number) => `${minutes * 50 / maxMinutes}%`;

  return {
    timing: delay
      ? `Finish moves from ${finishTime(-slack)} to ${finishTime(delay - slack)}`
      : `Finishes on schedule at ${finishTime(-slack)}`,
    cost: `$${pay(overtime)}`,
    overtimeLabel: `${overtime} min overtime`,
    saved: `$${pay(Math.min(15, overtime))}`,
    start: percent(maxMinutes - slack),
    absorbed: percent(delay - overtime),
    overtime: percent(overtime),
  };
}
