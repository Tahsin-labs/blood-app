import React from 'react';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <div>
            <footer className="bg-red-600 text-white mt-16">
    
                <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

                    
                    <div>
                        <h2 className="text-2xl font-bold mb-3">
                            BloodCare
                        </h2>
                        <p className="text-sm text-red-100 leading-relaxed">
                            BloodCare is a blood donation platform that helps connect blood
                            donors with patients in need. Your small contribution can save lives.
                        </p>
                    </div>

                    
                    <div>
                        <h3 className="text-lg font-semibold mb-3">
                            Quick Links
                        </h3>
                        <ul className="space-y-2 text-sm text-red-100">
                            <li>
                                <Link to="/" className="hover:text-white">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/search" className="hover:text-white">
                                    Search Donors
                                </Link>
                            </li>
                            <li>
                                <Link to="/donation-requests" className="hover:text-white">
                                    Donation Requests
                                </Link>
                            </li>
                            <li>
                                <Link to="/login" className="hover:text-white">
                                    Login
                                </Link>
                            </li>
                        </ul>
                    </div>

                
                    <div>
                        <h3 className="text-lg font-semibold mb-3">
                            Why Blood Donation?
                        </h3>
                        <ul className="space-y-2 text-sm text-red-100">
                            <li>Save lives during emergencies</li>
                            <li>Support patients in critical care</li>
                            <li>Safe and simple process</li>
                            <li>A small effort with a big impact</li>
                        </ul>
                    </div>

                    
                    <div>
                        <h3 className="text-lg font-semibold mb-3">
                            Contact
                        </h3>
                        <p className="text-sm text-red-100">
                            Dhaka, Bangladesh
                        </p>
                        <p className="text-sm text-red-100 mt-1">
                            Phone: +8801634904690
                        </p>
                        <p className="text-sm text-red-100 mt-1">
                            Email:tahsin@gmail.com
                        </p>
                    </div>

                </div>

            
                <div className="border-t border-red-500">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-red-100">
                        <p>
                            © {new Date().getFullYear()} BloodCare. All rights reserved.
                        </p>
                        <p className="mt-2 md:mt-0">
                            Made with care for humanity
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;