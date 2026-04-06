import {useEffect,useState} from "react"
import {useNavigate} from "react-router-dom"
import api from "./api"

function EmployeeList() {

    const[employees, setemployess] = useState([]);
    const navigate = useNavigate();

    const loadEmployees = async() => {

         const result =await api.get("/Employee");
         setemployess(result.data);
        // await fetch("https://localhost:44301/api/Employee")
        //         .then(res=> res.json())
        //         .then(data=> setemployess(data));
    }

    useEffect(()=>{
        loadEmployees();
    },[]);

    const deleteEmployee = async(id)=>{
        // await fetch(`https://localhost:44301/api/Employee/${id}`,
        // {
        //     method :"DELETE"
        // })
        await api.delete(`/Employee/${id}`)

        loadEmployees();
    }

    return(
        <div>
       <h1>Employee List</h1>

       {employees.map(x=>
        <div key={x.id}>{x.firstName},{x.lastName},{x.salary}
       <button onClick={()=>deleteEmployee(x.id)}>Delete</button>
        <button onClick={()=> navigate(`Edit/${x.id}`)}>Edit</button></div>
       )}
          </div>
    )
    
}

export default EmployeeList;