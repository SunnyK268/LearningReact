import {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "./api";

function  Login()
{
    const[userName, setUserName] = useState("");
    const[passWord, setPassword] = useState("");
    const[errors, setErrors]= useState("");

    const navigate = useNavigate();

    const handleLogin = async() =>
    {
        try
        {
            var result = await api.post("/login",null,
        { 
            params :
            {userName:userName, passWord:passWord}
        });
            var token = result.data;
            localStorage.setItem("token", token);
            navigate("/"); 
        } catch (errors) {
            console.log(errors);
            setErrors("Invalid UserName or Password");
        }       
    }

    return (
        <div className="container">
            <div className="input-group">
                <input placeholder="UserName" value={userName} onChange={e=>setUserName(e.target.value)}/>
            </div>
            <div className="input-group">
                <input placeholder="Password" value={passWord} onChange={e=>setPassword(e.target.value)}/>
            </div>
                {errors && <p className="error-text">{errors}</p>}
                <button onClick={handleLogin}>Login</button>
        </div>
    );
}

export default Login;