import axios from "../utils/axios";

export default class servicesRateRequest {
  static baseURL = "admin/rate-requests";

  static listRateRequests(params) {
    return axios.get(this.baseURL, { params });
  }

  static updateStatus(id, data) {
    // PUT: admin/rate-requests/:id
    return axios.put(`${this.baseURL}/${id}`, data);
  }

  static delete(id) {
    // DELETE: admin/rate-requests/:id
    return axios.delete(`${this.baseURL}/${id}`);
  }
}