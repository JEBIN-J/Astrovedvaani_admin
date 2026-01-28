import axios from "../utils/axios";

export default class service{

    static baseURL = 'file';

    static save(data){
        return axios.post( this.baseURL + "/upload", data);
    }
   
}