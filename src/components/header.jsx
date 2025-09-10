import React, { useState } from 'react';
import { ArrowRight, Calendar, Clock, Briefcase, Package, Car, Bike, ChevronDown } from 'lucide-react';

export default function UberLandingPage() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl ">Uber</h1>
            <nav className="hidden md:flex space-x-6">
              <a href="#ride" className="hover:text-gray-300">Ride</a>
              <a href="#drive" className="hover:text-gray-300">Drive</a>
              <a href="#business" className="hover:text-gray-300">Business</a>
              <div className="relative">
                <button 
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="flex items-center hover:text-gray-300"
                >
                  About <ChevronDown className="ml-1 w-4 h-4" />
                </button>
              </div>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden md:block">🌐 EN</span>
            <a href="#help" className="hover:text-gray-300">Help</a>
            <a href="#login" className="hover:text-gray-300">Log in</a>
            <button className="bg-white text-black px-3 py-2 rounded-full hover:bg-gray-100">
              Sign up
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-5xl  text-black mb-[250px]">Move with Uber</h2>
          
          {/* Ride Request Form */}
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 mb-12">
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-black rounded-full"></div>
              <input 
                type="text" 
                placeholder="Pickup location"
                className="flex-1 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
              <ArrowRight className="w-6 h-6 text-gray-400" />
            </div>
          </div>

          <p className="text-gray-600 mb-4">Log in to see your recent activity</p>
          <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
            Log in
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-12">Suggestions</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Ride */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Ride</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Go anywhere with Uber. Request a ride, hop in, and go.
                  </p>
                <div className="flex w-fit px-3 py-2 rounded-full bg-white">
                  <button className="text-black font-medium hover:underline">Details</button>
                </div>
                </div>
                <img src="src/assets/ride.png" alt="" />
              </div>
              
            </div>

            {/* Reserve */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Reserve</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Reserve your ride in advance so you can relax on the day of your trip.
                  </p>
                <div className="flex w-fit px-3 py-2 rounded-full bg-white">
                  <button className="text-black font-medium hover:underline">Details</button>
                </div>
                </div>
                <img src="src/assets/reserve_clock.png" className='w-[160px] h-[160px]' alt="" />
              </div>          
              </div>

            {/* Intercity */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Intercity</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Get convenient, affordable outstation cabs anytime at your door.
                  </p>
                <div className="flex w-fit px-3 py-2 rounded-full bg-white">
                  <button className="text-black font-medium hover:underline">Details</button>
                </div>
                </div>
                <img src="src/assets/intercity.png" className='w-[160px] h-[160px]' alt="" />
              </div>           
            </div>

            {/* Courier */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Courier</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Uber makes same-day item delivery easier than ever.
                  </p>
                <div className="flex w-fit px-3 py-2 rounded-full bg-white">
                  <button className="text-black font-medium hover:underline">Details</button>
                </div>
                </div>
                <img src="src/assets/Courier.png" className='w-[160px] h-[160px]' alt="" />
              </div>
            </div>

            {/* Rentals */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Rentals</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Request a trip for a block of time and make multiple stops.
                  </p>
                <div className="flex w-fit px-3 py-2 rounded-full bg-white">
                  <button className="text-black font-medium hover:underline">Details</button>
                </div>
                </div>
                <img src="src/assets/Hourly2021.png" className='w-[160px] h-[160px]' alt="" />
              </div>
            </div>

            {/* Bike */}
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold mb-2">Bike</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Get affordable motorbike rides in minutes at your doorstep.
                  </p>
                <div className="flex w-fit px-3 py-2 rounded-full bg-white">
                  <button className="text-black font-medium hover:underline">Details</button>
                </div>
                </div>
                <img src="src/assets/bike.png" className='w-[160px] h-[160px]' alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Account Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold mb-6">Log in to see your account details</h3>
              <p className="text-gray-600 mb-8 text-lg">
                View past trips, tailored suggestions, support resources, and more.
              </p>
              <div className="space-x-4">
                <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
                  Log in to your account
                </button>
                <button className="border border-gray-300 px-6 py-3 rounded hover:bg-gray-100">
                  Create an account
                </button>
              </div>
            </div>
            <div className="flex justify-center">
                <div className="text-white text-center">
                  <img src="src/assets/0uber.svg" alt="" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reserve Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-bold mb-12 text-center">Plan for later</h3>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-teal-300 to-blue-400 rounded-lg p-8 text-white">
              <h4 className="text-3xl font-bold mb-6">Get your ride right with Uber Reserve</h4>
              
              <div className="space-y-4 mb-8">
                <h5 className="text-lg font-semibold">Choose date and time</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">Date</label>
                    <div className="bg-white text-black p-3 rounded flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Date</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Time</label>
                    <div className="bg-white text-black p-3 rounded flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>Time</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-black text-white py-3 rounded hover:bg-gray-800">
                  Next
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-bold mb-6">Benefits</h4>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-black rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">Choose your exact pickup time up to 90 days in advance.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-black rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">Extra wait time included to meet your ride.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-black rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs">=</span>
                  </div>
                  <div>
                    <p className="font-medium">Cancel at no charge up to 60 minutes in advance.</p>
                  </div>
                </div>
              </div>
              
              <button className="text-black hover:underline mt-4">See terms</button>
            </div>
          </div>
        </div>
      </section>

      {/* Drive Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 flex justify-center items-center ">
                  <img src="src/assets/1uber.webp" className='w-[400px]' alt="" /> 
              </div>
            
            <div className="order-1 lg:order-2">
              <h3 className="text-4xl font-bold mb-6">Drive when you want, make what you need</h3>
              <p className="text-gray-600 mb-8 text-lg">
                Make money on your schedule with deliveries or rides—or both. You can use your own car or choose a rental through Uber.
              </p>
              <div className="space-x-4">
                <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
                  Get started
                </button>
                <span className="text-gray-600">
                  Already have an account? <a href="#signin" className="text-black hover:underline">Sign in</a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold mb-6">The Uber you know, reimagined for business</h3>
              <p className="text-gray-600 mb-8 text-lg">
                Uber for Business is a platform for managing global rides and meals, and local deliveries, for companies of any size.
              </p>
              <div className="space-x-4">
                <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
                  Get started
                </button>
                <button className="text-black hover:underline">
                  Check out our solutions
                </button>
              </div>
            </div>
            
            <div>
              <div className="order-2 lg:order-1 flex justify-center items-center ">
                <img src="src/assets/uber.webp" className='w-[400px]' alt="" /> 
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Car Rental Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="order-2 lg:order-1 flex justify-center items-center ">
                <img src="src/assets/3uber.webp" className='w-[400px]' alt="" /> 
            </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h3 className="text-4xl font-bold mb-6">Make money by renting out your car</h3>
              <p className="text-gray-600 mb-8 text-lg">
                Connect with thousands of drivers and earn more per week with Uber's free fleet management tools.
              </p>
              <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
                Get started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-12">It's easier in the apps</h3>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Uber App */}
            <div className="bg-gray-50 rounded-lg p-8 flex items-center space-x-6">
              <div className="rounded-lg flex items-center justify-center">
                <img src="src/assets/qr.png" alt="" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-xl mb-2">Download the Uber app</h4>
                <p className="text-gray-600 mb-4">Scan to download</p>
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>

            {/* Driver App */}
            <div className="bg-gray-50 rounded-lg p-8 flex items-center space-x-6">
              <div className="rounded-lg flex items-center justify-center">
                <img src="src/assets/qr2.png" alt="" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-xl mb-2">Download the Driver app</h4>
                <p className="text-gray-600 mb-4">Scan to download</p>
                <ArrowRight className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-black position-sticky text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <button className="bg-white text-black px-6 py-3 rounded hover:bg-gray-100">
            See prices
          </button>
        </div>
      </div>
    </div>
  );
}