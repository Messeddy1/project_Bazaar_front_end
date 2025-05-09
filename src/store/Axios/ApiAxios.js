import axios from 'axios';

const Axios = axios.create({
    baseURL: `${import.meta.env.VITE_BACK_END_API}/sanctum`,
    withCredentials: true, 
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    }
});


export default Axios;
