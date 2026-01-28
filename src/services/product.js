import axios from "../utils/axios";

export default class service {
  static baseURL = "user";

  static listProduct(data) {
    return axios.get(this.baseURL + "/v2/fetch-product", { params: data });
  }

  static addProduct(data) {
    return axios.post(this.baseURL + "/v2/add-product", data);
  }

  static updateProduct(id, data) {
    return axios.put(`${this.baseURL}/v2/update-product/`, data, {
      params: { id },
    });
  }

 
static delete(ids) {
  const idArray = Array.isArray(ids) ? ids : [ids];
  return axios.delete(`${this.baseURL}/v2/delete-product`, {
    data: { ids: idArray }, // always send array
  });
}
}
