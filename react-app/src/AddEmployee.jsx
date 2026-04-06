import {useState} from "react"
import { useNavigate } from "react-router-dom";
import "./App.css";
import api from "./api"

function AddEmployee() {

    const[firstName, setfirstName] = useState("");
    const[lastName, setlastName]  = useState("");
    const[salary, setsalary]= useState("");
    const[errors, setErrors] = useState({});

    const navigate = useNavigate();

    const addEmployees = async() =>
    {
      if(!validate())
      {
        return;
      }  

      const newEmployee= {
        firstName :firstName,
        lastName :lastName,
        salary :salary
      };
     
      await api.post("/Employee", newEmployee)
    //   await fetch("https://localhost:44301/api/Employee",{
    //     method:"POST",
    //     headers:{
    //         "Content-Type":"application/json"
    //     },
    //     body: JSON.stringify(newEmployee)
    //   });

      navigate("/")
    };

    const validate =()=>
    {

        let newErrors = {};

        if(!firstName.trim()){
            newErrors.firstName ="First Name is Required";
        }

        if(!lastName.trim()){
            newErrors.lastName ="Last Name is Required";
        }

        if (!salary || isNaN(salary) || Number(salary) <= 0) {
            newErrors.salary = "Salary must be a positive number";
        }

        setErrors(newErrors);


        return Object.keys(newErrors).length === 0;
    }

    return (
        <div className ="container">
            <h1> Add Employee</h1>
            <div className="input-group">
                <input className={errors.firstName ? "error" : ""} value={firstName} placeholder="FirstName" onChange={(e) => {
                setfirstName(e.target.value);setErrors({ ...errors, firstName: "" });}}/>
                {errors.firstName && <p className="input-group" style={{color:"red"}}>{errors.firstName}</p>}
            </div> 
            <div className="input-group">
                <input className={errors.lastName ? "error" : ""} placeholder="LastName" onChange={(e)=>{setlastName(e.target.value);setErrors({...errors,lastName:""});}}/>
                {errors.lastName && <p className="input-group" style={{color:"red"}}>{errors.lastName}</p>}
            </div>
            <div className="input-group">
                <input className={errors.salary ? "error" : ""} placeholder="Salary" onChange={(e)=>{setsalary(e.target.value);setErrors({...errors,salary:""});}}/>
                {errors.salary && <p className="error-text" style={{color:"red"}}>{errors.salary}</p>}
            </div>
            <div className="input-group">
                <button className="button" onClick={addEmployees}>Add Employee</button>
            </div>
        </div>
    );

}
export default AddEmployee;