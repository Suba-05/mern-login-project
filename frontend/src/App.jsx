import { Routes, Route, useNavigate } from "react-router-dom";
import axios from "axios";
import Success from "./success";
import Fail from "./fail";
import { useState } from "react";

function App() {
  const navigate = useNavigate();
  const [Email, setEmail] = useState("");
  const [password, setPass] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
      const res = await
      axios.post("http://localhost:3000/login",{
        Email,password
      });
    

    if (res.data.success) {
      navigate("/success");
    } else {
      //navigate("/fail");
      alert("login failed..... please enter valid info")
      
    }
  }catch(err){
    console.log(err)
    alert("Backend error");
  }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <form onSubmit={handleSubmit} className="h-screen  bg-[url('/backround_img.jpg')]   bg-cover bg-center ">
            <div className="flex bg-black/70 h-screen items-center justify-center">
            
            <section className="bg-black/80 mim-h-screen p-8 w-[460px] mt-28 text-white rounded flex flex-col items-center justify-center md:px-12 ">
            
            <h1 className="text-white text-4xl w-full text-left"><strong>Sign In</strong></h1>
            <input
            type="email"
              placeholder="Enter Email..." required
              className="border ${error? 'border-red-500':border-white/30} p-3 px-24 mt-5  rounded flex bg-transparent backdrop-blur  mb-5  "
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
            type="password"
            className="p-3 px-24 rounded flex  bg-transparent backdrop-blur border border-solid border-white/30 mb-5 "
              placeholder="Enter Password" required
              onChange={(e) => setPass(e.target.value)}
            />
            <button type="submit" className="p-2 px-36   rounded bg-red-600 text-white"><strong>Sign in</strong></button>
            <h1 className="mt-5">Forgot Password?</h1>
           
            <label className="w-full text-left mb-2"><input type="checkbox" className="accent-white" /> Remember me</label>
            <p className="w-full text-left mb-2 flex"><h1 className="text-white/60 flex"> New to Netflix? </h1>Sign up now.</p>
            <h5 className=" w-full text-left text-white">This page is protected by Google reCAPTCHA to ensure you're not a bot.</h5>
            <p className="w-full text-blue-600 text-left">Learn more</p>
            </section>
            

            </div>
          </form>
        }
      />
      <Route path="/success" element={<Success />} />
      <Route path="/fail" element={<Fail />} />
    </Routes>
  );
}

export default App;




// const Handlesubmit = async (e) => {
//     e.preventDefault()
  

//   //   const res = await
//   //   fetch("http://localhost:3000/login",{
//   //     method: "POST" , 
//   //     headers: {
//   //       "Content-Type":"application/json"
//   //     },
//   //     body:JSON.stringify({
//   //       username:Name,
//   //       password:Pass
//   //     }),
//   //   })
//   //   const data = await res.json()

//   //   if (data.success){
//   //     navigate("/success")
//   //   }else{
//   //     navigate("/fail")
//   //   }
//   // }
