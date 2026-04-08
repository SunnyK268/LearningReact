import { useState, useEffect } from "react";
import{Link,Route,Routes} from "react-router-dom"
import EmployeeList from "./EmployeeList"
import AddEmployee from "./AddEmployee"
import EditEmployee from "./EditEmployee"
import Login from "./Login"
import ProtectedRoute from "./ProtectedRoute"


function App() {

  // const[employess , setemployess] = useState([]);
  // const[firstName, setfirstName] = useState("");
  // const[lastName, setlastName] = useState("");
  // const[salary, setsalary] = useState("");
  // const[selectedEmployee, setSelectedEmployee] = useState(null);

  // const loadEmployees =()=>{
  //     fetch("https://localhost:44301/api/Employee")
  //     .then(res=>res.json())
  //     .then(data=>setemployess(data));
  // }

  // useEffect(()=>
  //   {
  //     loadEmployees();
  //   },[]);

  //   const addEmployees = async()=>
  //   {

  //       const newEmployee = {
  //         firstName:firstName,
  //         lastName:lastName,
  //         salary:salary
  //       };


  //     await fetch("https://localhost:44301/api/Employee",{
  //             method:"POST",
  //             headers:{
  //               "Content-Type":"application/json"
  //             },
  //             body: JSON.stringify(newEmployee)
  //           });
  //       loadEmployees();

  //       setfirstName("");
  //       setlastName("");
  //       setsalary("");
  //   };

  //   const DeleteEmployee = async(id) =>
  //   {
  //     await fetch(`https://localhost:44301/api/Employee/${id}`,
  //     {
  //           method:"DELETE"
  //     });
  //     loadEmployees();
  //   }

  //   const editemployee=(emp)=>{
  //     setSelectedEmployee(emp);
  //     setfirstName(emp.firstName);
  //     setlastName(emp.lastName);
  //     setsalary(emp.salary);
  //   };

  //   const updateEmployee= async() =>{

  //     const editemp={
  //       id: selectedEmployee.id,
  //       firstName,
  //       lastName,
  //       salary
  //     }

  //     await fetch(`https://localhost:44301/api/Employee`, 
  //     {
  //       headers:
  //       {
  //         "Content-Type":"application/Json"
  //       },
  //       method:"PUT",
  //       body: JSON.stringify(editemp)
  //     });

  //     loadEmployees();
  //     setfirstName("");
  //     setlastName("");
  //     setsalary("");
  //     setSelectedEmployee(null);
  //   }

  return(
    // <div>
    //   <h1>{selectedEmployee ? "Edit Employee" : "Add Employee"}</h1>
    //   <div>
    //     <input value ={firstName} placeholder="firstName" onChange={(e)=> setfirstName(e.target.value)}/>
    //   </div>
    //   <div>
    //     <input value ={lastName}    placeholder="lastName" onChange  ={(e)=> setlastName(e.target.value)}/>
    //   </div>
    //   <div>
    //     <input value ={salary} placeholder="salary" onChange={(e)=> setsalary(e.target.value)}/>
    //   </div>
    //   <div>
    //     {selectedEmployee ? (
    //       <button onClick={updateEmployee}>Update Employee</button>
    //     ) : (
    //       <button onClick={addEmployees}>Add Employee</button>
    //     )}      </div>
    //   <h2>Employee List</h2>
    //     {employess.map(x=>(
    //       <div key ={x.id}>{x.firstName},{x.lastName},{x.salary}
    //       <button onClick={()=>DeleteEmployee(x.id)}>Delete</button> 

    //       <button onClick={()=> editemployee(x)}>Edit</button>
    //       </div>
    //     ))}
    // </div>
    <div>
      <h1> Employee Management</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/add">Add Employee</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ProtectedRoute><EmployeeList /></ProtectedRoute>}/>
        <Route path="/add" element={<ProtectedRoute><AddEmployee /></ProtectedRoute>}/>
        <Route path="/edit/:id" element={<ProtectedRoute><EditEmployee/></ProtectedRoute>}/>
        <Route path="/login" element={<Login/>}/>
x      </Routes>
    </div>
  )
}

export default App;