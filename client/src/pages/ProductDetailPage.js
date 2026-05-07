import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  StarIcon,
  ChevronRightIcon,
  ShoppingCartIcon,
  ArrowUpIcon,
  CheckIcon,
  ShareIcon,
  ServerIcon,
  CpuChipIcon,
  GlobeAltIcon,
  WindowIcon,
  ComputerDesktopIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

/* ---------------- PRODUCTS DATA ---------------- */

const PRODUCTS = [
  {
    id: 1,
    name: "Employee Management System",
    slug: "employee-management",
    price: 0,
    description: "HR workflows system",
    longDescription: "Full HR system",
    benefits: ["Reduce HR workload"],
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 2,
    name: "Attendance Management System",
    slug: "attendance-management",
    price: 0,
    description: "Attendance tracking",
    longDescription: "Track attendance easily",
    benefits: ["Track employees"],
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 3,
    name: "Payroll Management System",
    slug: "payroll-management",
    price: 0,
    description: "Payroll automation",
    longDescription: "Manage salary & tax",
    benefits: ["Automate salary"],
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 4,
    name: "Material Management System",
    slug: "material-management",
    price: 0,
    description: "Inventory system",
    longDescription: "Manage materials",
    benefits: ["Track inventory"],
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 5,
    name: "Payment Gateway",
    slug: "payment-gateway",
    price: 0,
    description: "Online payments",
    longDescription: "Secure transactions",
    benefits: ["Secure payments"],
    rating: 4.5,
    reviews: 100,
  },
  {
    id: 6,
    name: "Data/Code Bridge",
    slug: "data-code-bridge",
    price: 0,
    description: "Code conversion tool",
    longDescription: "Convert code easily",
    benefits: ["Cross-language support"],
    rating: 4.5,
    reviews: 100,
  }
];

/* ---------------- COMPONENT ---------------- */

function ProductDetailPage() {
  const { slug } = useParams();
  const detailsRef = useRef(null);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [quantity, setQuantity] = useState(1);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [shareTooltip, setShareTooltip] = useState(false);

  /* -------- SAFE PRODUCT FIND -------- */
  const product = PRODUCTS?.find((p) => p.slug === slug) || null;

   /* -------- SCROLL EFFECT -------- */
   useEffect(() => {
     const handleScroll = () => {
       setShowBackToTop(window.scrollY > 500);
     };

     if (typeof window !== "undefined") {
       window.addEventListener("scroll", handleScroll);
     }

     return () => {
       if (typeof window !== "undefined") {
         window.removeEventListener("scroll", handleScroll);
       }
     };
   }, []);

   /* -------- SCROLL TO TOP ON ROUTE CHANGE -------- */
   useEffect(() => {
     if (typeof window !== "undefined") {    
       window.scrollTo(0, 0);
     }
   }, [slug]);

   /* -------- SHARE FUNCTION SAFE -------- */
  const handleShareProduct = async () => {
    try {
      if (typeof window !== "undefined") {
        const url = window.location.href;

        if (navigator?.share) {
          await navigator.share({
            title: product?.name,
            text: product?.description,
            url: url,
          });
        } else if (navigator?.clipboard) {
          await navigator.clipboard.writeText(url);
          setShareTooltip(true);
          setTimeout(() => setShareTooltip(false), 2000);
        }
      }
    } catch (err) {
      console.log("Share failed:", err);
    }
  };

  /* -------- SCROLL TO TOP -------- */
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

   /* -------- DEMO HANDLER -------- */
   const handleStartDemo = () => {
     if (!product) return;
     // Navigate to our internal demo page
     navigate('/demo', { state: { product } });
   };

  /* -------- PRODUCT NOT FOUND -------- */
  if (!product) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <Link to="/products" className="text-blue-600 underline">
          Go Back
        </Link>
      </div>
    );
  }

  /* -------- MAIN RETURN -------- */

  return (
    <div className="py-12 bg-gray-50 relative">
      <div className="container mx-auto px-5">

        {/* Breadcrumb */}
        <nav className="mb-6 flex justify-between items-center">
          <div className="flex text-sm text-gray-600">
            <Link to="/">Home</Link>
            <ChevronRightIcon className="w-4 mx-2" />
            <Link to="/products">Products</Link>
            <ChevronRightIcon className="w-4 mx-2" />
            <span className="text-primary-600">{product.name}</span>
          </div>

          <button onClick={handleShareProduct} className="flex items-center">
            <ShareIcon className="w-5 mr-1" />
            Share
            {shareTooltip && (
              <span className="ml-2 text-xs text-green-600">Copied!</span>
            )}
          </button>
        </nav>

        {/* Product Header */}
        <div className="bg-white p-8 rounded-xl shadow-md">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`w-4 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-500"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="ml-2 text-sm">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <div className="text-2xl font-bold mb-4">
  ₹{product.price.toLocaleString("en-IN")}
</div>

          <button
            onClick={handleStartDemo}
            className="bg-blue-600 text-white px-6 py-2 rounded-md"
          >
            Try Live Demo
          </button>
        </div>

        {/* Overview */}
        <div ref={detailsRef} className="mt-10 bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Overview</h2>
          <p className="text-gray-700 mb-4">
            {product.longDescription}
          </p>

          <h3 className="font-semibold mb-2">Benefits</h3>
          {product.benefits.map((b, i) => (
            <div key={i} className="flex items-center mb-2">
              <CheckIcon className="w-4 text-green-500 mr-2" />
              {b}
            </div>
          ))}
        </div>

      </div>

      {/* Back To Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full"
        >
          <ArrowUpIcon className="w-5" />
        </button>
      )}
    </div>
  );
}

export default ProductDetailPage;