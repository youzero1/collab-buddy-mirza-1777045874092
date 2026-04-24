export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Find Your Perfect
          <span className="text-blue-300"> Dream Car</span>
        </h1>
        <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Browse our extensive collection of quality vehicles. From economy cars to luxury models, find the right car at the right price.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-blue-200 text-sm mt-1">Vehicles Listed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">50+</div>
            <div className="text-blue-200 text-sm mt-1">Car Brands</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">10K+</div>
            <div className="text-blue-200 text-sm mt-1">Happy Buyers</div>
          </div>
        </div>
      </div>
    </section>
  );
}
