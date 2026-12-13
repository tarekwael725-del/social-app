import axios from "axios";

export const getdetails = ({ id }) =>
  axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
    },
  });