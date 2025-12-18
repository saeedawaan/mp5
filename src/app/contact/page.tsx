import React from 'react'

const page = () => {
  return (
    <div style={{ backgroundImage: "url('/pink.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', minHeight: '100vh' }}>
      <figure className="rounded-xl p-8" style={{ backgroundImage: "url('/blue.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <img className="w-36 h-36 rounded-full mx-auto" src="/4.jpg" alt="contact" width="384" height="512" />
        <div className="pt-6 text-center space-y-4">
          <figcaption className="font-medium">
            <div className="text-white">
              Contact Us
            </div>
            <div className="text-slate-700 dark:text-slate-500 mt-2 space-y-2">
              <div className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>
                <span>Thatha Moosa, Zero Point, Bhowana</span>
              </div>

              <div className="flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.464 15.464 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57.12.36.04.76-.24 1.01l-2.21 2.21z"/></svg>
                <span>0344 45 70 707, 0333 45 70 707, 0300 20 12 466, 0345 20 12 466</span>
              </div>
            </div>
          </figcaption>
        </div>
      </figure>
    </div>
  )
}

export default page