import { useState } from 'react';
import axios from 'axios';

const useUpdate = (refetch)=>{
     // Update starts
  const[tobeupdated,setTobeupdated]=useState();

const handleUpdate = (item)=>{
  setTobeupdated(item);
}

const GetUpdatedValues=(e)=>{
  setTobeupdated((prev)=>({...prev,[e.target.name]:e.target.value}));
}

const submitUpdatedData = async (e)=>{
 try { e.preventDefault();
  const dataID = tobeupdated._id;

  const updateresponse = await axios.put(`http://localhost:3000/todo/api/update_todo/${dataID}`,tobeupdated);
  refetch();
  // console.log(updateresponse);
  (updateresponse.status==200) && setTobeupdated("");
} catch (err) {
      console.error("Error updating user:", err);
    }
  }
    return {tobeupdated, handleUpdate, GetUpdatedValues, submitUpdatedData}
}

export default useUpdate;