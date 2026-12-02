import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormSchema/registerschema";
import API from "../components/FormSchema/api"
function Register(){
    const navigate=useNavigate();
    const{register,handleSubmit,formState:{errors}}= useForm({
        resolver: zodResolver(registerschema)
    })
const onSubmitAction=async(data)=>{
    try{
    console.log(data)

    const response =await API.post("/api/users/register",data);
    
    if(response.data.success===true){
        console.log("going to login page")
        navigate("/")
    }
}catch(error){
        console.log(error.response.data)
    }
}
return(
    <form onSubmit={handleSubmit(onSubmitAction)}>
    <div className="flex justify-center items-center min-h-screen">
        <div className="border-2 border-gray-800 rounded-2xl p-8 flex flex-col items-center gap-3 ">
            <h2 className="flex flex-col justify-center font-bold text-purple-600">Standly</h2>
        <h2 className="flex flex-col justify-center font-bold text-purple-600">Register Details</h2>

    <input className="border border-gray-500 p-2 rounded-xl w-50" type="text" placeholder="Enter your name" {...register("name")}></input>
    <p>{errors.name?.message}</p>
    <input className="border border-gray-500 p-2 rounded-xl w-50" type="email" placeholder="Enter your email" {...register("email")}></input>
    <p>{errors.email?.message}</p>
    <input className="border border-gray-500 p-2 rounded-xl w-50" type="password" placeholder="Enter your password" {...register("password")}></input>
    <p>{errors.password?.message}</p>
    <input className="border border-gray-500 p-2 rounded-xl w-50" type="text" placeholder="Enter your business" {...register("business")}></input>
    <p>{errors.business?.message}</p>
    <button className="border border-purple-800 text-white font-bold p-2 rounded-2xl w-50 bg-purple-500 hover:bg-blue-800" type="submit">Submit</button>
    </div>
    </div>
</form>

)

}
export default Register