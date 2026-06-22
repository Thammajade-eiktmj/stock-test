import axios from 'axios';

// Android emulator: เปลี่ยน localhost เป็น 10.0.2.2
// Real device: ใส่ IP ของเครื่อง เช่น http://192.168.x.x:3001
const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
});

export default apiClient;
