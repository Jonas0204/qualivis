import { http } from '../../lib/http';

const api = {
  fetchAll: () => http.get('/api/reports'),
  fetchOne: id => http.get('/api/reports/' + id),
  save: (id, report) => http.put('/api/reports/' + id, report)
};

export default api;
