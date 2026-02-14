import axios from "../utils/axios";

export default class AstrologyService {
  static baseURL = "admin";

  static listAstrologyServices(params = {}) {
    return axios.get(`${this.baseURL}/astrology-service-details/fetch-all`, {
      params,
    });
  }

  static addAstrologyService(data) {
    return axios.post(`${this.baseURL}/astrology-service-details/add`, data);
  }


  static updateAstrologyService(id, data) {
    return axios.put(`${this.baseURL}/astrology-service-details/update`, data, {
      params: { id },
    });
  }

 
  static getAstrologyServiceById(id) {
    return axios.get(`${this.baseURL}/astrology-service-details/fetch-by-id`, {
      params: { id },
    });
  }

 
  static deleteAstrologyService(id) {
    return axios.delete(`${this.baseURL}/astrology-service-details/delete`, {
      params: { id },
    });
  }
}