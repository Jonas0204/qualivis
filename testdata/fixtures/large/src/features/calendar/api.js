import { http } from '../../lib/http';

export const fetchAppointments = () => http.get('/api/calendar');
export const fetchAppointment = (id) => http.get('/api/calendar/' + id);
export const saveAppointment = (id, input) =>
  http.put('/api/calendar/' + id, input);
export const deleteAppointment = (id) => http.delete('/api/calendar/' + id);
