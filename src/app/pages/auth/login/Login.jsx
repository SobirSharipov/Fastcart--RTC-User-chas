import React, { useState } from 'react'
import logo from '../../../../shared/images/logo.svg'
import TextField from '@mui/material/TextField'
import { useLoginUserMutation } from '../../../../features/reducer/createSlice'
import { useNavigate } from 'react-router';

const Login = () => {
  let [useLogin] = useLoginUserMutation()
  let [userName, setUserName] = useState("");
  let [userPassword, setUserPassword] = useState("");
  const navigate = useNavigate();

  async function loginUser() {
    let UserLogin = {
      userName: userName,
      password: userPassword
    }

    const response = await useLogin(UserLogin).unwrap()

    localStorage.setItem("access_token", response.data);
    window.location.href = '/Home'
    navigate('/Home');
    setUserName('');
    setUserPassword('');


  }





  return (
    <div className=' absolute top-0 left-0 w-[100%] h-[100%] bg-[#F3F4F6]'>
      <div className='flex gap-[30px] items-center '>
        <div className='bg-[#1C2536] lg:block hidden h-[100vh] text-white w-[50%] text-center  pt-[150px]'>
          <p className='font-bold text-3xl'>Welcome to admin panel</p>
          <div className='flex justify-center items-center'>
            <img src={logo} alt="" />

          </div>

        </div>
        <div className='lg:w-[45%] w-[90%] mx-auto lg:mx-0 '>
          <p className='font-bold text-4xl my-[20px]'>Log in</p>
          <div className=''>

            <TextField className='w-[100%]'
              variant="outlined"
              label="Name User"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}

            /> <br /><br />
            <TextField className='w-[100%]'
              variant="outlined"
              label="Password"
              type="password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}

            />

            <button className='p-[10px] my-[10px] w-[100%] font-bold text-blue-600 text-2xl'>Forgot password?</button>
            <button onClick={loginUser} className='p-[10px] my-[10px] w-[100%] font-bold bg-blue-600 text-white rounded text-2xl'>Log in</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login