import { useState } from "react";
import axios from "axios";

const useSubmit = () => {
  const [isLoading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const submit = async (url, data) => {
    setLoading(true);
    try {
      const res = await axios.post(url, data);
      // axios 把后端返回的 JSON 放在 res.data 里
      const successResponse = res.data; // { type:'success', message, id }
      setResponse(successResponse);
      return successResponse;
    } catch (error) {
      // axios 在非 2xx 时会抛错,后端的响应体在 error.response.data
      const errorResponse = error.response?.data || {
        type: "error",
        message: "Something went wrong, please try again later!",
      };
      setResponse(errorResponse);
      return errorResponse;
    } finally {
      setLoading(false);
    }
  };

  return { isLoading, response, submit };
};

export default useSubmit;