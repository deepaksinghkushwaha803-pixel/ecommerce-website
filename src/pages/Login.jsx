import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';


const Login = ({ onLogin }) => {

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');

  const navigate = useNavigate();


  const handleSubmit = async(e)=>{

    e.preventDefault();

    try{

      const response = await api.post(
        '/auth/login',
        {
          email,
          password
        }
      );


      const {user,token}=response.data;


      localStorage.setItem(
        'bm_token',
        token
      );


      onLogin(user);


      navigate('/');


    }catch(error){

      setError(
        error.response?.data?.message ||
        'Login failed'
      );

    }

  };



  return(

    <section className="auth-page">


      <div className="auth-card">


        <h1>
          Login
        </h1>


        {
          error &&
          <p className="error">
            {error}
          </p>
        }


        <form onSubmit={handleSubmit}>


          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />



          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />



          <button className="login-btn">
            Login
          </button>


        </form>


      </div>


    </section>

  );

};


export default Login;