import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DemoPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const product = location.state?.product || { name: "Demo" };

   // ✅ CLEAN VIDEO MAPPING (more reliable)
   const getVideoSource = () => {
     switch (product.name) {
       case "Employee Management System":
         return "/ems.mp4";
       case "Attendance Management System":
         return "/attendance.mp4";
       case "Payroll Management System":
         return "/payroll.mp4";
       default:
         return "/default.mp4";
     }
   };

   return (
     <div className="flex flex-col items-center justify-center bg-gray-50 px-4 py-8 text-center">

      {/* Title */}
      <h2 className="text-3xl font-bold mb-6">
        {product.name} - Live Demo
      </h2>

      {/* ✅ VIDEO */}
      <video
        key={getVideoSource()} // 🔥 important fix (forces reload)
        controls
        autoPlay
        muted
        loop
        playsInline
        className="w-full max-w-4xl rounded-lg shadow-lg"
      >
        <source src={getVideoSource()} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Fallback */}
      <p className="mt-4 text-gray-600">
        If video not playing,{" "}
        <a
          href={getVideoSource()}
          target="_blank"
          rel="noreferrer"
          className="text-primary-600 hover:underline"
        >
          click here to open video
        </a>
      </p>

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mt-6 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
      >
        Back
      </button>

      {/* Info */}
      <div className="mt-6 p-4 bg-gray-100 rounded-lg">
        <p className="text-sm text-gray-600">
          Demo video showing the {product.name} features.
        </p>
      </div>
    </div>
  );
};

export default DemoPage;