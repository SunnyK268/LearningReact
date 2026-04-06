import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import api from "./api"

function EditEmployee(params) 
{
    const[firstName, setFirstName] = useState("");
    const[lastName, setLastName] = useState("");
    const[salary, setSalary] = useState("");

    const {id}= useParams();
    const navigate = useNavigate();

    const loadEmployee = async()=>{
        var result = await api.get(`/Employee/${id}`);
        setFirstName(result.data.firstName);
        setLastName(result.data.lastName);
        setSalary(result.data.salary);
    };

    useEffect(()=>
    {
        // fetch(`https://localhost:44301/api/Employee/${id}`)
        // .then(res=> res.json())
        // .then(data=> {setFirstName(data.firstName);
        //              setLastName(data.lastName);
        //              setSalary(data.salary);} )

          loadEmployee();

    },[id]);

    const editemployee = async()=>
    {
        const employee={
            id,
            firstName,
            lastName,
            salary
        }

        await api.put(`/Employee/${id}`, employee);
        // await fetch(`https://localhost:44301/api/Employee/${id}`, 
        // {
        //     method:"PUT",
        //     headers:{
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify(employee)
        // });

        navigate("/");
    }

    return (
        <div>
            <h1> Edit Employee</h1>
            <div>
                <input placeholder="FirstName" value={firstName} onChange={e=>setFirstName(e.target.value)}/>
            </div>
            <div>
                <input placeholder="LastName" value={lastName} onChange={e=>setLastName(e.target.value)}/>
            </div>
            <div>
                <input placeholder="Salary" value={salary} onChange={e=>setSalary(e.target.value)}/>
            </div>
            <div>
                <button onClick={editemployee}>Edit Employee</button>
            </div>
        </div>
    )

}

export default EditEmployee;