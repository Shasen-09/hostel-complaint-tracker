import axios from "axios";

const loginAuth = async (data) => {
  const response = await axios.post('/api/user/login', data, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
  return response;
}

const registerAuth = async (data) => {
  const response = await axios.post('/api/user/register', data, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
  return response;
}

const residentAuth = async (data) => {
  const token = localStorage.getItem("token");
  const response = await axios.post('/api/v1/resident', data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  });
  return response;
}

const residentComplaint = async () => {
  const token = localStorage.getItem("token");
  const response = axios.get('/api/v1/resident/getAllComplaint', {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  })
  return response;
}

const adminGetComplaint = async () => {
  const token = localStorage.getItem('token');
  const response = await axios.get('/api/v1/admin/getComplaint', {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  });
  return response;
}

const adminUpdateStatus = async (id, status) => {
  const token = localStorage.getItem('token');
  const response = await axios.patch(`/api/v1/admin/${id}/status`, { status }, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  });
  return response;
}

const admingetComplaintbyId = async (id) => {
  const token = localStorage.getItem("token");
  const response = await axios.get(`/api/v1/admin/getComplaint/${id}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  })
  return response;
}


const authServices = { loginAuth, residentAuth, adminGetComplaint, adminUpdateStatus, admingetComplaintbyId, residentComplaint, registerAuth };

export default authServices;