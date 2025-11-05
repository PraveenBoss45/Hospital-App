export const menuData = [
  {
    label: "Dashboard",
    link: "/"
  },
  {
    label: "Appointments",
    children: [
      { label: "All Appointments", link: "/appointments" },
      { label: "New Appointment", link: "/appointments/new" },
      { label: "Appointment Calendar", link: "/appointments/calendar" }
    ]
  },
  {
    label: "Patients",
    children: [
      { label: "All Patients", link: "/patients" },
      { label: "Register Patient", link: "/patients/register" },
      { label: "Inpatient List", link: "/patients/inpatients" },
      { label: "Discharge List", link: "/patients/discharge" }
    ]
  },
  {
    label: "Doctors",
    children: [
      { label: "All Doctors", link: "/doctors" },
      { label: "Add Doctor", link: "/doctors/add" },
      { label: "Doctor Dashboard", link: "/doctors/dashboard" },
      { label: "Schedules", link: "/doctors/schedules" }
    ]
  },
  {
    label: "Billing",
    children: [
      { label: "Invoices", link: "/billing/invoices" },
      { label: "Payments", link: "/billing/payments" }
    ]
  },
  {
    label: "Reports",
    children: [
      { label: "Appointment Reports", link: "/reports/appointments" },
      { label: "Patient Statistics", link: "/reports/statistics" },
      { label: "Revenue", link: "/reports/revenue" }
    ]
  },
  {
    label: "Feedback",
    link: "/feedback"
  }
];
