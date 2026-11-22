import { http } from '../../lib/http';

export const fetchDocuments = () => http.get('/api/files');
export const fetchDocument = (id) => http.get('/api/files/' + id);
export const saveDocument = (id, input) =>
  http.put('/api/files/' + id, input);
export const deleteDocument = (id) => http.delete('/api/files/' + id);
