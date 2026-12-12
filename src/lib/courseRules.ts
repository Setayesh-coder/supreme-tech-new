export const isRegistrationClosed = (course: {
  registration_end_date?: string | null;
}) => {
  if (!course.registration_end_date) return false;
  return new Date(course.registration_end_date) < new Date();
};
