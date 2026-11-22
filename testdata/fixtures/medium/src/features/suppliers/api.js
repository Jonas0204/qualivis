import { http } from '../../lib/http';

const api = {
  fetchAll: () => http.get('/api/suppliers'),
  fetchOne: id => http.get('/api/suppliers/' + id),
  save: (id, supplier) => http.put('/api/suppliers/' + id, supplier)
};

export default api;
