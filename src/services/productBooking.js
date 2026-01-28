import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listProductBooking(data) {
    return axios.get(this.baseURL + "/ecom/order/fetch-all", { params: data });
  }

  static updateProductBooking(id, data) {
    return axios.put(`${this.baseURL}/ecom/order/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/ecom/order/delete`, {
      params: { id },
    });
  }

}
