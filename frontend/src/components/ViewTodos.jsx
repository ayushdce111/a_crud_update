import useFetchData from "./hook/useFetchData.jsx";
import useUpdate from "./hook/useUpdate.jsx";


const ViewTodos = () => {
  const { data, refetch } = useFetchData();

  const { tobeupdated, handleUpdate, GetUpdatedValues, submitUpdatedData } = useUpdate(refetch);


 
  return (
    <>
      <h2>Update Here</h2>
      <hr />
      {data &&
        data.map((item, index) => (
          <div key={index}>
            <b>title</b> {item.title} - <b>status</b> {item.status} - <b>Created On</b> {item.createdOn} -
            
            <button onClick={()=>{handleUpdate(item)}}>Update</button>
          </div>
        ))}

        {tobeupdated && (
<div id="UpdateForm"onSubmit={submitUpdatedData} style={{display:"visible",position:"absolute",top:"10%",width:"80%",border:"1px solid red",background:"#ddd"}}>
          <form>
            <input type="text" value={tobeupdated.title} name="title" onChange={GetUpdatedValues}/>

            <select value={tobeupdated.status} name="status" onChange={GetUpdatedValues}>
              <option>Select</option>
               <option>Done</option>
              <option>Pending</option>
              <option>Skipped</option>
            </select>

            <br/>
            <button>Update</button>
          </form>

        </div>
        ) }
        
    </>
  );
};

export default ViewTodos;
