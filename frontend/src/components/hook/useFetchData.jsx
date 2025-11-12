import { useEffect, useState } from 'react';
import axios from "axios";

const useFetchData = () => {
  const [data, setData] = useState([]);

  const fetchTodosClient = async () => {
    try {
      const response = await axios.get("http://localhost:3000/todo/api/get_all_todo");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodosClient();
  }, []);

  return { data, refetch: fetchTodosClient };
};

export default useFetchData;
