import axios from "axios";

export const getcomments=async ({id})=>{
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,{
        headers:{
            Authorization:`Bearer ${localStorage.getItem("usertoken")}`,
        }
    })

}