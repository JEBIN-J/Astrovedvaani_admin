import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listPoojaBooking(data) {
    return axios.get(this.baseURL + "/ecom/pooja/fetch-all-booking", { params: data });
  }

  static asignAstrologer(data) {
    return axios.post(this.baseURL + "/ecom/pooja/assign-astrologer", data);
  }

 static updateAstrologer(data ) {
    return axios.post(`${this.baseURL}/ecom/pooja/booking-status-update`, data);
  }

  
    static delete(id) {
    return axios.delete(`${this.baseURL}/ecom/pooja/delete-by-id`, {
      params: { id },
    });
  }

}
