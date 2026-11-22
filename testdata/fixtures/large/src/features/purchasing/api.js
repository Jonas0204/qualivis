import { http } from '../../lib/http';

const api = {
  fetchAll: () => http.get('/api/purchasing'),
  fetchOne: id => http.get('/api/purchasing/' + id),
  save: (id, purchaseorder) => http.put('/api/purchasing/' + id, purchaseorder)
};

export default api;
