// hours.js: the cafe's opening hours, and the sign at the top of the page that says whether it is open.
// Nothing here touches the page, so check.mjs can test every function on its own.
//
// HOURS has one entry for each day, in the order JavaScript numbers them: date.getDay() is 0 on Sunday,
// 1 on Monday, and so on to 6 on Saturday. A day is null when the cafe is closed all day, or the opening
// and closing times as 24-hour text: { open: '07:30', close: '21:00' }. The closing time itself is closed.

export const HOURS = [
  { open: '08:00', close: '14:00' },   // Sunday
  { open: '07:30', close: '21:00' },   // Monday
  null,                                // Tuesday: closed
  { open: '07:30', close: '21:00' },   // Wednesday
  { open: '07:30', close: '21:00' },   // Thursday
  { open: '07:30', close: '23:00' },   // Friday
  { open: '08:00', close: '23:00' },   // Saturday
];

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const SOON = 30;                 // "Closing soon" in the last 30 minutes

// '21:00' becomes '9:00 pm', '07:30' becomes '7:30 am', '12:00' is '12:00 pm' and '00:15' is '12:15 am'.
export function formatTime(time) {
  const [h, m] = time.split(':').map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

export function toMinutes(time) {
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new Error('Use HH:MM in 24-hour time');
  }
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

function minuteOfDay(date) {
  return date.getHours() * 60 + date.getMinutes();
}

export function isOpen(hours, date) {
  const day = hours[date.getDay()];
  if (!day) return false;
  const now = minuteOfDay(date);
  return now >= toMinutes(day.open) && now < toMinutes(day.close);
}

export function statusText(hours, date) {
  const day = date.getDay();
  const now = minuteOfDay(date);
  if (isOpen(hours, date)) {
    const end = hours[day].close;
    const label = toMinutes(end) - now <= SOON ? 'Closing soon, at ' : 'Open now, until ';
    return label + formatTime(end);
  }
  // Include next week's same day for a shop that opens only once a week.
  for (let offset = 0; offset <= 7; offset++) {
    const next = (day + offset) % 7;
    const slot = hours[next];
    if (!slot || (offset === 0 && now >= toMinutes(slot.open))) continue;
    const when = offset === 0 ? '' : offset === 1 ? 'tomorrow ' : DAY_NAMES[next] + ' ';
    return 'Closed now, opens ' + when + 'at ' + formatTime(slot.open);
  }
  return 'Closed for now';
}
