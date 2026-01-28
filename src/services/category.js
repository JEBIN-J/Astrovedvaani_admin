import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listCategory(data) {
    return axios.get(this.baseURL + "/ecom/category", { params: data });
  }

  static addCategory(data) {
    return axios.post(this.baseURL + "/ecom/category/create", data);
  }

  static updateCategory(id, data) {
   return axios.put(`${this.baseURL}/ecom/category/update`, data, {
      params: { id },
    });
}


  static toggleCategory(id) {
      return axios.patch(`${this.baseURL}/ecom/category/toggle`, null, {
      params: { id },
    });
  }

   
static delete(ids) {
  const idArray = Array.isArray(ids) ? ids : [ids];
  return axios.delete(`${this.baseURL}/ecom/category/delete`, {
    data: { ids: idArray }, // always send array
  });
}

}


