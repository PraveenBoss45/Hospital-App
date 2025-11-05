import React, { useState } from "react";
import {
  Card, CardHeader, CardContent, CardActions,
  Typography, TextField, Button, Grid,
  Select, MenuItem, FormControl, InputLabel,
  Checkbox, FormControlLabel, Divider, Chip,
  Snackbar, Radio, RadioGroup, FormHelperText,
  Avatar, Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions
} from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from "dayjs";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';

const DOCTOR_LIST = [
  { label: "Dr. PRAVEEN – Cardiology", department: "Cardiology" },
  { label: "Dr. ROHIT – Dermatology", department: "Dermatology" },
  { label: "Dr. Arjun – Pediatrics", department: "Pediatrics" },
  { label: "Dr. Gupta – General Medicine", department: "General Medicine" }
];
const DEPARTMENT_LIST = ["Cardiology", "Dermatology", "Pediatrics", "General Medicine"];
const VISIT_TYPE = ["New", "Follow-up"];

const INITIAL_FORM = {
  patient: "", phone: "", email: "",
  doctor: "", department: "",
  date: null, time: null, visitType: "", notes: "", consent: false
};

function validate(form) {
  const errs = {};
  if (!form.patient) errs.patient = "Required";
  if (!form.phone) errs.phone = "Required";
  else if (!/^\d{10}$/.test(form.phone)) errs.phone = "Enter 10 digit number";
  if (form.email && !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
  if (!form.doctor) errs.doctor = "Required";
  if (!form.department) errs.department = "Required";
  if (!form.date || !dayjs(form.date).isAfter(dayjs().subtract(1, 'day')))
    errs.date = "Future date required";
  if (!form.time) errs.time = "Required";
  if (!form.visitType) errs.visitType = "Required";
  if (form.notes && form.notes.length > 200) errs.notes = "Max 200 chars";
  if (!form.consent) errs.consent = "Required";
  return errs;
}

function getDoctorInitials(name) {
  return name?.split("–")[0]?.split(" ")
    .filter(s => s[0]?.match(/[A-Z]/i)).map(s => s[0]).join(""); // e.g. DR
}

export default function Appointment() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [appointments, setAppointments] = useState([]);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toCancel, setToCancel] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f =>
      ({ ...f, [name]: type === "checkbox" ? checked : value })
    );
  };

  const handleDate = date => setForm(f => ({ ...f, date }));
  const handleTime = time => setForm(f => ({ ...f, time }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length === 0) {
      setAppointments(appts => [
        ...appts, { ...form, id: Date.now(), status: "Booked" }
      ]);
      setForm(INITIAL_FORM);
      setSnackbar(true);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleRemove = id => {
    setAppointments(appts => appts.filter(a => a.id !== id));
    setDialogOpen(false);
    setToCancel(null);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Grid container spacing={4} sx={{ mt: 10, px: { xs: 1, sm: 4 } }}>
        <Grid item xs={12} md={8} lg={6}>
          <Card elevation={4}>
            <CardHeader
              avatar={<AssignmentIndIcon color="primary" />}
              title="Book Appointment"
              subheader="Fill the form to schedule"
              sx={{ pb: 0 }}
            />
            <CardContent>
              <form noValidate onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Patient Name" name="patient" value={form.patient}
                      onChange={handleChange} fullWidth required size="small"
                      error={!!errors.patient} helperText={errors.patient}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Phone Number" name="phone" value={form.phone}
                      onChange={handleChange} fullWidth required size="small"
                      error={!!errors.phone} helperText={errors.phone} inputProps={{ maxLength: 10 }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email" name="email" value={form.email}
                      onChange={handleChange} fullWidth size="small"
                      error={!!errors.email} helperText={errors.email}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth required size="small" error={!!errors.doctor}>
                      <InputLabel>Doctor</InputLabel>
                      <Select
                        label="Doctor" name="doctor" value={form.doctor}
                        onChange={e => {
                          const doctor = DOCTOR_LIST.find(d => d.label === e.target.value);
                          setForm(f => ({
                            ...f, doctor: doctor.label, department: doctor.department
                          }));
                        }}
                      >
                        {DOCTOR_LIST.map(d =>
                          <MenuItem key={d.label} value={d.label}>{d.label}</MenuItem>
                        )}
                      </Select>
                      <FormHelperText>{errors.doctor}</FormHelperText>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth required size="small" error={!!errors.department}>
                      <InputLabel>Department</InputLabel>
                      <Select
                        label="Department" name="department" value={form.department}
                        onChange={handleChange}>
                        {DEPARTMENT_LIST.map(dep =>
                          <MenuItem key={dep} value={dep}>{dep}</MenuItem>
                        )}
                      </Select>
                      <FormHelperText>{errors.department}</FormHelperText>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <DatePicker
                      label="Appointment Date"
                      value={form.date}
                      onChange={handleDate}
                      disablePast
                      slotProps={{
                        textField: {
                          fullWidth: true, size: "small",
                          error: !!errors.date, helperText: errors.date
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TimePicker
                      label="Appointment Time"
                      value={form.time}
                      minTime={dayjs().hour(9).minute(0)}
                      maxTime={dayjs().hour(17).minute(0)}
                      onChange={handleTime}
                      slotProps={{
                        textField: {
                          fullWidth: true, size: "small",
                          error: !!errors.time, helperText: errors.time
                        }
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <FormControl>
                      <RadioGroup
                        row name="visitType" value={form.visitType} onChange={handleChange}
                      >
                        {VISIT_TYPE.map(type =>
                          <FormControlLabel
                            key={type} value={type} control={<Radio />} label={type}
                          />
                        )}
                      </RadioGroup>
                      {errors.visitType && <FormHelperText error>{errors.visitType}</FormHelperText>}
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Symptoms / Notes" name="notes" value={form.notes}
                      onChange={handleChange} fullWidth multiline rows={2} size="small"
                      error={!!errors.notes} helperText={errors.notes || "Max 200 chars"}
                      inputProps={{ maxLength: 200 }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          name="consent" checked={form.consent}
                          onChange={handleChange}
                        />
                      }
                      label="I agree to clinic policies"
                    />
                    {errors.consent && <FormHelperText error>{errors.consent}</FormHelperText>}
                  </Grid>
                </Grid>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item>
                    <Button
                      type="submit" variant="contained"
                      disabled={Object.keys(validate(form)).length > 0}
                    >Submit</Button>
                  </Grid>
                  <Grid item>
                    <Button type="button" onClick={handleReset}>Reset</Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Divider sx={{ mt: 5, mb: 3 }} />
        </Grid>

        {appointments.length > 0 && (
          <Grid item xs={12}>
            <Typography variant="h5" sx={{ mb: 2 }}>Upcoming Appointments</Typography>
            <Grid container spacing={2}>
              {appointments.map(app => (
                <Grid item xs={12} sm={6} md={4} key={app.id}>
                  <Card>
                    <CardHeader
                      avatar={
                        <Avatar>
                          {getDoctorInitials(app.doctor)}
                        </Avatar>
                      }
                      title={app.doctor}
                      subheader={app.department}
                    />
                    <CardContent>
                      <Typography>
                        <b>Date:</b> {dayjs(app.date).format("DD MMM YYYY")}
                      </Typography>
                      <Typography>
                        <b>Time:</b> {dayjs(app.time).format("hh:mm A")}
                      </Typography>
                      <Typography>
                        <b>Patient:</b> {app.patient}
                      </Typography>
                      <Typography>
                        <b>Phone:</b> {app.phone}
                      </Typography>
                      {app.notes && (
                        <Typography sx={{ fontStyle: "italic" }}>
                          {app.notes}
                        </Typography>
                      )}
                      <Chip
                        label={app.visitType}
                        color={app.visitType === "New" ? "info" : "warning"}
                        size="small"
                        sx={{ mt: 1, mr: 1 }}
                      />
                      <Chip
                        label={app.status}
                        color="success"
                        size="small"
                        sx={{ mt: 1 }}
                      />
                    </CardContent>
                    <CardActions>
                      {/* <Button size="small" startIcon={<EditIcon />}>Edit</Button> */}
                      <Button size="small" color="error" startIcon={<DeleteIcon />}
                        onClick={() => { setToCancel(app.id); setDialogOpen(true); }}
                      >Cancel</Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        )}
      </Grid>
      <Snackbar
        open={snackbar}
        onClose={() => setSnackbar(false)}
        message="Appointment booked"
        autoHideDuration={3000}
      />
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>Cancel Confirmation</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel this appointment?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>No</Button>
          <Button color="error" onClick={() => handleRemove(toCancel)}>Yes, Cancel</Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  );
}
