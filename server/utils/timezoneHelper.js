import moment from "moment-timezone";

const TIMEZONE = "Asia/Kolkata";

/**
 * Returns a moment object representing the exact current time in Asia/Kolkata.
 */
export const getNowIST = () => {
  return moment.tz(TIMEZONE);
};

/**
 * Returns today's date in YYYY-MM-DD format as per Asia/Kolkata timezone.
 */
export const getTodayDateStringIST = () => {
  return moment.tz(TIMEZONE).format("YYYY-MM-DD");
};

/**
 * Parses a shift time string like "09:00" and returns a full moment object
 * for today in Asia/Kolkata timezone at that time.
 */
export const getShiftTimeIST = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return moment.tz(TIMEZONE).set({ hour: hours, minute: minutes, second: 0, millisecond: 0 });
};

/**
 * Returns a moment object for the start of the current week (Monday) in Asia/Kolkata.
 */
export const getWeekStartIST = (dateObj = null) => {
  const m = dateObj ? moment.tz(dateObj, TIMEZONE) : moment.tz(TIMEZONE);
  // isoWeekday(1) means Monday
  return m.startOf('isoWeek');
};

/**
 * Formats a moment object to YYYY-MM-DD.
 */
export const formatDateString = (momentObj) => {
  return momentObj.format("YYYY-MM-DD");
};

/**
 * Formats a Date object to hh:mm:ss A string in Asia/Kolkata timezone.
 */
export const formatTimeIST = (dateObj) => {
  if (!dateObj) return "N/A";
  return moment(dateObj).tz(TIMEZONE).format("hh:mm:ss A");
};

