import axios from "../utils/axios";

export default class service {
  static baseURL = "admin";

  static listTaxSlab(data) {
    return axios.get(this.baseURL + "/setting/tax-slab/all", { params: data });
  }

  static addTaxSlab(data) {
    return axios.post(this.baseURL + "/setting/tax-slab/add", data);
  }

  static updateTaxSlab(id, data) {
    return axios.put(`${this.baseURL}/setting/tax-slab/update`, data, {
      params: { id },
    });
  }

  static delete(id) {
    return axios.delete(`${this.baseURL}/ecom/pooja/delete-by-id`, {
      params: { id },
    });
  }

  
}
