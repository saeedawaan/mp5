import React from 'react'

const page = () => {
  return (
    <div style={{ backgroundImage: "url('/blue.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', minHeight: '100vh' }}>
      <figure className="md:flex items-center justify-center bg-transparent p-8 md:p-0 dark:bg-transparent">
        <div className="flex-shrink-0 md:mx-4 mt-4 md:mt-8 text-center">
          <img className="w-24 h-24 md:w-48 md:h-48 object-cover rounded-lg" src="/zaib.jpg" alt="left" width="384" height="512" />
          <p className="mt-2 text-sm font-medium text-white">Mehar Aurangzaib Jappa</p>
        </div>

        <div className="flex-1 pt-6 md:p-8 text-center space-y-4">
          <h2 className="text-white text-2xl font-bold mb-4">Why We Started Marhaba Properties</h2>
          <div className="text-white/90 leading-relaxed">
            <p className="font-medium">Marhaba Properties was founded in 2021 by Hafiz Saeed Qadir Awan and Mehr Aurangzaib Jappa.</p>
            <p>The primary reason was that people were falling victim to real estate fraud on a daily basis.</p>
            <p>Our aim was to protect people from these scams.</p>
            <p>Departing from traditional realtor practices, we prioritized transparency and security.</p>
            <p>We strive to provide buyers and sellers with a simple, safe, and trustworthy experience.</p>
            <p>With this approach we introduced services that help people make informed decisions.</p>
          </div>
        </div>

        <div className="flex-shrink-0 md:mx-4 mt-4 md:mt-8 text-center">
          <img className="w-24 h-24 md:w-48 md:h-48 object-cover rounded-lg" src="/1.jpg" alt="right" width="384" height="512" />
          <p className="mt-2 text-sm font-medium text-white">Hafiz Saeed Qadir Awan</p>
        </div>
      </figure>
    </div>
  )
}

export default page