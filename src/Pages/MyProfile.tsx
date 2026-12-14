
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MyProfile() {

    const [name, setName] = useState("Layla Al-Mansoor");
    const [email, setEmail] = useState("l.almansoor@university.edu");
    const [editing, setEditing] = useState(false);

    function editProfile() {
        setEditing(!editing);
    }

    return (
        <div className="min-h-screen flex flex-col bg-ivory text-navy">

            <Navbar />

            <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">

                <h1 className="text-3xl font-bold text-forest">
                    My Profile
                </h1>

                <p className="text-gray-600 text-sm mt-1 mb-6">

                    View your student account details and access
                    your submitted listings.

                </p>

                {/* Profile Card */}

                <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">

                        <div className="flex items-center gap-4">

                            <div className="w-16 h-16 rounded-full bg-forest text-white border-2 border-gold flex items-center justify-center text-2xl font-semibold">

                                {name === "Layla Al-Mansoor"
                                    ? "LA"
                                    : name[0] || "S"}

                            </div>

                            <div>

                                <h2 className="text-xl font-semibold text-forest">

                                    {name}

                                </h2>

                                <p className="text-sm text-gray-600">

                                    {email}

                                </p>

                            </div>

                        </div>

                        <button
                            onClick={editProfile}
                            className="border border-gray-300 text-forest font-semibold text-sm px-4 py-2.5 rounded-lg hover:bg-green-100"
                        >

                            {editing ? "Save Changes" : "Edit Profile"}

                        </button>

                    </div>

                    {/* Edit Profile */}

                    {editing && (

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">

                            <div>

                                <label className="block text-sm font-semibold text-forest mb-1">

                                    Full Name

                                </label>

                                <input
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    className="border rounded-lg p-2 w-full"
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-semibold text-forest mb-1">

                                    University Email

                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className="border rounded-lg p-2 w-full"
                                />

                            </div>

                        </div>

                    )}

                    {/* Account Information */}

                    <h3 className="font-semibold text-forest mt-6 mb-4">

                        Account Information

                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        <div className="bg-[#FDFCF6] border border-gray-200 rounded-lg p-4">

                            <p className="text-xs text-gray-600 font-semibold uppercase">

                                Student ID

                            </p>

                            <p className="text-sm mt-1">

                                STU-2026-4189

                            </p>

                        </div>

                        <div className="bg-[#FDFCF6] border border-gray-200 rounded-lg p-4">

                            <p className="text-xs text-gray-600 font-semibold uppercase">

                                Department

                            </p>

                            <p className="text-sm mt-1">

                                Computer Science & Engineering

                            </p>

                        </div>

                        <div className="bg-[#FDFCF6] border border-gray-200 rounded-lg p-4">

                            <p className="text-xs text-gray-600 font-semibold uppercase">

                                Campus

                            </p>

                            <p className="text-sm mt-1">

                                Main Campus

                            </p>

                        </div>

                        <div className="bg-[#FDFCF6] border border-gray-200 rounded-lg p-4">

                            <p className="text-xs text-gray-600 font-semibold uppercase">

                                Member Since

                            </p>

                            <p className="text-sm mt-1">

                                Sep 14, 2026

                            </p>

                        </div>

                    </div>

                </section>

                {/* My Listings and Reports */}

                <section className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    <div>

                        <h2 className="text-lg font-semibold text-forest">

                            My Listings & Reports

                        </h2>

                        <p className="text-sm text-gray-600 mt-1">

                            Manage items you have posted and track
                            your submitted reports.

                        </p>

                    </div>

                    <a
                        href="/my-listings"
                        className="bg-lime text-forest px-6 py-2.5 rounded-lg font-semibold text-center shrink-0"
                    >

                        Open My Listings →

                    </a>

                </section>

            </main>

            <Footer />

        </div>
    );
}

export default MyProfile;
