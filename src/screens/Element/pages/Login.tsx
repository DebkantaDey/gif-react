
export default function Login() {
  return (
    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-lg bg-[url(login-form.jpg)] bg-cover bg-center
     bg-opacity-25 border-2 border-gray-300 bg-origin-content'>
        <div className='w-full h-full'>
            <form action="" className='flex flex-col gap-2 w-full h-full p-10 '>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="email" className=''>Email</label>
                    <input type="email" id="email" name="email" className='w-full h-10 rounded-lg border-2 border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-[#4659f7]' />
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" className='w-full h-10 rounded-lg border-2 border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-[#4659f7]' />
                </div>
                <div className='flex gap-2 mt-3 w-full shadow-md rounded-lg'>
                    <div className='flex gap-2 items-center bg-white rounded-lg p-2 justify-center flex-row w-full'>
                        <img src="./google.svg" alt="google" className='w-6 h-6' />
                        <p className='text-sm w-56'>Continue with Google</p>
                    </div>
                </div>
                <div className='flex flex-col gap-2 mt-3'>
                    <button type="submit" className='w-full h-10 rounded-lg bg-[#4659f7] text-white'>Login</button>
                </div>
            </form>
        </div>
    </div>
  )
}
