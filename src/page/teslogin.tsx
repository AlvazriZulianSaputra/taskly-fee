import Image from '/src/assets/elaina.jpg'
import google from '../assets/google.png'

export default function TesLogin() {
  return (
    <div className="flex min-h-screen text-black justify-center">
        <div className="flex items-center ">
            <div className="grid grid-cols-2 rounded-2xl w-200 max-w-3xl shadow-xl overflow-hidden">
                <div className=''>
                    <img src={Image} alt="login image" className='max-w-83.75 rounded-xl'/>
                </div>
                
        {/* RIGHT FORM */}
        <div className="px-10 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">Login</h1>
            <p className="text-gray-500 font-medium mt-2">
              Ayo masuk untuk melanjutkan
            </p>
          </div>

          <form className="flex flex-col gap-5">
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="text"
                className="w-full h-10 rounded-xl px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Password</label>
              <input
                type="password"
                className="w-full h-10 rounded-xl px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <button className="bg-black text-white rounded-xl py-3 font-bold hover:bg-gray-800 transition">
              Login
            </button>

            <div className="flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 cursor-pointer hover:bg-gray-50 transition">
              <img src={google} alt="google" className="w-6 h-6" />
              <span className="font-medium">Login dengan Google</span>
            </div>
          </form>
                </div>
            </div>
        </div>        
    </div>
  )
}