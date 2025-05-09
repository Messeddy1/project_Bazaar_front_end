import Axios from "./ApiAxios";


export const getCsrfToken = async () => {
    await Axios.get('/csrf-cookie');
};
