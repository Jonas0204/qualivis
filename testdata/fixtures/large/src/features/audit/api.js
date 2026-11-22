import { http } from '../../lib/http';

const api = {
  fetchAll: () => http.get('/api/audit'),
  fetchOne: id => http.get('/api/audit/' + id),
  save: (id, auditentry) => http.put('/api/audit/' + id, auditentry)
};

export default api;
