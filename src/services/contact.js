import api from './api2';

export const contact = async (payload) => {
  const response = await api.post('/contact', payload);
  return response.data;
};

export default {
  contact,
};
