import { useState } from 'react';

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    // Simulate login/signup success
    alert(`${currentState} successful!`);
  };

  return (
    <div>
      <form onSubmit={onSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800">
        <div className="inline-flex items-center gap-2 mb-2 mt-10">
          <p className="prata-regular text-3xl">{currentState}</p>
          <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
        </div>
      
        {currentState === 'Sign Up' && (
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            className='w-full px-3 py-2 border border-gray-800' 
            placeholder='Name' 
            required
          />
        )}
        <input 
          type="email" 
          name="email"
          value={formData.email}
          onChange={handleChange}
          className='w-full px-3 py-2 border border-gray-800' 
          placeholder='Email' 
          required
        />
        <input 
          type="password" 
          name="password"
          value={formData.password}
          onChange={handleChange}
          className='w-full px-3 py-2 border border-gray-800' 
          placeholder='Password' 
          required
        />

        <div className='w-full flex justify-between text-sm mt-[-8px]'>
          <p className='cursor-pointer'>Forgot your password?</p>
          {currentState === 'Login' ? (
            <p onClick={() => setCurrentState('Sign Up')} className='cursor-pointer'>Create an account</p>
          ) : (
            <p onClick={() => setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
          )}
        </div>

        <button type="submit" className='bg-black text-white font-light px-8 py-2 mt-4'>
          {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default Login;
