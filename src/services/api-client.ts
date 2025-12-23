import axios from "axios";

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: '161cc1ce1bfd4063a100b3918c5100b3',
    }
})