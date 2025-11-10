import React from 'react'

const Login = () => {
  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900'>
        <div className='bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 w-[90%] max-w-md'>
            <h2 className='text-2xl font-bold mb-4 text-center'>
                Sign In

            </h2>
             <form className='flex flex-col gap-4'>
                <input type="password" placeholder="Password" className='px-4 py-2 border rounded-lg dark:bg-slate-700'/>
                <button type='submit' className='bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700'>
                    Login
                </button>
             </form>

        </div>

    </div>
  )
}

export default Login