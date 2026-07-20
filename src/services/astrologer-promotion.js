import axios from "../utils/axios";

export default class promotionService {
  static baseURL = "admin";

  /**
   * Fetch all promotions
   * GET: {{local}}admin/astrologer-promotion/fetch-all
   */
  static listPromotions(data = {}) {
    return axios.get(this.baseURL + "/astrologer-promotion/fetch-all", {
      params: data,
    });
  }

  /**
   * Create new promotion
   * POST: {{local}}admin/astrologer-promotion/create (assumed based on pattern)
   */
  static createPromotion(data) {
    return axios.post(this.baseURL + "/astrologer-promotion/create", data);
  }

  /**
   * Update existing promotion
   * PUT: {{local}}admin/astrologer-promotion/update/:id
   */
  static updatePromotion(id, data) {
    return axios.put(`${this.baseURL}/astrologer-promotion/update/${id}`, data);
  }

  /**
   * Delete promotion
   * DELETE: {{local}}admin/astrologer-promotion/delete/:id
   */
  static deletePromotion(id) {
    return axios.delete(`${this.baseURL}/astrologer-promotion/delete/${id}`);
  }

  /**
   * Optional: Toggle active status (if needed in future)
   */
  static togglePromotionStatus(id, status) {
    return axios.put(`${this.baseURL}/astrologer-promotion/update/${id}`, {
      status,
    });
  }
}