export const ranges = {
  temperature: [10, 45],
  airLimit: [1, 500],
  capacity: [1, 300],
  delay: [0, 120],
};
export function validateSettings(d) {
  const errors = {};
  for (const [key, [min, max]] of Object.entries(ranges)) {
    const val = Number(d[key]);
    if (d[key] === "" || !Number.isInteger(val) || val < min || val > max)
      errors[key] = "Enter a whole number from " + min + " to " + max + ".";
  }
  for (const key of ["name", "teacher", "department"])
    if (!d[key].trim()) errors[key] = "This field is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))
    errors.email = "Enter a valid contact email.";
  return errors;
}
export function validateNotice(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = "Enter a title.";
  if (!form.message.trim()) errors.message = "Enter a message.";
  if (!form.date) errors.date = "Choose a date.";
  return errors;
}
