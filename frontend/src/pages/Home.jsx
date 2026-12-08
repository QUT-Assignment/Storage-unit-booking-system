import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import axiosInstance from '../axiosConfig';

const Home = () => {
    return (
        <div className="container mx-auto p-6">

        {/* Tagline */}
        <section className="bg-stone-400 rounded-xl p-6 md:mb-8">
            <div>
                <h1 className="text-gray-100 text-center text-2xl md:text-3xl font-semibold mb-3">
                More space, less stress.
                </h1>
            </div>
        </section>

        {/* Welcome section */}
        <section className="bg-gray-100 rounded-lg p-6 md:mb-10">
            <div className="flex flex-col gap-5 text-center">
                <div>
                    <h1 className="text-gray-800 text-2xl md:text-3xl font-bold mb-3">
                    Welcome to the Storage Unit Booking System!
                    </h1>
                    <h2 className="text-gray-600 text-xl">
                    Search, book and manage secure storage units. More space, less stress. 
                    </h2>
                </div>

                <Link
                    to="/storage-units"
                    className="w-fit self-center bg-yellow-600 text-white px-6 py-3 rounded-xl hover:bg-yellow-800 transition"
                >
                    Browse units
                </Link>
            </div>
        </section>

        {/* Featured storage units */}
        <section className="bg-gray-100 rounded-lg p-6 md:p-8 mb-10 text-center">
            <h1 className="text-gray-800 text-2xl font-bold">
                Featured Storage Units
            </h1>

            <div className="py-8">
                <p className="text-gray-600 text-lg">
                    No featured offers available at the moment.
                </p>
                <p className="text-gray-500 mt-2">
                    Please come back to check for storage deals later.
                </p>
            </div>
        </section>

        </div>
    )
};

export default Home;