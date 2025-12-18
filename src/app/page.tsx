import React from 'react'

const page = () => {
  return (
    <div style={{ backgroundImage: "url('/yellow.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', minHeight: '100vh' }}>
        <figure className="bg-transparent rounded-xl p-8 dark:bg-transparent">
      <img className="w-36 h-36 rounded-full mx-auto relative z-10" src="/7.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 text-center space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
      Marhaba Properties is an exceptional real estate company that truly understands the needs of its clients.
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Welcome To
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        MARHABA PROPERTIES
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page