// src/app/page.tsx
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-indigo-700 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold mb-4">
          Govt. Model High School
        </h1>
        <p className="text-xl mb-6">
          Education for All – Building a Strong Nation
        </p>
        <button className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-full shadow hover:bg-gray-100 transition">
          Admission Open
        </button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">About Our School</h2>
        <p className="text-lg max-w-3xl mx-auto leading-relaxed">
          Govt. Model High School is committed to providing free and quality
          education to every child. With experienced teachers, modern teaching
          methods, and a focus on discipline, we prepare students to excel in
          academics and life.
        </p>
      </section>

      {/* Programs Section */}
      <section className="bg-gray-100 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Programs
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">🔬 Science</h3>
            <p>Dedicated labs and resources for future scientists and engineers.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">🎨 Arts</h3>
            <p>Encouraging creativity through fine arts, literature, and culture.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
            <h3 className="text-xl font-semibold mb-2">⚽ Sports</h3>
            <p>Promoting fitness and teamwork through various sports activities.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="text-lg">📍 Govt. Model High School, Islamabad, Pakistan</p>
        <p className="text-lg">📞 +92 300 5556789</p>
        <p className="text-lg">📧 govtmodel@education.pk</p>
      </section>
    </main>
  );
}
