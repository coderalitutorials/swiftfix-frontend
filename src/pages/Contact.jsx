


// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   Send,
//   User,
//   FileText,
//   Lock,
//   HelpCircle,
//   Building2,
// } from "lucide-react";

// const colors = {
//   dark: "#111111",
//   orange: "#F36F21",
//   orangeDark: "#D95A13",
//   cream: "#F7F3EF",
//   grey: "#5F5F5F",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   const services = [
//     "Ants Control",
//     "Bed Bugs Control",
//     "Carpet Moth Control Treatment",
//     "Carpet Beetle Treatment",
//     "Cockroach Control Service",
//     "Rats & Mice Control",
//     "Flea Control",
//     "Wasps Nest Control",
//     "Bumble Bee Control",
//     "Squirrel Control",
//     "Hygiene and Proofing Services",
//     "Birds Control Services",
//     "Pigeons Control Services",
//   ];

//   const faqs = [
//     {
//       question: "Do you cover pest control across London?",
//       answer:
//         "Yes, PrimeShield Services Limited provides professional pest control support for homes, landlords and businesses across London.",
//     },
//     {
//       question: "Are your treatments suitable for homes and businesses?",
//       answer:
//         "Yes, we support residential and commercial properties with inspection, targeted treatment and prevention advice.",
//     },
//     {
//       question: "Can you help with rats, mice and bed bugs?",
//       answer:
//         "Yes, we deal with common pest issues including rats, mice, bed bugs, cockroaches, ants, fleas, moths, wasps and more.",
//     },
//     {
//       question: "Do you provide prevention advice?",
//       answer:
//         "Yes, after inspection and treatment we provide practical guidance to help reduce the risk of future pest activity.",
//     },
//   ];

//   const toggleFaq = (index) => setActiveFaq(activeFaq === index ? null : index);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading("Sending your request securely...", {
//       style: {
//         background: colors.dark,
//         color: "#FFFFFF",
//         borderRadius: "12px",
//         border: `1px solid ${colors.orange}55`,
//       },
//     });

//     try {
//       const res = await axios.post("https://primesheild-backend.vercel.app/api/contact", formData);

//       toast.success(
//         res.data.message || "Pest service request submitted successfully!",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: "#FFFFFF",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "12px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: "#7f1d1d",
//             color: "#FFFFFF",
//             borderRadius: "12px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="bg-[#F7F3EF] text-[#111111] min-h-screen font-sans overflow-x-hidden">
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* Hero */}
//       <section className="relative h-[360px] md:h-[430px] lg:h-[500px] overflow-hidden">
//         <img
//           src="/images/contact-hero1.webp"
//           alt="PrimeShield Services Limited contact page for pest control services in London"
//           // className="absolute inset-0 w-full h-full object-cover object-center"
//           className="absolute inset-0 w-full h-full object-cover object-top lg:object-[center_10%]"
//           loading="eager"
//           decoding="async"
//         />

//         <div className="absolute inset-0 bg-[#111111]/68" />
//         <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/45 to-[#111111]/75" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-14 h-full flex items-center">
//           <div>
//             <span className="inline-flex items-center gap-3 text-[#F36F21] text-xs font-black uppercase tracking-[0.3em] mb-6">
//               <span className="w-10 h-[2px] bg-[#F36F21]" />
//               Contact PrimeShield
//             </span>

//             <h1 className="text-white text-5xl sm:text-6xl lg:text-[78px] font-black leading-none tracking-tight">
//               Contact
//             </h1>

//             <div className="w-20 h-[3px] bg-[#F36F21] mt-8" />
//           </div>
//         </div>
//       </section>

//       {/* Contact Info + Form */}
//       <section className="py-20 md:py-28 relative overflow-hidden">
//         <div className="absolute -top-28 right-0 w-96 h-96 rounded-full bg-[#F36F21]/10 blur-3xl" />
//         <div className="absolute -bottom-28 left-0 w-96 h-96 rounded-full bg-[#111111]/8 blur-3xl" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
//           <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#111111]/15">
//             {/* <div className="py-8 md:px-8 border-b md:border-b-0 md:border-r border-[#111111]/15">
//               <Building2 className="w-5 h-5 text-[#F36F21] mb-5" />
//               <p className="text-xs font-black uppercase tracking-[0.25em] text-[#5F5F5F]">
//                 Company Reg No 
//               </p>
//               <h3 className="mt-2 text-[#111111] font-black">17263881</h3>
//             </div> */}

//             <div className="py-8 md:px-8 border-b md:border-b-0 md:border-r border-[#111111]/15">
//               <MapPin className="w-5 h-5 text-[#F36F21] mb-5" />
//               <p className="text-xs font-black uppercase tracking-[0.25em] text-[#5F5F5F]">
//                 Address
//               </p>
//               <h3 className="mt-2 text-[#111111] font-black leading-relaxed">
//                 12 Old Bond Street, London, England, W1S 4PW
//               </h3>
//             </div>

//             <div className="py-8 md:px-8">
//               <PhoneCall className="w-5 h-5 text-[#F36F21] mb-5" />
//               <p className="text-xs font-black uppercase tracking-[0.25em] text-[#5F5F5F]">
//                 Service Area
//               </p>
//               <h3 className="mt-2 text-[#111111] font-black">London, UK</h3>
//             </div>
//           </div>

//           <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
//             <div className="lg:col-span-5">
//               <span className="block text-[#F36F21] text-xs font-black uppercase tracking-[0.3em] mb-6">
//                 Get In Touch
//               </span>

//               <h2 className="text-[#111111] text-4xl sm:text-5xl font-black leading-[1.1] tracking-tight">
//                 Request pest control support for your property.
//               </h2>

//               <div className="w-20 h-[3px] bg-[#F36F21] my-8" />

//               <p className="text-[#5F5F5F] text-base md:text-lg leading-relaxed">
//                 Tell us about your pest issue and our team will review your
//                 details. We support London homes, landlords and businesses with
//                 clear inspection, treatment and prevention advice.
//               </p>
//             </div>

//             <div className="lg:col-span-7 bg-white border-t-[6px] border-[#F36F21] p-7 sm:p-10 shadow-[0_25px_70px_rgba(17,17,17,0.08)]">
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div className="grid sm:grid-cols-2 gap-5">
//                   {[
//                     {
//                       label: "Your Full Name",
//                       name: "name",
//                       type: "text",
//                       placeholder: "e.g. John Doe",
//                       icon: <User className="w-4 h-4" />,
//                     },
//                     {
//                       label: "Email Address",
//                       name: "email",
//                       type: "email",
//                       placeholder: "e.g. john@example.com",
//                       icon: <Mail className="w-4 h-4" />,
//                     },
//                     {
//                       label: "Phone Number",
//                       name: "phone",
//                       type: "tel",
//                       placeholder: "Best phone number",
//                       icon: <PhoneCall className="w-4 h-4" />,
//                     },
//                     {
//                       label: "Postcode Location",
//                       name: "postcode",
//                       type: "text",
//                       placeholder: "e.g. W1S 4PW",
//                       icon: <MapPin className="w-4 h-4" />,
//                     },
//                   ].map((field) => (
//                     <div key={field.name}>
//                       <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#111111] mb-2">
//                         <span className="text-[#F36F21]">{field.icon}</span>
//                         {field.label}
//                         <span className="text-[#F36F21]">*</span>
//                       </label>

//                       <input
//                         type={field.type}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleChange}
//                         placeholder={field.placeholder}
//                         required
//                         className="w-full bg-white border border-[#D7D7D7] px-5 py-4 text-sm text-[#111111] placeholder:text-[#8A8A8A] outline-none focus:border-[#F36F21] focus:ring-1 focus:ring-[#F36F21]/25 transition-colors"
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 <div>
//                   <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#111111] mb-2">
//                     <FileText className="w-4 h-4 text-[#F36F21]" />
//                     Required Pest Service
//                     <span className="text-[#F36F21]">*</span>
//                   </label>

//                   <div className="relative">
//                     <select
//                       name="service"
//                       value={formData.service}
//                       onChange={handleChange}
//                       required
//                       className="w-full bg-white border border-[#D7D7D7] px-5 py-4 pr-12 text-sm text-[#111111] outline-none focus:border-[#F36F21] focus:ring-1 focus:ring-[#F36F21]/25 transition-colors appearance-none cursor-pointer"
//                     >
//                       <option value="">Select pest service...</option>
//                       {services.map((srv, idx) => (
//                         <option key={idx} value={srv}>
//                           {srv}
//                         </option>
//                       ))}
//                     </select>

//                     <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F36F21] pointer-events-none" />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#111111] mb-2">
//                     <FileText className="w-4 h-4 text-[#F36F21]" />
//                     Message
//                     <span className="text-[#F36F21]">*</span>
//                   </label>

//                   <textarea
//                     name="message"
//                     rows="5"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Tell us about the pest issue..."
//                     required
//                     className="w-full bg-white border border-[#D7D7D7] px-5 py-4 text-sm text-[#111111] placeholder:text-[#8A8A8A] outline-none focus:border-[#F36F21] focus:ring-1 focus:ring-[#F36F21]/25 transition-colors resize-none"
//                   />
//                 </div>

//                 <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                   <div className="flex items-center gap-2 text-xs text-[#5F5F5F]">
//                     <Lock className="w-4 h-4 text-[#F36F21]" />
//                     <span>Your details are submitted securely.</span>
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center justify-center gap-3 bg-[#F36F21] text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-[#D95A13] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
//                   >
//                     {loading ? (
//                       "Processing Request..."
//                     ) : (
//                       <>
//                         Send Request
//                         <Send className="w-4 h-4" />
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Map Only */}
//       <section className="bg-white py-16 md:py-20 border-y border-[#111111]/10">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
//           <div className="mb-8">
//             <span className="block text-[#F36F21] text-xs font-black uppercase tracking-[0.3em] mb-4">
//               Find Us
//             </span>
//             <h2 className="text-[#111111] text-3xl md:text-5xl font-black">
//              12 Old Bond Street, London, England, W1S 4PW
//             </h2>
//           </div>

//           <div className="w-full h-[380px] md:h-[460px] overflow-hidden shadow-2xl border-t-[6px] border-[#F36F21]">
//             <iframe
//               title="PrimeShield Services Limited 12 Old Bond Street London Map"
//               // src="https://www.google.com/maps?q=12%20Old%20Bond%20Street%2C%20London%2C%20England%2C%20W1S%204PW&output=embed"
//               src="https://www.google.com/maps?q=12%20Old%20Bond%20Street%2C%20London%2C%20England%2C%20W1S%204PW%2C%20UK&z=18&output=embed"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//             />
//           </div>
//         </div>
//       </section>

//       {/* FAQ */}
//       <section className="bg-[#F7F3EF] py-20 md:py-28">
//         <div className="max-w-4xl mx-auto px-6">
//           <div className="text-center mb-12">
//             <span className="text-[#F36F21] text-xs font-black uppercase tracking-[0.3em]">
//               FAQ
//             </span>

//             <h2 className="mt-4 text-[#111111] text-3xl md:text-5xl font-black">
//               Common Questions
//             </h2>
//           </div>

//           <div className="space-y-4">
//             {faqs.map((faq, idx) => {
//               const isOpen = activeFaq === idx;

//               return (
//                 <div
//                   key={idx}
//                   className={`bg-white border transition-colors ${
//                     isOpen ? "border-[#F36F21]" : "border-[#111111]/10"
//                   }`}
//                 >
//                   <button
//                     onClick={() => toggleFaq(idx)}
//                     className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
//                   >
//                     <span className="font-black text-[#111111] flex items-center gap-3">
//                       <HelpCircle className="w-5 h-5 text-[#F36F21] shrink-0" />
//                       {faq.question}
//                     </span>

//                     <span
//                       className={`text-[#F36F21] transition-transform ${
//                         isOpen ? "rotate-180" : ""
//                       }`}
//                     >
//                       ▼
//                     </span>
//                   </button>

//                   {isOpen && (
//                     <div className="px-6 pb-5 text-[#5F5F5F] text-sm leading-relaxed border-t border-[#111111]/10 pt-4">
//                       {faq.answer}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;









// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   Send,
//   User,
//   FileText,
//   Lock,
//   HelpCircle,
// } from "lucide-react";

// const colors = {
//   dark: "#111111",
//   orange: "#F36F21",
//   orangeDark: "#D95A13",
//   cream: "#F7F3EF",
//   grey: "#5F5F5F",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   const phoneNumber = "07404 736153";
//   const address = "40 Harrington Rd, South Kensington, London SW7 3ND";

//   const services = [
//     "Ants Control Kensington",
//     "Bed Bugs Control Kensington",
//     "Carpet Moth Control Treatment Kensington",
//     "Carpet Beetle Treatment Kensington",
//     "Cockroach Control Service Kensington",
//     "Rats & Mice Control Kensington",
//     "Flea Control Kensington",
//     "Wasps Nest Control Kensington",
//     "Bumble Bee Control Kensington",
//     "Squirrel Control Kensington",
//     "Hygiene and Proofing Services Kensington",
//     "Birds Control Services Kensington",
//     "Pigeons Control Services Kensington",
//   ];

//   const faqs = [
//     {
//       question: "Do you provide pest control throughout Kensington?",
//       answer:
//         "Yes, PrimeShield Kensington provides professional pest control support for homes, landlords and businesses across Kensington and South Kensington.",
//     },
//     {
//       question: "Are your treatments suitable for homes and businesses in Kensington?",
//       answer:
//         "Yes, we support houses, flats, rented properties, offices, shops, restaurants and commercial premises with inspection, targeted treatment and prevention advice.",
//     },
//     {
//       question: "Which pests do you treat in Kensington?",
//       answer:
//         "We help with rats, mice, bed bugs, cockroaches, ants, fleas, carpet moths, carpet beetles, wasps, birds, squirrels and other common pest problems.",
//     },
//     {
//       question: "Do you provide prevention advice after treatment?",
//       answer:
//         "Yes, our technicians explain the cause of the pest issue and provide practical recommendations to help reduce future pest activity around your property.",
//     },
//   ];

//   const toggleFaq = (index) => setActiveFaq(activeFaq === index ? null : index);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading("Sending your Kensington request securely...", {
//       style: {
//         background: colors.dark,
//         color: "#FFFFFF",
//         borderRadius: "12px",
//         border: `1px solid ${colors.orange}55`,
//       },
//     });

//     try {
//       const res = await axios.post(
//         "https://primesheild-backend.vercel.app/api/contact",
//         {
//           ...formData,
//           area: "Kensington",
//           business: "PrimeShield Kensington",
//           address,
//           phoneNumber,
//         }
//       );

//       toast.success(
//         res.data.message || "PrimeShield Kensington request submitted successfully!",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: "#FFFFFF",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "12px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: "#7f1d1d",
//             color: "#FFFFFF",
//             borderRadius: "12px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="bg-[#F7F3EF] text-[#111111] min-h-screen font-sans overflow-x-hidden">
//       <Toaster position="top-right" reverseOrder={false} />

//       <section className="relative h-[360px] md:h-[430px] lg:h-[500px] overflow-hidden">
//         <img
//           src="/images/contact-hero1.webp"
//           alt="PrimeShield Kensington contact page for pest control services in Kensington and South Kensington"
//           className="absolute inset-0 w-full h-full object-cover object-top lg:object-[center_10%]"
//           loading="eager"
//           decoding="async"
//         />

//         <div className="absolute inset-0 bg-[#111111]/68" />
//         <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/45 to-[#111111]/75" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-14 h-full flex items-center">
//           <div>
//             <span className="inline-flex items-center gap-3 text-[#F36F21] text-xs font-black uppercase tracking-[0.3em] mb-6">
//               <span className="w-10 h-[2px] bg-[#F36F21]" />
//               Contact PrimeShield Kensington
//             </span>

//             <h1 className="text-white text-5xl sm:text-6xl lg:text-[78px] font-black leading-none tracking-tight">
//               Contact
//             </h1>

//             <div className="w-20 h-[3px] bg-[#F36F21] mt-8" />
//           </div>
//         </div>
//       </section>

//       <section className="py-20 md:py-28 relative overflow-hidden">
//         <div className="absolute -top-28 right-0 w-96 h-96 rounded-full bg-[#F36F21]/10 blur-3xl" />
//         <div className="absolute -bottom-28 left-0 w-96 h-96 rounded-full bg-[#111111]/8 blur-3xl" />

//         <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
//           <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#111111]/15">
//             <div className="py-8 md:px-8 border-b md:border-b-0 md:border-r border-[#111111]/15">
//               <MapPin className="w-5 h-5 text-[#F36F21] mb-5" />
//               <p className="text-xs font-black uppercase tracking-[0.25em] text-[#5F5F5F]">
//                 Address
//               </p>
//               <h3 className="mt-2 text-[#111111] font-black leading-relaxed">
//                 {address}
//               </h3>
//             </div>

//             <a
//               href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//               className="py-8 md:px-8 border-b md:border-b-0 md:border-r border-[#111111]/15 block"
//             >
//               <PhoneCall className="w-5 h-5 text-[#F36F21] mb-5" />
//               <p className="text-xs font-black uppercase tracking-[0.25em] text-[#5F5F5F]">
//                 Phone
//               </p>
//               <h3 className="mt-2 text-[#111111] font-black">{phoneNumber}</h3>
//             </a>

//             <div className="py-8 md:px-8">
//               <MapPin className="w-5 h-5 text-[#F36F21] mb-5" />
//               <p className="text-xs font-black uppercase tracking-[0.25em] text-[#5F5F5F]">
//                 Service Area
//               </p>
//               <h3 className="mt-2 text-[#111111] font-black">
//                 Kensington & South Kensington
//               </h3>
//             </div>
//           </div>

//           <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
//             <div className="lg:col-span-5">
//               <span className="block text-[#F36F21] text-xs font-black uppercase tracking-[0.3em] mb-6">
//                 Get In Touch
//               </span>

//               <h2 className="text-[#111111] text-4xl sm:text-5xl font-black leading-[1.1] tracking-tight">
//                 Need professional pest control in Kensington?
//               </h2>

//               <div className="w-20 h-[3px] bg-[#F36F21] my-8" />

//               <p className="text-[#5F5F5F] text-base md:text-lg leading-relaxed">
//                 Tell PrimeShield Kensington about your pest issue and our team
//                 will review your details. We support Kensington and South
//                 Kensington homes, landlords and businesses with clear
//                 inspection, targeted treatment and practical prevention advice.
//               </p>
//             </div>

//             <div className="lg:col-span-7 bg-white border-t-[6px] border-[#F36F21] p-7 sm:p-10 shadow-[0_25px_70px_rgba(17,17,17,0.08)]">
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div className="grid sm:grid-cols-2 gap-5">
//                   {[
//                     {
//                       label: "Your Full Name",
//                       name: "name",
//                       type: "text",
//                       placeholder: "e.g. John Doe",
//                       icon: <User className="w-4 h-4" />,
//                     },
//                     {
//                       label: "Email Address",
//                       name: "email",
//                       type: "email",
//                       placeholder: "e.g. john@example.com",
//                       icon: <Mail className="w-4 h-4" />,
//                     },
//                     {
//                       label: "Phone Number",
//                       name: "phone",
//                       type: "tel",
//                       placeholder: "Best phone number",
//                       icon: <PhoneCall className="w-4 h-4" />,
//                     },
//                     {
//                       label: "Postcode Location",
//                       name: "postcode",
//                       type: "text",
//                       placeholder: "e.g. SW7 3ND",
//                       icon: <MapPin className="w-4 h-4" />,
//                     },
//                   ].map((field) => (
//                     <div key={field.name}>
//                       <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#111111] mb-2">
//                         <span className="text-[#F36F21]">{field.icon}</span>
//                         {field.label}
//                         <span className="text-[#F36F21]">*</span>
//                       </label>

//                       <input
//                         type={field.type}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleChange}
//                         placeholder={field.placeholder}
//                         required
//                         className="w-full bg-white border border-[#D7D7D7] px-5 py-4 text-sm text-[#111111] placeholder:text-[#8A8A8A] outline-none focus:border-[#F36F21] focus:ring-1 focus:ring-[#F36F21]/25 transition-colors"
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 <div>
//                   <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#111111] mb-2">
//                     <FileText className="w-4 h-4 text-[#F36F21]" />
//                     Required Pest Service
//                     <span className="text-[#F36F21]">*</span>
//                   </label>

//                   <div className="relative">
//                     <select
//                       name="service"
//                       value={formData.service}
//                       onChange={handleChange}
//                       required
//                       className="w-full bg-white border border-[#D7D7D7] px-5 py-4 pr-12 text-sm text-[#111111] outline-none focus:border-[#F36F21] focus:ring-1 focus:ring-[#F36F21]/25 transition-colors appearance-none cursor-pointer"
//                     >
//                       <option value="">Select Kensington pest service...</option>
//                       {services.map((srv, idx) => (
//                         <option key={idx} value={srv}>
//                           {srv}
//                         </option>
//                       ))}
//                     </select>

//                     <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F36F21] pointer-events-none" />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#111111] mb-2">
//                     <FileText className="w-4 h-4 text-[#F36F21]" />
//                     Message
//                     <span className="text-[#F36F21]">*</span>
//                   </label>

//                   <textarea
//                     name="message"
//                     rows="5"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Tell us about the pest issue in your Kensington property..."
//                     required
//                     className="w-full bg-white border border-[#D7D7D7] px-5 py-4 text-sm text-[#111111] placeholder:text-[#8A8A8A] outline-none focus:border-[#F36F21] focus:ring-1 focus:ring-[#F36F21]/25 transition-colors resize-none"
//                   />
//                 </div>

//                 <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                   <div className="flex items-center gap-2 text-xs text-[#5F5F5F]">
//                     <Lock className="w-4 h-4 text-[#F36F21]" />
//                     <span>Your details are submitted securely.</span>
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center justify-center gap-3 bg-[#F36F21] text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-[#D95A13] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
//                   >
//                     {loading ? (
//                       "Processing Request..."
//                     ) : (
//                       <>
//                         Send Request
//                         <Send className="w-4 h-4" />
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-white py-16 md:py-20 border-y border-[#111111]/10">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
//           <div className="mb-8">
//             <span className="block text-[#F36F21] text-xs font-black uppercase tracking-[0.3em] mb-4">
//               Find PrimeShield Kensington
//             </span>
//             <h2 className="text-[#111111] text-3xl md:text-5xl font-black">
//               {address}
//             </h2>
//           </div>

//           <div className="w-full h-[380px] md:h-[460px] overflow-hidden shadow-2xl border-t-[6px] border-[#F36F21]">
//             <iframe
//               title="PrimeShield Kensington 40 Harrington Rd South Kensington London SW7 3ND Map"
//               src="https://www.google.com/maps?q=40%20Harrington%20Rd%2C%20South%20Kensington%2C%20London%20SW7%203ND%2C%20UK&z=18&output=embed"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#F7F3EF] py-20 md:py-28">
//         <div className="max-w-4xl mx-auto px-6">
//           <div className="text-center mb-12">
//             <span className="text-[#F36F21] text-xs font-black uppercase tracking-[0.3em]">
//               FAQ
//             </span>

//             <h2 className="mt-4 text-[#111111] text-3xl md:text-5xl font-black">
//               Kensington Pest Control Questions
//             </h2>
//           </div>

//           <div className="space-y-4">
//             {faqs.map((faq, idx) => {
//               const isOpen = activeFaq === idx;

//               return (
//                 <div
//                   key={idx}
//                   className={`bg-white border transition-colors ${
//                     isOpen ? "border-[#F36F21]" : "border-[#111111]/10"
//                   }`}
//                 >
//                   <button
//                     onClick={() => toggleFaq(idx)}
//                     className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
//                   >
//                     <span className="font-black text-[#111111] flex items-center gap-3">
//                       <HelpCircle className="w-5 h-5 text-[#F36F21] shrink-0" />
//                       {faq.question}
//                     </span>

//                     <span
//                       className={`text-[#F36F21] transition-transform ${
//                         isOpen ? "rotate-180" : ""
//                       }`}
//                     >
//                       ▼
//                     </span>
//                   </button>

//                   {isOpen && (
//                     <div className="px-6 pb-5 text-[#5F5F5F] text-sm leading-relaxed border-t border-[#111111]/10 pt-4">
//                       {faq.answer}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;





















// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowRight,
//   User,
//   FileText,
//   Lock,
//   HelpCircle,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
// } from "lucide-react";

// const colors = {
//   dark: "#292929",
//   orange: "#F47B2B",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   const phoneNumber = "07356 271145";
//   const address = "65 Powster Rd, Bromley BR1 5HE";
//   const email = "info@primeshieldbromley.uk";

//   const services = [
//     "Rat & Mice Control Bromley",
//     "Bed Bug Treatment Bromley",
//     "Cockroach Control Bromley",
//     "Ant Control Bromley",
//     "Flea Control Bromley",
//     "Carpet Beetle Treatment Bromley",
//     "Carpet Moth Treatment Bromley",
//     "Wasp Nest Removal Bromley",
//     "Squirrel Control Bromley",
//     "Bird & Pigeon Control Bromley",
//     "Hygiene & Proofing Services Bromley",
//     "Other Pest Control Enquiry",
//   ];

//   const faqs = [
//     {
//       question: "How can I contact PrimeShield Services Bromley?",
//       answer:
//         "You can call PrimeShield Services Bromley on 07356 271145, email info@primeshieldbromley.uk, or use the enquiry form on this page to send us details about your pest problem.",
//     },
//     {
//       question: "What pest problems can I contact you about?",
//       answer:
//         "We can help with a range of common pest problems including rats, mice, bed bugs, cockroaches, ants, fleas, carpet beetles, carpet moths, wasps, squirrels and birds. If you are unsure which pest you are dealing with, you can describe the signs in your enquiry.",
//     },
//     {
//       question: "Do you provide pest control for homes and businesses?",
//       answer:
//         "Yes. PrimeShield Services Bromley provides pest control support for residential and commercial properties. The approach can be considered according to the type of property, location of activity and pest problem involved.",
//     },
//     {
//       question: "What information should I include in my enquiry?",
//       answer:
//         "It is useful to tell us which area of the property is affected, what signs you have noticed, when the problem started and which pest you believe may be involved. Your postcode also helps us understand the service location.",
//     },
//     {
//       question: "Can I contact you if I am not sure what the pest is?",
//       answer:
//         "Yes. You do not need to identify the pest with certainty before contacting us. Describe what you have seen or heard and where you have noticed the activity, and the information can help establish what type of pest issue may be involved.",
//     },
//   ];

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Bromley pest control enquiry...",
//       {
//         style: {
//           background: colors.dark,
//           color: "#FFFFFF",
//           borderRadius: "4px",
//           border: `1px solid ${colors.orange}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(
//         "https://primesheild-backend.vercel.app/api/contact",
//         {
//           ...formData,
//           area: "Bromley",
//           business: "PrimeShield Services Bromley",
//           address,
//           phoneNumber,
//           email,
//         }
//       );

//       toast.success(
//         res.data.message ||
//           "Your PrimeShield Services Bromley enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: "#FFFFFF",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "4px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.dark,
//             color: "#FFFFFF",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "4px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-white font-sans text-[#292929]">
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =========================================================
//           HERO
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-[#292929]">
//         <div className="absolute right-0 top-0 hidden h-full w-[38%] bg-[#F47B2B] lg:block" />

//         <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
//           <div className="grid min-h-[520px] items-center gap-12 py-20 lg:grid-cols-[1fr_0.55fr] lg:py-24">
//             <div className="max-w-3xl">
//               <div className="mb-7 flex items-center gap-4">
//                 <span className="h-[3px] w-12 bg-[#F47B2B]" />

//                 <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F47B2B]">
//                   PrimeShield Services Bromley
//                 </span>
//               </div>

//               <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
//                 Let's talk about
//                 <span className="block text-[#F47B2B]">
//                   your pest problem.
//                 </span>
//               </h1>

//               <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
//                 Whether you have noticed signs of rodents, insects or another
//                 unwanted pest, PrimeShield Services Bromley is here to discuss
//                 the situation and help you understand the next step.
//               </p>

//               <div className="mt-9 flex flex-col gap-4 sm:flex-row">
//                 <a
//                   href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//                   className="inline-flex items-center justify-center gap-3 bg-[#F47B2B] px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#292929]"
//                 >
//                   <PhoneCall size={19} />
//                   Call {phoneNumber}
//                 </a>

//                 <a
//                   href={`mailto:${email}`}
//                   className="inline-flex items-center justify-center gap-3 border border-white/25 px-7 py-4 font-bold text-white transition hover:border-[#F47B2B] hover:text-[#F47B2B]"
//                 >
//                   <Mail size={18} />
//                   Email Us
//                 </a>
//               </div>
//             </div>

//             <div className="relative hidden lg:block">
//               <div className="ml-auto max-w-sm border-l-[8px] border-[#292929] bg-white p-9 shadow-2xl">
//                 <ShieldCheck size={36} className="text-[#F47B2B]" />

//                 <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#292929]/45">
//                   Local Service
//                 </p>

//                 <h2 className="mt-3 text-3xl font-black leading-tight">
//                   Pest control support across Bromley.
//                 </h2>

//                 <div className="mt-7 flex gap-3 border-t border-[#292929]/10 pt-6">
//                   <MapPin
//                     className="mt-1 shrink-0 text-[#F47B2B]"
//                     size={19}
//                   />

//                   <p className="text-sm font-semibold leading-6">
//                     {address}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="absolute bottom-0 left-0 h-2 w-full bg-[#F47B2B]" />
//       </section>

//       {/* =========================================================
//           CONTACT INFORMATION
//       ========================================================== */}
//       <section className="bg-[#F5F5F2]">
//         <div className="mx-auto grid max-w-7xl md:grid-cols-3">
//           <a
//             href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//             className="group border-b border-[#292929]/10 p-8 transition hover:bg-[#292929] md:border-b-0 md:border-r"
//           >
//             <div className="flex items-center justify-between">
//               <PhoneCall
//                 size={25}
//                 className="text-[#F47B2B] transition group-hover:text-white"
//               />

//               <ArrowRight
//                 size={18}
//                 className="text-[#292929]/30 transition group-hover:translate-x-1 group-hover:text-[#F47B2B]"
//               />
//             </div>

//             <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#292929]/45 group-hover:text-white/45">
//               Call PrimeShield
//             </p>

//             <p className="mt-2 text-xl font-black group-hover:text-white">
//               {phoneNumber}
//             </p>
//           </a>

//           <a
//             href={`mailto:${email}`}
//             className="group border-b border-[#292929]/10 p-8 transition hover:bg-[#292929] md:border-b-0 md:border-r"
//           >
//             <div className="flex items-center justify-between">
//               <Mail
//                 size={25}
//                 className="text-[#F47B2B] transition group-hover:text-white"
//               />

//               <ArrowRight
//                 size={18}
//                 className="text-[#292929]/30 transition group-hover:translate-x-1 group-hover:text-[#F47B2B]"
//               />
//             </div>

//             <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#292929]/45 group-hover:text-white/45">
//               Email
//             </p>

//             <p className="mt-2 break-all text-lg font-black group-hover:text-white">
//               {email}
//             </p>
//           </a>

//           <div className="group p-8 transition hover:bg-[#292929]">
//             <MapPin
//               size={25}
//               className="text-[#F47B2B] transition group-hover:text-white"
//             />

//             <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#292929]/45 group-hover:text-white/45">
//               Location
//             </p>

//             <p className="mt-2 text-lg font-black leading-7 group-hover:text-white">
//               {address}
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           FORM + SIDE CONTENT
//       ========================================================== */}
//       <section className="py-20 md:py-28">
//         <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
//           <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
//             {/* LEFT */}
//             <div>
//               <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F47B2B]">
//                 Send An Enquiry
//               </span>

//               <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
//                 Tell us what's happening at your property.
//               </h2>

//               <p className="mt-7 text-lg leading-8 text-[#292929]/65">
//                 A few details can help us understand your enquiry before we
//                 speak with you. Tell us what you have noticed, where the
//                 activity is occurring and which service you are looking for.
//               </p>

//               <div className="mt-10 border-l-4 border-[#F47B2B] bg-[#F5F5F2] p-6">
//                 <div className="flex gap-4">
//                   <ShieldCheck
//                     className="mt-1 shrink-0 text-[#F47B2B]"
//                     size={22}
//                   />

//                   <div>
//                     <h3 className="font-black">
//                       Straightforward communication
//                     </h3>

//                     <p className="mt-2 text-sm leading-6 text-[#292929]/60">
//                       The more information you provide, the easier it is to
//                       understand what you are experiencing and discuss the
//                       appropriate next steps.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-10 space-y-6">
//                 <div className="flex gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#292929] text-[#F47B2B]">
//                     <Home size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-black">Residential enquiries</h3>

//                     <p className="mt-1 text-sm leading-6 text-[#292929]/60">
//                       Houses, flats, rental properties and other residential
//                       spaces.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#292929] text-[#F47B2B]">
//                     <Building2 size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-black">Commercial enquiries</h3>

//                     <p className="mt-1 text-sm leading-6 text-[#292929]/60">
//                       Offices, shops, workplaces and other commercial
//                       premises.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#292929] text-[#F47B2B]">
//                     <MapPin size={19} />
//                   </div>

//                   <div>
//                     <h3 className="font-black">Bromley service area</h3>

//                     <p className="mt-1 text-sm leading-6 text-[#292929]/60">
//                       Local pest control support for properties across Bromley.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* FORM */}
//             <div className="border border-[#292929]/10 bg-[#F5F5F2] p-6 sm:p-8 md:p-10">
//               <div className="mb-8 border-b border-[#292929]/10 pb-7">
//                 <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F47B2B]">
//                   Contact Form
//                 </p>

//                 <h3 className="mt-3 text-2xl font-black md:text-3xl">
//                   Request pest control information
//                 </h3>
//               </div>

//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <div>
//                     <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
//                       <User size={15} className="text-[#F47B2B]" />
//                       Full Name
//                       <span className="text-[#F47B2B]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your name"
//                       required
//                       className="w-full border border-[#292929]/15 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#F47B2B]"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
//                       <Mail size={15} className="text-[#F47B2B]" />
//                       Email
//                       <span className="text-[#F47B2B]">*</span>
//                     </label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       required
//                       className="w-full border border-[#292929]/15 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#F47B2B]"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
//                       <PhoneCall size={15} className="text-[#F47B2B]" />
//                       Phone
//                       <span className="text-[#F47B2B]">*</span>
//                     </label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Your phone number"
//                       required
//                       className="w-full border border-[#292929]/15 bg-white px-4 py-4 text-sm outline-none transition focus:border-[#F47B2B]"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
//                       <MapPin size={15} className="text-[#F47B2B]" />
//                       Postcode
//                       <span className="text-[#F47B2B]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="postcode"
//                       value={formData.postcode}
//                       onChange={handleChange}
//                       placeholder="e.g. BR1 5HE"
//                       required
//                       className="w-full border border-[#292929]/15 bg-white px-4 py-4 text-sm uppercase outline-none transition focus:border-[#F47B2B]"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
//                     <FileText size={15} className="text-[#F47B2B]" />
//                     Pest Service
//                     <span className="text-[#F47B2B]">*</span>
//                   </label>

//                   <div className="relative">
//                     <select
//                       name="service"
//                       value={formData.service}
//                       onChange={handleChange}
//                       required
//                       className="w-full appearance-none border border-[#292929]/15 bg-white px-4 py-4 pr-12 text-sm outline-none transition focus:border-[#F47B2B]"
//                     >
//                       <option value="">
//                         Select the pest service you need...
//                       </option>

//                       {services.map((service, index) => (
//                         <option key={index} value={service}>
//                           {service}
//                         </option>
//                       ))}
//                     </select>

//                     <ChevronDown
//                       size={19}
//                       className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#F47B2B]"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
//                     <FileText size={15} className="text-[#F47B2B]" />
//                     Tell Us About The Problem
//                     <span className="text-[#F47B2B]">*</span>
//                   </label>

//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     rows="6"
//                     required
//                     placeholder="Describe what you have noticed, where the activity is happening and when you first noticed it..."
//                     className="w-full resize-none border border-[#292929]/15 bg-white px-4 py-4 text-sm leading-6 outline-none transition focus:border-[#F47B2B]"
//                   />
//                 </div>

//                 <div className="flex flex-col gap-5 border-t border-[#292929]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
//                   <div className="flex items-center gap-2 text-xs text-[#292929]/55">
//                     <Lock size={15} className="text-[#F47B2B]" />
//                     <span>Your enquiry is submitted securely.</span>
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center justify-center gap-3 bg-[#292929] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#F47B2B] disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {loading ? (
//                       "Sending..."
//                     ) : (
//                       <>
//                         Send Enquiry
//                         <Send size={16} />
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           WHAT HAPPENS NEXT
//       ========================================================== */}
//       <section className="bg-[#292929] py-20 md:py-24">
//         <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
//           <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
//             <div>
//               <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F47B2B]">
//                 What Happens Next
//               </span>

//               <h2 className="mt-5 text-4xl font-black leading-tight text-white md:text-5xl">
//                 A simple way to start dealing with the problem.
//               </h2>

//               <p className="mt-6 text-lg leading-8 text-white/60">
//                 You do not need to have all the answers before contacting us.
//                 Start by explaining what you have noticed and where.
//               </p>
//             </div>

//             <div className="grid gap-px bg-white/10 sm:grid-cols-3">
//               <div className="bg-[#292929] p-7">
//                 <span className="text-4xl font-black text-[#F47B2B]">
//                   01
//                 </span>

//                 <h3 className="mt-6 text-xl font-black text-white">
//                   Send Details
//                 </h3>

//                 <p className="mt-3 text-sm leading-6 text-white/55">
//                   Tell us about the pest activity and your property.
//                 </p>
//               </div>

//               <div className="bg-[#292929] p-7">
//                 <span className="text-4xl font-black text-[#F47B2B]">
//                   02
//                 </span>

//                 <h3 className="mt-6 text-xl font-black text-white">
//                   Discuss The Issue
//                 </h3>

//                 <p className="mt-3 text-sm leading-6 text-white/55">
//                   The information can help establish what support may be
//                   appropriate.
//                 </p>
//               </div>

//               <div className="bg-[#292929] p-7">
//                 <span className="text-4xl font-black text-[#F47B2B]">
//                   03
//                 </span>

//                 <h3 className="mt-6 text-xl font-black text-white">
//                   Plan The Next Step
//                 </h3>

//                 <p className="mt-3 text-sm leading-6 text-white/55">
//                   Move forward with a clear approach to the pest problem.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           LOCATION
//       ========================================================== */}
//       <section className="bg-white py-20 md:py-24">
//         <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
//           <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
//             <div>
//               <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F47B2B]">
//                 Local To Bromley
//               </span>

//               <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
//                 PrimeShield Services Bromley
//               </h2>

//               <p className="mt-6 text-lg leading-8 text-[#292929]/65">
//                 Our Bromley service is focused on helping residential and
//                 commercial customers with unwanted pest activity across the
//                 local area.
//               </p>

//               <div className="mt-8 flex gap-4 border-l-4 border-[#F47B2B] bg-[#F5F5F2] p-5">
//                 <MapPin
//                   className="mt-1 shrink-0 text-[#F47B2B]"
//                   size={21}
//                 />

//                 <div>
//                   <p className="text-xs font-bold uppercase tracking-wider text-[#292929]/45">
//                     Address
//                   </p>

//                   <p className="mt-2 font-black leading-7">{address}</p>
//                 </div>
//               </div>

//               <a
//                 href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//                 className="mt-7 inline-flex items-center gap-3 font-black text-[#292929] transition hover:text-[#F47B2B]"
//               >
//                 <PhoneCall size={18} className="text-[#F47B2B]" />
//                 {phoneNumber}
//                 <ArrowRight size={17} />
//               </a>
//             </div>

//             <div className="min-h-[360px] overflow-hidden border-t-4 border-[#F47B2B] bg-[#F5F5F2]">
//               <iframe
//                 title="PrimeShield Services Bromley location map"
//                 src="https://www.google.com/maps?q=65%20Powster%20Rd%2C%20Bromley%20BR1%205HE%2C%20UK&z=17&output=embed"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0, minHeight: "360px" }}
//                 allowFullScreen
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           FAQ
//       ========================================================== */}
//       <section className="bg-[#F5F5F2] py-20 md:py-28">
//         <div className="mx-auto max-w-4xl px-6 md:px-10">
//           <div className="text-center">
//             <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F47B2B]">
//               Frequently Asked Questions
//             </span>

//             <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
//               Before you get in touch
//             </h2>

//             <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#292929]/60">
//               A few common questions about contacting PrimeShield Services
//               Bromley and arranging pest control support.
//             </p>
//           </div>

//           <div className="mt-12 space-y-3">
//             {faqs.map((faq, index) => {
//               const isOpen = activeFaq === index;

//               return (
//                 <div
//                   key={index}
//                   className={`border bg-white transition ${
//                     isOpen
//                       ? "border-[#F47B2B]"
//                       : "border-[#292929]/10"
//                   }`}
//                 >
//                   <button
//                     type="button"
//                     onClick={() => toggleFaq(index)}
//                     className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
//                   >
//                     <span className="flex items-start gap-4 font-black">
//                       <HelpCircle
//                         size={19}
//                         className="mt-0.5 shrink-0 text-[#F47B2B]"
//                       />

//                       {faq.question}
//                     </span>

//                     <ChevronDown
//                       size={19}
//                       className={`shrink-0 text-[#F47B2B] transition-transform ${
//                         isOpen ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>

//                   {isOpen && (
//                     <div className="border-t border-[#292929]/10 px-6 pb-6 pt-5">
//                       <p className="pl-9 text-sm leading-7 text-[#292929]/65">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           FINAL CTA
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-[#F47B2B]">
//         <div className="absolute right-[-100px] top-[-100px] h-72 w-72 rounded-full border-[55px] border-white/10" />

//         <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24 lg:px-12">
//           <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
//             <div className="max-w-3xl">
//               <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
//                 PrimeShield Services Bromley
//               </span>

//               <h2 className="mt-5 text-4xl font-black leading-tight text-white md:text-6xl">
//                 Have a pest problem? Start with a conversation.
//               </h2>

//               <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
//                 Contact our Bromley team with the details of the issue at your
//                 property and take the first step towards getting it properly
//                 addressed.
//               </p>
//             </div>

//             <div className="flex shrink-0 flex-col gap-3">
//               <a
//                 href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//                 className="inline-flex items-center justify-center gap-3 bg-[#292929] px-8 py-4 font-bold text-white transition hover:bg-white hover:text-[#292929]"
//               >
//                 <PhoneCall size={19} />
//                 Call {phoneNumber}
//               </a>

//               <a
//                 href={`mailto:${email}`}
//                 className="inline-flex items-center justify-center gap-3 border-2 border-white px-8 py-4 font-bold text-white transition hover:bg-white hover:text-[#292929]"
//               >
//                 <Mail size={18} />
//                 {email}
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;

















// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   User,
//   FileText,
//   Lock,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
//   Clock3,
//   CircleDot,
// } from "lucide-react";

// const colors = {
//   dark: "#151414",
//   orange: "#EE6C1A",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   const phoneNumber = "07438 756809";
//   const email = "info@primeshieldcarshalton.uk";
//   const address =
//     "36 Glebe Rd, Carshalton SM5 3EX, United Kingdom";
//   const serviceArea = "Carshalton and nearby areas";

//   const mapQuery = encodeURIComponent(
//     "36 Glebe Rd, Carshalton SM5 3EX, United Kingdom"
//   );

//   const services = [
//     "Rat & Mice Control Carshalton",
//     "Bed Bug Treatment Carshalton",
//     "Cockroach Control Carshalton",
//     "Ant Control Carshalton",
//     "Flea Control Carshalton",
//     "Carpet Beetle Treatment Carshalton",
//     "Carpet Moth Treatment Carshalton",
//     "Wasp Nest Removal Carshalton",
//     "Squirrel Control Carshalton",
//     "Bird & Pigeon Control Carshalton",
//     "Hygiene & Proofing Services Carshalton",
//     "Other Pest Control Enquiry",
//   ];

//   const faqs = [
//     {
//       question: "How do I contact PrimeShield Services Carshalton?",
//       answer:
//         "You can call us on 07438 756809, email info@primeshieldcarshalton.uk, or complete the enquiry form on this page. Include a few details about the pest activity and your property so we can understand what you need.",
//     },
//     {
//       question: "What pest problems can I enquire about?",
//       answer:
//         "We deal with a range of common pest issues including rats, mice, bed bugs, cockroaches, ants, fleas, carpet beetles, carpet moths, wasps, squirrels and birds. You can also contact us if you are unsure which pest is causing the problem.",
//     },
//     {
//       question: "Do you work with residential and commercial properties?",
//       answer:
//         "Yes. Pest control enquiries can be made for homes, flats, rental properties, offices, shops, workplaces and other commercial premises across Carshalton and nearby areas.",
//     },
//     {
//       question: "What should I tell you about my pest problem?",
//       answer:
//         "Useful information includes where you have noticed activity, what signs you have seen or heard, when the issue started and which pest you suspect. Your postcode also helps identify the service location.",
//     },
//     {
//       question: "What if I cannot identify the pest?",
//       answer:
//         "That is not a problem. You can describe the signs you have noticed instead of identifying the pest yourself. Information about the location, appearance, sounds or damage can help establish the type of issue.",
//     },
//   ];

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Carshalton pest control enquiry...",
//       {
//         style: {
//           background: colors.dark,
//           color: "#FFFFFF",
//           borderRadius: "3px",
//           border: `1px solid ${colors.orange}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(
//         "https://primesheild-backend.vercel.app/api/contact",
//         {
//           ...formData,
//           area: "Carshalton",
//           business: "PrimeShield Services Carshalton",
//           address,
//           phoneNumber,
//           email,
//         }
//       );

//       toast.success(
//         res.data.message ||
//           "Your PrimeShield Services Carshalton enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: "#FFFFFF",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.dark,
//             color: "#FFFFFF",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-black font-sans text-white">
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =========================================================
//           OPENING / CONTACT HERO
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-black">
//         <div className="absolute inset-y-0 right-0 hidden w-[32%] bg-[#151414] lg:block" />

//         <div className="absolute left-[8%] top-0 hidden h-full w-px bg-white/5 lg:block" />
//         <div className="absolute left-[18%] top-0 hidden h-full w-px bg-white/5 lg:block" />

//         <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="grid min-h-[650px] items-end gap-16 pb-16 pt-28 lg:grid-cols-[1.3fr_0.7fr] lg:pb-20 lg:pt-36">

//             {/* MAIN INTRO */}
//             <div className="relative z-10">
//               <div className="mb-10 flex items-center gap-4">
//                 <div className="flex h-8 w-8 items-center justify-center border border-[#EE6C1A]">
//                   <CircleDot
//                     size={13}
//                     className="text-[#EE6C1A]"
//                   />
//                 </div>

//                 <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/40">
//                   Contact / Carshalton
//                 </span>
//               </div>

//               <h1 className="max-w-6xl text-6xl font-black leading-[0.84] tracking-[-0.065em] sm:text-7xl md:text-8xl lg:text-[105px]">
//                 Start with
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   the details.
//                 </span>
//               </h1>

//               <div className="mt-12 grid max-w-3xl gap-8 border-t border-white/10 pt-8 sm:grid-cols-[1fr_0.7fr]">
//                 <p className="text-sm leading-7 text-white/45 sm:text-base">
//                   Tell PrimeShield Services Carshalton what you have noticed
//                   at your property. A clear description of the situation can
//                   help establish what type of pest control support you may
//                   require.
//                 </p>

//                 <div className="border-l border-[#EE6C1A] pl-5">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     Local Coverage
//                   </p>

//                   <p className="mt-3 text-lg font-black leading-6 text-white">
//                     Carshalton
//                     <br />
//                     & nearby areas
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT CONTACT MODULE */}
//             <div className="relative z-10">
//               <div className="border border-white/10 bg-[#151414] p-7 sm:p-9">
//                 <div className="flex items-center justify-between border-b border-white/10 pb-6">
//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                       Direct Contact
//                     </p>

//                     <p className="mt-2 text-xs text-white/30">
//                       PrimeShield Services Carshalton
//                     </p>
//                   </div>

//                   <ShieldCheck
//                     size={25}
//                     strokeWidth={1.5}
//                     className="text-[#EE6C1A]"
//                   />
//                 </div>

//                 <div className="mt-7 space-y-6">

//                   <a
//                     href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//                     className="group flex items-center justify-between gap-4"
//                   >
//                     <div className="flex items-center gap-4">
//                       <PhoneCall
//                         size={17}
//                         className="text-[#EE6C1A]"
//                       />

//                       <div>
//                         <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/25">
//                           Phone
//                         </p>

//                         <p className="mt-1 text-sm font-black text-white/80 transition group-hover:text-[#EE6C1A]">
//                           {phoneNumber}
//                         </p>
//                       </div>
//                     </div>

//                     <ArrowUpRight
//                       size={16}
//                       className="text-white/20 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EE6C1A]"
//                     />
//                   </a>

//                   <a
//                     href={`mailto:${email}`}
//                     className="group flex items-center justify-between gap-4"
//                   >
//                     <div className="flex items-center gap-4">
//                       <Mail
//                         size={17}
//                         className="text-[#EE6C1A]"
//                       />

//                       <div>
//                         <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/25">
//                           Email
//                         </p>

//                         <p className="mt-1 break-all text-xs font-bold text-white/70 transition group-hover:text-[#EE6C1A]">
//                           {email}
//                         </p>
//                       </div>
//                     </div>

//                     <ArrowUpRight
//                       size={16}
//                       className="text-white/20 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EE6C1A]"
//                     />
//                   </a>

//                   <div className="flex items-start gap-4">
//                     <MapPin
//                       size={17}
//                       className="mt-0.5 text-[#EE6C1A]"
//                     />

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/25">
//                         Base
//                       </p>

//                       <p className="mt-1 text-xs font-bold leading-5 text-white/65">
//                         {address}
//                       </p>
//                     </div>
//                   </div>

//                 </div>
//               </div>

//               <div className="mt-3 h-1 w-full bg-[#EE6C1A]" />
//             </div>
//           </div>
//         </div>

//         <div className="pointer-events-none absolute bottom-[-45px] right-[-10px] hidden select-none text-[260px] font-black leading-none tracking-[-0.12em] text-white/[0.025] lg:block">
//           01
//         </div>
//       </section>

//       {/* =========================================================
//           CONTACT ROUTES
//       ========================================================== */}
//       <section className="border-y border-white/10 bg-[#151414]">
//         <div className="mx-auto grid max-w-[1500px] sm:grid-cols-2 lg:grid-cols-4">

//           <a
//             href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//             className="group relative border-b border-white/10 p-7 transition hover:bg-[#EE6C1A] hover:text-black sm:border-r lg:border-b-0"
//           >
//             <div className="flex items-start justify-between">
//               <PhoneCall
//                 size={20}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <ArrowUpRight
//                 size={17}
//                 className="text-white/20 transition group-hover:text-black"
//               />
//             </div>

//             <p className="mt-12 text-[8px] font-black uppercase tracking-[0.28em] text-white/25 transition group-hover:text-black/50">
//               Speak directly
//             </p>

//             <p className="mt-2 text-base font-black text-white transition group-hover:text-black">
//               {phoneNumber}
//             </p>
//           </a>

//           <a
//             href={`mailto:${email}`}
//             className="group relative border-b border-white/10 p-7 transition hover:bg-white hover:text-black lg:border-b-0 lg:border-r"
//           >
//             <div className="flex items-start justify-between">
//               <Mail
//                 size={20}
//                 className="text-[#EE6C1A]"
//               />

//               <ArrowUpRight
//                 size={17}
//                 className="text-white/20 transition group-hover:text-black"
//               />
//             </div>

//             <p className="mt-12 text-[8px] font-black uppercase tracking-[0.28em] text-white/25 transition group-hover:text-black/50">
//               Send an email
//             </p>

//             <p className="mt-2 break-all text-xs font-black text-white/75 transition group-hover:text-black">
//               {email}
//             </p>
//           </a>

//           <div className="group border-b border-white/10 p-7 transition hover:bg-black lg:border-b-0 lg:border-r">
//             <div className="flex items-start justify-between">
//               <MapPin
//                 size={20}
//                 className="text-[#EE6C1A]"
//               />

//               <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/20">
//                 SM5
//               </span>
//             </div>

//             <p className="mt-12 text-[8px] font-black uppercase tracking-[0.28em] text-white/25">
//               Local base
//             </p>

//             <p className="mt-2 text-sm font-black leading-6 text-white/70">
//               Carshalton
//             </p>
//           </div>

//           <div className="group p-7 transition hover:bg-[#EE6C1A] hover:text-black">
//             <div className="flex items-start justify-between">
//               <Clock3
//                 size={20}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <ShieldCheck
//                 size={17}
//                 className="text-white/20 transition"
//               />
//             </div>

//             <p className="mt-12 text-[8px] font-black uppercase tracking-[0.28em] text-white/25 transition group-hover:text-black/50">
//               Service area
//             </p>

//             <p className="mt-2 text-sm font-black leading-6 text-white/70 transition group-hover:text-black">
//               {serviceArea}
//             </p>
//           </div>

//         </div>
//       </section>

//       {/* =========================================================
//           ENQUIRY WORKSPACE
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-black py-28 sm:py-36">
//         <div className="absolute left-0 top-0 h-px w-[35%] bg-[#EE6C1A]" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="grid gap-14 lg:grid-cols-[0.6fr_1.4fr] lg:gap-20">

//             {/* LEFT SIDE */}
//             <div className="lg:sticky lg:top-10 lg:self-start">
//               <div className="flex items-center gap-3">
//                 <span className="text-[9px] font-black tracking-[0.3em] text-[#EE6C1A]">
//                   02
//                 </span>

//                 <span className="h-px w-10 bg-[#EE6C1A]" />

//                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
//                   Enquiry
//                 </span>
//               </div>

//               <h2 className="mt-8 text-5xl font-black leading-[0.9] tracking-[-0.055em] sm:text-6xl">
//                 Give us
//                 <br />
//                 the picture.
//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-7 text-white/40">
//                 You do not need to diagnose the problem before contacting us.
//                 Tell us what you have seen, where it is happening and how long
//                 it has been going on.
//               </p>

//               <div className="mt-12 space-y-7 border-t border-white/10 pt-8">

//                 <div className="flex gap-4">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#EE6C1A]">
//                     <Home
//                       size={16}
//                       className="text-[#EE6C1A]"
//                     />
//                   </div>

//                   <div>
//                     <h3 className="text-xs font-black uppercase tracking-[0.1em]">
//                       Residential
//                     </h3>

//                     <p className="mt-2 text-xs leading-5 text-white/30">
//                       Houses, flats, rentals and other homes.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#EE6C1A]">
//                     <Building2
//                       size={16}
//                       className="text-[#EE6C1A]"
//                     />
//                   </div>

//                   <div>
//                     <h3 className="text-xs font-black uppercase tracking-[0.1em]">
//                       Commercial
//                     </h3>

//                     <p className="mt-2 text-xs leading-5 text-white/30">
//                       Offices, shops, workplaces and business premises.
//                     </p>
//                   </div>
//                 </div>

//               </div>
//             </div>

//             {/* FORM */}
//             <div className="relative">
//               <div className="absolute -right-3 -top-3 hidden h-20 w-20 border-r border-t border-[#EE6C1A] sm:block" />

//               <div className="relative border border-white/10 bg-[#151414]">

//                 <div className="flex flex-col justify-between gap-5 border-b border-white/10 p-7 sm:flex-row sm:items-end sm:p-10">
//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                       Contact File
//                     </p>

//                     <h3 className="mt-3 text-2xl font-black tracking-[-0.02em] sm:text-3xl">
//                       Tell us what is happening
//                     </h3>
//                   </div>

//                   <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-white/20">
//                     <Lock
//                       size={13}
//                       className="text-[#EE6C1A]"
//                     />
//                     Secure enquiry
//                   </div>
//                 </div>

//                 <form
//                   onSubmit={handleSubmit}
//                   className="p-7 sm:p-10"
//                 >
//                   <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">

//                     {/* NAME */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
//                         <User
//                           size={14}
//                           className="text-[#EE6C1A]"
//                         />
//                         Full Name
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         placeholder="Your name"
//                         required
//                         className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* EMAIL */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
//                         <Mail
//                           size={14}
//                           className="text-[#EE6C1A]"
//                         />
//                         Email Address
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         placeholder="you@example.com"
//                         required
//                         className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* PHONE */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
//                         <PhoneCall
//                           size={14}
//                           className="text-[#EE6C1A]"
//                         />
//                         Phone Number
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         placeholder="Your phone number"
//                         required
//                         className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/20 focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* POSTCODE */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
//                         <MapPin
//                           size={14}
//                           className="text-[#EE6C1A]"
//                         />
//                         Postcode
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="text"
//                         name="postcode"
//                         value={formData.postcode}
//                         onChange={handleChange}
//                         placeholder="e.g. SM5 3EX"
//                         required
//                         className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm uppercase text-white outline-none transition placeholder:text-white/20 focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* SERVICE */}
//                     <div className="sm:col-span-2">
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
//                         <FileText
//                           size={14}
//                           className="text-[#EE6C1A]"
//                         />
//                         Service Required
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <div className="relative">
//                         <select
//                           name="service"
//                           value={formData.service}
//                           onChange={handleChange}
//                           required
//                           className="w-full appearance-none border-b border-white/15 bg-transparent px-0 py-4 pr-10 text-sm text-white outline-none transition focus:border-[#EE6C1A]"
//                         >
//                           <option
//                             value=""
//                             className="bg-[#151414]"
//                           >
//                             Select the pest service you need...
//                           </option>

//                           {services.map((service, index) => (
//                             <option
//                               key={index}
//                               value={service}
//                               className="bg-[#151414]"
//                             >
//                               {service}
//                             </option>
//                           ))}
//                         </select>

//                         <ChevronDown
//                           size={17}
//                           className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#EE6C1A]"
//                         />
//                       </div>
//                     </div>

//                     {/* MESSAGE */}
//                     <div className="sm:col-span-2">
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/45">
//                         <FileText
//                           size={14}
//                           className="text-[#EE6C1A]"
//                         />
//                         Describe The Problem
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <textarea
//                         name="message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         rows="6"
//                         required
//                         placeholder="What have you noticed? Where is the activity happening? When did you first notice it?"
//                         className="w-full resize-none border border-white/10 bg-black/30 px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-white/20 focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                   </div>

//                   {/* FORM FOOTER */}
//                   <div className="mt-9 flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

//                     <p className="max-w-xs text-[10px] leading-5 text-white/25">
//                       Please provide as much useful information as you can.
//                       This helps give context to your enquiry.
//                     </p>

//                     <button
//                       type="submit"
//                       disabled={loading}
//                       className="inline-flex items-center justify-center gap-3 bg-[#EE6C1A] px-7 py-4 text-[9px] font-black uppercase tracking-[0.2em] text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
//                     >
//                       {loading ? (
//                         "Sending..."
//                       ) : (
//                         <>
//                           Submit Enquiry
//                           <Send size={15} />
//                         </>
//                       )}
//                     </button>

//                   </div>
//                 </form>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           HOW THE ENQUIRY MOVES
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-[#151414] py-28 sm:py-36">
//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

//             <div>
//               <div className="flex items-center gap-3">
//                 <span className="text-[9px] font-black tracking-[0.3em] text-[#EE6C1A]">
//                   03
//                 </span>

//                 <span className="h-px w-10 bg-[#EE6C1A]" />

//                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">
//                   After You Contact Us
//                 </span>
//               </div>

//               <h2 className="mt-8 max-w-xl text-5xl font-black leading-[0.9] tracking-[-0.055em] sm:text-6xl">
//                 One enquiry.
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   Clearer next steps.
//                 </span>
//               </h2>

//               <p className="mt-8 max-w-lg text-sm leading-7 text-white/35">
//                 Starting a pest control enquiry does not require you to know
//                 exactly what is happening. Begin with the information you have.
//               </p>
//             </div>

//             <div className="grid border-l border-white/10">

//               <div className="group grid gap-6 border-b border-white/10 p-7 transition hover:bg-black sm:grid-cols-[90px_1fr] sm:p-9">
//                 <div>
//                   <span className="text-5xl font-black tracking-[-0.05em] text-[#EE6C1A]">
//                     01
//                   </span>
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-black">
//                     Share the signs
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-6 text-white/35">
//                     Explain what you have noticed, where it is happening and
//                     any signs of activity, damage or movement.
//                   </p>
//                 </div>
//               </div>

//               <div className="group grid gap-6 border-b border-white/10 p-7 transition hover:bg-black sm:grid-cols-[90px_1fr] sm:p-9">
//                 <div>
//                   <span className="text-5xl font-black tracking-[-0.05em] text-[#EE6C1A]">
//                     02
//                   </span>
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-black">
//                     Establish the situation
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-6 text-white/35">
//                     Your enquiry provides useful context about the property,
//                     location and type of pest issue involved.
//                   </p>
//                 </div>
//               </div>

//               <div className="group grid gap-6 p-7 transition hover:bg-[#EE6C1A] hover:text-black sm:grid-cols-[90px_1fr] sm:p-9">
//                 <div>
//                   <span className="text-5xl font-black tracking-[-0.05em] text-[#EE6C1A] transition group-hover:text-black">
//                     03
//                   </span>
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-black">
//                     Discuss what comes next
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-6 text-white/35 transition group-hover:text-black/55">
//                     Move forward with a clearer understanding of the pest
//                     problem and the support that may be appropriate.
//                   </p>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           LOCAL BASE + GOOGLE MAP
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-black py-28 sm:py-36">
//         <div className="absolute right-0 top-0 h-full w-[28%] bg-[#151414]" />

//         <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

//             {/* LEFT INFORMATION */}
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 04 / Local Base
//               </p>

//               <h2 className="mt-7 max-w-4xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
//                 Carshalton
//                 <br />
//                 <span className="text-white/20">
//                   is where we start.
//                 </span>
//               </h2>

//               <p className="mt-9 max-w-xl text-sm leading-7 text-white/40 sm:text-base">
//                 PrimeShield Services Carshalton provides pest control support
//                 for properties in Carshalton and nearby areas. If you are
//                 dealing with unwanted pest activity, get in touch with the
//                 details of your location and the problem.
//               </p>

//               {/* ADDRESS INFORMATION */}
//               <div className="relative mt-12 border-l border-[#EE6C1A] pl-7 sm:pl-10">

//                 <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-[#EE6C1A]" />

//                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-white/25">
//                   Registered Service Address
//                 </p>

//                 <div className="mt-5 flex gap-4">
//                   <MapPin
//                     size={20}
//                     className="mt-1 shrink-0 text-[#EE6C1A]"
//                   />

//                   <p className="text-lg font-black leading-7 text-white/80">
//                     {address}
//                   </p>
//                 </div>

//                 <div className="mt-10 border-t border-white/10 pt-7">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-white/25">
//                     Service Coverage
//                   </p>

//                   <p className="mt-3 text-sm font-bold text-white/60">
//                     {serviceArea}
//                   </p>
//                 </div>

//                 <a
//                   href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//                   className="mt-9 inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.17em] text-[#EE6C1A] transition hover:text-white"
//                 >
//                   <PhoneCall size={16} />
//                   {phoneNumber}
//                   <ArrowUpRight size={15} />
//                 </a>

//               </div>
//             </div>

//             {/* GOOGLE MAP */}
//             <div className="relative z-10">

//               <div className="absolute -right-3 -top-3 h-20 w-20 border-r border-t border-[#EE6C1A]" />

//               <div className="relative border border-white/10 bg-[#151414] p-3">

//                 <div className="relative overflow-hidden border border-white/10">

//                   <iframe
//                     title="PrimeShield Services Carshalton map"
//                     src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                     width="100%"
//                     height="500"
//                     style={{
//                       border: 0,
//                       display: "block",
//                       filter: "grayscale(100%) contrast(1.05)",
//                     }}
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                     allowFullScreen
//                   />

//                   {/* MAP OVERLAY */}
//                   <div className="absolute bottom-5 left-5 right-5 border border-white/10 bg-black/90 p-5 backdrop-blur-sm">

//                     <div className="flex items-start gap-3">

//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                         <MapPin size={18} />
//                       </div>

//                       <div>
//                         <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A]">
//                           PrimeShield Services
//                         </p>

//                         <p className="mt-1 text-xs font-bold leading-5 text-white/75">
//                           36 Glebe Rd, Carshalton
//                           <br />
//                           SM5 3EX, United Kingdom
//                         </p>
//                       </div>

//                     </div>

//                   </div>

//                 </div>
//               </div>

//               <div className="mt-3 h-1 w-full bg-[#EE6C1A]" />

//             </div>

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           FAQ
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-[#151414] py-28 sm:py-36">
//         <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">

//           <div className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 05 / Questions
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.9] tracking-[-0.055em] sm:text-6xl">
//                 Before you
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   send.
//                 </span>
//               </h2>
//             </div>

//             <p className="max-w-sm text-sm leading-6 text-white/30">
//               A few answers to common questions about contacting PrimeShield
//               Services Carshalton.
//             </p>

//           </div>

//           <div className="border-t border-white/10">

//             {faqs.map((faq, index) => {
//               const isOpen = activeFaq === index;

//               return (
//                 <div
//                   key={index}
//                   className="border-b border-white/10"
//                 >

//                   <button
//                     type="button"
//                     onClick={() => toggleFaq(index)}
//                     className="group flex w-full items-center gap-5 py-7 text-left sm:py-8"
//                   >

//                     <span
//                       className={`flex h-9 w-9 shrink-0 items-center justify-center border text-[9px] font-black transition ${
//                         isOpen
//                           ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                           : "border-white/10 text-[#EE6C1A]"
//                       }`}
//                     >
//                       0{index + 1}
//                     </span>

//                     <span className="flex-1 text-sm font-black text-white/75 transition group-hover:text-white sm:text-base">
//                       {faq.question}
//                     </span>

//                     <ChevronDown
//                       size={18}
//                       className={`shrink-0 text-[#EE6C1A] transition-transform duration-300 ${
//                         isOpen ? "rotate-180" : ""
//                       }`}
//                     />

//                   </button>

//                   <div
//                     className={`grid transition-all duration-300 ${
//                       isOpen
//                         ? "grid-rows-[1fr] opacity-100"
//                         : "grid-rows-[0fr] opacity-0"
//                     }`}
//                   >

//                     <div className="overflow-hidden">
//                       <div className="pb-8 pl-14 pr-8 sm:pl-14">
//                         <p className="max-w-3xl text-sm leading-7 text-white/35">
//                           {faq.answer}
//                         </p>
//                       </div>
//                     </div>

//                   </div>

//                 </div>
//               );
//             })}

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           FINAL CONTACT TERMINAL
//       ========================================================== */}
//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">

//         <div className="pointer-events-none absolute right-[-80px] top-[-80px] text-[280px] font-black leading-none tracking-[-0.12em] text-black/[0.07]">
//           PS
//         </div>

//         <div className="relative mx-auto max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14 xl:px-20">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/55">
//                 06 / Get In Touch
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-8xl">
//                 Tell us what
//                 <br />
//                 needs attention.
//               </h2>

//               <p className="mt-8 max-w-2xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 Contact PrimeShield Services Carshalton about your pest
//                 problem and provide the details you already have.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href={`tel:${phoneNumber.replace(/\s/g, "")}`}
//                 className="inline-flex items-center justify-center gap-3 bg-black px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-white transition hover:bg-white hover:text-black"
//               >
//                 <PhoneCall size={17} />
//                 Call {phoneNumber}
//               </a>

//               <a
//                 href={`mailto:${email}`}
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-black transition hover:bg-black hover:text-white"
//               >
//                 <Mail size={17} />
//                 Email Us
//               </a>

//             </div>

//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">
//               <ShieldCheck size={18} />

//               <span className="text-[9px] font-black uppercase tracking-[0.22em]">
//                 PrimeShield Services Carshalton
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
//               <MapPin size={13} />
//               Carshalton & nearby areas
//             </div>

//           </div>

//         </div>
//       </section>

//     </main>
//   );
// };

// export default Contact;















// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   User,
//   FileText,
//   Lock,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
//   Clock3,
//   CircleDot,
//   ArrowRight,
//   Check,
// } from "lucide-react";

// const colors = {
//   dark: "#151414",
//   orange: "#EE6C1A",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   // =========================================================
//   // SIDCUP BUSINESS DETAILS
//   // =========================================================

//   const phoneNumber = "07356 295780";
//   const email = "info@primeshieldsidcup.uk";
//   const address = "29 Station Rd, Sidcup DA15 7DZ, United Kingdom";
//   const serviceArea = "Sidcup and nearby areas";

//   const phoneHref = `tel:${phoneNumber.replace(/\s/g, "")}`;

//   const mapQuery = encodeURIComponent(
//     "29 Station Rd, Sidcup DA15 7DZ, United Kingdom"
//   );

//   const services = [
//     "Rat & Mice Control Sidcup",
//     "Bed Bug Treatment Sidcup",
//     "Cockroach Control Sidcup",
//     "Ant Control Sidcup",
//     "Flea Control Sidcup",
//     "Carpet Beetle Treatment Sidcup",
//     "Carpet Moth Treatment Sidcup",
//     "Wasp Nest Removal Sidcup",
//     "Squirrel Control Sidcup",
//     "Bird & Pigeon Control Sidcup",
//     "Hygiene & Proofing Services Sidcup",
//     "Other Pest Control Enquiry",
//   ];

//   const faqs = [
//     {
//       question: "How do I contact PrimeShield Services Sidcup?",
//       answer:
//         "You can call us on 07356 295780, email us, or complete the enquiry form on this page. Tell us what you have noticed, where the activity is happening and the type of property involved.",
//     },
//     {
//       question: "What pest problems can I enquire about?",
//       answer:
//         "You can contact us about common pest issues including rats, mice, bed bugs, cockroaches, ants, fleas, carpet beetles, carpet moths, wasps, squirrels and birds. If you are unsure which pest is involved, simply describe the signs you have noticed.",
//     },
//     {
//       question: "Do you work with homes and businesses?",
//       answer:
//         "Yes. Enquiries can be made for houses, flats, rental properties, offices, shops, workplaces and other commercial premises across Sidcup and nearby areas.",
//     },
//     {
//       question: "What information should I include?",
//       answer:
//         "Useful details include where you have noticed activity, what signs you have seen, when the problem started and the type of property. Your postcode also helps us understand the service location.",
//     },
//     {
//       question: "What if I do not know which pest I have?",
//       answer:
//         "You do not need to identify the pest before getting in touch. Describe what you have seen, heard or found and where it is happening. Those details can help establish the nature of the enquiry.",
//     },
//   ];

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =========================================================
//   // API CALLING — SAME STRUCTURE / SAME ENDPOINT
//   // =========================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Sidcup pest control enquiry...",
//       {
//         style: {
//           background: colors.dark,
//           color: "#E8E3DE",
//           borderRadius: "3px",
//           border: `1px solid ${colors.orange}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(
//         "https://primesheild-backend.vercel.app/api/contact",
//         {
//           ...formData,
//           area: "Sidcup",
//           business: "PrimeShield Services Sidcup",
//           address,
//           phoneNumber,
//           email,
//         }
//       );

//       toast.success(
//         res.data.message ||
//           "Your PrimeShield Services Sidcup enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: "#E8E3DE",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.dark,
//             color: "#E8E3DE",
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden bg-[#050505] text-[#E8E3DE]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//       }}
//     >
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =========================================================
//           01 — NEW HERO
//           IMAGE + LARGE TYPOGRAPHIC PANEL
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#050505] pt-24 lg:pt-28">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid min-h-[720px] gap-0 lg:grid-cols-[1.05fr_0.95fr]">

//             {/* LEFT — IMAGE */}
//             <div className="relative min-h-[460px] overflow-hidden lg:min-h-[720px]">
//               <img
//                 src="/images/contact-hero1.webp"
//                 alt="PrimeShield Services Sidcup contact"
//                 className="absolute inset-0 h-full w-full object-cover"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

//               <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-9 sm:top-9">
//                 <div className="flex h-10 w-10 items-center justify-center bg-[#EE6C1A] text-black">
//                   <CircleDot size={17} />
//                 </div>

//                 <div className="bg-[#050505]/90 px-4 py-3 backdrop-blur-sm">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     PrimeShield Services
//                   </p>

//                   <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E8E3DE]/60">
//                     Sidcup
//                   </p>
//                 </div>
//               </div>

//               <div className="absolute bottom-6 left-6 right-6 sm:bottom-9 sm:left-9 sm:right-9">
//                 <div className="max-w-md border-l-2 border-[#EE6C1A] bg-[#050505]/85 p-5 backdrop-blur-md sm:p-7">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     Local Contact
//                   </p>

//                   <p className="mt-3 text-xl font-black leading-tight text-[#E8E3DE] sm:text-2xl">
//                     Tell us what you have noticed.
//                   </p>

//                   <p className="mt-3 text-xs leading-6 text-[#B9B2AA]">
//                     Start with the details you already have. You do not need
//                     to diagnose the pest problem before contacting us.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT — TYPOGRAPHIC HERO */}
//             <div className="relative flex flex-col justify-between bg-[#151414] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16 xl:px-20">
//               <div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                     Contact / Sidcup
//                   </span>

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B]">
//                     01
//                   </span>
//                 </div>

//                 <div className="mt-16 lg:mt-20">
//                   <p className="max-w-md text-[10px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                     Professional pest control enquiries
//                   </p>

//                   <h1 className="mt-6 max-w-3xl text-[58px] font-black leading-[0.84] tracking-[-0.065em] sm:text-7xl lg:text-[82px] xl:text-[94px]">
//                     Let's
//                     <br />
//                     <span className="text-[#EE6C1A]">talk.</span>
//                   </h1>

//                   <p className="mt-9 max-w-lg text-sm leading-7 text-[#B9B2AA] sm:text-base">
//                     Contact PrimeShield Services Sidcup about unwanted pest
//                     activity at your property. Give us the location, the signs
//                     you have noticed and any useful details about the problem.
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-14 border-t border-[#E8E3DE]/10 pt-7">
//                 <div className="grid gap-7 sm:grid-cols-2">
//                   <a
//                     href={phoneHref}
//                     className="group flex items-start gap-4"
//                   >
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                       <PhoneCall size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                         Call directly
//                       </p>

//                       <p className="mt-2 text-sm font-black text-[#E8E3DE] transition group-hover:text-[#EE6C1A]">
//                         {phoneNumber}
//                       </p>
//                     </div>
//                   </a>

//                   <div className="flex items-start gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#EE6C1A] text-[#EE6C1A]">
//                       <MapPin size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                         Based in
//                       </p>

//                       <p className="mt-2 text-sm font-black leading-5 text-[#E8E3DE]">
//                         Sidcup
//                         <br />
//                         & nearby areas
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="pointer-events-none absolute bottom-0 right-0 hidden text-[210px] font-black leading-none tracking-[-0.12em] text-[#E8E3DE]/[0.025] xl:block">
//                 01
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           02 — CONTACT OPTIONS
//       ========================================================== */}

//       <section className="bg-[#E8E3DE] text-[#050505]">
//         <div className="mx-auto grid max-w-[1550px] md:grid-cols-3">

//           <a
//             href={phoneHref}
//             className="group border-b border-black/10 p-7 transition hover:bg-[#EE6C1A] md:border-b-0 md:border-r md:p-10"
//           >
//             <div className="flex items-center justify-between">
//               <PhoneCall size={21} />

//               <ArrowUpRight
//                 size={18}
//                 className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-black/45">
//               Phone
//             </p>

//             <p className="mt-3 text-xl font-black">
//               {phoneNumber}
//             </p>

//             <p className="mt-3 text-xs leading-5 text-black/50">
//               Speak directly about your pest control enquiry.
//             </p>
//           </a>

//           <a
//             href={`mailto:${email}`}
//             className="group border-b border-black/10 p-7 transition hover:bg-[#151414] hover:text-[#E8E3DE] md:border-b-0 md:border-r md:p-10"
//           >
//             <div className="flex items-center justify-between">
//               <Mail
//                 size={21}
//                 className="text-[#EE6C1A]"
//               />

//               <ArrowUpRight
//                 size={18}
//                 className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] opacity-45">
//               Email
//             </p>

//             <p className="mt-3 break-all text-sm font-black">
//               {email}
//             </p>

//             <p className="mt-3 text-xs leading-5 opacity-45">
//               Send the details of your property and pest problem.
//             </p>
//           </a>

//           <div className="group p-7 transition hover:bg-[#EE6C1A] md:p-10">
//             <div className="flex items-center justify-between">
//               <MapPin size={21} />

//               <span className="text-[8px] font-black uppercase tracking-[0.25em] opacity-40">
//                 DA15
//               </span>
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] opacity-45">
//               Local coverage
//             </p>

//             <p className="mt-3 text-xl font-black">
//               Sidcup
//               <br />
//               and nearby areas
//             </p>

//             <p className="mt-3 text-xs leading-5 opacity-50">
//               Professional pest control enquiries for local residential and
//               commercial properties.
//             </p>
//           </div>

//         </div>
//       </section>

//       {/* =========================================================
//           03 — FORM / NEW LAYOUT
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="mb-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 02 / Your enquiry
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.87] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 Give us
//                 <br />
//                 the facts.
//               </h2>
//             </div>

//             <div className="flex justify-between gap-8 border-l border-[#EE6C1A] pl-6 lg:pl-10">
//               <p className="max-w-xl text-sm leading-7 text-[#8B8B8B] sm:text-base">
//                 Tell us what is happening at the property. Include the pest
//                 service you think you need, where you have noticed activity
//                 and anything else that could help explain the situation.
//               </p>

//               <span className="hidden text-[10px] font-black tracking-[0.2em] text-[#EE6C1A] sm:block">
//                 SIDCUP
//               </span>
//             </div>

//           </div>

//           <div className="grid gap-8 lg:grid-cols-[0.32fr_0.68fr]">

//             {/* FORM SIDEBAR */}
//             <aside className="bg-[#151414] p-7 sm:p-9 lg:p-10">
//               <div className="flex h-14 w-14 items-center justify-center bg-[#EE6C1A] text-black">
//                 <FileText size={21} />
//               </div>

//               <p className="mt-10 text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                 Enquiry checklist
//               </p>

//               <h3 className="mt-4 text-2xl font-black leading-tight">
//                 What should you tell us?
//               </h3>

//               <div className="mt-8 space-y-5">

//                 {[
//                   "Where the pest activity is happening",
//                   "What signs you have noticed",
//                   "When you first noticed the problem",
//                   "Your property postcode",
//                 ].map((item, index) => (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 border-t border-[#E8E3DE]/10 pt-5"
//                   >
//                     <Check
//                       size={15}
//                       className="mt-0.5 shrink-0 text-[#EE6C1A]"
//                     />

//                     <p className="text-xs leading-5 text-[#8B8B8B]">
//                       {item}
//                     </p>
//                   </div>
//                 ))}

//               </div>

//               <div className="mt-10 border-t border-[#E8E3DE]/10 pt-7">
//                 <div className="flex items-center gap-3">
//                   <Lock size={15} className="text-[#EE6C1A]" />

//                   <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                     Enquiry details
//                   </span>
//                 </div>
//               </div>
//             </aside>

//             {/* FORM */}
//             <div className="bg-[#E8E3DE] p-6 text-[#050505] sm:p-10 lg:p-14">

//               <div className="mb-10 flex flex-col justify-between gap-5 border-b border-black/10 pb-7 sm:flex-row sm:items-end">
//                 <div>
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     PrimeShield Services Sidcup
//                   </p>

//                   <h3 className="mt-3 text-3xl font-black tracking-[-0.04em]">
//                     Contact form
//                   </h3>
//                 </div>

//                 <p className="max-w-xs text-xs leading-5 text-black/45">
//                   Complete the fields below and include the useful details you
//                   already have.
//                 </p>
//               </div>

//               <form onSubmit={handleSubmit}>

//                 <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">

//                   {/* NAME */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-black/55">
//                       <User size={14} className="text-[#EE6C1A]" />
//                       Full Name
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your name"
//                       required
//                       className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm text-black outline-none transition placeholder:text-black/25 focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* EMAIL */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-black/55">
//                       <Mail size={14} className="text-[#EE6C1A]" />
//                       Email Address
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       required
//                       className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm text-black outline-none transition placeholder:text-black/25 focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* PHONE */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-black/55">
//                       <PhoneCall size={14} className="text-[#EE6C1A]" />
//                       Phone Number
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Your phone number"
//                       required
//                       className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm text-black outline-none transition placeholder:text-black/25 focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* POSTCODE */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-black/55">
//                       <MapPin size={14} className="text-[#EE6C1A]" />
//                       Postcode
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="postcode"
//                       value={formData.postcode}
//                       onChange={handleChange}
//                       placeholder="e.g. DA15 7DZ"
//                       required
//                       className="w-full border-b border-black/20 bg-transparent px-0 py-4 text-sm uppercase text-black outline-none transition placeholder:text-black/25 focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* SERVICE */}
//                   <div className="sm:col-span-2">
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-black/55">
//                       <ShieldCheck size={14} className="text-[#EE6C1A]" />
//                       Service Required
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <div className="relative">
//                       <select
//                         name="service"
//                         value={formData.service}
//                         onChange={handleChange}
//                         required
//                         className="w-full appearance-none border-b border-black/20 bg-transparent px-0 py-4 pr-10 text-sm text-black outline-none transition focus:border-[#EE6C1A]"
//                       >
//                         <option
//                           value=""
//                           className="bg-[#E8E3DE]"
//                         >
//                           Select the pest service you need...
//                         </option>

//                         {services.map((service, index) => (
//                           <option
//                             key={index}
//                             value={service}
//                             className="bg-[#E8E3DE]"
//                           >
//                             {service}
//                           </option>
//                         ))}
//                       </select>

//                       <ChevronDown
//                         size={17}
//                         className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#EE6C1A]"
//                       />
//                     </div>
//                   </div>

//                   {/* MESSAGE */}
//                   <div className="sm:col-span-2">
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-black/55">
//                       <FileText size={14} className="text-[#EE6C1A]" />
//                       Describe The Problem
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows="6"
//                       required
//                       placeholder="What have you noticed? Where is the activity happening? When did you first notice it?"
//                       className="w-full resize-none border border-black/15 bg-black/[0.025] px-4 py-4 text-sm leading-7 text-black outline-none transition placeholder:text-black/25 focus:border-[#EE6C1A]"
//                     />
//                   </div>
//                 </div>

//                 <div className="mt-9 flex flex-col justify-between gap-6 border-t border-black/10 pt-7 sm:flex-row sm:items-center">

//                   <p className="max-w-sm text-[10px] leading-5 text-black/40">
//                     Providing clear information helps give useful context to
//                     your pest control enquiry.
//                   </p>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center justify-center gap-3 bg-[#151414] px-8 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-[#E8E3DE] transition hover:bg-[#EE6C1A] hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {loading ? (
//                       "Sending..."
//                     ) : (
//                       <>
//                         Send Enquiry
//                         <Send size={15} />
//                       </>
//                     )}
//                   </button>

//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           04 — WHO CAN CONTACT US
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 03 / Property type
//               </p>

//               <h2 className="mt-6 max-w-md text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl">
//                 Different
//                 <br />
//                 properties.
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   Same starting point.
//                 </span>
//               </h2>
//             </div>

//             <div className="grid gap-px bg-[#E8E3DE]/10 sm:grid-cols-2">

//               <div className="group bg-[#151414] p-8 transition hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//                 <div className="flex items-center justify-between">
//                   <Home
//                     size={24}
//                     className="text-[#EE6C1A] transition group-hover:text-black"
//                   />

//                   <span className="text-[9px] font-black tracking-[0.2em] opacity-30">
//                     01
//                   </span>
//                 </div>

//                 <h3 className="mt-20 text-2xl font-black">
//                   Homes & Flats
//                 </h3>

//                 <p className="mt-4 text-sm leading-6 text-[#8B8B8B] transition group-hover:text-black/60">
//                   Pest control enquiries for houses, flats, rental properties
//                   and other residential spaces.
//                 </p>

//                 <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#EE6C1A] transition group-hover:text-black">
//                   Residential
//                   <ArrowRight size={14} />
//                 </div>
//               </div>

//               <div className="group bg-[#151414] p-8 transition hover:bg-[#E8E3DE] hover:text-black sm:p-10">
//                 <div className="flex items-center justify-between">
//                   <Building2
//                     size={24}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black tracking-[0.2em] opacity-30">
//                     02
//                   </span>
//                 </div>

//                 <h3 className="mt-20 text-2xl font-black">
//                   Local Businesses
//                 </h3>

//                 <p className="mt-4 text-sm leading-6 text-[#8B8B8B] transition group-hover:text-black/55">
//                   Enquiries from offices, shops, workplaces and other
//                   commercial premises.
//                 </p>

//                 <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#EE6C1A]">
//                   Commercial
//                   <ArrowRight size={14} />
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           05 — LOCAL BASE + MAP
//       ========================================================== */}

//       <section className="bg-[#E8E3DE] py-24 text-[#050505] sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

//             {/* ADDRESS */}
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 04 / Find us
//               </p>

//               <h2 className="mt-7 text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 Local to
//                 <br />
//                 <span className="text-black/25">
//                   Sidcup.
//                 </span>
//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-7 text-black/50">
//                 PrimeShield Services Sidcup is based on Station Road and
//                 provides pest control enquiries for Sidcup and nearby areas.
//               </p>

//               <div className="mt-12 border-t border-black/10 pt-8">

//                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-black/40">
//                   Service address
//                 </p>

//                 <div className="mt-5 flex gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                     <MapPin size={18} />
//                   </div>

//                   <p className="max-w-sm text-lg font-black leading-7">
//                     {address}
//                   </p>
//                 </div>

//                 <div className="mt-8 grid gap-5 sm:grid-cols-2">
//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-black/35">
//                       Coverage
//                     </p>

//                     <p className="mt-2 text-sm font-black">
//                       {serviceArea}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-black/35">
//                       Phone
//                     </p>

//                     <a
//                       href={phoneHref}
//                       className="mt-2 inline-block text-sm font-black transition hover:text-[#EE6C1A]"
//                     >
//                       {phoneNumber}
//                     </a>
//                   </div>
//                 </div>

//               </div>
//             </div>

//             {/* MAP */}
//             <div className="relative">

//               <div className="absolute -left-3 -top-3 z-10 h-20 w-20 border-l border-t border-[#EE6C1A]" />

//               <div className="relative bg-[#151414] p-3">

//                 <div className="overflow-hidden border border-[#E8E3DE]/10">

//                   <iframe
//                     title="PrimeShield Services Sidcup map"
//                     src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                     width="100%"
//                     height="500"
//                     style={{
//                       border: 0,
//                       display: "block",
//                       filter: "grayscale(100%) contrast(1.05)",
//                     }}
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                     allowFullScreen
//                   />

//                   <div className="absolute bottom-7 left-7 right-7 bg-[#050505]/95 p-5 backdrop-blur-md sm:left-9 sm:right-9">

//                     <div className="flex items-start gap-4">
//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                         <MapPin size={17} />
//                       </div>

//                       <div>
//                         <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A]">
//                           PrimeShield Services Sidcup
//                         </p>

//                         <p className="mt-2 text-xs font-bold leading-5 text-[#E8E3DE]/70">
//                           29 Station Rd, Sidcup
//                           <br />
//                           DA15 7DZ, United Kingdom
//                         </p>
//                       </div>
//                     </div>

//                   </div>
//                 </div>
//               </div>

//               <div className="mt-3 h-1 w-full bg-[#EE6C1A]" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           06 — HOW TO START
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="mb-14 flex flex-col justify-between gap-7 border-b border-[#E8E3DE]/10 pb-10 lg:flex-row lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 05 / Starting point
//               </p>

//               <h2 className="mt-6 max-w-3xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 You bring the
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   information.
//                 </span>
//               </h2>
//             </div>

//             <p className="max-w-md text-sm leading-7 text-[#8B8B8B]">
//               A pest control enquiry can begin with something as simple as
//               unusual sounds, visible insects, damage or activity in a
//               particular area.
//             </p>
//           </div>

//           <div className="grid gap-px bg-[#E8E3DE]/10 lg:grid-cols-3">

//             <div className="group bg-[#050505] p-8 transition hover:bg-[#151414] sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A]">
//                 01
//               </span>

//               <h3 className="mt-16 text-2xl font-black">
//                 Describe
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B]">
//                 Tell us what you have seen, heard or found at the property.
//               </p>
//             </div>

//             <div className="group bg-[#050505] p-8 transition hover:bg-[#151414] sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A]">
//                 02
//               </span>

//               <h3 className="mt-16 text-2xl font-black">
//                 Locate
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B]">
//                 Explain where the activity is happening and provide the
//                 property postcode.
//               </p>
//             </div>

//             <div className="group bg-[#050505] p-8 transition hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A] transition group-hover:text-black">
//                 03
//               </span>

//               <h3 className="mt-16 text-2xl font-black">
//                 Contact
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B] transition group-hover:text-black/55">
//                 Send the enquiry or call PrimeShield Services Sidcup directly.
//               </p>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           07 — FAQ
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1250px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 06 / Questions
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.87] tracking-[-0.06em] sm:text-6xl">
//                 Before you
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   contact us.
//                 </span>
//               </h2>

//               <p className="mt-8 max-w-sm text-sm leading-7 text-[#8B8B8B]">
//                 A few common questions about contacting PrimeShield Services
//                 Sidcup.
//               </p>
//             </div>

//             <div className="border-t border-[#E8E3DE]/10">

//               {faqs.map((faq, index) => {
//                 const isOpen = activeFaq === index;

//                 return (
//                   <div
//                     key={index}
//                     className="border-b border-[#E8E3DE]/10"
//                   >
//                     <button
//                       type="button"
//                       onClick={() => toggleFaq(index)}
//                       className="flex w-full items-center gap-5 py-7 text-left sm:py-8"
//                     >
//                       <span className="text-[9px] font-black tracking-[0.2em] text-[#EE6C1A]">
//                         0{index + 1}
//                       </span>

//                       <span className="flex-1 text-sm font-black text-[#E8E3DE]/75 sm:text-base">
//                         {faq.question}
//                       </span>

//                       <span
//                         className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
//                           isOpen
//                             ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                             : "border-[#E8E3DE]/10 text-[#EE6C1A]"
//                         }`}
//                       >
//                         <ChevronDown
//                           size={16}
//                           className={`transition-transform duration-300 ${
//                             isOpen ? "rotate-180" : ""
//                           }`}
//                         />
//                       </span>
//                     </button>

//                     <div
//                       className={`grid transition-all duration-300 ${
//                         isOpen
//                           ? "grid-rows-[1fr] opacity-100"
//                           : "grid-rows-[0fr] opacity-0"
//                       }`}
//                     >
//                       <div className="overflow-hidden">
//                         <div className="pb-8 pl-9 pr-8 sm:pl-12">
//                           <p className="max-w-2xl text-sm leading-7 text-[#8B8B8B]">
//                             {faq.answer}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           08 — FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">

//         <div className="pointer-events-none absolute right-[-50px] top-[-45px] text-[220px] font-black leading-none tracking-[-0.13em] opacity-[0.08] sm:text-[300px]">
//           PS
//         </div>

//         <div className="relative mx-auto max-w-[1550px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 xl:px-16">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/50">
//                 07 / PrimeShield Services Sidcup
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.84] tracking-[-0.07em] sm:text-6xl lg:text-8xl">
//                 Have a pest
//                 <br />
//                 problem?
//               </h2>

//               <p className="mt-8 max-w-xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 Tell us what you have noticed and where it is happening. You
//                 can also call PrimeShield Services Sidcup directly.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href={phoneHref}
//                 className="inline-flex items-center justify-center gap-3 bg-[#050505] px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-[#E8E3DE] transition hover:bg-[#E8E3DE] hover:text-black"
//               >
//                 <PhoneCall size={17} />
//                 Call {phoneNumber}
//               </a>

//               <a
//                 href={`mailto:${email}`}
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-black transition hover:bg-black hover:text-[#E8E3DE]"
//               >
//                 <Mail size={17} />
//                 Email Us
//               </a>

//             </div>
//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">
//               <ShieldCheck size={18} />

//               <span className="text-[9px] font-black uppercase tracking-[0.22em]">
//                 PrimeShield Services Sidcup
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
//               <MapPin size={13} />
//               Sidcup & nearby areas
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;

















// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   User,
//   FileText,
//   Lock,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
//   CircleDot,
//   ArrowRight,
//   Check,
// } from "lucide-react";

// const colors = {
//   dark: "#151414",
//   black: "#050505",
//   orange: "#EE6C1A",
//   text: "#E8E3DE",
//   muted: "#B9B2AA",
//   grey: "#8B8B8B",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   // =========================================================
//   // SIDCUP BUSINESS DETAILS
//   // =========================================================

//   const phoneNumber = "07356 295780";
//   const email = "info@primeshieldsidcup.uk";
//   const address = "29 Station Rd, Sidcup DA15 7DZ, United Kingdom";
//   const serviceArea = "Sidcup and nearby areas";

//   const phoneHref = `tel:${phoneNumber.replace(/\s/g, "")}`;

//   const mapQuery = encodeURIComponent(
//     "29 Station Rd, Sidcup DA15 7DZ, United Kingdom"
//   );

//   const services = [
//     "Rat & Mice Control Sidcup",
//     "Bed Bug Treatment Sidcup",
//     "Cockroach Control Sidcup",
//     "Ant Control Sidcup",
//     "Flea Control Sidcup",
//     "Carpet Beetle Treatment Sidcup",
//     "Carpet Moth Treatment Sidcup",
//     "Wasp Nest Removal Sidcup",
//     "Squirrel Control Sidcup",
//     "Bird & Pigeon Control Sidcup",
//     "Hygiene & Proofing Services Sidcup",
//     "Other Pest Control Enquiry",
//   ];

//   const faqs = [
//     {
//       question: "How do I contact PrimeShield Services Sidcup?",
//       answer:
//         "You can call us on 07356 295780, email us at info@primeshield.uk, or complete the enquiry form on this page. Tell us what you have noticed, where the activity is happening and the type of property involved.",
//     },
//     {
//       question: "What pest problems can I enquire about?",
//       answer:
//         "You can contact us about common pest issues including rats, mice, bed bugs, cockroaches, ants, fleas, carpet beetles, carpet moths, wasps, squirrels and birds. If you are unsure which pest is involved, simply describe the signs you have noticed.",
//     },
//     {
//       question: "Do you work with homes and businesses?",
//       answer:
//         "Yes. Enquiries can be made for houses, flats, rental properties, offices, shops, workplaces and other commercial premises across Sidcup and nearby areas.",
//     },
//     {
//       question: "What information should I include?",
//       answer:
//         "Useful details include where you have noticed activity, what signs you have seen, when the problem started and the type of property. Your postcode also helps us understand the service location.",
//     },
//     {
//       question: "What if I do not know which pest I have?",
//       answer:
//         "You do not need to identify the pest before getting in touch. Describe what you have seen, heard or found and where it is happening. Those details can help establish the nature of the enquiry.",
//     },
//   ];

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =========================================================
//   // API CALLING — SAME ENDPOINT / SAME STRUCTURE
//   // =========================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Sidcup pest control enquiry...",
//       {
//         style: {
//           background: colors.dark,
//           color: colors.text,
//           borderRadius: "3px",
//           border: `1px solid ${colors.orange}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(
//         "https://primesheild-backend.vercel.app/api/contact",
//         {
//           ...formData,
//           area: "Sidcup",
//           business: "PrimeShield Services Sidcup",
//           address,
//           phoneNumber,
//           email,
//         }
//       );

//       toast.success(
//         res.data.message ||
//           "Your PrimeShield Services Sidcup enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: colors.text,
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.dark,
//             color: colors.text,
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden bg-[#050505] text-[#E8E3DE]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//       }}
//     >
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =========================================================
//           01 — HERO
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#050505] pt-24 lg:pt-28">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid min-h-[720px] gap-0 lg:grid-cols-[1.05fr_0.95fr]">
//             {/* IMAGE */}
//             <div className="relative min-h-[460px] overflow-hidden lg:min-h-[720px]">
//               <img
//                 src="/images/contact-hero1.webp"
//                 alt="PrimeShield Services Sidcup contact"
//                 className="absolute inset-0 h-full w-full object-cover"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/15 to-transparent" />

//               <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-9 sm:top-9">
//                 <div className="flex h-10 w-10 items-center justify-center bg-[#EE6C1A] text-black">
//                   <CircleDot size={17} />
//                 </div>

//                 <div className="bg-[#050505]/90 px-4 py-3 backdrop-blur-sm">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     PrimeShield Services
//                   </p>

//                   <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9B2AA]">
//                     Sidcup
//                   </p>
//                 </div>
//               </div>

//               <div className="absolute bottom-6 left-6 right-6 sm:bottom-9 sm:left-9 sm:right-9">
//                 <div className="max-w-md border-l-2 border-[#EE6C1A] bg-[#050505]/90 p-5 backdrop-blur-md sm:p-7">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     Local Contact
//                   </p>

//                   <p className="mt-3 text-xl font-black leading-tight text-[#E8E3DE] sm:text-2xl">
//                     Tell us what you have noticed.
//                   </p>

//                   <p className="mt-3 text-xs leading-6 text-[#B9B2AA]">
//                     Start with the details you already have. You do not need
//                     to diagnose the pest problem before contacting us.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* HERO CONTENT */}
//             <div className="relative flex flex-col justify-between bg-[#151414] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16 xl:px-20">
//               <div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                     Contact / Sidcup
//                   </span>

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B]">
//                     01
//                   </span>
//                 </div>

//                 <div className="mt-16 lg:mt-20">
//                   <p className="max-w-md text-[10px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                     Professional pest control enquiries
//                   </p>

//                   <h1 className="mt-6 max-w-3xl text-[58px] font-black leading-[0.84] tracking-[-0.065em] sm:text-7xl lg:text-[82px] xl:text-[94px]">
//                     Let's
//                     <br />
//                     <span className="text-[#EE6C1A]">talk.</span>
//                   </h1>

//                   <p className="mt-9 max-w-lg text-sm leading-7 text-[#B9B2AA] sm:text-base">
//                     Contact PrimeShield Services Sidcup about unwanted pest
//                     activity at your property. Give us the location, the signs
//                     you have noticed and any useful details about the problem.
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-14 border-t border-[#E8E3DE]/10 pt-7">
//                 <div className="grid gap-7 sm:grid-cols-2">
//                   <a
//                     href={phoneHref}
//                     className="group flex items-start gap-4"
//                   >
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                       <PhoneCall size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                         Call directly
//                       </p>

//                       <p className="mt-2 text-sm font-black text-[#E8E3DE] transition group-hover:text-[#EE6C1A]">
//                         {phoneNumber}
//                       </p>
//                     </div>
//                   </a>

//                   <div className="flex items-start gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#EE6C1A] text-[#EE6C1A]">
//                       <MapPin size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                         Based in
//                       </p>

//                       <p className="mt-2 text-sm font-black leading-5 text-[#E8E3DE]">
//                         Sidcup
//                         <br />
//                         & nearby areas
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="pointer-events-none absolute bottom-0 right-0 hidden text-[210px] font-black leading-none tracking-[-0.12em] text-[#E8E3DE]/[0.025] xl:block">
//                 01
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           02 — CONTACT OPTIONS
//           NO WHITE BACKGROUND
//       ========================================================== */}

//       <section className="bg-[#151414]">
//         <div className="mx-auto grid max-w-[1550px] border-t border-[#E8E3DE]/10 md:grid-cols-3">
//           <a
//             href={phoneHref}
//             className="group border-b border-[#E8E3DE]/10 bg-[#151414] p-7 transition hover:bg-[#EE6C1A] hover:text-black md:border-b-0 md:border-r md:p-10"
//           >
//             <div className="flex items-center justify-between">
//               <PhoneCall
//                 size={21}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <ArrowUpRight
//                 size={18}
//                 className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//               Phone
//             </p>

//             <p className="mt-3 text-xl font-black">{phoneNumber}</p>

//             <p className="mt-3 text-xs leading-5 text-[#8B8B8B] transition group-hover:text-black/55">
//               Speak directly about your pest control enquiry.
//             </p>
//           </a>

//           <a
//             href={`mailto:${email}`}
//             className="group border-b border-[#E8E3DE]/10 bg-[#151414] p-7 transition hover:bg-[#EE6C1A] hover:text-black md:border-b-0 md:border-r md:p-10"
//           >
//             <div className="flex items-center justify-between">
//               <Mail
//                 size={21}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <ArrowUpRight
//                 size={18}
//                 className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//               Email
//             </p>

//             <p className="mt-3 break-all text-sm font-black">{email}</p>

//             <p className="mt-3 text-xs leading-5 text-[#8B8B8B] transition group-hover:text-black/55">
//               Send the details of your property and pest problem.
//             </p>
//           </a>

//           <div className="group bg-[#151414] p-7 transition hover:bg-[#EE6C1A] hover:text-black md:p-10">
//             <div className="flex items-center justify-between">
//               <MapPin
//                 size={21}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <span className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B] transition group-hover:text-black/45">
//                 DA15
//               </span>
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//               Local coverage
//             </p>

//             <p className="mt-3 text-xl font-black">
//               Sidcup
//               <br />
//               and nearby areas
//             </p>

//             <p className="mt-3 text-xs leading-5 text-[#8B8B8B] transition group-hover:text-black/55">
//               Professional pest control enquiries for local residential and
//               commercial properties.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           03 — FORM
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="mb-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 02 / Your enquiry
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.87] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 Give us
//                 <br />
//                 the facts.
//               </h2>
//             </div>

//             <div className="flex justify-between gap-8 border-l border-[#EE6C1A] pl-6 lg:pl-10">
//               <p className="max-w-xl text-sm leading-7 text-[#8B8B8B] sm:text-base">
//                 Tell us what is happening at the property. Include the pest
//                 service you think you need, where you have noticed activity
//                 and anything else that could help explain the situation.
//               </p>

//               <span className="hidden text-[10px] font-black tracking-[0.2em] text-[#EE6C1A] sm:block">
//                 SIDCUP
//               </span>
//             </div>
//           </div>

//           <div className="grid gap-8 lg:grid-cols-[0.32fr_0.68fr]">
//             {/* SIDEBAR */}
//             <aside className="bg-[#151414] p-7 sm:p-9 lg:p-10">
//               <div className="flex h-14 w-14 items-center justify-center bg-[#EE6C1A] text-black">
//                 <FileText size={21} />
//               </div>

//               <p className="mt-10 text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                 Enquiry checklist
//               </p>

//               <h3 className="mt-4 text-2xl font-black leading-tight">
//                 What should you tell us?
//               </h3>

//               <div className="mt-8 space-y-5">
//                 {[
//                   "Where the pest activity is happening",
//                   "What signs you have noticed",
//                   "When you first noticed the problem",
//                   "Your property postcode",
//                 ].map((item, index) => (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 border-t border-[#E8E3DE]/10 pt-5"
//                   >
//                     <Check
//                       size={15}
//                       className="mt-0.5 shrink-0 text-[#EE6C1A]"
//                     />

//                     <p className="text-xs leading-5 text-[#8B8B8B]">
//                       {item}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-10 border-t border-[#E8E3DE]/10 pt-7">
//                 <div className="flex items-center gap-3">
//                   <Lock size={15} className="text-[#EE6C1A]" />

//                   <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                     Enquiry details
//                   </span>
//                 </div>
//               </div>
//             </aside>

//             {/* FORM — DARK, NO WHITE */}
//             <div className="bg-[#151414] p-6 text-[#E8E3DE] sm:p-10 lg:p-14">
//               <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#E8E3DE]/10 pb-7 sm:flex-row sm:items-end">
//                 <div>
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     PrimeShield Services Sidcup
//                   </p>

//                   <h3 className="mt-3 text-3xl font-black tracking-[-0.04em]">
//                     Contact form
//                   </h3>
//                 </div>

//                 <p className="max-w-xs text-xs leading-5 text-[#8B8B8B]">
//                   Complete the fields below and include the useful details you
//                   already have.
//                 </p>
//               </div>

//               <form onSubmit={handleSubmit}>
//                 <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
//                   {/* NAME */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <User size={14} className="text-[#EE6C1A]" />
//                       Full Name
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your name"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* EMAIL */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <Mail size={14} className="text-[#EE6C1A]" />
//                       Email Address
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* PHONE */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <PhoneCall size={14} className="text-[#EE6C1A]" />
//                       Phone Number
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Your phone number"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* POSTCODE */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <MapPin size={14} className="text-[#EE6C1A]" />
//                       Postcode
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="postcode"
//                       value={formData.postcode}
//                       onChange={handleChange}
//                       placeholder="e.g. DA15 7DZ"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm uppercase text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* SERVICE */}
//                   <div className="sm:col-span-2">
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <ShieldCheck size={14} className="text-[#EE6C1A]" />
//                       Service Required
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <div className="relative">
//                       <select
//                         name="service"
//                         value={formData.service}
//                         onChange={handleChange}
//                         required
//                         className="w-full appearance-none border-b border-[#E8E3DE]/15 bg-[#151414] px-0 py-4 pr-10 text-sm text-[#E8E3DE] outline-none transition focus:border-[#EE6C1A]"
//                       >
//                         <option
//                           value=""
//                           className="bg-[#151414] text-[#8B8B8B]"
//                         >
//                           Select the pest service you need...
//                         </option>

//                         {services.map((service, index) => (
//                           <option
//                             key={index}
//                             value={service}
//                             className="bg-[#151414] text-[#E8E3DE]"
//                           >
//                             {service}
//                           </option>
//                         ))}
//                       </select>

//                       <ChevronDown
//                         size={17}
//                         className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#EE6C1A]"
//                       />
//                     </div>
//                   </div>

//                   {/* MESSAGE */}
//                   <div className="sm:col-span-2">
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <FileText size={14} className="text-[#EE6C1A]" />
//                       Describe The Problem
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows="6"
//                       required
//                       placeholder="What have you noticed? Where is the activity happening? When did you first notice it?"
//                       className="w-full resize-none border border-[#E8E3DE]/10 bg-[#050505] px-4 py-4 text-sm leading-7 text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>
//                 </div>

//                 <div className="mt-9 flex flex-col justify-between gap-6 border-t border-[#E8E3DE]/10 pt-7 sm:flex-row sm:items-center">
//                   <p className="max-w-sm text-[10px] leading-5 text-[#8B8B8B]">
//                     Providing clear information helps give useful context to
//                     your pest control enquiry.
//                   </p>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center justify-center gap-3 bg-[#EE6C1A] px-8 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-black transition hover:bg-[#E8E3DE] disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {loading ? (
//                       "Sending..."
//                     ) : (
//                       <>
//                         Send Enquiry
//                         <Send size={15} />
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           04 — PROPERTY TYPES
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 03 / Property type
//               </p>

//               <h2 className="mt-6 max-w-md text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl">
//                 Different
//                 <br />
//                 properties.
//                 <br />
//                 <span className="text-[#EE6C1A]">Same starting point.</span>
//               </h2>
//             </div>

//             <div className="grid gap-px bg-[#E8E3DE]/10 sm:grid-cols-2">
//               <div className="group bg-[#151414] p-8 transition hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//                 <div className="flex items-center justify-between">
//                   <Home
//                     size={24}
//                     className="text-[#EE6C1A] transition group-hover:text-black"
//                   />

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B] transition group-hover:text-black/40">
//                     01
//                   </span>
//                 </div>

//                 <h3 className="mt-20 text-2xl font-black">Homes & Flats</h3>

//                 <p className="mt-4 text-sm leading-6 text-[#8B8B8B] transition group-hover:text-black/60">
//                   Pest control enquiries for houses, flats, rental properties
//                   and other residential spaces.
//                 </p>

//                 <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#EE6C1A] transition group-hover:text-black">
//                   Residential
//                   <ArrowRight size={14} />
//                 </div>
//               </div>

//               <div className="group bg-[#151414] p-8 transition hover:bg-[#E8E3DE] hover:text-black sm:p-10">
//                 <div className="flex items-center justify-between">
//                   <Building2
//                     size={24}
//                     className="text-[#EE6C1A] transition group-hover:text-black"
//                   />

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B] transition group-hover:text-black/40">
//                     02
//                   </span>
//                 </div>

//                 <h3 className="mt-20 text-2xl font-black">
//                   Local Businesses
//                 </h3>

//                 <p className="mt-4 text-sm leading-6 text-[#8B8B8B] transition group-hover:text-black/55">
//                   Enquiries from offices, shops, workplaces and other
//                   commercial premises.
//                 </p>

//                 <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#EE6C1A] transition group-hover:text-black">
//                   Commercial
//                   <ArrowRight size={14} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           05 — MAP
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 text-[#E8E3DE] sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
//             {/* ADDRESS */}
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 04 / Find us
//               </p>

//               <h2 className="mt-7 text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 Local to
//                 <br />
//                 <span className="text-[#8B8B8B]">Sidcup.</span>
//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-7 text-[#8B8B8B]">
//                 PrimeShield Services Sidcup is based on Station Road and
//                 provides pest control enquiries for Sidcup and nearby areas.
//               </p>

//               <div className="mt-12 border-t border-[#E8E3DE]/10 pt-8">
//                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                   Service address
//                 </p>

//                 <div className="mt-5 flex gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                     <MapPin size={18} />
//                   </div>

//                   <p className="max-w-sm text-lg font-black leading-7 text-[#E8E3DE]">
//                     {address}
//                   </p>
//                 </div>

//                 <div className="mt-8 grid gap-5 sm:grid-cols-2">
//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                       Coverage
//                     </p>

//                     <p className="mt-2 text-sm font-black text-[#E8E3DE]">
//                       {serviceArea}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                       Phone
//                     </p>

//                     <a
//                       href={phoneHref}
//                       className="mt-2 inline-block text-sm font-black text-[#E8E3DE] transition hover:text-[#EE6C1A]"
//                     >
//                       {phoneNumber}
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* MAP */}
//             <div className="relative">
//               <div className="absolute -left-3 -top-3 z-10 h-20 w-20 border-l border-t border-[#EE6C1A]" />

//               <div className="relative bg-[#151414] p-3">
//                 <div className="overflow-hidden border border-[#E8E3DE]/10">
//                   <iframe
//                     title="PrimeShield Services Sidcup map"
//                     src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                     width="100%"
//                     height="500"
//                     style={{
//                       border: 0,
//                       display: "block",
//                       filter: "grayscale(100%) contrast(1.05)",
//                     }}
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                     allowFullScreen
//                   />

//                   <div className="absolute bottom-7 left-7 right-7 bg-[#050505]/95 p-5 backdrop-blur-md sm:left-9 sm:right-9">
//                     <div className="flex items-start gap-4">
//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                         <MapPin size={17} />
//                       </div>

//                       <div>
//                         <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A]">
//                           PrimeShield Services Sidcup
//                         </p>

//                         <p className="mt-2 text-xs font-bold leading-5 text-[#B9B2AA]">
//                           29 Station Rd, Sidcup
//                           <br />
//                           DA15 7DZ, United Kingdom
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-3 h-1 w-full bg-[#EE6C1A]" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           06 — HOW TO START
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="mb-14 flex flex-col justify-between gap-7 border-b border-[#E8E3DE]/10 pb-10 lg:flex-row lg:items-end">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 05 / Starting point
//               </p>

//               <h2 className="mt-6 max-w-3xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 You bring the
//                 <br />
//                 <span className="text-[#EE6C1A]">information.</span>
//               </h2>
//             </div>

//             <p className="max-w-md text-sm leading-7 text-[#8B8B8B]">
//               A pest control enquiry can begin with something as simple as
//               unusual sounds, visible insects, damage or activity in a
//               particular area.
//             </p>
//           </div>

//           <div className="grid gap-px bg-[#E8E3DE]/10 lg:grid-cols-3">
//             <div className="group bg-[#151414] p-8 transition hover:bg-[#050505] sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A]">
//                 01
//               </span>

//               <h3 className="mt-16 text-2xl font-black">Describe</h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B]">
//                 Tell us what you have seen, heard or found at the property.
//               </p>
//             </div>

//             <div className="group bg-[#151414] p-8 transition hover:bg-[#050505] sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A]">
//                 02
//               </span>

//               <h3 className="mt-16 text-2xl font-black">Locate</h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B]">
//                 Explain where the activity is happening and provide the
//                 property postcode.
//               </p>
//             </div>

//             <div className="group bg-[#151414] p-8 transition hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A] transition group-hover:text-black">
//                 03
//               </span>

//               <h3 className="mt-16 text-2xl font-black">Contact</h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B] transition group-hover:text-black/55">
//                 Send the enquiry or call PrimeShield Services Sidcup directly.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           07 — FAQ
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1250px] px-5 sm:px-8 lg:px-12">
//           <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 06 / Questions
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.87] tracking-[-0.06em] sm:text-6xl">
//                 Before you
//                 <br />
//                 <span className="text-[#EE6C1A]">contact us.</span>
//               </h2>

//               <p className="mt-8 max-w-sm text-sm leading-7 text-[#8B8B8B]">
//                 A few common questions about contacting PrimeShield Services
//                 Sidcup.
//               </p>
//             </div>

//             <div className="border-t border-[#E8E3DE]/10">
//               {faqs.map((faq, index) => {
//                 const isOpen = activeFaq === index;

//                 return (
//                   <div
//                     key={index}
//                     className="border-b border-[#E8E3DE]/10"
//                   >
//                     <button
//                       type="button"
//                       onClick={() => toggleFaq(index)}
//                       className="flex w-full items-center gap-5 py-7 text-left sm:py-8"
//                     >
//                       <span className="text-[9px] font-black tracking-[0.2em] text-[#EE6C1A]">
//                         0{index + 1}
//                       </span>

//                       <span className="flex-1 text-sm font-black text-[#E8E3DE] sm:text-base">
//                         {faq.question}
//                       </span>

//                       <span
//                         className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
//                           isOpen
//                             ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                             : "border-[#E8E3DE]/10 text-[#EE6C1A]"
//                         }`}
//                       >
//                         <ChevronDown
//                           size={16}
//                           className={`transition-transform duration-300 ${
//                             isOpen ? "rotate-180" : ""
//                           }`}
//                         />
//                       </span>
//                     </button>

//                     <div
//                       className={`grid transition-all duration-300 ${
//                         isOpen
//                           ? "grid-rows-[1fr] opacity-100"
//                           : "grid-rows-[0fr] opacity-0"
//                       }`}
//                     >
//                       <div className="overflow-hidden">
//                         <div className="pb-8 pl-9 pr-8 sm:pl-12">
//                           <p className="max-w-2xl text-sm leading-7 text-[#8B8B8B]">
//                             {faq.answer}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           08 — FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">
//         <div className="pointer-events-none absolute right-[-50px] top-[-45px] text-[220px] font-black leading-none tracking-[-0.13em] opacity-[0.08] sm:text-[300px]">
//           PS
//         </div>

//         <div className="relative mx-auto max-w-[1550px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 xl:px-16">
//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/50">
//                 07 / PrimeShield Services Sidcup
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.84] tracking-[-0.07em] sm:text-6xl lg:text-8xl">
//                 Have a pest
//                 <br />
//                 problem?
//               </h2>

//               <p className="mt-8 max-w-xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 Tell us what you have noticed and where it is happening. You
//                 can also call PrimeShield Services Sidcup directly.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3">
//               <a
//                 href={phoneHref}
//                 className="inline-flex items-center justify-center gap-3 bg-[#050505] px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-[#E8E3DE] transition hover:bg-[#E8E3DE] hover:text-black"
//               >
//                 <PhoneCall size={17} />
//                 Call {phoneNumber}
//               </a>

//               <a
//                 href={`mailto:${email}`}
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-black transition hover:bg-black hover:text-[#E8E3DE]"
//               >
//                 <Mail size={17} />
//                 Email Us
//               </a>
//             </div>
//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">
//             <div className="flex items-center gap-3">
//               <ShieldCheck size={18} />

//               <span className="text-[9px] font-black uppercase tracking-[0.22em]">
//                 PrimeShield Services Sidcup
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
//               <MapPin size={13} />
//               Sidcup & nearby areas
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;


























// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   User,
//   FileText,
//   Lock,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
//   CircleDot,
//   ArrowRight,
//   Check,
// } from "lucide-react";

// const colors = {
//   dark: "#151414",
//   black: "#050505",
//   orange: "#EE6C1A",
//   text: "#E8E3DE",
//   muted: "#B9B2AA",
//   grey: "#8B8B8B",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   // =========================================================
//   // SIDCUP BUSINESS DETAILS
//   // =========================================================

//   const phoneNumber = "07356 295780";
//   const businessEmail = "info@primeshieldsidcup.uk";
//   const address = "29 Station Rd, Sidcup DA15 7DZ, United Kingdom";
//   const serviceArea = "Sidcup and nearby areas";

//   const phoneHref = `tel:${phoneNumber.replace(/\s/g, "")}`;

//   const mapQuery = encodeURIComponent(
//     "29 Station Rd, Sidcup DA15 7DZ, United Kingdom"
//   );

//   const services = [
//     "Rat & Mice Control Sidcup",
//     "Bed Bug Treatment Sidcup",
//     "Cockroach Control Sidcup",
//     "Ant Control Sidcup",
//     "Flea Control Sidcup",
//     "Carpet Beetle Treatment Sidcup",
//     "Carpet Moth Treatment Sidcup",
//     "Wasp Nest Removal Sidcup",
//     "Squirrel Control Sidcup",
//     "Bird & Pigeon Control Sidcup",
//     "Hygiene & Proofing Services Sidcup",
//     "Other Pest Control Enquiry",
//   ];

//   const faqs = [
//     {
//       question: "How do I contact PrimeShield Services Sidcup?",
//       answer:
//         "You can call us on 07356 295780, email us at info@primeshieldsidcup.uk, or complete the enquiry form on this page. Tell us what you have noticed, where the activity is happening and the type of property involved.",
//     },
//     {
//       question: "What pest problems can I enquire about?",
//       answer:
//         "You can contact us about common pest issues including rats, mice, bed bugs, cockroaches, ants, fleas, carpet beetles, carpet moths, wasps, squirrels and birds. If you are unsure which pest is involved, simply describe the signs you have noticed.",
//     },
//     {
//       question: "Do you work with homes and businesses?",
//       answer:
//         "Yes. Enquiries can be made for houses, flats, rental properties, offices, shops, workplaces and other commercial premises across Sidcup and nearby areas.",
//     },
//     {
//       question: "What information should I include?",
//       answer:
//         "Useful details include where you have noticed activity, what signs you have seen, when the problem started and the type of property. Your postcode also helps us understand the service location.",
//     },
//     {
//       question: "What if I do not know which pest I have?",
//       answer:
//         "You do not need to identify the pest before getting in touch. Describe what you have seen, heard or found and where it is happening. Those details can help establish the nature of the enquiry.",
//     },
//   ];

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =========================================================
//   // API CALLING — SAME ENDPOINT / SAME STRUCTURE
//   // CLIENT EMAIL IS KEPT AS "email"
//   // BUSINESS EMAIL IS SENT AS "businessEmail"
//   // =========================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Sidcup pest control enquiry...",
//       {
//         style: {
//           background: colors.dark,
//           color: colors.text,
//           borderRadius: "3px",
//           border: `1px solid ${colors.orange}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(
//         "https://primeshield-sidcup-backend.vercel.app/api/contact",
//         {
//           ...formData,

//           // Business information
//           area: "Sidcup",
//           business: "PrimeShield Services Sidcup",
//           address,
//           phoneNumber,

//           // IMPORTANT:
//           // Do NOT use "email" here.
//           // formData.email must remain the client's email.
//           businessEmail,
//         }
//       );

//       toast.success(
//         res.data.message ||
//           "Your PrimeShield Services Sidcup enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: colors.text,
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.dark,
//             color: colors.text,
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden bg-[#050505] text-[#E8E3DE]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//       }}
//     >
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =========================================================
//           01 — HERO
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#050505] pt-24 lg:pt-28">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid min-h-[720px] gap-0 lg:grid-cols-[1.05fr_0.95fr]">

//             {/* IMAGE */}
//             <div className="relative min-h-[460px] overflow-hidden lg:min-h-[720px]">
//               <img
//                 src="/images/contact-hero1.webp"
//                 alt="PrimeShield Services Sidcup contact"
//                 className="absolute inset-0 h-full w-full object-cover"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/15 to-transparent" />

//               <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-9 sm:top-9">
//                 <div className="flex h-10 w-10 items-center justify-center bg-[#EE6C1A] text-black">
//                   <CircleDot size={17} />
//                 </div>

//                 <div className="bg-[#050505]/90 px-4 py-3 backdrop-blur-sm">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     PrimeShield Services
//                   </p>

//                   <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9B2AA]">
//                     Sidcup
//                   </p>
//                 </div>
//               </div>

//               <div className="absolute bottom-6 left-6 right-6 sm:bottom-9 sm:left-9 sm:right-9">
//                 <div className="max-w-md border-l-2 border-[#EE6C1A] bg-[#050505]/90 p-5 backdrop-blur-md sm:p-7">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     Local Contact
//                   </p>

//                   <p className="mt-3 text-xl font-black leading-tight text-[#E8E3DE] sm:text-2xl">
//                     Tell us what you have noticed.
//                   </p>

//                   <p className="mt-3 text-xs leading-6 text-[#B9B2AA]">
//                     Start with the details you already have. You do not need
//                     to diagnose the pest problem before contacting us.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* HERO CONTENT */}
//             <div className="relative flex flex-col justify-between bg-[#151414] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16 xl:px-20">
//               <div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                     Contact / Sidcup
//                   </span>

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B]">
//                     01
//                   </span>
//                 </div>

//                 <div className="mt-16 lg:mt-20">
//                   <p className="max-w-md text-[10px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                     Professional pest control enquiries
//                   </p>

//                   <h1 className="mt-6 max-w-3xl text-[58px] font-black leading-[0.84] tracking-[-0.065em] sm:text-7xl lg:text-[82px] xl:text-[94px]">
//                     Let's
//                     <br />
//                     <span className="text-[#EE6C1A]">talk.</span>
//                   </h1>

//                   <p className="mt-9 max-w-lg text-sm leading-7 text-[#B9B2AA] sm:text-base">
//                     Contact PrimeShield Services Sidcup about unwanted pest
//                     activity at your property. Give us the location, the signs
//                     you have noticed and any useful details about the problem.
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-14 border-t border-[#E8E3DE]/10 pt-7">
//                 <div className="grid gap-7 sm:grid-cols-2">

//                   <a
//                     href={phoneHref}
//                     className="group flex items-start gap-4"
//                   >
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                       <PhoneCall size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                         Call directly
//                       </p>

//                       <p className="mt-2 text-sm font-black text-[#E8E3DE] transition group-hover:text-[#EE6C1A]">
//                         {phoneNumber}
//                       </p>
//                     </div>
//                   </a>

//                   <div className="flex items-start gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#EE6C1A] text-[#EE6C1A]">
//                       <MapPin size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                         Based in
//                       </p>

//                       <p className="mt-2 text-sm font-black leading-5 text-[#E8E3DE]">
//                         Sidcup
//                         <br />
//                         & nearby areas
//                       </p>
//                     </div>
//                   </div>

//                 </div>
//               </div>

//               <div className="pointer-events-none absolute bottom-0 right-0 hidden text-[210px] font-black leading-none tracking-[-0.12em] text-[#E8E3DE]/[0.025] xl:block">
//                 01
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           02 — CONTACT OPTIONS
//       ========================================================== */}

//       <section className="bg-[#151414]">
//         <div className="mx-auto grid max-w-[1550px] border-t border-[#E8E3DE]/10 md:grid-cols-3">

//           {/* PHONE */}
//           <a
//             href={phoneHref}
//             className="group border-b border-[#E8E3DE]/10 bg-[#151414] p-7 transition hover:bg-[#EE6C1A] hover:text-black md:border-b-0 md:border-r md:p-10"
//           >
//             <div className="flex items-center justify-between">
//               <PhoneCall
//                 size={21}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <ArrowUpRight
//                 size={18}
//                 className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//               Phone
//             </p>

//             <p className="mt-3 text-xl font-black">{phoneNumber}</p>

//             <p className="mt-3 text-xs leading-5 text-[#8B8B8B] transition group-hover:text-black/55">
//               Speak directly about your pest control enquiry.
//             </p>
//           </a>

//           {/* EMAIL */}
//           <a
//             href={`mailto:${businessEmail}`}
//             className="group border-b border-[#E8E3DE]/10 bg-[#151414] p-7 transition hover:bg-[#EE6C1A] hover:text-black md:border-b-0 md:border-r md:p-10"
//           >
//             <div className="flex items-center justify-between">
//               <Mail
//                 size={21}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <ArrowUpRight
//                 size={18}
//                 className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
//               />
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//               Email
//             </p>

//             <p className="mt-3 break-all text-sm font-black">
//               {businessEmail}
//             </p>

//             <p className="mt-3 text-xs leading-5 text-[#8B8B8B] transition group-hover:text-black/55">
//               Send the details of your property and pest problem.
//             </p>
//           </a>

//           {/* LOCATION */}
//           <div className="group bg-[#151414] p-7 transition hover:bg-[#EE6C1A] hover:text-black md:p-10">
//             <div className="flex items-center justify-between">
//               <MapPin
//                 size={21}
//                 className="text-[#EE6C1A] transition group-hover:text-black"
//               />

//               <span className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B] transition group-hover:text-black/45">
//                 DA15
//               </span>
//             </div>

//             <p className="mt-14 text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//               Local coverage
//             </p>

//             <p className="mt-3 text-xl font-black">
//               Sidcup
//               <br />
//               and nearby areas
//             </p>

//             <p className="mt-3 text-xs leading-5 text-[#8B8B8B] transition group-hover:text-black/55">
//               Professional pest control enquiries for local residential and
//               commercial properties.
//             </p>
//           </div>

//         </div>
//       </section>

//       {/* =========================================================
//           03 — FORM
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="mb-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 02 / Your enquiry
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.87] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 Give us
//                 <br />
//                 the facts.
//               </h2>
//             </div>

//             <div className="flex justify-between gap-8 border-l border-[#EE6C1A] pl-6 lg:pl-10">
//               <p className="max-w-xl text-sm leading-7 text-[#8B8B8B] sm:text-base">
//                 Tell us what is happening at the property. Include the pest
//                 service you think you need, where you have noticed activity
//                 and anything else that could help explain the situation.
//               </p>

//               <span className="hidden text-[10px] font-black tracking-[0.2em] text-[#EE6C1A] sm:block">
//                 SIDCUP
//               </span>
//             </div>
//           </div>

//           <div className="grid gap-8 lg:grid-cols-[0.32fr_0.68fr]">

//             {/* SIDEBAR */}
//             <aside className="bg-[#151414] p-7 sm:p-9 lg:p-10">
//               <div className="flex h-14 w-14 items-center justify-center bg-[#EE6C1A] text-black">
//                 <FileText size={21} />
//               </div>

//               <p className="mt-10 text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                 Enquiry checklist
//               </p>

//               <h3 className="mt-4 text-2xl font-black leading-tight">
//                 What should you tell us?
//               </h3>

//               <div className="mt-8 space-y-5">
//                 {[
//                   "Where the pest activity is happening",
//                   "What signs you have noticed",
//                   "When you first noticed the problem",
//                   "Your property postcode",
//                 ].map((item, index) => (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 border-t border-[#E8E3DE]/10 pt-5"
//                   >
//                     <Check
//                       size={15}
//                       className="mt-0.5 shrink-0 text-[#EE6C1A]"
//                     />

//                     <p className="text-xs leading-5 text-[#8B8B8B]">
//                       {item}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-10 border-t border-[#E8E3DE]/10 pt-7">
//                 <div className="flex items-center gap-3">
//                   <Lock size={15} className="text-[#EE6C1A]" />

//                   <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                     Enquiry details
//                   </span>
//                 </div>
//               </div>
//             </aside>

//             {/* FORM */}
//             <div className="bg-[#151414] p-6 text-[#E8E3DE] sm:p-10 lg:p-14">

//               <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#E8E3DE]/10 pb-7 sm:flex-row sm:items-end">
//                 <div>
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                     PrimeShield Services Sidcup
//                   </p>

//                   <h3 className="mt-3 text-3xl font-black tracking-[-0.04em]">
//                     Contact form
//                   </h3>
//                 </div>

//                 <p className="max-w-xs text-xs leading-5 text-[#8B8B8B]">
//                   Complete the fields below and include the useful details you
//                   already have.
//                 </p>
//               </div>

//               <form onSubmit={handleSubmit}>
//                 <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">

//                   {/* NAME */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <User size={14} className="text-[#EE6C1A]" />
//                       Full Name
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your name"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* EMAIL */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <Mail size={14} className="text-[#EE6C1A]" />
//                       Email Address
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* PHONE */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <PhoneCall size={14} className="text-[#EE6C1A]" />
//                       Phone Number
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Your phone number"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* POSTCODE */}
//                   <div>
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <MapPin size={14} className="text-[#EE6C1A]" />
//                       Postcode
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <input
//                       type="text"
//                       name="postcode"
//                       value={formData.postcode}
//                       onChange={handleChange}
//                       placeholder="e.g. DA15 7DZ"
//                       required
//                       className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm uppercase text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>

//                   {/* SERVICE */}
//                   <div className="sm:col-span-2">
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <ShieldCheck size={14} className="text-[#EE6C1A]" />
//                       Service Required
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <div className="relative">
//                       <select
//                         name="service"
//                         value={formData.service}
//                         onChange={handleChange}
//                         required
//                         className="w-full appearance-none border-b border-[#E8E3DE]/15 bg-[#151414] px-0 py-4 pr-10 text-sm text-[#E8E3DE] outline-none transition focus:border-[#EE6C1A]"
//                       >
//                         <option
//                           value=""
//                           className="bg-[#151414] text-[#8B8B8B]"
//                         >
//                           Select the pest service you need...
//                         </option>

//                         {services.map((service, index) => (
//                           <option
//                             key={index}
//                             value={service}
//                             className="bg-[#151414] text-[#E8E3DE]"
//                           >
//                             {service}
//                           </option>
//                         ))}
//                       </select>

//                       <ChevronDown
//                         size={17}
//                         className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#EE6C1A]"
//                       />
//                     </div>
//                   </div>

//                   {/* MESSAGE */}
//                   <div className="sm:col-span-2">
//                     <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                       <FileText size={14} className="text-[#EE6C1A]" />
//                       Describe The Problem
//                       <span className="text-[#EE6C1A]">*</span>
//                     </label>

//                     <textarea
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows="6"
//                       required
//                       placeholder="What have you noticed? Where is the activity happening? When did you first notice it?"
//                       className="w-full resize-none border border-[#E8E3DE]/10 bg-[#050505] px-4 py-4 text-sm leading-7 text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                     />
//                   </div>
//                 </div>

//                 <div className="mt-9 flex flex-col justify-between gap-6 border-t border-[#E8E3DE]/10 pt-7 sm:flex-row sm:items-center">
//                   <p className="max-w-sm text-[10px] leading-5 text-[#8B8B8B]">
//                     Providing clear information helps give useful context to
//                     your pest control enquiry.
//                   </p>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="inline-flex items-center justify-center gap-3 bg-[#EE6C1A] px-8 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-black transition hover:bg-[#E8E3DE] disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {loading ? (
//                       "Sending..."
//                     ) : (
//                       <>
//                         Send Enquiry
//                         <Send size={15} />
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           04 — PROPERTY TYPES
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 03 / Property type
//               </p>

//               <h2 className="mt-6 max-w-md text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl">
//                 Different
//                 <br />
//                 properties.
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   Same starting point.
//                 </span>
//               </h2>
//             </div>

//             <div className="grid gap-px bg-[#E8E3DE]/10 sm:grid-cols-2">

//               <div className="group bg-[#151414] p-8 transition hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//                 <div className="flex items-center justify-between">
//                   <Home
//                     size={24}
//                     className="text-[#EE6C1A] transition group-hover:text-black"
//                   />

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B] transition group-hover:text-black/40">
//                     01
//                   </span>
//                 </div>

//                 <h3 className="mt-20 text-2xl font-black">
//                   Homes & Flats
//                 </h3>

//                 <p className="mt-4 text-sm leading-6 text-[#8B8B8B] transition group-hover:text-black/60">
//                   Pest control enquiries for houses, flats, rental properties
//                   and other residential spaces.
//                 </p>

//                 <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#EE6C1A] transition group-hover:text-black">
//                   Residential
//                   <ArrowRight size={14} />
//                 </div>
//               </div>

//               <div className="group bg-[#151414] p-8 transition hover:bg-[#E8E3DE] hover:text-black sm:p-10">
//                 <div className="flex items-center justify-between">
//                   <Building2
//                     size={24}
//                     className="text-[#EE6C1A] transition group-hover:text-black"
//                   />

//                   <span className="text-[9px] font-black tracking-[0.2em] text-[#8B8B8B] transition group-hover:text-black/40">
//                     02
//                   </span>
//                 </div>

//                 <h3 className="mt-20 text-2xl font-black">
//                   Local Businesses
//                 </h3>

//                 <p className="mt-4 text-sm leading-6 text-[#8B8B8B] transition group-hover:text-black/55">
//                   Enquiries from offices, shops, workplaces and other
//                   commercial premises.
//                 </p>

//                 <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#EE6C1A] transition group-hover:text-black">
//                   Commercial
//                   <ArrowRight size={14} />
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           05 — MAP
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 text-[#E8E3DE] sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

//             {/* ADDRESS */}
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 04 / Find us
//               </p>

//               <h2 className="mt-7 text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 Local to
//                 <br />
//                 <span className="text-[#8B8B8B]">Sidcup.</span>
//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-7 text-[#8B8B8B]">
//                 PrimeShield Services Sidcup is based on Station Road and
//                 provides pest control enquiries for Sidcup and nearby areas.
//               </p>

//               <div className="mt-12 border-t border-[#E8E3DE]/10 pt-8">
//                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                   Service address
//                 </p>

//                 <div className="mt-5 flex gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                     <MapPin size={18} />
//                   </div>

//                   <p className="max-w-sm text-lg font-black leading-7 text-[#E8E3DE]">
//                     {address}
//                   </p>
//                 </div>

//                 <div className="mt-8 grid gap-5 sm:grid-cols-2">

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                       Coverage
//                     </p>

//                     <p className="mt-2 text-sm font-black text-[#E8E3DE]">
//                       {serviceArea}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                       Phone
//                     </p>

//                     <a
//                       href={phoneHref}
//                       className="mt-2 inline-block text-sm font-black text-[#E8E3DE] transition hover:text-[#EE6C1A]"
//                     >
//                       {phoneNumber}
//                     </a>
//                   </div>

//                 </div>
//               </div>
//             </div>

//             {/* MAP */}
//             <div className="relative">
//               <div className="absolute -left-3 -top-3 z-10 h-20 w-20 border-l border-t border-[#EE6C1A]" />

//               <div className="relative bg-[#151414] p-3">
//                 <div className="overflow-hidden border border-[#E8E3DE]/10">

//                   <iframe
//                     title="PrimeShield Services Sidcup map"
//                     src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                     width="100%"
//                     height="500"
//                     style={{
//                       border: 0,
//                       display: "block",
//                       filter: "grayscale(100%) contrast(1.05)",
//                     }}
//                     loading="lazy"
//                     referrerPolicy="no-referrer-when-downgrade"
//                     allowFullScreen
//                   />

//                   <div className="absolute bottom-7 left-7 right-7 bg-[#050505]/95 p-5 backdrop-blur-md sm:left-9 sm:right-9">
//                     <div className="flex items-start gap-4">

//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                         <MapPin size={17} />
//                       </div>

//                       <div>
//                         <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A]">
//                           PrimeShield Services Sidcup
//                         </p>

//                         <p className="mt-2 text-xs font-bold leading-5 text-[#B9B2AA]">
//                           29 Station Rd, Sidcup
//                           <br />
//                           DA15 7DZ, United Kingdom
//                         </p>
//                       </div>

//                     </div>
//                   </div>

//                 </div>
//               </div>

//               <div className="mt-3 h-1 w-full bg-[#EE6C1A]" />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           06 — HOW TO START
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1550px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="mb-14 flex flex-col justify-between gap-7 border-b border-[#E8E3DE]/10 pb-10 lg:flex-row lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 05 / Starting point
//               </p>

//               <h2 className="mt-6 max-w-3xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 You bring the
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   information.
//                 </span>
//               </h2>
//             </div>

//             <p className="max-w-md text-sm leading-7 text-[#8B8B8B]">
//               A pest control enquiry can begin with something as simple as
//               unusual sounds, visible insects, damage or activity in a
//               particular area.
//             </p>

//           </div>

//           <div className="grid gap-px bg-[#E8E3DE]/10 lg:grid-cols-3">

//             <div className="group bg-[#151414] p-8 transition hover:bg-[#050505] sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A]">
//                 01
//               </span>

//               <h3 className="mt-16 text-2xl font-black">
//                 Describe
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B]">
//                 Tell us what you have seen, heard or found at the property.
//               </p>
//             </div>

//             <div className="group bg-[#151414] p-8 transition hover:bg-[#050505] sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A]">
//                 02
//               </span>

//               <h3 className="mt-16 text-2xl font-black">
//                 Locate
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B]">
//                 Explain where the activity is happening and provide the
//                 property postcode.
//               </p>
//             </div>

//             <div className="group bg-[#151414] p-8 transition hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//               <span className="text-6xl font-black tracking-[-0.07em] text-[#EE6C1A] transition group-hover:text-black">
//                 03
//               </span>

//               <h3 className="mt-16 text-2xl font-black">
//                 Contact
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#8B8B8B] transition group-hover:text-black/55">
//                 Send the enquiry or call PrimeShield Services Sidcup directly.
//               </p>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           07 — FAQ
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1250px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 06 / Questions
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.87] tracking-[-0.06em] sm:text-6xl">
//                 Before you
//                 <br />
//                 <span className="text-[#EE6C1A]">
//                   contact us.
//                 </span>
//               </h2>

//               <p className="mt-8 max-w-sm text-sm leading-7 text-[#8B8B8B]">
//                 A few common questions about contacting PrimeShield Services
//                 Sidcup.
//               </p>
//             </div>

//             <div className="border-t border-[#E8E3DE]/10">

//               {faqs.map((faq, index) => {
//                 const isOpen = activeFaq === index;

//                 return (
//                   <div
//                     key={index}
//                     className="border-b border-[#E8E3DE]/10"
//                   >
//                     <button
//                       type="button"
//                       onClick={() => toggleFaq(index)}
//                       className="flex w-full items-center gap-5 py-7 text-left sm:py-8"
//                     >
//                       <span className="text-[9px] font-black tracking-[0.2em] text-[#EE6C1A]">
//                         0{index + 1}
//                       </span>

//                       <span className="flex-1 text-sm font-black text-[#E8E3DE] sm:text-base">
//                         {faq.question}
//                       </span>

//                       <span
//                         className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
//                           isOpen
//                             ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                             : "border-[#E8E3DE]/10 text-[#EE6C1A]"
//                         }`}
//                       >
//                         <ChevronDown
//                           size={16}
//                           className={`transition-transform duration-300 ${
//                             isOpen ? "rotate-180" : ""
//                           }`}
//                         />
//                       </span>
//                     </button>

//                     <div
//                       className={`grid transition-all duration-300 ${
//                         isOpen
//                           ? "grid-rows-[1fr] opacity-100"
//                           : "grid-rows-[0fr] opacity-0"
//                       }`}
//                     >
//                       <div className="overflow-hidden">
//                         <div className="pb-8 pl-9 pr-8 sm:pl-12">
//                           <p className="max-w-2xl text-sm leading-7 text-[#8B8B8B]">
//                             {faq.answer}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           08 — FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">

//         <div className="pointer-events-none absolute right-[-50px] top-[-45px] text-[220px] font-black leading-none tracking-[-0.13em] opacity-[0.08] sm:text-[300px]">
//           PS
//         </div>

//         <div className="relative mx-auto max-w-[1550px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 xl:px-16">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/50">
//                 07 / PrimeShield Services Sidcup
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.84] tracking-[-0.07em] sm:text-6xl lg:text-8xl">
//                 Have a pest
//                 <br />
//                 problem?
//               </h2>

//               <p className="mt-8 max-w-xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 Tell us what you have noticed and where it is happening. You
//                 can also call PrimeShield Services Sidcup directly.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href={phoneHref}
//                 className="inline-flex items-center justify-center gap-3 bg-[#050505] px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-[#E8E3DE] transition hover:bg-[#E8E3DE] hover:text-black"
//               >
//                 <PhoneCall size={17} />
//                 Call {phoneNumber}
//               </a>

//               <a
//                 href={`mailto:${businessEmail}`}
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.17em] text-black transition hover:bg-black hover:text-[#E8E3DE]"
//               >
//                 <Mail size={17} />
//                 Email Us
//               </a>

//             </div>
//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">
//               <ShieldCheck size={18} />

//               <span className="text-[9px] font-black uppercase tracking-[0.22em]">
//                 PrimeShield Services Sidcup
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
//               <MapPin size={13} />
//               Sidcup & nearby areas
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;























// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   User,
//   FileText,
//   Lock,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
//   Check,
//   Bug,
//   Clock3,
//   MessageSquare,
//   Navigation,
// } from "lucide-react";

// const colors = {
//   dark: "#151414",
//   black: "#050505",
//   orange: "#EE6C1A",
//   text: "#E8E3DE",
//   muted: "#B9B2AA",
//   grey: "#8B8B8B",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(null);

//   // =========================================================
//   // PIMLICO BUSINESS DETAILS
//   // =========================================================

//   const phoneNumber = "07405 203539";
//   const businessEmail = "info@primeshieldpimlico.uk";
//   const address =
//     "91 Cambridge St, Pimlico, London SW1V 4PY, United Kingdom";
//   const serviceArea = "Pimlico and nearby areas";

//   const phoneHref = `tel:${phoneNumber.replace(/\s/g, "")}`;

//   const mapQuery = encodeURIComponent(
//     "91 Cambridge St, Pimlico, London SW1V 4PY, United Kingdom"
//   );

//   // =========================================================
//   // PIMLICO BACKEND
//   // Replace this with the actual Pimlico backend endpoint.
//   // =========================================================

//   const PIMLICO_BACKEND_URL =
//     "https://primeshield-pimlico-backend.vercel.app/api/contact";

//   const services = [
//     "Rat & Mouse Control Pimlico",
//     "Bed Bug Treatment Pimlico",
//     "Cockroach Control Pimlico",
//     "Ant Control Pimlico",
//     "Flea Control Pimlico",
//     "Carpet Beetle Treatment Pimlico",
//     "Carpet Moth Treatment Pimlico",
//     "Wasp Nest Removal Pimlico",
//     "Squirrel Control Pimlico",
//     "Bird & Pigeon Control Pimlico",
//     "Hygiene & Proofing Services Pimlico",
//     "Other Pest Control Enquiry",
//   ];

//   const faqs = [
//     {
//       question: "What is the best way to contact PrimeShield Pimlico?",
//       answer:
//         "You can call PrimeShield Pimlico on 07405 203539, send an email to info@primeshieldpimlico.uk, or use the enquiry form on this page. The more information you can provide about the property and pest activity, the easier it is to understand your enquiry.",
//     },
//     {
//       question: "Can I contact you if I am unsure what pest I have?",
//       answer:
//         "Absolutely. You do not need to identify the pest yourself before getting in touch. Let us know what you have seen, heard or found, where it appeared and when you first noticed it.",
//     },
//     {
//       question: "Do you deal with residential and commercial properties?",
//       answer:
//         "Yes. PrimeShield Pimlico accepts enquiries from houses, flats, rental properties, offices, shops, workplaces and other premises across Pimlico and nearby areas.",
//     },
//     {
//       question: "What details should I include in my enquiry?",
//       answer:
//         "Useful information can include the location of the activity, visible signs, unusual sounds, damage, sightings, how long the issue has been present and the postcode of the property.",
//     },
//     {
//       question: "Can I speak to someone directly instead of using the form?",
//       answer:
//         "Yes. If you would rather discuss the issue directly, call 07405 203539. You can explain what you have noticed and where the problem is occurring.",
//     },
//   ];

//   // =========================================================
//   // FAQ
//   // =========================================================

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   // =========================================================
//   // FORM
//   // =========================================================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =========================================================
//   // API CALLING
//   // Same structure as original contact page
//   // =========================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Pimlico pest control enquiry...",
//       {
//         style: {
//           background: colors.dark,
//           color: colors.text,
//           borderRadius: "3px",
//           border: `1px solid ${colors.orange}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(PIMLICO_BACKEND_URL, {
//         ...formData,

//         area: "Pimlico",
//         business: "PrimeShield Pimlico",
//         address,
//         phoneNumber,

//         // Client email stays as formData.email
//         businessEmail,
//       });

//       toast.success(
//         res.data.message ||
//           "Your PrimeShield Pimlico enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🛡️",
//           style: {
//             background: colors.dark,
//             color: colors.text,
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.dark,
//             color: colors.text,
//             border: `1px solid ${colors.orange}`,
//             borderRadius: "3px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden bg-[#050505] text-[#E8E3DE]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//       }}
//     >
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =========================================================
//           01 — EDITORIAL HERO
//           Completely different composition from Sidcup
//       ========================================================== */}

//       <section className="relative bg-[#050505] pt-20 sm:pt-24 lg:pt-28">
//         <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
//           <div className="relative min-h-[760px] overflow-hidden bg-[#151414]">

//             {/* IMAGE */}
//             <div className="absolute inset-0">
//               <img
//                 src="/images/contact-hero1.webp"
//                 alt="PrimeShield Pimlico pest control contact"
//                 className="h-full w-full object-cover"
//               />

//               <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/65 to-[#050505]/15" />

//               <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-[#050505]/20" />
//             </div>

//             {/* TOP META */}
//             <div className="absolute left-6 right-6 top-6 flex items-center justify-between sm:left-9 sm:right-9 sm:top-9">
//               <div className="flex items-center gap-3">
//                 <span className="h-2.5 w-2.5 rounded-full bg-[#EE6C1A]" />

//                 <span className="text-[9px] font-black uppercase tracking-[0.32em] text-[#E8E3DE]">
//                   PrimeShield Pimlico
//                 </span>
//               </div>

//               <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#B9B2AA]">
//                 SW1V / London
//               </span>
//             </div>

//             {/* HERO CONTENT */}
//             <div className="relative flex min-h-[760px] items-end p-6 sm:p-10 lg:p-14 xl:p-20">
//               <div className="max-w-4xl">

//                 <p className="mb-7 text-[9px] font-black uppercase tracking-[0.4em] text-[#EE6C1A]">
//                   Contact PrimeShield Pimlico
//                 </p>

//                 <h1 className="max-w-5xl text-[62px] font-black leading-[0.82] tracking-[-0.075em] text-[#E8E3DE] sm:text-8xl lg:text-[112px] xl:text-[132px]">
//                   Tell us
//                   <br />
//                   <span className="text-[#EE6C1A]">what's</span>
//                   <br />
//                   happening.
//                 </h1>

//                 <div className="mt-10 flex max-w-2xl flex-col gap-6 border-l-2 border-[#EE6C1A] pl-5 sm:pl-7 lg:flex-row lg:items-start lg:gap-10">
//                   <p className="text-sm leading-7 text-[#B9B2AA] sm:text-base">
//                     Pest activity rarely gives you the full picture straight
//                     away. Tell PrimeShield Pimlico what you have noticed,
//                     where it is happening and what kind of property is
//                     involved.
//                   </p>

//                   <a
//                     href={phoneHref}
//                     className="inline-flex shrink-0 items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-[#E8E3DE] transition hover:text-[#EE6C1A]"
//                   >
//                     <PhoneCall size={16} className="text-[#EE6C1A]" />
//                     {phoneNumber}
//                     <ArrowUpRight size={15} />
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* FLOATING LOCATION BLOCK */}
//             <div className="absolute bottom-6 right-6 hidden w-[280px] bg-[#EE6C1A] p-6 text-black md:block lg:bottom-10 lg:right-10">
//               <div className="flex items-start justify-between gap-5">
//                 <MapPin size={21} />

//                 <span className="text-[9px] font-black uppercase tracking-[0.25em]">
//                   Local base
//                 </span>
//               </div>

//               <p className="mt-12 text-xl font-black leading-tight">
//                 Pimlico
//                 <br />
//                 SW1V 4PY
//               </p>

//               <p className="mt-3 text-[10px] font-bold leading-5 text-black/55">
//                 91 Cambridge St, Pimlico, London
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           02 — QUICK CONTACT BAR
//           Different: horizontal editorial strip
//       ========================================================== */}

//       <section className="border-y border-[#E8E3DE]/10 bg-[#151414]">
//         <div className="mx-auto grid max-w-[1600px] md:grid-cols-3">

//           <a
//             href={phoneHref}
//             className="group flex min-h-[170px] items-center justify-between border-b border-[#E8E3DE]/10 px-6 py-8 transition hover:bg-[#EE6C1A] hover:text-black md:border-b-0 md:border-r md:px-10"
//           >
//             <div>
//               <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B] transition group-hover:text-black/50">
//                 Direct line
//               </p>

//               <p className="mt-4 text-xl font-black">{phoneNumber}</p>

//               <p className="mt-2 text-xs text-[#8B8B8B] transition group-hover:text-black/55">
//                 Prefer to talk?
//               </p>
//             </div>

//             <PhoneCall
//               size={25}
//               className="text-[#EE6C1A] transition group-hover:text-black"
//             />
//           </a>

//           <a
//             href={`mailto:${businessEmail}`}
//             className="group flex min-h-[170px] items-center justify-between border-b border-[#E8E3DE]/10 px-6 py-8 transition hover:bg-[#E8E3DE] hover:text-black md:border-b-0 md:border-r md:px-10"
//           >
//             <div className="min-w-0">
//               <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                 Written enquiry
//               </p>

//               <p className="mt-4 break-all text-sm font-black sm:text-base">
//                 {businessEmail}
//               </p>

//               <p className="mt-2 text-xs text-[#8B8B8B]">
//                 Send us the details.
//               </p>
//             </div>

//             <Mail
//               size={25}
//               className="ml-5 shrink-0 text-[#EE6C1A] transition group-hover:text-black"
//             />
//           </a>

//           <div className="flex min-h-[170px] items-center justify-between px-6 py-8 sm:px-10">
//             <div>
//               <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                 Service area
//               </p>

//               <p className="mt-4 text-xl font-black">
//                 Pimlico
//                 <br />
//                 & nearby
//               </p>
//             </div>

//             <Navigation size={25} className="text-[#EE6C1A]" />
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           03 — CONTACT FORM
//           Completely new asymmetrical layout
//       ========================================================== */}

//       <section className="bg-[#E8E3DE] py-24 text-[#050505] sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">

//             {/* LEFT INTRO */}
//             <div className="lg:sticky lg:top-28 lg:self-start">

//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 01 / Your enquiry
//               </p>

//               <h2 className="mt-7 text-6xl font-black leading-[0.83] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
//                 Start
//                 <br />
//                 with
//                 <br />
//                 <span className="text-[#EE6C1A]">what</span>
//                 <br />
//                 you know.
//               </h2>

//               <p className="mt-9 max-w-sm text-sm leading-7 text-[#55504B]">
//                 You do not need to have all the answers. Tell us what you have
//                 seen and we can start from there.
//               </p>

//               <div className="mt-12 border-t border-[#050505]/15 pt-7">
//                 <div className="flex items-start gap-4">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                     <MessageSquare size={18} />
//                   </div>

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]">
//                       Helpful information
//                     </p>

//                     <p className="mt-2 text-xs font-bold leading-5 text-[#55504B]">
//                       Location, signs, timing and property type can all help
//                       provide useful context.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* FORM AREA */}
//             <div className="relative">

//               {/* Orange corner detail */}
//               <div className="absolute -right-3 -top-3 h-24 w-24 border-r-2 border-t-2 border-[#EE6C1A]" />

//               <div className="relative bg-[#050505] p-6 text-[#E8E3DE] sm:p-10 lg:p-14 xl:p-16">

//                 <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E8E3DE]/10 pb-8 sm:flex-row sm:items-end">

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                       PrimeShield Pimlico
//                     </p>

//                     <h3 className="mt-4 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
//                       Enquiry details
//                     </h3>
//                   </div>

//                   <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                     <Lock size={13} className="text-[#EE6C1A]" />
//                     Secure enquiry
//                   </div>
//                 </div>

//                 <form onSubmit={handleSubmit}>

//                   <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">

//                     {/* NAME */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                         <User size={14} className="text-[#EE6C1A]" />
//                         Your name
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         placeholder="Full name"
//                         required
//                         className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* EMAIL */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                         <Mail size={14} className="text-[#EE6C1A]" />
//                         Email
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         placeholder="you@example.com"
//                         required
//                         className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* PHONE */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                         <PhoneCall size={14} className="text-[#EE6C1A]" />
//                         Phone
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         placeholder="Your phone number"
//                         required
//                         className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* POSTCODE */}
//                     <div>
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                         <MapPin size={14} className="text-[#EE6C1A]" />
//                         Postcode
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <input
//                         type="text"
//                         name="postcode"
//                         value={formData.postcode}
//                         onChange={handleChange}
//                         placeholder="e.g. SW1V 4PY"
//                         required
//                         className="w-full border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 text-sm uppercase text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                       />
//                     </div>

//                     {/* SERVICE */}
//                     <div className="sm:col-span-2">
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                         <ShieldCheck size={14} className="text-[#EE6C1A]" />
//                         What can we help with?
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <div className="relative">
//                         <select
//                           name="service"
//                           value={formData.service}
//                           onChange={handleChange}
//                           required
//                           className="w-full appearance-none border-b border-[#E8E3DE]/15 bg-transparent px-0 py-4 pr-10 text-sm text-[#E8E3DE] outline-none transition focus:border-[#EE6C1A]"
//                         >
//                           <option
//                             value=""
//                             className="bg-[#151414] text-[#8B8B8B]"
//                           >
//                             Choose a pest control service...
//                           </option>

//                           {services.map((service, index) => (
//                             <option
//                               key={index}
//                               value={service}
//                               className="bg-[#151414] text-[#E8E3DE]"
//                             >
//                               {service}
//                             </option>
//                           ))}
//                         </select>

//                         <ChevronDown
//                           size={17}
//                           className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#EE6C1A]"
//                         />
//                       </div>
//                     </div>

//                     {/* MESSAGE */}
//                     <div className="sm:col-span-2">
//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B]">
//                         <FileText size={14} className="text-[#EE6C1A]" />
//                         Tell us about the problem
//                         <span className="text-[#EE6C1A]">*</span>
//                       </label>

//                       <textarea
//                         name="message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         rows="7"
//                         required
//                         placeholder="Where have you noticed the activity? What have you seen, heard or found? When did it start?"
//                         className="w-full resize-none border border-[#E8E3DE]/10 bg-[#151414] px-5 py-5 text-sm leading-7 text-[#E8E3DE] outline-none transition placeholder:text-[#8B8B8B] focus:border-[#EE6C1A]"
//                       />
//                     </div>
//                   </div>

//                   <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#E8E3DE]/10 pt-8 sm:flex-row sm:items-center">

//                     <div className="flex items-start gap-3">
//                       <Check
//                         size={16}
//                         className="mt-0.5 shrink-0 text-[#EE6C1A]"
//                       />

//                       <p className="max-w-sm text-[10px] leading-5 text-[#8B8B8B]">
//                         Include whatever information you currently have. You
//                         do not need to identify the pest before contacting us.
//                       </p>
//                     </div>

//                     <button
//                       type="submit"
//                       disabled={loading}
//                       className="inline-flex items-center justify-center gap-3 bg-[#EE6C1A] px-9 py-5 text-[9px] font-black uppercase tracking-[0.22em] text-black transition hover:bg-[#E8E3DE] disabled:cursor-not-allowed disabled:opacity-60"
//                     >
//                       {loading ? (
//                         "Sending..."
//                       ) : (
//                         <>
//                           Send Enquiry
//                           <Send size={15} />
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           04 — IMAGE + CONTACT STORY
//           Uses existing image but new visual treatment
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">

//             {/* IMAGE */}
//             <div className="relative">

//               <div className="absolute -bottom-5 -left-5 z-10 hidden h-32 w-32 border-l-2 border-b-2 border-[#EE6C1A] sm:block" />

//               <div className="relative h-[520px] overflow-hidden sm:h-[650px] lg:h-[720px]">
//                 <img
//                   src="/images/about-pest-control.webp"
//                   alt="Professional pest control property inspection"
//                   className="h-full w-full object-cover"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />

//                 <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
//                   <div className="max-w-md border-l-2 border-[#EE6C1A] bg-[#050505]/90 p-6 backdrop-blur-md">
//                     <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                       PrimeShield approach
//                     </p>

//                     <p className="mt-3 text-xl font-black leading-tight text-[#E8E3DE]">
//                       The useful details are often in the places you first
//                       overlook.
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* TEXT */}
//             <div className="lg:pl-8 xl:pl-16">

//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 02 / Before the visit
//               </p>

//               <h2 className="mt-7 text-5xl font-black leading-[0.84] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 A useful
//                 <br />
//                 enquiry starts
//                 <br />
//                 <span className="text-[#EE6C1A]">with context.</span>
//               </h2>

//               <p className="mt-9 max-w-xl text-sm leading-7 text-[#8B8B8B] sm:text-base">
//                 Pest activity can appear suddenly, but the conditions behind
//                 it may have been developing for longer. Where the activity
//                 appears, what has changed and what you have already noticed
//                 can all help shape the conversation.
//               </p>

//               <div className="mt-12 space-y-0 border-t border-[#E8E3DE]/10">

//                 <div className="flex gap-6 border-b border-[#E8E3DE]/10 py-7">
//                   <span className="text-sm font-black text-[#EE6C1A]">
//                     01
//                   </span>

//                   <div>
//                     <h3 className="text-lg font-black">
//                       Tell us what changed
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#8B8B8B]">
//                       New sounds, sightings, droppings, damage or insects can
//                       all be useful clues.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex gap-6 border-b border-[#E8E3DE]/10 py-7">
//                   <span className="text-sm font-black text-[#EE6C1A]">
//                     02
//                   </span>

//                   <div>
//                     <h3 className="text-lg font-black">
//                       Tell us where it happens
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#8B8B8B]">
//                       A kitchen, loft, bedroom, garden or commercial space
//                       can present very different circumstances.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex gap-6 py-7">
//                   <span className="text-sm font-black text-[#EE6C1A]">
//                     03
//                   </span>

//                   <div>
//                     <h3 className="text-lg font-black">
//                       Tell us what you need
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#8B8B8B]">
//                       If you already know the service you are looking for,
//                       include it. If not, simply describe the problem.
//                     </p>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           05 — PROPERTY TYPES
//           New visual: giant typography + staggered blocks
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

//           <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 03 / Property
//               </p>

//               <h2 className="mt-6 max-w-3xl text-5xl font-black leading-[0.86] tracking-[-0.07em] sm:text-6xl lg:text-8xl">
//                 Every building
//                 <br />
//                 has its own
//                 <br />
//                 <span className="text-[#EE6C1A]">conditions.</span>
//               </h2>
//             </div>

//             <p className="max-w-md text-sm leading-7 text-[#8B8B8B]">
//               Pest activity does not look exactly the same in every property.
//               Tell us what type of space is involved so your enquiry has the
//               right context from the beginning.
//             </p>
//           </div>

//           <div className="grid gap-4 md:grid-cols-2">

//             {/* HOME */}
//             <div className="relative min-h-[390px] overflow-hidden border border-[#E8E3DE]/10 bg-[#151414] p-8 transition hover:border-[#EE6C1A] sm:p-10">

//               <div className="absolute right-[-30px] top-[-30px] text-[170px] font-black leading-none tracking-[-0.12em] text-[#E8E3DE]/[0.025]">
//                 H
//               </div>

//               <div className="relative flex h-full flex-col justify-between">

//                 <div className="flex items-center justify-between">
//                   <Home size={27} className="text-[#EE6C1A]" />

//                   <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                     Residential
//                   </span>
//                 </div>

//                 <div>
//                   <h3 className="text-3xl font-black tracking-[-0.04em]">
//                     Homes & Flats
//                   </h3>

//                   <p className="mt-4 max-w-md text-sm leading-6 text-[#8B8B8B]">
//                     Enquiries for houses, apartments, rental properties and
//                     other residential spaces in Pimlico and nearby areas.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* BUSINESS */}
//             <div className="relative mt-0 min-h-[390px] overflow-hidden bg-[#EE6C1A] p-8 text-black transition hover:bg-[#E8E3DE] sm:mt-14 sm:p-10">

//               <div className="absolute right-[-30px] top-[-30px] text-[170px] font-black leading-none tracking-[-0.12em] text-black/[0.06]">
//                 B
//               </div>

//               <div className="relative flex h-full flex-col justify-between">

//                 <div className="flex items-center justify-between">
//                   <Building2 size={27} />

//                   <span className="text-[8px] font-black uppercase tracking-[0.3em] text-black/50">
//                     Commercial
//                   </span>
//                 </div>

//                 <div>
//                   <h3 className="text-3xl font-black tracking-[-0.04em]">
//                     Businesses & Workplaces
//                   </h3>

//                   <p className="mt-4 max-w-md text-sm font-semibold leading-6 text-black/55">
//                     Pest control enquiries for offices, shops, workplaces and
//                     other commercial environments.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="mt-4 flex flex-wrap gap-3">
//             {[
//               "Pimlico",
//               "SW1V",
//               "Central London",
//               "Nearby Areas",
//             ].map((item) => (
//               <span
//                 key={item}
//                 className="border border-[#E8E3DE]/15 px-4 py-3 text-[8px] font-black uppercase tracking-[0.25em] text-[#8B8B8B]"
//               >
//                 {item}
//               </span>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           06 — LOCATION / MAP
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">

//           <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-stretch">

//             {/* LOCATION COPY */}
//             <div className="flex flex-col justify-between bg-[#050505] p-7 sm:p-10 lg:p-14">

//               <div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                     04 / Local base
//                   </span>

//                   <MapPin size={19} className="text-[#EE6C1A]" />
//                 </div>

//                 <h2 className="mt-16 text-6xl font-black leading-[0.82] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
//                   Pimlico
//                   <br />
//                   <span className="text-[#EE6C1A]">SW1V.</span>
//                 </h2>

//                 <p className="mt-8 max-w-md text-sm leading-7 text-[#8B8B8B]">
//                   PrimeShield Pimlico is based on Cambridge Street, serving
//                   local residential and commercial properties across Pimlico
//                   and nearby areas.
//                 </p>
//               </div>

//               <div className="mt-16">

//                 <div className="border-t border-[#E8E3DE]/10 pt-7">
//                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                     Address
//                   </p>

//                   <p className="mt-4 text-base font-black leading-6 text-[#E8E3DE]">
//                     {address}
//                   </p>
//                 </div>

//                 <div className="mt-7 grid gap-7 sm:grid-cols-2">

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                       Phone
//                     </p>

//                     <a
//                       href={phoneHref}
//                       className="mt-3 block text-sm font-black text-[#E8E3DE] transition hover:text-[#EE6C1A]"
//                     >
//                       {phoneNumber}
//                     </a>
//                   </div>

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8B8B8B]">
//                       Coverage
//                     </p>

//                     <p className="mt-3 text-sm font-black text-[#E8E3DE]">
//                       Pimlico & nearby areas
//                     </p>
//                   </div>

//                 </div>
//               </div>
//             </div>

//             {/* MAP */}
//             <div className="relative min-h-[560px] overflow-hidden border border-[#E8E3DE]/10 bg-[#050505] p-3">

//               <div className="absolute left-0 top-0 z-10 h-24 w-24 border-l-2 border-t-2 border-[#EE6C1A]" />

//               <iframe
//                 title="PrimeShield Pimlico map"
//                 src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                 width="100%"
//                 height="100%"
//                 style={{
//                   border: 0,
//                   display: "block",
//                   minHeight: "554px",
//                   filter: "grayscale(100%) contrast(1.1)",
//                 }}
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 allowFullScreen
//               />

//               <div className="absolute bottom-7 left-7 right-7 bg-[#050505]/95 p-5 backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-10">

//                 <div className="flex items-center justify-between gap-5">

//                   <div className="flex items-center gap-4">
//                     <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EE6C1A] text-black">
//                       <MapPin size={17} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A]">
//                         PrimeShield Pimlico
//                       </p>

//                       <p className="mt-2 text-xs font-bold leading-5 text-[#B9B2AA]">
//                         91 Cambridge St, Pimlico
//                         <br />
//                         London SW1V 4PY
//                       </p>
//                     </div>
//                   </div>

//                   <span className="hidden text-[9px] font-black uppercase tracking-[0.2em] text-[#8B8B8B] sm:block">
//                     SW1V
//                   </span>

//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           07 — WHY PEOPLE CONTACT US
//           New numbered editorial section
//       ========================================================== */}

//       <section className="bg-[#E8E3DE] py-24 text-[#050505] sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 05 / Before you call
//               </p>

//               <h2 className="mt-7 text-5xl font-black leading-[0.85] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 Not every
//                 <br />
//                 pest problem
//                 <br />
//                 starts with a
//                 <br />
//                 <span className="text-[#EE6C1A]">pest.</span>
//               </h2>
//             </div>

//             <div className="border-t border-[#050505]/15">

//               <div className="grid grid-cols-[70px_1fr] border-b border-[#050505]/15 py-9">
//                 <span className="text-sm font-black text-[#EE6C1A]">
//                   01
//                 </span>

//                 <div>
//                   <h3 className="text-2xl font-black">
//                     Something you noticed
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#5C5752]">
//                     A single sighting, scratching sound, damaged material,
//                     unusual marks or repeated insect activity can be enough
//                     reason to ask for advice.
//                   </p>
//                 </div>
//               </div>

//               <div className="grid grid-cols-[70px_1fr] border-b border-[#050505]/15 py-9">
//                 <span className="text-sm font-black text-[#EE6C1A]">
//                   02
//                 </span>

//                 <div>
//                   <h3 className="text-2xl font-black">
//                     Something that keeps returning
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#5C5752]">
//                     Repeated activity in the same area can be useful
//                     information when explaining the situation to a pest
//                     control professional.
//                   </p>
//                 </div>
//               </div>

//               <div className="grid grid-cols-[70px_1fr] py-9">
//                 <span className="text-sm font-black text-[#EE6C1A]">
//                   03
//                 </span>

//                 <div>
//                   <h3 className="text-2xl font-black">
//                     Something you cannot explain
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#5C5752]">
//                     If you are unsure what is causing the signs around your
//                     property, describe the situation rather than trying to
//                     diagnose it yourself.
//                   </p>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           08 — FAQ
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">

//           <div className="mb-14 flex flex-col justify-between gap-8 border-b border-[#E8E3DE]/10 pb-10 lg:flex-row lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 06 / Questions
//               </p>

//               <h2 className="mt-6 text-5xl font-black leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 Before you
//                 <br />
//                 send.
//               </h2>
//             </div>

//             <p className="max-w-md text-sm leading-7 text-[#8B8B8B]">
//               A few useful answers about contacting PrimeShield Pimlico.
//             </p>
//           </div>

//           <div className="border-t border-[#E8E3DE]/10">

//             {faqs.map((faq, index) => {
//               const isOpen = activeFaq === index;

//               return (
//                 <div
//                   key={index}
//                   className="border-b border-[#E8E3DE]/10"
//                 >
//                   <button
//                     type="button"
//                     onClick={() => toggleFaq(index)}
//                     className="group flex w-full items-center gap-6 py-7 text-left sm:py-9"
//                   >
//                     <span className="w-10 text-[9px] font-black tracking-[0.2em] text-[#EE6C1A]">
//                       0{index + 1}
//                     </span>

//                     <span className="flex-1 text-base font-black text-[#E8E3DE] transition group-hover:text-[#EE6C1A] sm:text-lg">
//                       {faq.question}
//                     </span>

//                     <span
//                       className={`flex h-10 w-10 shrink-0 items-center justify-center border transition ${
//                         isOpen
//                           ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                           : "border-[#E8E3DE]/10 text-[#EE6C1A]"
//                       }`}
//                     >
//                       <ChevronDown
//                         size={17}
//                         className={`transition-transform duration-300 ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       />
//                     </span>
//                   </button>

//                   <div
//                     className={`grid transition-all duration-300 ${
//                       isOpen
//                         ? "grid-rows-[1fr] opacity-100"
//                         : "grid-rows-[0fr] opacity-0"
//                     }`}
//                   >
//                     <div className="overflow-hidden">
//                       <div className="pb-9 pl-16 pr-10 sm:pl-16 sm:pr-20">
//                         <p className="max-w-3xl text-sm leading-7 text-[#8B8B8B]">
//                           {faq.answer}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}

//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           09 — FINAL CTA
//           Different: giant orange closing panel
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">

//         <div className="pointer-events-none absolute -right-10 top-[-70px] text-[260px] font-black leading-none tracking-[-0.15em] text-black/[0.07] sm:text-[360px]">
//           P
//         </div>

//         <div className="relative mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40 xl:px-16">

//           <div className="grid gap-14 lg:grid-cols-[1fr_0.45fr] lg:items-end">

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/50">
//                 07 / PrimeShield Pimlico
//               </p>

//               <h2 className="mt-7 max-w-5xl text-6xl font-black leading-[0.8] tracking-[-0.075em] sm:text-7xl lg:text-[105px]">
//                 Not sure
//                 <br />
//                 where to
//                 <br />
//                 start?
//               </h2>

//               <p className="mt-9 max-w-xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 Give us the details you have. Tell us what you have noticed,
//                 where it is happening and your property postcode.
//               </p>
//             </div>

//             <div>

//               <div className="border-t border-black/20 pt-7">
//                 <p className="text-[8px] font-black uppercase tracking-[0.3em] text-black/50">
//                   Call PrimeShield Pimlico
//                 </p>

//                 <a
//                   href={phoneHref}
//                   className="mt-4 flex items-center gap-3 text-2xl font-black transition hover:text-[#E8E3DE]"
//                 >
//                   <PhoneCall size={21} />
//                   {phoneNumber}
//                 </a>
//               </div>

//               <div className="mt-8 flex flex-col gap-3">

//                 <a
//                   href={phoneHref}
//                   className="inline-flex items-center justify-center gap-3 bg-[#050505] px-7 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-[#E8E3DE] transition hover:bg-[#E8E3DE] hover:text-black"
//                 >
//                   Call PrimeShield
//                   <ArrowUpRight size={15} />
//                 </a>

//                 <a
//                   href={`mailto:${businessEmail}`}
//                   className="inline-flex items-center justify-center gap-3 border-2 border-black px-7 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-[#E8E3DE]"
//                 >
//                   <Mail size={15} />
//                   Send Email
//                 </a>

//               </div>
//             </div>
//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-7 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">
//               <ShieldCheck size={18} />

//               <span className="text-[9px] font-black uppercase tracking-[0.22em]">
//                 PrimeShield Pimlico
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
//               <MapPin size={13} />
//               Pimlico & nearby areas
//             </div>

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;






























// import React, { useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   User,
//   FileText,
//   Lock,
//   ShieldCheck,
//   Building2,
//   Home,
//   Send,
//   Check,
//   Bug,
//   Clock3,
//   MessageSquare,
//   Navigation,
//   ArrowRight,
//   CheckCircle2,
//   Zap,
//   Headset,
//   MousePointer2,
//   LocateFixed,
// } from "lucide-react";

// const colors = {
//   red: "#FE312F",
//   redAlt: "#FF3130",
//   slate: "#465859",
//   teal: "#02262F",
//   greenGrey: "#4A5B57",
//   white: "#FFFFFF",
//   light: "#F5F7F6",
//   muted: "#788582",
//   border: "#E5EAE8",
// };

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     postcode: "",
//     service: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(0);

//   // =========================================================
//   // KNOCKOUT PEST CONTROL BUSINESS DETAILS
//   // =========================================================

//   const phoneNumber = "074 389 85903";
//   const businessEmail = "info@knockoutpestcontrol.uk";
//   const address = "Tooting, London";
//   const serviceArea = "Tooting and surrounding areas";

//   const phoneHref = `tel:${phoneNumber.replace(/\s/g, "")}`;

//   const mapQuery = encodeURIComponent("Tooting, London");

//   // =========================================================
//   // EXISTING BACKEND ENDPOINT
//   // PRESERVED FROM THE ORIGINAL CODE
//   // =========================================================

//   const PIMLICO_BACKEND_URL =
//     "https://knockout-backend.vercel.app/api/contact";

//   // =========================================================
//   // KNOCKOUT PEST CONTROL SERVICES
//   // =========================================================

//   const services = [
//     "Rat & Mouse Control",
//     "Bed Bug Treatment",
//     "Cockroach Control",
//     "Ant Control",
//     "Flea Treatment",
//     "Carpet Beetle Treatment",
//     "Carpet Moth Treatment",
//     "Wasp Nest Removal",
//     "Squirrel Control",
//     "Bird & Pigeon Control",
//     "Spider Control",
//     "Commercial Pest Control",
//     "Residential Pest Control",
//     "Pest Proofing & Prevention",
//     "Other Pest Control Enquiry",
//   ];

//   // =========================================================
//   // FREQUENTLY ASKED QUESTIONS
//   // =========================================================

//   const faqs = [
//     {
//       question: "How can I arrange pest control with Knockout?",
//       answer:
//         "Getting started is straightforward. Call us on 074 389 85903, email info@knockoutpestcontrol.uk or complete the enquiry form on this page. Tell us about the pest activity, your location and the type of property. We can then discuss the most appropriate next steps.",
//     },
//     {
//       question: "Which pest problems can I contact you about?",
//       answer:
//         "You can contact Knockout Pest Control about rats, mice, cockroaches, bed bugs, ants, fleas, carpet beetles, carpet moths, wasps, squirrels, birds, pigeons and other common pest concerns. If you are unsure what you are dealing with, simply describe what you have noticed.",
//     },
//     {
//       question: "Do you handle commercial as well as domestic properties?",
//       answer:
//         "We welcome enquiries concerning different types of properties, including houses, flats, rental accommodation, offices, shops, warehouses and other commercial premises. Include your property type when contacting us so we can understand your requirements.",
//     },
//     {
//       question: "What information should I provide when requesting assistance?",
//       answer:
//         "Let us know which pest you suspect, where the activity is occurring, when you first noticed it and whether there are any visible signs of damage or infestation. Your property postcode and a brief description will also help us understand the situation.",
//     },
//     {
//       question: "Can I contact you if I cannot identify the pest?",
//       answer:
//         "Of course. You do not have to identify the pest before making an enquiry. Explain what you have seen, heard or discovered. Our team can discuss the information with you and help establish what kind of pest issue may be involved.",
//     },
//     {
//       question: "How can I request a commercial pest control enquiry?",
//       answer:
//         "Businesses can contact us by telephone, email or through the enquiry form. Please mention the premises type, the pest concern and the location of the activity. This helps us understand your commercial requirements.",
//     },
//   ];

//   // =========================================================
//   // FAQ HANDLER
//   // =========================================================

//   const toggleFaq = (index) => {
//     setActiveFaq(activeFaq === index ? null : index);
//   };

//   // =========================================================
//   // FORM HANDLER
//   // =========================================================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =========================================================
//   // API CALLING
//   // ORIGINAL AXIOS POST STRUCTURE PRESERVED
//   // =========================================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const loaderToast = toast.loading(
//       "Sending your Knockout Pest Control enquiry...",
//       {
//         style: {
//           background: colors.teal,
//           color: colors.white,
//           borderRadius: "10px",
//           border: `1px solid ${colors.red}`,
//         },
//       }
//     );

//     try {
//       const res = await axios.post(PIMLICO_BACKEND_URL, {
//         ...formData,

//         area: "Tooting",
//         business: "Knockout Pest Control",
//         address,
//         phoneNumber,

//         // Client email stays as formData.email
//         businessEmail,
//       });

//       toast.success(
//         res.data.message ||
//           "Your Knockout Pest Control enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           icon: "🥊",
//           style: {
//             background: colors.teal,
//             color: colors.white,
//             border: `1px solid ${colors.red}`,
//             borderRadius: "10px",
//           },
//         }
//       );

//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         postcode: "",
//         service: "",
//         message: "",
//       });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: {
//             background: colors.teal,
//             color: colors.white,
//             border: `1px solid ${colors.red}`,
//             borderRadius: "10px",
//           },
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =========================================================
//   // REUSABLE CONTACT INFORMATION
//   // =========================================================

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden mt-12 bg-white text-[#02262F]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//       }}
//     >
//       <Toaster position="top-right" reverseOrder={false} />

//       {/* =====================================================
//           01 — HERO / INTRODUCTION
//       ====================================================== */}

//       <section className="relative overflow-hidden bg-white pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

//           <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

//             {/* LEFT CONTENT */}

//             <div className="relative z-10">

//               <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#E5EAE8] bg-[#F5F7F6] px-4 py-2.5">

//                 <span className="relative flex h-2.5 w-2.5">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FE312F] opacity-40" />
//                   <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FE312F]" />
//                 </span>

//                 <span className="text-[9px] font-black uppercase tracking-[0.22em] text-[#465859]">
//                   Your local pest control contact
//                 </span>

//               </div>

//               <h1 className="max-w-3xl text-[55px] font-black leading-[0.96] tracking-[-0.075em] text-[#02262F] sm:text-7xl lg:text-[88px] xl:text-[104px]">

//                 Let's get

//                 <br />

//                 <span className="text-[#FE312F]">
//                   pest
//                 </span>

//                 problems

//                 <br />

//                 sorted.

//               </h1>

//               <p className="mt-8 max-w-xl text-sm leading-7 text-[#71807D] sm:text-base sm:leading-8">

//                 From unexpected pest sightings to persistent infestations,
//                 Knockout Pest Control is ready to hear about your property.
//                 Tell us what is happening and let us help you explore the
//                 right pest control solution.

//               </p>

//               <div className="mt-10 flex flex-col gap-4 sm:flex-row">

//                 <a
//                   href="#contact-form"
//                   className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#FE312F] px-8 py-4 text-[10px] font-black uppercase tracking-[0.16em] text-white shadow-lg shadow-red-500/15 transition hover:-translate-y-1 hover:bg-[#02262F]"
//                 >
//                   Request an enquiry
//                   <ArrowUpRight size={17} />
//                 </a>

//                 <a
//                   href={phoneHref}
//                   className="inline-flex items-center justify-center gap-3 rounded-lg border border-[#DDE5E2] px-8 py-4 text-[10px] font-black uppercase tracking-[0.16em] text-[#02262F] transition hover:border-[#FE312F] hover:text-[#FE312F]"
//                 >
//                   <PhoneCall size={16} />
//                   Call our team
//                 </a>

//               </div>

//               {/* HERO CONTACT DETAILS */}

//               <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E5EAE8] pt-8">

//                 <div>

//                   <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF0EF] text-[#FE312F]">
//                     <MapPin size={19} />
//                   </div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#899590]">
//                     Based in
//                   </p>

//                   <p className="mt-2 text-sm font-black text-[#02262F]">
//                     Tooting, London
//                   </p>

//                 </div>

//                 <div>

//                   <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF0EF] text-[#FE312F]">
//                     <Headset size={19} />
//                   </div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#899590]">
//                     Speak to us
//                   </p>

//                   <a
//                     href={phoneHref}
//                     className="mt-2 block text-sm font-black text-[#02262F] transition hover:text-[#FE312F]"
//                   >
//                     {phoneNumber}
//                   </a>

//                 </div>

//               </div>

//             </div>

//             {/* RIGHT IMAGE */}

//             <div className="relative">

//               <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#FE312F]/10 blur-3xl" />

//               <div className="relative overflow-hidden rounded-[28px] bg-[#E9EFEC]">

//                 <img
//                   src="/images/contact-hero1.jpg"
//                   alt="Professional pest control services in Tooting London"
//                   className="h-[440px] w-full object-cover sm:h-[560px] lg:h-[680px]"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#02262F]/85 via-transparent to-transparent" />

//                 <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">

//                   <div className="max-w-md">

//                     <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FE312F] px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-white">
//                       <ShieldCheck size={13} />
//                       Knockout Pest Control
//                     </div>

//                     <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-5xl">
//                       A better way to tackle pest problems.
//                     </h2>

//                     <p className="mt-4 max-w-sm text-xs leading-6 text-white/75 sm:text-sm">
//                       Your property, your concerns and a practical approach
//                       to pest management.
//                     </p>

//                   </div>

//                 </div>

//                 {/* FLOATING IMAGE LABEL */}

//                 <div className="absolute right-5 top-5 hidden rounded-xl bg-white p-4 shadow-xl sm:block">

//                   <div className="flex items-center gap-3">

//                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FE312F] text-white">
//                       <Bug size={20} />
//                     </div>

//                     <div>
//                       <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#899590]">
//                         Pest management
//                       </p>

//                       <p className="mt-1 text-xs font-black text-[#02262F]">
//                         Home & Business
//                       </p>
//                     </div>

//                   </div>

//                 </div>

//               </div>

//               <div className="absolute -bottom-5 -left-5 -z-10 h-36 w-36 rounded-[28px] bg-[#FE312F]" />

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           02 — CONTACT INFORMATION STRIP
//       ====================================================== */}

//       <section className="relative bg-[#02262F] py-10 sm:py-14">

//         <div className="mx-auto grid max-w-[1500px] gap-8 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:gap-0 lg:px-12">

//           {/* PHONE */}

//           <a
//             href={phoneHref}
//             className="group flex items-center gap-5 border-b border-white/10 pb-7 transition lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10"
//           >

//             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FE312F] text-white transition group-hover:rotate-6">
//               <PhoneCall size={23} />
//             </div>

//             <div>

//               <p className="text-[8px] font-black uppercase tracking-[0.24em] text-white/45">
//                 Give us a call
//               </p>

//               <p className="mt-2 text-lg font-black text-white sm:text-xl">
//                 {phoneNumber}
//               </p>

//               <p className="mt-1 text-[10px] text-white/50">
//                 Speak to our team directly
//               </p>

//             </div>

//             <ArrowUpRight className="ml-auto text-[#FE312F] transition group-hover:-translate-y-1 group-hover:translate-x-1" />

//           </a>

//           {/* EMAIL */}

//           <a
//             href={`mailto:${businessEmail}`}
//             className="group flex items-center gap-5 border-b border-white/10 pb-7 transition sm:border-b-0 sm:pb-0 sm:pl-7 lg:border-r lg:pl-10 lg:pr-10"
//           >

//             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#FE312F] transition group-hover:bg-[#FE312F] group-hover:text-white">
//               <Mail size={23} />
//             </div>

//             <div className="min-w-0">

//               <p className="text-[8px] font-black uppercase tracking-[0.24em] text-white/45">
//                 Send an email
//               </p>

//               <p className="mt-2 break-all text-sm font-black text-white sm:text-base">
//                 {businessEmail}
//               </p>

//               <p className="mt-1 text-[10px] text-white/50">
//                 Tell us about your requirements
//               </p>

//             </div>

//             <ArrowUpRight className="ml-auto shrink-0 text-[#FE312F] transition group-hover:-translate-y-1 group-hover:translate-x-1" />

//           </a>

//           {/* LOCATION */}

//           <div className="flex items-center gap-5 sm:col-span-2 sm:pl-7 lg:col-span-1 lg:pl-10">

//             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#FE312F]">
//               <MapPin size={23} />
//             </div>

//             <div>

//               <p className="text-[8px] font-black uppercase tracking-[0.24em] text-white/45">
//                 Our location
//               </p>

//               <p className="mt-2 text-lg font-black text-white">
//                 Tooting, London
//               </p>

//               <p className="mt-1 text-[10px] text-white/50">
//                 Local pest control enquiries
//               </p>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           03 — CONTACT FORM
//       ====================================================== */}

//       <section
//         id="contact-form"
//         className="relative overflow-hidden bg-[#F5F7F6] py-24 sm:py-32 lg:py-36"
//       >

//         <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#FE312F]/5 blur-3xl" />

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="grid items-start gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

//             {/* FORM INTRODUCTION */}

//             <div className="lg:sticky lg:top-24">

//               <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-[#FE312F] shadow-sm">
//                 <MessageSquare size={13} />
//                 Get in touch
//               </div>

//               <h2 className="mt-8 text-5xl font-black leading-[0.95] tracking-[-0.07em] text-[#02262F] sm:text-6xl lg:text-7xl">

//                 Tell us.

//                 <br />

//                 We'll help

//                 <br />

//                 you find the

//                 <br />

//                 <span className="text-[#FE312F]">
//                   next step.
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-7 text-[#71807D]">
//                 Whether you have spotted a rat, discovered insects or need
//                 ongoing pest management for a business, give us a clear
//                 picture of what you need.
//               </p>

//               {/* THREE BENEFITS */}

//               <div className="mt-12 space-y-7">

//                 <div className="flex items-start gap-4">

//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EF] text-[#FE312F]">
//                     <MousePointer2 size={19} />
//                   </div>

//                   <div>

//                     <h3 className="text-sm font-black text-[#02262F]">
//                       Simple enquiry process
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#788582]">
//                       Provide a few details using our straightforward
//                       contact form.
//                     </p>

//                   </div>

//                 </div>

//                 <div className="flex items-start gap-4">

//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EF] text-[#FE312F]">
//                     <Bug size={19} />
//                   </div>

//                   <div>

//                     <h3 className="text-sm font-black text-[#02262F]">
//                       Different pest concerns
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#788582]">
//                       Tell us about insects, rodents, birds or other
//                       pest-related issues.
//                     </p>

//                   </div>

//                 </div>

//                 <div className="flex items-start gap-4">

//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EF] text-[#FE312F]">
//                     <ShieldCheck size={19} />
//                   </div>

//                   <div>

//                     <h3 className="text-sm font-black text-[#02262F]">
//                       Relevant information
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#788582]">
//                       Your location and description help us understand
//                       the situation.
//                     </p>

//                   </div>

//                 </div>

//               </div>

//               <div className="mt-12 rounded-2xl bg-[#02262F] p-6 text-white sm:p-7">

//                 <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/50">
//                   Prefer speaking directly?
//                 </p>

//                 <a
//                   href={phoneHref}
//                   className="mt-4 flex items-center gap-3 text-xl font-black transition hover:text-[#FE312F]"
//                 >
//                   <PhoneCall size={20} className="text-[#FE312F]" />
//                   {phoneNumber}
//                 </a>

//                 <p className="mt-3 text-xs text-white/55">
//                   Contact Knockout Pest Control.
//                 </p>

//               </div>

//             </div>

//             {/* FORM CARD */}

//             <div className="relative">

//               <div className="absolute -right-3 -top-3 hidden h-24 w-24 rounded-tr-[25px] border-r-[5px] border-t-[5px] border-[#FE312F] sm:block" />

//               <div className="relative rounded-[24px] border border-[#E5EAE8] bg-white p-6 shadow-[0_25px_80px_rgba(2,38,47,0.07)] sm:p-10 lg:p-12">

//                 {/* FORM HEADER */}

//                 <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#E5EAE8] pb-8 sm:flex-row sm:items-center">

//                   <div>

//                     <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.23em] text-[#FE312F]">
//                       <span className="h-2 w-2 rounded-full bg-[#FE312F]" />
//                       Knockout Pest Control
//                     </div>

//                     <h3 className="mt-3 text-3xl font-black tracking-[-0.05em] text-[#02262F] sm:text-4xl">
//                       Your enquiry
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#899590]">
//                       Complete the details below to get started.
//                     </p>

//                   </div>

//                   <div className="flex items-center gap-2 self-start rounded-lg bg-[#F5F7F6] px-4 py-3 text-[8px] font-black uppercase tracking-[0.15em] text-[#465859] sm:self-auto">
//                     <Lock size={14} className="text-[#FE312F]" />
//                     Enquiry form
//                   </div>

//                 </div>

//                 <form onSubmit={handleSubmit}>

//                   <div className="grid gap-x-7 gap-y-7 sm:grid-cols-2">

//                     {/* NAME */}

//                     <div>

//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#465859]">

//                         <User size={15} className="text-[#FE312F]" />

//                         Full name

//                         <span className="text-[#FE312F]">*</span>

//                       </label>

//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         placeholder="Enter your full name"
//                         required
//                         className="w-full rounded-xl border border-[#E5EAE8] bg-[#F8FAF9] px-4 py-4 text-sm text-[#02262F] outline-none transition placeholder:text-[#A2ACA8] focus:border-[#FE312F] focus:bg-white focus:ring-4 focus:ring-[#FE312F]/5"
//                       />

//                     </div>

//                     {/* EMAIL */}

//                     <div>

//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#465859]">

//                         <Mail size={15} className="text-[#FE312F]" />

//                         Email address

//                         <span className="text-[#FE312F]">*</span>

//                       </label>

//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         placeholder="you@example.com"
//                         required
//                         className="w-full rounded-xl border border-[#E5EAE8] bg-[#F8FAF9] px-4 py-4 text-sm text-[#02262F] outline-none transition placeholder:text-[#A2ACA8] focus:border-[#FE312F] focus:bg-white focus:ring-4 focus:ring-[#FE312F]/5"
//                       />

//                     </div>

//                     {/* PHONE */}

//                     <div>

//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#465859]">

//                         <PhoneCall size={15} className="text-[#FE312F]" />

//                         Phone number

//                         <span className="text-[#FE312F]">*</span>

//                       </label>

//                       <input
//                         type="tel"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         placeholder="Your contact number"
//                         required
//                         className="w-full rounded-xl border border-[#E5EAE8] bg-[#F8FAF9] px-4 py-4 text-sm text-[#02262F] outline-none transition placeholder:text-[#A2ACA8] focus:border-[#FE312F] focus:bg-white focus:ring-4 focus:ring-[#FE312F]/5"
//                       />

//                     </div>

//                     {/* POSTCODE */}

//                     <div>

//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#465859]">

//                         <MapPin size={15} className="text-[#FE312F]" />

//                         Property postcode

//                         <span className="text-[#FE312F]">*</span>

//                       </label>

//                       <input
//                         type="text"
//                         name="postcode"
//                         value={formData.postcode}
//                         onChange={handleChange}
//                         placeholder="e.g. SW17 0XX"
//                         required
//                         className="w-full rounded-xl border border-[#E5EAE8] bg-[#F8FAF9] px-4 py-4 text-sm uppercase text-[#02262F] outline-none transition placeholder:normal-case placeholder:text-[#A2ACA8] focus:border-[#FE312F] focus:bg-white focus:ring-4 focus:ring-[#FE312F]/5"
//                       />

//                     </div>

//                     {/* SERVICE */}

//                     <div className="sm:col-span-2">

//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#465859]">

//                         <ShieldCheck size={15} className="text-[#FE312F]" />

//                         Select a pest control service

//                         <span className="text-[#FE312F]">*</span>

//                       </label>

//                       <div className="relative">

//                         <select
//                           name="service"
//                           value={formData.service}
//                           onChange={handleChange}
//                           required
//                           className="w-full appearance-none rounded-xl border border-[#E5EAE8] bg-[#F8FAF9] px-4 py-4 pr-12 text-sm text-[#465859] outline-none transition focus:border-[#FE312F] focus:bg-white focus:ring-4 focus:ring-[#FE312F]/5"
//                         >

//                           <option
//                             value=""
//                             disabled
//                           >
//                             Choose the service you require
//                           </option>

//                           {services.map((service, index) => (
//                             <option
//                               key={index}
//                               value={service}
//                             >
//                               {service}
//                             </option>
//                           ))}

//                         </select>

//                         <ChevronDown
//                           size={18}
//                           className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#FE312F]"
//                         />

//                       </div>

//                     </div>

//                     {/* MESSAGE */}

//                     <div className="sm:col-span-2">

//                       <label className="mb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.15em] text-[#465859]">

//                         <FileText size={15} className="text-[#FE312F]" />

//                         Describe your pest problem

//                         <span className="text-[#FE312F]">*</span>

//                       </label>

//                       <textarea
//                         name="message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         rows="6"
//                         required
//                         placeholder="Tell us what you have noticed, where the activity is happening and how long the problem has been present..."
//                         className="w-full resize-none rounded-xl border border-[#E5EAE8] bg-[#F8FAF9] px-4 py-4 text-sm leading-7 text-[#02262F] outline-none transition placeholder:text-[#A2ACA8] focus:border-[#FE312F] focus:bg-white focus:ring-4 focus:ring-[#FE312F]/5"
//                       />

//                     </div>

//                   </div>

//                   {/* FORM FOOTER */}

//                   <div className="mt-9 border-t border-[#E5EAE8] pt-7">

//                     <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

//                       <div className="flex items-start gap-3">

//                         <CheckCircle2
//                           size={18}
//                           className="mt-0.5 shrink-0 text-[#FE312F]"
//                         />

//                         <p className="max-w-xs text-[10px] leading-6 text-[#899590]">
//                           Please provide accurate information about your
//                           property and pest concern so we can better
//                           understand your enquiry.
//                         </p>

//                       </div>

//                       <button
//                         type="submit"
//                         disabled={loading}
//                         className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#FE312F] px-9 py-5 text-[10px] font-black uppercase tracking-[0.17em] text-white shadow-lg shadow-red-500/15 transition hover:-translate-y-1 hover:bg-[#02262F] disabled:cursor-not-allowed disabled:opacity-60"
//                       >

//                         {loading ? (
//                           "Sending enquiry..."
//                         ) : (
//                           <>
//                             Submit enquiry
//                             <ArrowRight size={17} />
//                           </>
//                         )}

//                       </button>

//                     </div>

//                   </div>

//                 </form>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           04 — IMAGE / OUR APPROACH
//       ====================================================== */}

//       <section className="overflow-hidden bg-white py-24 sm:py-32 lg:py-36">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

//             {/* IMAGE */}

//             <div className="relative">

//               <div className="relative overflow-hidden rounded-[24px]">

//                 <img
//                   src="/images/about-pest-control.jpg"
//                   alt="Knockout Pest Control property inspection and pest management"
//                   className="h-[460px] w-full object-cover sm:h-[600px] lg:h-[680px]"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#02262F]/75 via-transparent to-transparent" />

//                 <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">

//                   <div className="max-w-md rounded-2xl border border-white/20 bg-[#02262F]/85 p-6 text-white backdrop-blur-md sm:p-8">

//                     <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#FE7774]">
//                       A considered approach
//                     </p>

//                     <h3 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">
//                       Every pest issue deserves the right attention.
//                     </h3>

//                   </div>

//                 </div>

//               </div>

//               <div className="absolute -bottom-5 -right-5 -z-10 h-36 w-36 rounded-[24px] bg-[#FE312F]" />

//             </div>

//             {/* CONTENT */}

//             <div>

//               <div className="inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.23em] text-[#FE312F]">
//                 <span className="h-2 w-2 rounded-full bg-[#FE312F]" />
//                 Before we get started
//               </div>

//               <h2 className="mt-7 text-5xl font-black leading-[0.94] tracking-[-0.07em] text-[#02262F] sm:text-6xl lg:text-7xl">

//                 Good pest

//                 <br />

//                 management

//                 <br />

//                 begins with

//                 <span className="text-[#FE312F]">
//                   {" "}details.
//                 </span>

//               </h2>

//               <p className="mt-8 text-sm leading-7 text-[#71807D] sm:text-base sm:leading-8">
//                 Different properties and pest problems call for different
//                 considerations. A few details about what you have found
//                 can help establish a clearer picture before discussing
//                 the next steps.
//               </p>

//               {/* THREE STEPS */}

//               <div className="mt-12 space-y-0 border-t border-[#E5EAE8]">

//                 <div className="flex gap-6 border-b border-[#E5EAE8] py-7">

//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EF] text-sm font-black text-[#FE312F]">
//                     01
//                   </div>

//                   <div>

//                     <h3 className="text-lg font-black text-[#02262F]">
//                       Identify the concern
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#788582]">
//                       Describe the pest sightings, signs of activity,
//                       damage or anything unusual around your property.
//                     </p>

//                   </div>

//                 </div>

//                 <div className="flex gap-6 border-b border-[#E5EAE8] py-7">

//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EF] text-sm font-black text-[#FE312F]">
//                     02
//                   </div>

//                   <div>

//                     <h3 className="text-lg font-black text-[#02262F]">
//                       Understand the property
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#788582]">
//                       Let us know whether the enquiry concerns a house,
//                       flat, workplace, shop or other premises.
//                     </p>

//                   </div>

//                 </div>

//                 <div className="flex gap-6 py-7">

//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EF] text-sm font-black text-[#FE312F]">
//                     03
//                   </div>

//                   <div>

//                     <h3 className="text-lg font-black text-[#02262F]">
//                       Discuss the next steps
//                     </h3>

//                     <p className="mt-2 text-xs leading-6 text-[#788582]">
//                       Share your requirements so the appropriate pest
//                       management options can be considered.
//                     </p>

//                   </div>

//                 </div>

//               </div>

//               <a
//                 href="#contact-form"
//                 className="mt-8 inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.17em] text-[#FE312F] transition hover:gap-5"
//               >
//                 Start your enquiry
//                 <ArrowRight size={16} />
//               </a>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           05 — RESIDENTIAL / COMMERCIAL SERVICES
//       ====================================================== */}

//       <section className="bg-[#F5F7F6] py-24 sm:py-32 lg:py-36">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           {/* SECTION HEADER */}

//           <div className="mx-auto mb-16 max-w-3xl text-center">

//             <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[8px] font-black uppercase tracking-[0.22em] text-[#FE312F] shadow-sm">
//               <Building2 size={13} />
//               Who we help
//             </div>

//             <h2 className="mt-7 text-5xl font-black leading-[0.95] tracking-[-0.07em] text-[#02262F] sm:text-6xl lg:text-7xl">

//               Different spaces.

//               <br />

//               <span className="text-[#FE312F]">
//                 Different needs.
//               </span>

//             </h2>

//             <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-[#788582]">
//               Pest concerns can affect any type of premises. Knockout
//               welcomes enquiries from residential customers and
//               commercial property operators.
//             </p>

//           </div>

//           {/* PROPERTY CARDS */}

//           <div className="grid gap-6 lg:grid-cols-2">

//             {/* RESIDENTIAL */}

//             <div className="group relative min-h-[430px] overflow-hidden rounded-[24px] bg-[#02262F] p-8 text-white transition duration-300 hover:-translate-y-2 sm:p-12">

//               <div className="absolute -right-12 -top-16 text-[260px] font-black leading-none text-white/[0.035]">
//                 H
//               </div>

//               <div className="relative flex h-full min-h-[330px] flex-col justify-between">

//                 <div className="flex items-center justify-between">

//                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FE312F]">
//                     <Home size={26} />
//                   </div>

//                   <span className="rounded-full border border-white/20 px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-white/60">
//                     Residential
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-4xl font-black tracking-[-0.05em] sm:text-5xl">
//                     Homes & Living Spaces
//                   </h3>

//                   <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
//                     Enquiries for houses, flats, apartments and rental
//                     properties experiencing unwanted pest activity.
//                     Tell us about your home and the problem you are facing.
//                   </p>

//                   <a
//                     href="#contact-form"
//                     className="mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-6 py-4 text-[9px] font-black uppercase tracking-[0.16em] text-[#02262F] transition hover:bg-[#FE312F] hover:text-white"
//                   >
//                     Residential enquiry
//                     <ArrowUpRight size={15} />
//                   </a>

//                 </div>

//               </div>

//             </div>

//             {/* COMMERCIAL */}

//             <div className="group relative min-h-[430px] overflow-hidden rounded-[24px] bg-[#FE312F] p-8 text-white transition duration-300 hover:-translate-y-2 sm:p-12">

//               <div className="absolute -right-12 -top-16 text-[260px] font-black leading-none text-white/[0.10]">
//                 B
//               </div>

//               <div className="relative flex h-full min-h-[330px] flex-col justify-between">

//                 <div className="flex items-center justify-between">

//                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#FE312F]">
//                     <Building2 size={26} />
//                   </div>

//                   <span className="rounded-full border border-white/40 px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-white/80">
//                     Commercial
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-4xl font-black tracking-[-0.05em] sm:text-5xl">
//                     Businesses & Workplaces
//                   </h3>

//                   <p className="mt-5 max-w-md text-sm leading-7 text-white/80">
//                     Pest management enquiries for offices, retail shops,
//                     warehouses and other business environments. Tell us
//                     about your premises and operational requirements.
//                   </p>

//                   <a
//                     href="#contact-form"
//                     className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#02262F] px-6 py-4 text-[9px] font-black uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-[#02262F]"
//                   >
//                     Commercial enquiry
//                     <ArrowUpRight size={15} />
//                   </a>

//                 </div>

//               </div>

//             </div>

//           </div>

//           {/* SERVICE TAGS */}

//           <div className="mt-10 rounded-2xl border border-[#E5EAE8] bg-white p-7 sm:p-9">

//             <p className="text-center text-[9px] font-black uppercase tracking-[0.22em] text-[#465859]">
//               Pest concerns you can contact us about
//             </p>

//             <div className="mt-7 flex flex-wrap justify-center gap-3">

//               {[
//                 "Rats & Mice",
//                 "Bed Bugs",
//                 "Cockroaches",
//                 "Ants",
//                 "Fleas",
//                 "Carpet Beetles",
//                 "Wasps",
//                 "Squirrels",
//                 "Birds & Pigeons",
//                 "Spiders",
//                 "Pest Proofing",
//               ].map((item) => (
//                 <span
//                   key={item}
//                   className="rounded-full border border-[#E5EAE8] bg-[#F8FAF9] px-5 py-3 text-[9px] font-bold text-[#465859] transition hover:border-[#FE312F] hover:bg-[#FFF0EF] hover:text-[#FE312F]"
//                 >
//                   {item}
//                 </span>
//               ))}

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           06 — LOCATION / MAP
//       ====================================================== */}

//       <section className="bg-white py-24 sm:py-32 lg:py-36">

//         <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

//             {/* LOCATION DETAILS */}

//             <div className="flex flex-col justify-between rounded-[24px] bg-[#02262F] p-8 text-white sm:p-10 lg:p-12">

//               <div>

//                 <div className="flex items-center justify-between">

//                   <span className="text-[9px] font-black uppercase tracking-[0.22em] text-[#FE7774]">
//                     Find Knockout
//                   </span>

//                   <LocateFixed size={21} className="text-[#FE312F]" />

//                 </div>

//                 <h2 className="mt-16 text-6xl font-black leading-[0.88] tracking-[-0.07em] sm:text-7xl">

//                   Tooting,

//                   <br />

//                   <span className="text-[#FE312F]">
//                     London.
//                   </span>

//                 </h2>

//                 <p className="mt-8 max-w-sm text-sm leading-7 text-white/60">
//                   Knockout Pest Control is based in Tooting, London.
//                   Get in touch with your property details and pest
//                   control requirements.
//                 </p>

//               </div>

//               <div className="mt-16 space-y-7 border-t border-white/15 pt-8">

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/40">
//                     Location
//                   </p>

//                   <p className="mt-3 flex items-center gap-3 text-sm font-bold">
//                     <MapPin size={17} className="shrink-0 text-[#FE312F]" />
//                     Tooting, London
//                   </p>

//                 </div>

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/40">
//                     Telephone
//                   </p>

//                   <a
//                     href={phoneHref}
//                     className="mt-3 flex items-center gap-3 text-sm font-bold transition hover:text-[#FE7774]"
//                   >
//                     <PhoneCall size={17} className="text-[#FE312F]" />
//                     {phoneNumber}
//                   </a>

//                 </div>

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/40">
//                     Email
//                   </p>

//                   <a
//                     href={`mailto:${businessEmail}`}
//                     className="mt-3 flex items-center gap-3 break-all text-sm font-bold transition hover:text-[#FE7774]"
//                   >
//                     <Mail size={17} className="shrink-0 text-[#FE312F]" />
//                     {businessEmail}
//                   </a>

//                 </div>

//               </div>

//             </div>

//             {/* MAP */}

//             <div className="relative min-h-[500px] overflow-hidden rounded-[24px] border border-[#E5EAE8] bg-[#F5F7F6] p-2 sm:min-h-[620px]">

//               <iframe
//                 title="Knockout Pest Control Tooting London map"
//                 src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                 width="100%"
//                 height="100%"
//                 style={{
//                   border: 0,
//                   display: "block",
//                   minHeight: "500px",
//                   borderRadius: "18px",
//                 }}
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 allowFullScreen
//               />

//               <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">

//                 <div className="flex items-center gap-4">

//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FE312F] text-white">
//                     <MapPin size={22} />
//                   </div>

//                   <div className="min-w-0">

//                     <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#FE312F]">
//                       Knockout Pest Control
//                     </p>

//                     <p className="mt-2 text-sm font-black text-[#02262F]">
//                       Tooting, London
//                     </p>

//                     <p className="mt-1 text-[10px] text-[#899590]">
//                       Local business location
//                     </p>

//                   </div>

//                   <a
//                     href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#02262F] text-white transition hover:bg-[#FE312F]"
//                     aria-label="Open location in Google Maps"
//                   >
//                     <Navigation size={18} />
//                   </a>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           07 — WHY CONTACT KNOCKOUT
//       ====================================================== */}

//       <section className="overflow-hidden bg-[#F5F7F6] py-24 sm:py-32 lg:py-36">

//         <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

//             <div>

//               <div className="inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.22em] text-[#FE312F]">
//                 <span className="h-2 w-2 rounded-full bg-[#FE312F]" />
//                 Making contact
//               </div>

//               <h2 className="mt-7 text-5xl font-black leading-[0.94] tracking-[-0.07em] text-[#02262F] sm:text-6xl lg:text-7xl">

//                 It starts

//                 <br />

//                 with a

//                 <br />

//                 simple

//                 <span className="text-[#FE312F]">
//                   conversation.
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-7 text-[#788582]">
//                 You do not need to wait until you know everything
//                 about the pest problem. Even a brief description can
//                 provide a useful starting point.
//               </p>

//               <a
//                 href="#contact-form"
//                 className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#FE312F] px-7 py-4 text-[9px] font-black uppercase tracking-[0.16em] text-white transition hover:bg-[#02262F]"
//               >
//                 Contact Knockout
//                 <ArrowRight size={16} />
//               </a>

//             </div>

//             <div className="border-t border-[#DCE4E1]">

//               <div className="grid grid-cols-[55px_1fr] gap-5 border-b border-[#DCE4E1] py-9 sm:grid-cols-[75px_1fr]">

//                 <span className="text-2xl font-black text-[#FE312F]">
//                   01
//                 </span>

//                 <div>

//                   <h3 className="text-xl font-black text-[#02262F] sm:text-2xl">
//                     A new sighting
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#788582]">
//                     Noticed insects in the kitchen, scratching in the loft
//                     or signs of rodents? Explain what you have discovered
//                     and where it appeared.
//                   </p>

//                 </div>

//               </div>

//               <div className="grid grid-cols-[55px_1fr] gap-5 border-b border-[#DCE4E1] py-9 sm:grid-cols-[75px_1fr]">

//                 <span className="text-2xl font-black text-[#FE312F]">
//                   02
//                 </span>

//                 <div>

//                   <h3 className="text-xl font-black text-[#02262F] sm:text-2xl">
//                     A recurring problem
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#788582]">
//                     If pest activity continues to return, let us know
//                     how frequently it happens and which parts of
//                     the property are affected.
//                   </p>

//                 </div>

//               </div>

//               <div className="grid grid-cols-[55px_1fr] gap-5 border-b border-[#DCE4E1] py-9 sm:grid-cols-[75px_1fr]">

//                 <span className="text-2xl font-black text-[#FE312F]">
//                   03
//                 </span>

//                 <div>

//                   <h3 className="text-xl font-black text-[#02262F] sm:text-2xl">
//                     A business requirement
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#788582]">
//                     If you manage a workplace or commercial property,
//                     describe the environment and the pest management
//                     support you are looking for.
//                   </p>

//                 </div>

//               </div>

//               <div className="grid grid-cols-[55px_1fr] gap-5 py-9 sm:grid-cols-[75px_1fr]">

//                 <span className="text-2xl font-black text-[#FE312F]">
//                   04
//                 </span>

//                 <div>

//                   <h3 className="text-xl font-black text-[#02262F] sm:text-2xl">
//                     An unidentified pest
//                   </h3>

//                   <p className="mt-3 max-w-xl text-sm leading-7 text-[#788582]">
//                     Unsure what you are seeing? Describe the appearance,
//                     location and activity rather than guessing the
//                     pest species.
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           08 — FAQ
//       ====================================================== */}

//       <section className="bg-white py-24 sm:py-32 lg:py-36">

//         <div className="mx-auto max-w-[1150px] px-5 sm:px-8 lg:px-12">

//           {/* FAQ HEADER */}

//           <div className="mb-14 text-center">

//             <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0EF] px-4 py-2 text-[8px] font-black uppercase tracking-[0.22em] text-[#FE312F]">
//               <MessageSquare size={13} />
//               Need to know?
//             </div>

//             <h2 className="mt-7 text-5xl font-black leading-[0.95] tracking-[-0.07em] text-[#02262F] sm:text-6xl lg:text-7xl">

//               Questions?

//               <br />

//               <span className="text-[#FE312F]">
//                 We've got answers.
//               </span>

//             </h2>

//             <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#788582]">
//               Find useful information about contacting Knockout Pest
//               Control and making an enquiry.
//             </p>

//           </div>

//           {/* FAQ ACCORDION */}

//           <div className="space-y-3">

//             {faqs.map((faq, index) => {

//               const isOpen = activeFaq === index;

//               return (
//                 <div
//                   key={index}
//                   className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
//                     isOpen
//                       ? "border-[#FE312F]/30 bg-[#FFF9F8] shadow-[0_10px_35px_rgba(254,49,47,0.05)]"
//                       : "border-[#E5EAE8] bg-white hover:border-[#AAB9B3]"
//                   }`}
//                 >

//                   <button
//                     type="button"
//                     onClick={() => toggleFaq(index)}
//                     aria-expanded={isOpen}
//                     className="flex w-full items-center gap-5 px-5 py-6 text-left sm:px-8 sm:py-7"
//                   >

//                     <span
//                       className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-black transition ${
//                         isOpen
//                           ? "bg-[#FE312F] text-white"
//                           : "bg-[#F0F4F2] text-[#465859]"
//                       }`}
//                     >
//                       0{index + 1}
//                     </span>

//                     <span className="flex-1 text-sm font-black leading-6 text-[#02262F] sm:text-base">
//                       {faq.question}
//                     </span>

//                     <span
//                       className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
//                         isOpen
//                           ? "rotate-180 bg-[#FE312F] text-white"
//                           : "bg-[#F0F4F2] text-[#465859]"
//                       }`}
//                     >
//                       <ChevronDown size={17} />
//                     </span>

//                   </button>

//                   <div
//                     className={`grid transition-all duration-300 ${
//                       isOpen
//                         ? "grid-rows-[1fr] opacity-100"
//                         : "grid-rows-[0fr] opacity-0"
//                     }`}
//                   >

//                     <div className="overflow-hidden">

//                       <div className="pb-7 pl-[76px] pr-6 sm:pl-[100px] sm:pr-12">

//                         <p className="max-w-3xl text-xs leading-7 text-[#71807D] sm:text-sm">
//                           {faq.answer}
//                         </p>

//                       </div>

//                     </div>

//                   </div>

//                 </div>
//               );

//             })}

//           </div>

//           {/* FAQ BOTTOM */}

//           <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#F5F7F6] p-7 sm:flex-row sm:p-9">

//             <div>

//               <h3 className="text-lg font-black text-[#02262F]">
//                 Still have a question?
//               </h3>

//               <p className="mt-2 text-xs leading-6 text-[#788582]">
//                 Get in touch with Knockout Pest Control directly.
//               </p>

//             </div>

//             <a
//               href={`mailto:${businessEmail}`}
//               className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#02262F] px-7 py-4 text-[9px] font-black uppercase tracking-[0.15em] text-white transition hover:bg-[#FE312F]"
//             >
//               <Mail size={15} />
//               Email our team
//             </a>

//           </div>

//         </div>

//       </section>

//       {/* =====================================================
//           09 — FINAL CTA
//       ====================================================== */}

//       <section className="relative overflow-hidden bg-[#FE312F] text-white">

//         {/* BACKGROUND DECORATION */}

//         <div className="pointer-events-none absolute -right-20 -top-32 select-none text-[350px] font-black leading-none tracking-[-0.15em] text-white/[0.08] sm:text-[500px]">
//           K
//         </div>

//         <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border-[60px] border-white/[0.06]" />

//         <div className="relative mx-auto max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">

//           <div className="grid items-end gap-14 lg:grid-cols-[1fr_0.65fr]">

//             <div>

//               <div className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-[8px] font-black uppercase tracking-[0.22em] text-white">
//                 <Zap size={13} />
//                 Knockout Pest Control
//               </div>

//               <h2 className="mt-8 max-w-4xl text-6xl font-black leading-[0.85] tracking-[-0.08em] sm:text-7xl lg:text-[100px] xl:text-[115px]">

//                 Ready to

//                 <br />

//                 tackle the

//                 <br />

//                 <span className="text-[#02262F]">
//                   problem?
//                 </span>

//               </h2>

//               <p className="mt-9 max-w-xl text-sm font-medium leading-7 text-white/85 sm:text-base sm:leading-8">
//                 Don't let unwanted pest activity become a bigger
//                 concern. Tell us about your property and the help
//                 you are looking for. Get in touch with Knockout today.
//               </p>

//             </div>

//             {/* CTA CONTACT PANEL */}

//             <div className="rounded-[24px] bg-[#02262F] p-7 shadow-2xl sm:p-9">

//               <p className="text-[8px] font-black uppercase tracking-[0.24em] text-white/45">
//                 Speak to Knockout
//               </p>

//               <a
//                 href={phoneHref}
//                 className="mt-5 flex items-center gap-3 text-2xl font-black text-white transition hover:text-[#FE7774] sm:text-3xl"
//               >
//                 <PhoneCall size={23} className="shrink-0 text-[#FE312F]" />
//                 {phoneNumber}
//               </a>

//               <div className="mt-8 border-t border-white/15 pt-7">

//                 <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/45">
//                   Prefer to write?
//                 </p>

//                 <a
//                   href={`mailto:${businessEmail}`}
//                   className="mt-4 flex items-start gap-3 break-all text-sm font-bold text-white transition hover:text-[#FE7774]"
//                 >
//                   <Mail size={18} className="mt-0.5 shrink-0 text-[#FE312F]" />
//                   {businessEmail}
//                 </a>

//               </div>

//               <div className="mt-9 flex flex-col gap-3">

//                 <a
//                   href="#contact-form"
//                   className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#FE312F] px-6 py-5 text-[9px] font-black uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-[#02262F]"
//                 >
//                   Submit an enquiry
//                   <ArrowUpRight size={16} />
//                 </a>

//                 <a
//                   href={phoneHref}
//                   className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/20 px-6 py-5 text-[9px] font-black uppercase tracking-[0.18em] text-white transition hover:border-[#FE312F] hover:bg-white/5"
//                 >
//                   <PhoneCall size={15} />
//                   Call Knockout
//                 </a>

//               </div>

//             </div>

//           </div>

//           {/* BOTTOM BRAND STRIP */}

//           <div className="mt-20 flex flex-col justify-between gap-5 border-t border-white/30 pt-8 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">

//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#02262F] text-white">
//                 <Bug size={19} />
//               </div>

//               <div>

//                 <p className="text-xs font-black uppercase tracking-[0.12em]">
//                   Knockout Pest Control
//                 </p>

//                 <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-white/60">
//                   Pest Management & Control
//                 </p>

//               </div>

//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.15em] text-white/75">

//               <MapPin size={15} />

//               Tooting, London

//             </div>

//           </div>

//         </div>

//       </section>

//     </main>
//   );
// };

// export default Contact;

























// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   Mail,
//   PhoneCall,
//   MapPin,
//   ChevronDown,
//   ArrowUpRight,
//   ArrowRight,
//   User,
//   FileText,
//   Building2,
//   Home,
//   Send,
//   Bug,
//   CheckCircle2,
//   MessageSquare,
//   Navigation,
//   ClipboardList,
//   Search,
//   Clock3,
// } from "lucide-react";

// /* ==============================================
//    BUSINESS DETAILS
// ============================================== */

// const businessName = "Oakridge Pest Control UK";
// const phoneNumber = "+44 7440 681717";
// const phoneHref = "tel:+447440681717";
// const businessEmail = "info@oakridgepestcontrol.uk";
// const address = "Greenwich, London";
// const mapQuery = encodeURIComponent(
//   "Greenwich, London, United Kingdom"
// );

// /* EXISTING BACKEND ENDPOINT */

// const BACKEND_URL =
//   "https://oakridge-backend.vercel.app/api/contact";

// /* ==============================================
//    FORM DATA
// ============================================== */

// const initialForm = {
//   name: "",
//   email: "",
//   phone: "",
//   postcode: "",
//   service: "",
//   message: "",
// };

// const services = [
//   "Rat & Mouse Control",
//   "Bed Bug Treatment",
//   "Cockroach Control",
//   "Ant Control",
//   "Flea Treatment",
//   "Carpet Beetle Treatment",
//   "Carpet Moth Treatment",
//   "Wasp Nest Removal",
//   "Squirrel Control",
//   "Bird & Pigeon Control",
//   "Spider Control",
//   "Commercial Pest Control",
//   "Residential Pest Control",
//   "Pest Proofing & Prevention",
//   "Other Pest Control Enquiry",
// ];

// /* ==============================================
//    ENQUIRY PREPARATION GUIDE
// ============================================== */

// const guides = [
//   {
//     icon: Search,
//     title: "What have you noticed?",
//     description:
//       "You do not need to identify the pest yourself. A description of unusual sounds, insects, droppings or damage can provide a useful starting point.",
//     points: [
//       "Describe any visible pest activity.",
//       "Mention unusual sounds or damage.",
//       "Identify where you noticed the activity.",
//     ],
//   },
//   {
//     icon: Home,
//     title: "Tell us about your property",
//     description:
//       "Understanding the type of building helps us consider the circumstances surrounding your pest concern.",
//     points: [
//       "House, flat or commercial premises.",
//       "Rooms or areas where activity occurs.",
//       "Your property postcode.",
//     ],
//   },
//   {
//     icon: Clock3,
//     title: "When did it begin?",
//     description:
//       "Knowing whether the activity is recent or recurring can help establish a clearer picture of your situation.",
//     points: [
//       "When you first noticed the problem.",
//       "How frequently the activity occurs.",
//       "Any previous attempts to address it.",
//     ],
//   },
// ];

// /* ==============================================
//    FAQ CONTENT
// ============================================== */

// const faqs = [
//   {
//     question: "How do I contact Oakridge Pest Control UK?",
//     answer:
//       "You can call us, send an email or complete the enquiry form on this page. Include your postcode and a brief description of your pest concern.",
//   },
//   {
//     question: "Do I need to identify the pest before contacting you?",
//     answer:
//       "No. Simply explain what you have seen or heard and where the activity is occurring. This can help us discuss suitable next steps.",
//   },
//   {
//     question: "Can businesses request pest control assistance?",
//     answer:
//       "Yes. We welcome enquiries from businesses, landlords and property managers. Please include your premises type and the nature of your pest concern.",
//   },
//   {
//     question: "Which locations do you cover?",
//     answer:
//       "Oakridge Pest Control UK is based in Greenwich, London. Contact our team with your postcode to confirm service coverage and availability.",
//   },
//   {
//     question: "What should I include in my enquiry?",
//     answer:
//       "Provide your contact details, property postcode, suspected pest and a description of the activity. Mention any relevant information about the affected areas.",
//   },
//   {
//     question: "Should I prepare my property before a visit?",
//     answer:
//       "Preparation requirements depend on the pest concern and proposed treatment. Please ask our team for relevant instructions before moving belongings or applying products yourself.",
//   },
// ];

// /* ==============================================
//    SHARED STYLING
// ============================================== */

// const wrap =
//   "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12";

// const inputStyle =
//   "w-full rounded-xl border border-[#FE6387]/25 bg-[#FFF5F2] px-4 py-4 text-sm text-[#A82252] outline-none transition-colors placeholder:text-[#A82252]/60 focus:border-[#FE6387] focus:bg-white focus:ring-2 focus:ring-[#FE6387]/20";

// const labelStyle =
//   "mb-3 flex items-center gap-2 text-sm font-bold text-[#A82252]";

// const buttonStyle =
//   "inline-flex items-center justify-center gap-3 rounded-full bg-[#A82252] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#AC3054] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

// /* ==============================================
//    LIGHTWEIGHT ANIMATIONS
// ============================================== */

// function Reveal({ children, className = "" }) {
//   const reduced = useReducedMotion();

//   return (
//     <motion.div
//       className={className}
//       initial={
//         reduced ? false : { opacity: 0, y: 18 }
//       }
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.08 }}
//       transition={{
//         duration: reduced ? 0 : 0.45,
//         ease: "easeOut",
//       }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ==============================================
//    CONTACT PAGE
// ============================================== */

// export default function Contact() {
//   const [formData, setFormData] = useState(initialForm);
//   const [loading, setLoading] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(0);
//   const [activeGuide, setActiveGuide] = useState(0);

//   const reduced = useReducedMotion();

//   const guide = guides[activeGuide];
//   const GuideIcon = guide.icon;

//   /* ============================================
//      PAGE SEO
//   ============================================ */

//   useEffect(() => {
//     document.title =
//       "Contact Oakridge Pest Control UK | Greenwich, London";

//     let meta = document.querySelector(
//       'meta[name="description"]'
//     );

//     if (!meta) {
//       meta = document.createElement("meta");
//       meta.name = "description";
//       document.head.appendChild(meta);
//     }

//     meta.content =
//       "Contact Oakridge Pest Control UK in Greenwich, London. Enquire about residential and commercial pest control, rodent management, insect treatments and pest proofing.";
//   }, []);

//   /* ============================================
//      FORM HANDLER
//   ============================================ */

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   /* ============================================
//      EXISTING API CALLING
//   ============================================ */

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     setLoading(true);

//     const toastStyle = {
//       background: "#A82252",
//       color: "#FFFFFF",
//       borderRadius: "12px",
//       border: "1px solid #FE6387",
//     };

//     const loaderToast = toast.loading(
//       "Sending your Oakridge enquiry...",
//       {
//         style: toastStyle,
//       }
//     );

//     try {
//       const res = await axios.post(BACKEND_URL, {
//         ...formData,
//         area: "Greenwich",
//         business: businessName,
//         address,
//         phoneNumber,
//         businessEmail,
//       });

//       toast.success(
//         res.data.message ||
//           "Your Oakridge Pest Control enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: toastStyle,
//         }
//       );

//       setFormData({ ...initialForm });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: toastStyle,
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ============================================
//      SCROLL TO CONTACT FORM
//   ============================================ */

//   const scrollToForm = () => {
//     document
//       .getElementById("contact-form")
//       ?.scrollIntoView({
//         behavior: reduced ? "auto" : "smooth",
//         block: "start",
//       });
//   };

//   const chooseService = (service) => {
//     setFormData((prev) => ({
//       ...prev,
//       service,
//     }));

//     scrollToForm();
//   };

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden bg-white text-[#A82252]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//         fontStyle: "normal",
//       }}
//     >
//       <Toaster
//         position="top-right"
//         reverseOrder={false}
//       />

//       {/* ==========================================
//           01 — PREMIUM CONTACT HERO
//       ========================================== */}

//       <section className="bg-[#FFF5F2] py-8 sm:py-12">
//         <div className={wrap}>
//           <div className="grid overflow-hidden rounded-[32px] bg-[#FE6387] lg:grid-cols-[1.05fr_0.95fr]">

//             {/* HERO CONTENT */}

//             <Reveal className="flex flex-col justify-center p-8 text-white sm:p-14 lg:p-16">

//               <div className="mb-8 flex w-fit items-center gap-2 rounded-full border border-white/50 px-4 py-2 text-sm font-bold text-white">
//                 <MapPin size={16} />
//                 Greenwich, London
//               </div>

//               <p className="text-sm font-bold text-white">
//                 Connect with Oakridge
//               </p>

//               <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
//                 Your property.
//                 <br />
//                 Your concerns.
//                 <br />
//                 Our conversation.
//               </h1>

//               <p className="mt-7 max-w-xl text-base leading-8 text-white">
//                 Unwanted pest activity can disrupt your
//                 home or business. Share your concerns
//                 with Oakridge Pest Control UK and explore
//                 suitable pest management options for
//                 your property.
//               </p>

//               <div className="mt-9 flex flex-wrap gap-4">

//                 <button
//                   type="button"
//                   onClick={scrollToForm}
//                   className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#A82252] transition-colors hover:bg-[#FFF5F2]"
//                 >
//                   Start your enquiry
//                   <ArrowRight size={19} />
//                 </button>

//                 <a
//                   href={phoneHref}
//                   className="inline-flex items-center justify-center gap-3 rounded-full border border-white/60 px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#A82252]"
//                 >
//                   <PhoneCall size={17} />
//                   Speak to us
//                 </a>

//               </div>

//               <div className="mt-12 flex flex-wrap gap-6 border-t border-white/40 pt-7">

//                 <span className="flex items-center gap-2 text-sm font-bold text-white">
//                   <Home size={21} />
//                   Residential
//                 </span>

//                 <span className="flex items-center gap-2 text-sm font-bold text-white">
//                   <Building2 size={21} />
//                   Commercial
//                 </span>

//               </div>

//             </Reveal>

//             {/* HERO IMAGE */}

//             <div className="relative min-h-[360px] p-4 sm:p-6 lg:min-h-[620px]">

//               <img
//                 src="/images/contact-hero.webp"
//                 alt="Professional pest control support for properties in Greenwich London"
//                 fetchPriority="high"
//                 decoding="async"
//                 className="h-[390px] w-full rounded-[120px_24px_120px_24px] object-cover sm:h-[480px] lg:absolute lg:inset-6 lg:h-[calc(100%-48px)] lg:w-[calc(100%-48px)]"
//               />

//               <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white p-5 shadow-lg sm:bottom-12 sm:left-12 sm:right-auto sm:max-w-sm sm:p-7">

//                 <div className="flex items-center gap-4">

//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FE6387] text-white">
//                     <MessageSquare size={23} />
//                   </div>

//                   <div>
//                     <p className="text-sm font-bold text-[#AC3054]">
//                       Let's discuss your property
//                     </p>

//                     <a
//                       href={phoneHref}
//                       className="mt-2 block text-lg font-bold text-[#A82252]"
//                     >
//                       {phoneNumber}
//                     </a>
//                   </div>

//                 </div>

//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           02 — CONTACT CHANNELS
//       ========================================== */}

//       <section className="bg-white py-16 sm:py-20">
//         <div className={wrap}>

//           <Reveal>
//             <p className="text-sm font-bold text-[#AC3054]">
//               Choose how to reach us
//             </p>

//             <h2 className="mt-3 text-3xl font-bold text-[#A82252] sm:text-5xl">
//               Three ways to get in touch.
//             </h2>
//           </Reveal>

//           <div className="mt-10 grid gap-5 lg:grid-cols-3">

//             {[
//               {
//                 icon: PhoneCall,
//                 number: "01",
//                 title: "Call our team",
//                 value: phoneNumber,
//                 description:
//                   "Discuss your pest concerns directly.",
//                 href: phoneHref,
//               },
//               {
//                 icon: Mail,
//                 number: "02",
//                 title: "Send us an email",
//                 value: businessEmail,
//                 description:
//                   "Share details about your property.",
//                 href: `mailto:${businessEmail}`,
//               },
//               {
//                 icon: MapPin,
//                 number: "03",
//                 title: "Explore our location",
//                 value: "Greenwich, London",
//                 description:
//                   "View our local service area.",
//                 href: "#location",
//               },
//             ].map((item) => (
//               <Reveal key={item.title} className="h-full">

//                 <a
//                   href={item.href}
//                   className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#FE6387]/25 bg-[#FFF5F2] transition-colors hover:border-[#FE6387]"
//                 >
//                   <div className="flex items-center justify-between bg-[#FE6387] px-6 py-5 text-white">

//                     <item.icon size={27} />

//                     <span className="text-2xl font-bold text-white">
//                       {item.number}
//                     </span>

//                   </div>

//                   <div className="flex flex-1 flex-col p-7">

//                     <h3 className="text-lg font-bold text-[#AC3054]">
//                       {item.title}
//                     </h3>

//                     <p className="mt-4 break-words text-lg font-bold text-[#A82252]">
//                       {item.value}
//                     </p>

//                     <p className="mt-4 text-sm leading-7">
//                       {item.description}
//                     </p>

//                     <div className="mt-auto pt-7">

//                       <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FE6387] text-white transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
//                         <ArrowUpRight size={20} />
//                       </span>

//                     </div>

//                   </div>

//                 </a>

//               </Reveal>
//             ))}

//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           03 — NEW CONTACT FORM DESIGN
//       ========================================== */}

//       <section
//         id="contact-form"
//         className="scroll-mt-24 bg-[#FE6387] py-20 sm:py-28"
//       >
//         <div className={wrap}>

//           <Reveal className="mb-12 max-w-3xl text-white">

//             <p className="text-sm font-bold text-white">
//               Start with a few details
//             </p>

//             <h2 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-6xl">
//               Let's understand what your property needs.
//             </h2>

//             <p className="mt-5 max-w-2xl leading-8 text-white">
//               Complete the form below with your contact
//               information and details of the pest
//               activity. Our team can then consider
//               your enquiry.
//             </p>

//           </Reveal>

//           <div className="grid overflow-hidden rounded-[28px] bg-white lg:grid-cols-[0.65fr_1.35fr]">

//             {/* FORM SIDE PANEL */}

//             <div className="relative flex flex-col justify-between overflow-hidden bg-[#FFF5F2] p-7 sm:p-10">

//               <div>

//                 <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#FE6387] text-white">
//                   <ClipboardList size={30} />
//                 </div>

//                 <h3 className="mt-8 text-3xl font-bold text-[#A82252]">
//                   Your enquiry checklist
//                 </h3>

//                 <p className="mt-5 leading-7">
//                   A few useful details can help us
//                   understand the problem more clearly.
//                 </p>

//                 <div className="mt-8 space-y-5">

//                   {[
//                     "Your name and contact information",
//                     "The postcode of your property",
//                     "The type of pest concern",
//                     "A description of the activity",
//                   ].map((item) => (
//                     <div
//                       key={item}
//                       className="flex items-start gap-3 border-b border-[#FE6387]/20 pb-5"
//                     >
//                       <CheckCircle2
//                         size={20}
//                         className="mt-0.5 shrink-0 text-[#AC3054]"
//                       />

//                       <span className="text-sm font-bold leading-6">
//                         {item}
//                       </span>
//                     </div>
//                   ))}

//                 </div>

//               </div>

//               <div className="mt-12 rounded-2xl bg-[#FE6387] p-6 text-white">

//                 <PhoneCall size={24} />

//                 <p className="mt-4 text-sm font-bold text-white">
//                   Prefer a conversation?
//                 </p>

//                 <a
//                   href={phoneHref}
//                   className="mt-3 block text-xl font-bold text-white"
//                 >
//                   {phoneNumber}
//                 </a>

//                 <p className="mt-3 text-sm leading-6 text-white">
//                   Contact Oakridge directly to discuss
//                   your pest concern.
//                 </p>

//               </div>

//             </div>

//             {/* MAIN FORM */}

//             <div className="p-6 sm:p-10 lg:p-12">

//               <div className="mb-9 border-b border-[#FE6387]/20 pb-7">

//                 <p className="text-sm font-bold text-[#AC3054]">
//                   Oakridge Pest Control UK
//                 </p>

//                 <h3 className="mt-3 text-3xl font-bold text-[#A82252] sm:text-4xl">
//                   Request assistance
//                 </h3>

//                 <p className="mt-3 text-sm leading-7">
//                   All fields below are required.
//                 </p>

//               </div>

//               <form onSubmit={handleSubmit}>

//                 <div className="grid gap-6 sm:grid-cols-2">

//                   {/* NAME */}

//                   <div>
//                     <label
//                       htmlFor="oak-name"
//                       className={labelStyle}
//                     >
//                       <User size={17} />
//                       Full name *
//                     </label>

//                     <input
//                       id="oak-name"
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Your full name"
//                       autoComplete="name"
//                       required
//                       className={inputStyle}
//                     />
//                   </div>

//                   {/* EMAIL */}

//                   <div>
//                     <label
//                       htmlFor="oak-email"
//                       className={labelStyle}
//                     >
//                       <Mail size={17} />
//                       Email address *
//                     </label>

//                     <input
//                       id="oak-email"
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       autoComplete="email"
//                       required
//                       className={inputStyle}
//                     />
//                   </div>

//                   {/* PHONE */}

//                   <div>
//                     <label
//                       htmlFor="oak-phone"
//                       className={labelStyle}
//                     >
//                       <PhoneCall size={17} />
//                       Telephone number *
//                     </label>

//                     <input
//                       id="oak-phone"
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="Your telephone number"
//                       autoComplete="tel"
//                       required
//                       className={inputStyle}
//                     />
//                   </div>

//                   {/* POSTCODE */}

//                   <div>
//                     <label
//                       htmlFor="oak-postcode"
//                       className={labelStyle}
//                     >
//                       <MapPin size={17} />
//                       Property postcode *
//                     </label>

//                     <input
//                       id="oak-postcode"
//                       type="text"
//                       name="postcode"
//                       value={formData.postcode}
//                       onChange={handleChange}
//                       placeholder="e.g. SE10"
//                       autoComplete="postal-code"
//                       required
//                       className={inputStyle}
//                     />
//                   </div>

//                   {/* SERVICE */}

//                   <div className="sm:col-span-2">

//                     <label
//                       htmlFor="oak-service"
//                       className={labelStyle}
//                     >
//                       <Bug size={17} />
//                       Which service do you need? *
//                     </label>

//                     <div className="relative">

//                       <select
//                         id="oak-service"
//                         name="service"
//                         value={formData.service}
//                         onChange={handleChange}
//                         required
//                         className={`${inputStyle} appearance-none pr-12`}
//                       >
//                         <option value="" disabled>
//                           Select your pest concern
//                         </option>

//                         {services.map((service) => (
//                           <option
//                             key={service}
//                             value={service}
//                           >
//                             {service}
//                           </option>
//                         ))}

//                       </select>

//                       <ChevronDown
//                         size={19}
//                         className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#AC3054]"
//                       />

//                     </div>

//                   </div>

//                   {/* MESSAGE */}

//                   <div className="sm:col-span-2">

//                     <label
//                       htmlFor="oak-message"
//                       className={labelStyle}
//                     >
//                       <FileText size={17} />
//                       Tell us what is happening *
//                     </label>

//                     <textarea
//                       id="oak-message"
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       rows={7}
//                       required
//                       placeholder="Describe the pest activity, where you noticed it and how long the problem has been present..."
//                       className={`${inputStyle} resize-y leading-7`}
//                     />

//                   </div>

//                 </div>

//                 {/* SUBMIT */}

//                 <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[#FE6387]/20 pt-7 sm:flex-row sm:items-center">

//                   <p className="max-w-xs text-sm leading-6">
//                     Please check that your contact
//                     information and property details
//                     are correct before submitting.
//                   </p>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className={`${buttonStyle} shrink-0 disabled:cursor-not-allowed disabled:opacity-60`}
//                   >
//                     {loading ? (
//                       "Sending enquiry..."
//                     ) : (
//                       <>
//                         Submit enquiry
//                         <Send size={17} />
//                       </>
//                     )}
//                   </button>

//                 </div>

//               </form>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           04 — INTERACTIVE ENQUIRY GUIDE
//       ========================================== */}

//       <section className="bg-white py-20 sm:py-28">
//         <div className={wrap}>

//           <Reveal className="max-w-3xl">

//             <p className="text-sm font-bold text-[#AC3054]">
//               A little preparation helps
//             </p>

//             <h2 className="mt-4 text-3xl font-bold text-[#A82252] sm:text-5xl">
//               Not sure what information to provide?
//             </h2>

//             <p className="mt-5 leading-8">
//               Explore our simple enquiry guide before
//               contacting Oakridge.
//             </p>

//           </Reveal>

//           <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">

//             {/* GUIDE NAVIGATION */}

//             <div className="space-y-3">

//               {guides.map((item, index) => (
//                 <button
//                   key={item.title}
//                   type="button"
//                   aria-pressed={activeGuide === index}
//                   onClick={() => setActiveGuide(index)}
//                   className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left font-bold transition-colors ${
//                     activeGuide === index
//                       ? "border-[#FE6387] bg-[#FE6387] text-white"
//                       : "border-[#FE6387]/20 bg-[#FFF5F2] text-[#A82252] hover:border-[#FE6387]"
//                   }`}
//                 >
//                   <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current">
//                     0{index + 1}
//                   </span>

//                   <span className="flex-1">
//                     {item.title}
//                   </span>

//                   <ArrowRight size={20} />
//                 </button>
//               ))}

//             </div>

//             {/* ACTIVE GUIDE */}

//             <div
//               aria-live="polite"
//               className="rounded-[28px] bg-[#FFF5F2] p-8 sm:p-12"
//             >

//               <GuideIcon
//                 size={40}
//                 className="text-[#AC3054]"
//               />

//               <h3 className="mt-6 text-3xl font-bold text-[#A82252]">
//                 {guide.title}
//               </h3>

//               <p className="mt-5 leading-8">
//                 {guide.description}
//               </p>

//               <div className="mt-7 space-y-4">

//                 {guide.points.map((point) => (
//                   <div
//                     key={point}
//                     className="flex items-start gap-3"
//                   >
//                     <CheckCircle2
//                       size={19}
//                       className="mt-0.5 shrink-0 text-[#AC3054]"
//                     />

//                     <span>{point}</span>
//                   </div>
//                 ))}

//               </div>

//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           05 — PROPERTY TYPE ENQUIRIES
//       ========================================== */}

//       <section className="bg-[#FFF5F2] py-20 sm:py-28">
//         <div className={wrap}>

//           <div className="grid items-center gap-12 lg:grid-cols-2">

//             {/* PROPERTY IMAGE */}

//             <Reveal className="relative pb-8 pr-5">

//               <div className="absolute bottom-0 right-0 h-4/5 w-4/5 rounded-[35px] bg-gradient-to-br from-[#FFA58A] to-[#FE6387]" />

//               <img
//                 src="/images/about-pest-control.webp"
//                 alt="Pest control professional inspecting a residential or commercial property"
//                 loading="lazy"
//                 decoding="async"
//                 className="relative h-[380px] w-full rounded-[25px_120px_25px_25px] object-cover sm:h-[540px]"
//               />

//               <div className="absolute bottom-5 left-5 rounded-2xl bg-[#A82252] p-5 text-white sm:p-7">

//                 <p className="text-sm font-bold text-white">
//                   Oakridge Pest Control UK
//                 </p>

//                 <p className="mt-2 text-xl font-bold text-white">
//                   Property-focused pest management
//                 </p>

//               </div>

//             </Reveal>

//             {/* PROPERTY TYPE SELECTORS */}

//             <Reveal>

//               <p className="text-sm font-bold text-[#AC3054]">
//                 Tailored to your environment
//               </p>

//               <h2 className="mt-4 text-3xl font-bold text-[#A82252] sm:text-5xl">
//                 What type of property needs assistance?
//               </h2>

//               <p className="mt-5 leading-8">
//                 Select the appropriate property type
//                 to begin your enquiry. Your selection
//                 will automatically appear in the form.
//               </p>

//               <div className="mt-8 space-y-4">

//                 {[
//                   {
//                     icon: Home,
//                     title: "Residential properties",
//                     description:
//                       "Houses, flats, apartments and rental accommodation.",
//                     value: "Residential Pest Control",
//                   },
//                   {
//                     icon: Building2,
//                     title: "Commercial premises",
//                     description:
//                       "Offices, shops, businesses and managed buildings.",
//                     value: "Commercial Pest Control",
//                   },
//                 ].map((item) => (
//                   <button
//                     type="button"
//                     key={item.title}
//                     onClick={() => chooseService(item.value)}
//                     className="group flex w-full items-center gap-4 rounded-2xl border border-[#FE6387]/20 bg-white p-5 text-left transition-colors hover:border-[#FE6387] sm:p-6"
//                   >

//                     <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FE6387] text-white">
//                       <item.icon size={26} />
//                     </div>

//                     <div className="flex-1">

//                       <h3 className="text-lg font-bold text-[#A82252]">
//                         {item.title}
//                       </h3>

//                       <p className="mt-2 text-sm leading-6">
//                         {item.description}
//                       </p>

//                     </div>

//                     <ArrowUpRight
//                       size={22}
//                       className="shrink-0 text-[#AC3054] transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
//                     />

//                   </button>
//                 ))}

//               </div>

//             </Reveal>

//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           06 — QUICK SERVICE SELECTION
//       ========================================== */}

//       <section className="bg-white py-20 sm:py-28">
//         <div className={wrap}>

//           <Reveal className="mx-auto max-w-3xl text-center">

//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FE6387] text-white">
//               <Bug size={27} />
//             </div>

//             <h2 className="mt-6 text-3xl font-bold text-[#A82252] sm:text-5xl">
//               Already know which pest is bothering you?
//             </h2>

//             <p className="mt-5 leading-8">
//               Choose a service below to automatically
//               select it in your enquiry form.
//             </p>

//           </Reveal>

//           <div className="mt-9 flex flex-wrap justify-center gap-3">

//             {services.map((service) => (
//               <button
//                 key={service}
//                 type="button"
//                 onClick={() => chooseService(service)}
//                 className="group inline-flex items-center gap-3 rounded-full border border-[#FE6387]/30 bg-[#FFF5F2] px-5 py-3 text-sm font-bold text-[#A82252] transition-colors hover:border-[#FE6387] hover:bg-[#FE6387] hover:text-white"
//               >
//                 {service}
//                 <ArrowUpRight size={15} />
//               </button>
//             ))}

//           </div>

//         </div>
//       </section>

//       {/* ==========================================
//           07 — GREENWICH LOCATION AND MAP
//       ========================================== */}

//       <section
//         id="location"
//         className="scroll-mt-24 bg-[#FFF5F2] py-20 sm:py-28"
//       >
//         <div className={wrap}>

//           <Reveal className="mb-10">

//             <p className="text-sm font-bold text-[#AC3054]">
//               Local pest management
//             </p>

//             <h2 className="mt-3 text-3xl font-bold text-[#A82252] sm:text-5xl">
//               Connected to Greenwich, London.
//             </h2>

//           </Reveal>

//           <div className="grid overflow-hidden rounded-[30px] bg-[#FE6387] lg:grid-cols-[0.8fr_1.2fr]">

//             {/* LOCATION INFORMATION */}

//             <div className="flex flex-col justify-center p-8 text-white sm:p-12">

//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/60 text-white">
//                 <MapPin size={30} />
//               </div>

//               <h3 className="mt-8 text-4xl font-bold leading-tight text-white sm:text-5xl">
//                 Your local Oakridge contact.
//               </h3>

//               <p className="mt-5 leading-8 text-white">
//                 Based in Greenwich, London, we welcome
//                 enquiries from homeowners, businesses
//                 and property managers. Contact us with
//                 your postcode to confirm coverage.
//               </p>

//               <div className="mt-9 divide-y divide-white/40 border-y border-white/40">

//                 <div className="flex items-center gap-4 py-5 text-white">
//                   <MapPin
//                     size={21}
//                     className="shrink-0"
//                   />

//                   <div>
//                     <p className="text-sm text-white">
//                       Location
//                     </p>

//                     <p className="mt-2 font-bold text-white">
//                       Greenwich, London, UK
//                     </p>
//                   </div>
//                 </div>

//                 <a
//                   href={phoneHref}
//                   className="flex items-center gap-4 py-5 text-white"
//                 >
//                   <PhoneCall
//                     size={21}
//                     className="shrink-0"
//                   />

//                   <div>
//                     <p className="text-sm text-white">
//                       Telephone
//                     </p>

//                     <p className="mt-2 font-bold text-white">
//                       {phoneNumber}
//                     </p>
//                   </div>
//                 </a>

//                 <a
//                   href={`mailto:${businessEmail}`}
//                   className="flex items-center gap-4 py-5 text-white"
//                 >
//                   <Mail
//                     size={21}
//                     className="shrink-0"
//                   />

//                   <div className="min-w-0">
//                     <p className="text-sm text-white">
//                       Email
//                     </p>

//                     <p className="mt-2 break-all font-bold text-white">
//                       {businessEmail}
//                     </p>
//                   </div>
//                 </a>

//               </div>

//               <a
//                 href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-[#A82252] transition-colors hover:bg-[#FFF5F2]"
//               >
//                 <Navigation size={17} />
//                 View Greenwich on Google Maps
//               </a>

//             </div>

//             {/* GOOGLE MAP */}

//             <div className="min-h-[440px] p-4 sm:p-6">

//               <div className="relative h-full min-h-[440px] overflow-hidden rounded-[22px] bg-white">

//                 <iframe
//                   title="Greenwich London local service area map"
//                   src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
//                   className="absolute inset-0 h-full w-full border-0"
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                   allowFullScreen
//                 />

//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           08 — FAQ ACCORDION
//       ========================================== */}

//       <section className="bg-white py-20 sm:py-28">
//         <div className={wrap}>

//           <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

//             <Reveal>

//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FE6387] text-white">
//                 <MessageSquare size={26} />
//               </div>

//               <p className="mt-7 text-sm font-bold text-[#AC3054]">
//                 Useful information
//               </p>

//               <h2 className="mt-4 text-3xl font-bold leading-tight text-[#A82252] sm:text-5xl">
//                 Before you contact us.
//               </h2>

//               <p className="mt-5 max-w-sm leading-8">
//                 Find answers to common questions about
//                 contacting Oakridge and requesting pest
//                 control assistance.
//               </p>

//               <a
//                 href={`mailto:${businessEmail}`}
//                 className={`${buttonStyle} mt-8`}
//               >
//                 Ask us a question
//                 <ArrowUpRight size={18} />
//               </a>

//             </Reveal>

//             <div className="space-y-3">

//               {faqs.map((faq, index) => {
//                 const isOpen = activeFaq === index;

//                 return (
//                   <div
//                     key={faq.question}
//                     className={`overflow-hidden rounded-2xl border transition-colors ${
//                       isOpen
//                         ? "border-[#FE6387] bg-[#FFF5F2]"
//                         : "border-[#FE6387]/20 bg-white"
//                     }`}
//                   >

//                     <button
//                       type="button"
//                       onClick={() =>
//                         setActiveFaq(
//                           isOpen ? null : index
//                         )
//                       }
//                       aria-expanded={isOpen}
//                       aria-controls={`contact-faq-${index}`}
//                       className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
//                     >

//                       <span
//                         className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold ${
//                           isOpen
//                             ? "bg-[#FE6387] text-white"
//                             : "bg-[#FFF5F2] text-[#A82252]"
//                         }`}
//                       >
//                         0{index + 1}
//                       </span>

//                       <span className="flex-1 font-bold leading-6 text-[#A82252]">
//                         {faq.question}
//                       </span>

//                       <ChevronDown
//                         size={20}
//                         className={`shrink-0 text-[#AC3054] transition-transform motion-reduce:transition-none ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       />

//                     </button>

//                     <div
//                       id={`contact-faq-${index}`}
//                       hidden={!isOpen}
//                       className="px-6 pb-7 text-sm leading-8 text-[#A82252] sm:pl-20"
//                     >
//                       {faq.answer}
//                     </div>

//                   </div>
//                 );
//               })}

//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           09 — FINAL CONTACT SECTION
//       ========================================== */}

//       <section className="bg-[#FE6387] py-16 sm:py-24">
//         <div className={wrap}>

//           <Reveal className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

//             {/* FINAL CTA TEXT */}

//             <div className="text-white">

//               <p className="text-sm font-bold text-white">
//                 Oakridge Pest Control UK
//               </p>

//               <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-6xl">
//                 A clearer understanding begins
//                 with a conversation.
//               </h2>

//               <p className="mt-6 max-w-xl leading-8 text-white">
//                 Tell us about your property, your
//                 concerns and the pest activity you
//                 have discovered. We can discuss
//                 appropriate next steps.
//               </p>

//               <button
//                 type="button"
//                 onClick={scrollToForm}
//                 className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-[#A82252] transition-colors hover:bg-[#FFF5F2]"
//               >
//                 Make an enquiry
//                 <ArrowRight size={19} />
//               </button>

//             </div>

//             {/* FINAL CONTACT PANEL */}

//             <div className="rounded-[28px] bg-[#A82252] p-7 text-white sm:p-10">

//               <p className="text-sm font-bold text-white">
//                 Speak directly with Oakridge
//               </p>

//               <a
//                 href={phoneHref}
//                 className="mt-5 flex items-center gap-4 text-xl font-bold text-white sm:text-2xl"
//               >
//                 <PhoneCall
//                   size={24}
//                   className="shrink-0"
//                 />

//                 {phoneNumber}
//               </a>

//               <div className="my-7 border-t border-white/30" />

//               <p className="text-sm font-bold text-white">
//                 Send us your enquiry
//               </p>

//               <a
//                 href={`mailto:${businessEmail}`}
//                 className="mt-4 flex items-center gap-3 break-all text-sm font-bold text-white"
//               >
//                 <Mail
//                   size={19}
//                   className="shrink-0"
//                 />

//                 {businessEmail}
//               </a>

//               <div className="mt-8 flex items-center gap-3 border-t border-white/30 pt-6 text-sm font-bold text-white">

//                 <MapPin size={18} />

//                 Greenwich, London

//               </div>

//             </div>

//           </Reveal>
//         </div>
//       </section>

//     </main>
//   );
// }


























// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowDown, ArrowUpRight, ClipboardList, Mail, MapPin, Phone, Plus } from "lucide-react";

// const businessName = "Urban Shield Pest Control Services";
// const phoneNumber = "+44 7417 410339";
// const phoneHref = "tel:+447417410339";
// const businessEmail = "info@urbanshieldpestcontrol.uk";
// const address = "London, United Kingdom";
// const siteUrl = "https://www.urbanshieldpestcontrol.uk/";
// const pageUrl = siteUrl + "contact-us/";
// const title = "Contact Urban Shield Pest Control Services | London";
// const description = "Contact Urban Shield for residential and commercial pest control in London. Call 07417 410339 or send your property postcode and pest enquiry online.";
// const heroImage = "/images/contact-hero.webp";
// const guidanceImage = "/images/about-pest-control.webp";
// const mapQuery = encodeURIComponent(address);
// const BACKEND_URL = "https://oakridge-backend.vercel.app/api/contact";

// const initialForm = {
//   name: "",
//   email: "",
//   phone: "",
//   postcode: "",
//   service: "",
//   message: "",
// };

// const services = [
//   "Rat & Mouse Control",
//   "Bed Bug Treatment",
//   "Cockroach Control",
//   "Ant Control",
//   "Flea Treatment",
//   "Carpet Beetle Treatment",
//   "Carpet Moth Treatment",
//   "Wasp Nest Removal",
//   "Squirrel Control",
//   "Bird & Pigeon Control",
//   "Spider Control",
//   "Commercial Pest Control",
//   "Residential Pest Control",
//   "Pest Proofing & Prevention",
//   "Other Pest Control Enquiry",
// ];

// const metadata = [
//   ["meta", "name", "description", "content", description],
//   ["link", "rel", "canonical", "href", pageUrl],
//   ["meta", "property", "og:type", "content", "website"],
//   ["meta", "property", "og:locale", "content", "en_GB"],
//   ["meta", "property", "og:site_name", "content", businessName],
//   ["meta", "property", "og:title", "content", title],
//   ["meta", "property", "og:description", "content", description],
//   ["meta", "property", "og:url", "content", pageUrl],
//   ["meta", "property", "og:image", "content", new URL(heroImage, siteUrl).href],
//   ["meta", "name", "twitter:card", "content", "summary_large_image"],
//   ["meta", "name", "twitter:title", "content", title],
//   ["meta", "name", "twitter:description", "content", description],
//   ["meta", "name", "twitter:image", "content", new URL(heroImage, siteUrl).href],
// ];

// const structuredData = {
//   "@context": "https://schema.org",
//   "@graph": [
//     {
//       "@type": "Organization",
//       "@id": siteUrl + "#business",
//       name: businessName,
//       url: siteUrl,
//       telephone: "+447417410339",
//       email: businessEmail,
//       areaServed: { "@type": "City", name: "London" },
//     },
//     {
//       "@type": "WebSite",
//       "@id": siteUrl + "#website",
//       url: siteUrl,
//       name: businessName,
//       publisher: { "@id": siteUrl + "#business" },
//       inLanguage: "en-GB",
//     },
//     {
//       "@type": "ContactPage",
//       "@id": pageUrl + "#contact",
//       url: pageUrl,
//       name: title,
//       description,
//       isPartOf: { "@id": siteUrl + "#website" },
//       about: { "@id": siteUrl + "#business" },
//       inLanguage: "en-GB",
//     },
//   ],
// };

// function useContactMetadata() {
//   useEffect(() => {
//     const previousTitle = document.title;
//     document.title = title;

//     const restore = metadata.map(([tag, key, name, attribute, value]) => {
//       const existing = document.head.querySelector(tag + "[" + key + '="' + name + '"]');
//       const element = existing ?? document.createElement(tag);
//       const previousValue = element.getAttribute(attribute);
//       element.setAttribute(key, name);
//       element.setAttribute(attribute, value);
//       if (!existing) document.head.append(element);

//       return () => {
//         if (!existing) element.remove();
//         else if (previousValue === null) element.removeAttribute(attribute);
//         else element.setAttribute(attribute, previousValue);
//       };
//     });

//     const script = document.createElement("script");
//     script.type = "application/ld+json";
//     script.textContent = JSON.stringify(structuredData);
//     document.head.append(script);

//     return () => {
//       document.title = previousTitle;
//       restore.forEach((cleanup) => cleanup());
//       script.remove();
//     };
//   }, []);
// }

// const fields = [
//   { name: "name", label: "Full name", type: "text", autoComplete: "name" },
//   { name: "email", label: "Email address", type: "email", autoComplete: "email" },
//   { name: "phone", label: "Telephone number", type: "tel", autoComplete: "tel" },
//   { name: "postcode", label: "Property postcode", type: "text", autoComplete: "postal-code", placeholder: "e.g. SE10" },
// ];

// const checklist = [
//   {
//     label: "Signs",
//     title: "What have you noticed?",
//     content: "Mention sightings, scratching sounds, droppings or damage. Tell us the first place you noticed activity and any other areas affected. A clear description is enough to start.",
//   },
//   {
//     label: "Property",
//     title: "What sort of building is it?",
//     content: "Say whether it’s a house, flat, shop, office or other premises. Include any shared areas, stockrooms, access requirements or restrictions that could affect a visit.",
//   },
//   {
//     label: "Timing",
//     title: "When did it start?",
//     content: "Tell us how long the activity has been happening, whether it’s recurring and any time of day it’s most noticeable.",
//   },
// ];

// const faqs = [
//   ["How do I contact Urban Shield?", "Call 07417 410339, email info@urbanshieldpestcontrol.uk or use the enquiry form. Include the property postcode so we can check availability."],
//   ["Do I need to identify the pest first?", "If you are unsure which pest you’ve seen, select Other Pest Control Enquiry and describe what you saw or heard and where it happened."],
//   ["Can I contact you about a business or rental property?", "Yes. Landlords, businesses and property managers can enquire. Include the premises type, who can provide access and whether any communal or food-handling areas are affected."],
//   ["Which areas of London do you cover?", "We take enquiries across North, South, East, West and Central London. Share your full postcode to confirm availability at your address."],
//   ["What happens after I send an enquiry?", "We use the details you provided to discuss the issue and what to do next. We may ask for more information about the affected areas or access to the property."],
//   ["Should I prepare the property before a visit?", "Ask what preparation applies to your specific enquiry before moving belongings or applying treatments. Preparation depends on the pest and the proposed work."],
// ];

// const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
// const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b3b05]";
// const primary = "inline-flex min-h-12 items-center justify-center gap-2 bg-[#FD670B] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#ff9c60] motion-reduce:transition-none " + focus;
// const secondary = "inline-flex min-h-12 items-center justify-center gap-2 border border-[#b74707] bg-[#FFF4E7] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#ffe4cc] motion-reduce:transition-none " + focus;
// const inputStyle = "mt-2 min-h-12 w-full rounded-none border border-[#b74707] bg-[#fffaf4] px-3 py-2 text-base " + focus;
// const heading = "text-balance text-4xl font-black leading-[0.96] tracking-[-0.045em] sm:text-5xl xl:text-6xl";

// function Reveal({ children, className, x = 0, delay = 0 }) {
//   const reducedMotion = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={false}
//       whileInView={reducedMotion ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.35, 1] }}
//       viewport={{ once: true, amount: 0.18 }}
//       transition={{ duration: 0.66, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function EnquiryGuide() {
//   const [selected, setSelected] = useState(0);
//   const reducedMotion = useReducedMotion();
//   const item = checklist[selected];

//   return (
//     <section aria-labelledby="guide-title" className="border-y border-[#FD670B]/45 bg-[#fffaf4] py-14 sm:py-20">
//       <div className={wrap + " grid items-start gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"}>
//         <Reveal x={-38}>
//           <h2 id="guide-title" className={heading}>What to include in your enquiry</h2>
//           <div role="group" aria-label="Choose enquiry guidance" className="mt-6 grid grid-cols-3 gap-px border border-[#FD670B] bg-[#FD670B]">
//             {checklist.map(({ label }, index) => (
//               <button key={label} type="button" aria-controls="enquiry-guide-panel" aria-pressed={index === selected} onClick={() => setSelected(index)}
//                 className={"min-h-12 bg-[#fffaf4] px-2 py-3 text-sm font-black hover:bg-[#ffe4cc] aria-pressed:bg-[#FD670B] focus-visible:z-10 sm:text-base " + focus}
//               >
//                 {label}
//               </button>
//             ))}
//           </div>
//           <div id="enquiry-guide-panel" aria-live="polite" className="mt-4 min-h-44 border-l-4 border-[#FD670B] bg-[#FFF4E7] p-5 sm:p-6">
//             <motion.div key={item.label} initial={reducedMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.28 }}>
//               <h3 className="text-2xl font-black tracking-tight">{item.title}</h3>
//               <p className="mt-3 leading-7">{item.content}</p>
//             </motion.div>
//           </div>
//         </Reveal>
//         <Reveal x={38} className="grid place-items-center border-b-4 border-[#FD670B] bg-[#ffe4cc]">
//           <img src={guidanceImage} alt="Pest control professional inspecting a property" loading="lazy" decoding="async" className="block h-auto max-h-[min(65svh,520px)] w-auto max-w-full object-contain" />
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// export default function Contact() {
//   useContactMetadata();
//   const [formData, setFormData] = useState(initialForm);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   /* ============================================
//      EXISTING API CALLING
//   ============================================ */

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     setLoading(true);

//     const toastStyle = {
//       background: "#FFF4E7",
//       color: "#000000",
//       borderRadius: "12px",
//       border: "1px solid #FD670B",
//     };

//     const loaderToast = toast.loading(
//       "Sending your Urban Shield enquiry...",
//       {
//         style: toastStyle,
//       }
//     );

//     try {
//       const res = await axios.post(BACKEND_URL, {
//         ...formData,
//         area: "London",
//         business: businessName,
//         address,
//         phoneNumber,
//         businessEmail,
//       });

//       toast.success(
//         res.data.message ||
//           "Your Urban Shield Pest Control enquiry has been submitted successfully.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: toastStyle,
//         }
//       );

//       setFormData({ ...initialForm });
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again.",
//         {
//           id: loaderToast,
//           duration: 4000,
//           style: toastStyle,
//         }
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="overflow-x-clip bg-[#FFF4E7] text-black">
//       <Toaster position="top-center" containerStyle={{ top: 100, zIndex: 999999 }} />

//       <section aria-labelledby="contact-title" className="border-b border-[#FD670B]/45 bg-[#ffe4cc]">
//         <div className={wrap + " grid items-center gap-7 py-10 sm:py-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12"}>
//           <div>
//             <p className="mb-4 flex items-center gap-2 text-sm font-bold"><MapPin size={17} className="text-[#9b3b05]" aria-hidden="true" /> London, United Kingdom</p>
//             <h1 id="contact-title" className="text-balance text-[clamp(2.7rem,6.5vw,6.1rem)] font-black leading-[0.9] tracking-[-0.055em]">Contact Urban Shield Pest Control</h1>
//             <p className="mt-5 max-w-lg leading-7">Tell us where you’ve noticed pest activity and the property postcode. We’ll discuss the next step for your London home or business.</p>
//             <div className="mt-6 flex flex-wrap gap-3">
//               <a href="#contact-form" className={primary}>Send an enquiry <ArrowDown size={17} aria-hidden="true" /></a>
//               <a href={phoneHref} className={secondary}><Phone size={17} className="text-[#9b3b05]" aria-hidden="true" /> 07417 410339</a>
//             </div>
//           </div>
//           <div className="grid place-items-center border-b-4 border-[#FD670B] bg-[#FFF4E7]">
//             <img src={heroImage} alt="Professional pest control at a London property" fetchPriority="high" className="block h-auto max-h-[min(70svh,560px)] w-auto max-w-full object-contain" />
//           </div>
//         </div>
//       </section>

//       <div className={wrap + " grid gap-px bg-[#FD670B]/60 sm:grid-cols-3"}>
//         <a href={phoneHref} className={"flex min-h-24 flex-col justify-center gap-1 bg-[#FFF4E7] p-4 hover:bg-[#fffaf4] sm:p-6 " + focus}>
//           <span className="flex items-center gap-2 text-sm font-bold"><Phone size={16} className="text-[#9b3b05]" aria-hidden="true" /> Call us</span>
//           <span className="text-lg font-black">07417 410339</span>
//         </a>
//         <a href={"mailto:" + businessEmail} className={"flex min-h-24 min-w-0 flex-col justify-center gap-1 bg-[#FFF4E7] p-4 hover:bg-[#fffaf4] sm:p-6 " + focus}>
//           <span className="flex items-center gap-2 text-sm font-bold"><Mail size={16} className="text-[#9b3b05]" aria-hidden="true" /> Email us</span>
//           <span className="font-black [overflow-wrap:anywhere]">{businessEmail}</span>
//         </a>
//         <a href="#london-map" className={"flex min-h-24 flex-col justify-center gap-1 bg-[#FFF4E7] p-4 hover:bg-[#fffaf4] sm:p-6 " + focus}>
//           <span className="flex items-center gap-2 text-sm font-bold"><MapPin size={16} className="text-[#9b3b05]" aria-hidden="true" /> Service area</span>
//           <span className="text-lg font-black">London, United Kingdom</span>
//         </a>
//       </div>

//       <section id="contact-form" aria-labelledby="form-title" className={wrap + " grid scroll-mt-28 gap-7 py-14 sm:py-20 lg:grid-cols-[0.76fr_1.24fr] lg:items-start lg:gap-14"}>
//         <Reveal x={-36}>
//           <h2 id="form-title" className={heading}>Send a pest control enquiry</h2>
//           <p className="mt-4 max-w-md leading-7">Use the form for residential or commercial pest enquiries. Include the rooms or areas affected and mention anything we need to know about access.</p>
//           <div className="mt-6 flex max-w-md items-start gap-3 border-l-4 border-[#FD670B] bg-[#ffe4cc] p-4">
//             <ClipboardList size={22} className="mt-0.5 shrink-0 text-[#9b3b05]" aria-hidden="true" />
//             <p className="text-sm leading-6">If you’re unsure which pest you’ve seen, choose <strong>Other Pest Control Enquiry</strong> and describe the signs.</p>
//           </div>
//         </Reveal>
//         <Reveal x={36} className="border-t-4 border-[#FD670B] bg-[#ffe4cc] p-5 sm:p-8">
//           <form onSubmit={handleSubmit} aria-busy={loading}>
//             <p className="mb-5 text-sm">All fields are required.</p>
//             <div className="grid gap-5 sm:grid-cols-2">
//               {fields.map((field) => (
//                 <div key={field.name}>
//                   <label htmlFor={"contact-" + field.name} className="text-sm font-bold">{field.label}</label>
//                   <input id={"contact-" + field.name} name={field.name} type={field.type} value={formData[field.name]} onChange={handleChange} autoComplete={field.autoComplete} placeholder={field.placeholder} required className={inputStyle} />
//                 </div>
//               ))}
//               <div className="sm:col-span-2">
//                 <label htmlFor="contact-service" className="text-sm font-bold">Which service do you need?</label>
//                 <select id="contact-service" name="service" value={formData.service} onChange={handleChange} required className={inputStyle}>
//                   <option value="" disabled>Select your pest concern</option>
//                   {services.map((service) => <option key={service} value={service}>{service}</option>)}
//                 </select>
//               </div>
//               <div className="sm:col-span-2">
//                 <label htmlFor="contact-message" className="text-sm font-bold">Tell us what is happening</label>
//                 <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required rows={7} placeholder="Where did you notice the activity, and when did it start?" className={inputStyle + " resize-y leading-7"} />
//               </div>
//             </div>
//             <button type="submit" disabled={loading} className={primary + " mt-6 disabled:cursor-wait disabled:opacity-70"}>
//               {loading ? "Sending your enquiry…" : "Send enquiry"} <ArrowUpRight size={17} aria-hidden="true" />
//             </button>
//           </form>
//         </Reveal>
//       </section>

//       <EnquiryGuide />

//       <section id="london-map" aria-labelledby="map-title" className={wrap + " scroll-mt-28 py-14 sm:py-20"}>
//         <div className="grid items-end gap-5 pb-7 lg:grid-cols-[1fr_0.75fr]">
//           <Reveal x={-36}><h2 id="map-title" className={heading}>Pest control across London</h2></Reveal>
//           <Reveal x={36}>
//             <p className="max-w-xl leading-7">We take enquiries from homes and businesses in Central, North, South, East and West London, including Greenwich, Lewisham, Camden, Ealing and Tower Hamlets. Share your postcode to confirm availability.</p>
//           </Reveal>
//         </div>
//         <Reveal className="border-b-4 border-[#FD670B] bg-[#ffe4cc]">
//           <iframe
//             title="London, United Kingdom service area map"
//             src={"https://www.google.com/maps?q=" + mapQuery + "&output=embed"}
//             loading="lazy"
//             referrerPolicy="strict-origin-when-cross-origin"
//             allowFullScreen
//             className="block h-[360px] w-full border-0 sm:h-[490px]"
//           />
//         </Reveal>
//         <div className="mt-4 flex flex-wrap gap-3">
//           <a href={"https://www.google.com/maps/search/?api=1&query=" + mapQuery} target="_blank" rel="noopener noreferrer" className={secondary}>Open London in Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>
//           <a href="#contact-form" className={primary}>Ask about your postcode</a>
//         </div>
//       </section>

//       <section aria-labelledby="next-title" className="border-y border-[#FD670B]/45 bg-[#ffe4cc] py-12 sm:py-16">
//         <div className={wrap}>
//           <Reveal x={-36}><h2 id="next-title" className={heading}>What happens next?</h2></Reveal>
//           <ol className="mt-7 grid gap-5 border-t border-[#FD670B]/55 pt-5 md:grid-cols-3">
//             {[
//               ["We review your details", "Your postcode and the description help us understand the property and the affected area."],
//               ["We discuss the activity", "We may ask more about what you’ve seen, how often it happens or how we can access the site."],
//               ["We agree the next step", "Depending on the issue, we can discuss a visit, suitable treatment options or further advice."],
//             ].map(([label, text], index) => (
//               <li key={label}>
//                 <Reveal x={index % 2 === 0 ? -24 : 24} delay={index * 0.07}>
//                   <h3 className="text-lg font-black">{label}</h3>
//                   <p className="mt-2 leading-7">{text}</p>
//                 </Reveal>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section aria-labelledby="contact-faq-title" className={wrap + " grid gap-7 py-14 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14"}>
//         <Reveal x={-36}><h2 id="contact-faq-title" className={heading}>Contact FAQs</h2></Reveal>
//         <div className="border-t border-[#FD670B]/45">
//           {faqs.map(([question, answer], index) => (
//             <Reveal key={question} x={36} delay={index * 0.05}>
//               <details className="group border-b border-[#FD670B]/45 open:bg-[#fffaf4]">
//                 <summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-3 py-4 font-bold marker:content-none [&::-webkit-details-marker]:hidden " + focus}>
//                   {question}
//                   <Plus size={19} className="shrink-0 text-[#9b3b05] transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
//                 </summary>
//                 <p className="px-3 pb-5 leading-7">{answer}</p>
//               </details>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       <section aria-labelledby="contact-services-title" className="border-t border-[#FD670B]/45 bg-[#fffaf4] py-10 sm:py-14">
//         <div className={wrap + " flex flex-wrap items-center justify-between gap-5"}>
//           <Reveal x={-30}><h2 id="contact-services-title" className="text-3xl font-black tracking-tight sm:text-4xl">Looking for a specific pest service?</h2></Reveal>
//           <Reveal x={30}><Link to="/services/" className={secondary}>Browse pest control services <ArrowUpRight size={17} aria-hidden="true" /></Link></Reveal>
//         </div>
//       </section>
//     </main>
//   );
// }
























import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, Mail, MapPin, Phone, Search } from "lucide-react";

const businessName = "SwiftFix Pest Control Services";
const phoneNumber = "074 665 48311";
const phoneHref = "tel:+447466548311";
const businessEmail = "info@swiftfixpestcontrol.uk";
const address = "Putney, London, United Kingdom";
const siteUrl = "https://swiftfixpestcontrol.uk/";
const pageUrl = siteUrl + "contact-us/";
const title = "Contact SwiftFix Pest Control | Putney, London";
const description = "Contact SwiftFix Pest Control Services in Putney, London. Call 074 665 48311 or send a residential or commercial pest control enquiry online.";
const heroImage = "/images/swiftfix-contact-hero.webp";
const guidanceImage = "/images/swiftfix-contact-guidance.webp";
const mapQuery = encodeURIComponent(address);
const BACKEND_URL = "https://swiftfix-backend.vercel.app/api/contact";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  postcode: "",
  service: "",
  message: "",
};

const services = [
  "Rat & Mouse Control",
  "Bed Bug Treatment",
  "Cockroach Control",
  "Ant Control",
  "Flea Treatment",
  "Carpet Beetle Treatment",
  "Carpet Moth Treatment",
  "Wasp Nest Removal",
  "Bumble Bee Nest Support",
  "Squirrel Control",
  "Bird & Pigeon Control",
  "Spider Control",
  "Commercial Pest Control",
  "Residential Pest Control",
  "Pest Proofing & Prevention",
  "Other Pest Control Enquiry",
];

const metadata = [
  ["meta", "name", "description", "content", description],
  ["link", "rel", "canonical", "href", pageUrl],
  ["meta", "property", "og:type", "content", "website"],
  ["meta", "property", "og:locale", "content", "en_GB"],
  ["meta", "property", "og:site_name", "content", businessName],
  ["meta", "property", "og:title", "content", title],
  ["meta", "property", "og:description", "content", description],
  ["meta", "property", "og:url", "content", pageUrl],
  ["meta", "property", "og:image", "content", new URL(heroImage, siteUrl).href],
  ["meta", "name", "twitter:card", "content", "summary_large_image"],
  ["meta", "name", "twitter:title", "content", title],
  ["meta", "name", "twitter:description", "content", description],
  ["meta", "name", "twitter:image", "content", new URL(heroImage, siteUrl).href],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteUrl + "#business",
      name: businessName,
      url: siteUrl,
      telephone: "+447466548311",
      email: businessEmail,
      areaServed: { "@type": "Place", name: "Putney, South West London" },
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      url: siteUrl,
      name: businessName,
      publisher: { "@id": siteUrl + "#business" },
      inLanguage: "en-GB",
    },
    {
      "@type": "ContactPage",
      "@id": pageUrl + "#contact",
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": siteUrl + "#website" },
      about: { "@id": siteUrl + "#business" },
      inLanguage: "en-GB",
    },
  ],
};

function useContactMetadata() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const restore = metadata.map(([tag, key, name, attribute, value]) => {
      const existing = document.head.querySelector(tag + "[" + key + '="' + name + '"]');
      const element = existing ?? document.createElement(tag);
      const previousValue = element.getAttribute(attribute);
      element.setAttribute(key, name);
      element.setAttribute(attribute, value);
      if (!existing) document.head.append(element);

      return () => {
        if (!existing) element.remove();
        else if (previousValue === null) element.removeAttribute(attribute);
        else element.setAttribute(attribute, previousValue);
      };
    });

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      ...structuredData,
      "@graph": [
        ...structuredData["@graph"],
        {
          "@type": "FAQPage",
          "@id": pageUrl + "#faqs",
          mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        },
      ],
    });
    document.head.append(script);

    return () => {
      document.title = previousTitle;
      restore.forEach((cleanup) => cleanup());
      script.remove();
    };
  }, []);
}

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Telephone number", type: "tel", autoComplete: "tel" },
  { name: "postcode", label: "Property postcode", type: "text", autoComplete: "postal-code" },
];

const serviceAliases = {
  "Rat & Mice Control": "Rat & Mouse Control",
  "Flea Control": "Flea Treatment",
  "Carpet Beetle Control": "Carpet Beetle Treatment",
  "Bird Control Services": "Bird & Pigeon Control",
  "Hygiene & Property Proofing": "Pest Proofing & Prevention",
};

function requestedService(value) {
  const service = serviceAliases[value] || value;
  return services.includes(service) ? service : "";
}

const guidance = [
  { label: "Describe the signs", text: "Tell us what you saw or heard, where it happened and whether the activity has appeared more than once." },
  { label: "Explain the property", text: "Mention whether the property is a home, rental or business, including affected rooms and any shared spaces." },
  { label: "Discuss access", text: "Let us know who can provide access and whether any time restrictions, business opening hours or household needs apply." },
];

const faqs = [
  ["How can I book pest control in Putney?", "Call 074 665 48311 or complete the enquiry form. Include your property postcode and the service you need so we can discuss availability and appropriate next steps."],
  ["Can I enquire without identifying the pest?", "Yes. Choose Other Pest Control Enquiry and describe the signs, where they appeared and when they started."],
  ["Can businesses and landlords arrange a visit?", "Yes. We welcome enquiries from landlords, tenants, property managers and businesses. Include details about access to affected areas."],
  ["What information should I provide?", "Give your name, contact details, property postcode and a description of the pest activity. Tell us which areas are affected."],
  ["Do you cover my location?", "SwiftFix welcomes enquiries from Putney and nearby South West London. Share your postcode to confirm whether we can help at your address."],
];

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
const heading = "text-balance text-4xl font-black leading-[0.97] tracking-[-0.045em] sm:text-5xl xl:text-6xl";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#41577D]";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#C5E73C] px-5 py-3 text-sm font-extrabold text-[#07385C] hover:bg-[#d8ef7b] " + focus;
const input = "mt-2 min-h-12 w-full rounded-md border border-[#41577D]/60 bg-white px-3 py-2 text-base focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#41577D]";

function Reveal({ children, className, x = 0, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial={false} whileInView={reduced ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.35, 1] }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.66, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function EnquiryGuide() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="guide-title" className="bg-[#41577D] py-14 text-white sm:py-20">
      <div className={wrap + " grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14"}>
        <Reveal x={-32}><img src={guidanceImage} alt="SwiftFix technician inspecting a property before treatment" loading="lazy" className="block h-auto w-full rounded-lg object-contain" /></Reveal>
        <Reveal x={32}>
          <h2 id="guide-title" className={heading}>Help us understand your property</h2>
          <p className="mt-4 leading-7 text-white/90">A few important details make the first conversation easier. Choose a topic for guidance.</p>
          <div role="group" aria-label="Enquiry guidance" className="mt-5 flex flex-wrap gap-2">
            {guidance.map((item,index)=><button type="button" key={item.label} aria-pressed={active===index} aria-controls="guidance-panel" onClick={()=>setActive(index)} className={"min-h-11 rounded-md border border-white/40 px-3 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " + (active===index ? "bg-[#C5E73C] text-[#07385C]" : "hover:bg-white/10")}>{item.label}</button>)}
          </div>
          <div id="guidance-panel" aria-live="polite" className="mt-4 min-h-32 rounded-lg bg-[#07385C] p-5">
            <motion.div key={active} initial={reduced ? false : {opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:0.25}}><h3 className="text-xl font-black text-[#C5E73C]">{guidance[active].label}</h3><p className="mt-2 leading-7">{guidance[active].text}</p></motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Contact() {
  useContactMetadata();
  const location = useLocation();
  const [formData, setFormData] = useState(() => ({ ...initialForm, service: requestedService(location.state?.service) }));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const service = requestedService(location.state?.service);
    if (!service) return;
    setFormData(previous => ({ ...previous, service }));
  }, [location.key, location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ============================================
     EXISTING API CALLING
  ============================================ */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    const toastStyle = {
      background: "#FFFFFF",
      color: "#07385C",
      borderRadius: "12px",
      border: "1px solid #C5E73C",
    };

    const loaderToast = toast.loading(
      "Sending your SwiftFix enquiry...",
      {
        style: toastStyle,
      }
    );

    try {
      const res = await axios.post(BACKEND_URL, {
        ...formData,
        area: "Putney, London",
        business: businessName,
        address,
        phoneNumber,
        businessEmail,
      });

      toast.success(
        res.data.message ||
          "Your SwiftFix Pest Control enquiry has been submitted successfully.",
        {
          id: loaderToast,
          duration: 4000,
          style: toastStyle,
        }
      );

      setFormData({ ...initialForm });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
        {
          id: loaderToast,
          duration: 4000,
          style: toastStyle,
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="overflow-x-clip bg-white text-[#07385C]">
      <Toaster position="top-center" containerStyle={{ top: 100, zIndex: 999999 }} />
      <section aria-labelledby="contact-title" className="bg-[#07385C] text-white">
        <div className={wrap + " grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12"}>
          <div>
            <p className="mb-5 flex items-center gap-2 font-bold text-[#C5E73C]"><MapPin size={17} aria-hidden="true" /> Putney, London</p>
            <h1 id="contact-title" className="text-balance text-[clamp(3rem,6.7vw,7.2rem)] font-black leading-[0.89] tracking-[-0.06em]">Contact SwiftFix.<br /><span className="text-[#C5E73C]">Let's get it sorted.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/90">Speak to our Putney pest control team about your home or business. Share the signs you’ve noticed and we’ll discuss availability and the next step.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#contact-form" className={primary}>Send an enquiry <ArrowDown size={17} aria-hidden="true" /></a><a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/50 px-5 py-3 text-sm font-bold hover:bg-[#41577D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><Phone size={17} aria-hidden="true" />{phoneNumber}</a></div>
          </div>
          <div className="relative isolate pb-4 pr-4 sm:pb-6 sm:pr-6">
            <div aria-hidden="true" className="absolute bottom-0 right-0 -z-10 h-[75%] w-[75%] rounded-lg bg-[#C5E73C]" />
            <img src={heroImage} alt="SwiftFix pest control professional ready to discuss a Putney enquiry" fetchPriority="high" className="block w-full rounded-lg object-contain" />
          </div>
        </div>
      </section>

      <div className="bg-[#C5E73C]">
        <div className={wrap + " grid divide-y divide-[#07385C]/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0"}>
          <a href={phoneHref} className="flex items-center gap-3 py-5 sm:px-5"><Phone size={24} aria-hidden="true" /><span><strong className="block">Call SwiftFix</strong><span className="text-sm">{phoneNumber}</span></span></a>
          <a href={"mailto:" + businessEmail} className="flex min-w-0 items-center gap-3 py-5 sm:px-5"><Mail size={24} className="shrink-0" aria-hidden="true" /><span className="min-w-0"><strong className="block">Email enquiries</strong><span className="text-sm [overflow-wrap:anywhere]">{businessEmail}</span></span></a>
          <a href="#london-map" className="flex items-center gap-3 py-5 sm:px-5"><MapPin size={24} aria-hidden="true" /><span><strong className="block">Our service area</strong><span className="text-sm">Putney, London</span></span></a>
        </div>
      </div>

      <section id="contact-form" aria-labelledby="form-title" className={wrap + " grid scroll-mt-28 items-start gap-8 py-16 sm:py-24 lg:grid-cols-[0.68fr_1.32fr] lg:gap-14"}>
        <Reveal x={-36}>
          <h2 id="form-title" className={heading}>Tell us what needs attention</h2>
          <p className="mt-4 max-w-md leading-7 text-[#41577D]">Use the enquiry form to specify the service and describe the problem. Include any access requirements or affected areas.</p>
          <div className="mt-6 rounded-lg border-l-4 border-[#C5E73C] bg-[#B8BCC4]/20 p-5">
            <ClipboardList size={26} aria-hidden="true" /><h3 className="mt-3 font-black">Before you send</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6">{["Have your property postcode to hand.","Mention where the pest activity appears.","Select Other Pest Control Enquiry if you’re unsure."].map(item=><li key={item} className="flex items-start gap-2"><Check size={17} className="mt-0.5 shrink-0" aria-hidden="true" />{item}</li>)}</ul>
          </div>
        </Reveal>

        <Reveal x={36} className="overflow-hidden rounded-xl border border-[#B8BCC4] bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#07385C] px-5 py-4 text-white sm:px-8"><h3 className="text-xl font-black">Pest control enquiry</h3><span className="text-sm text-[#C5E73C]">All fields required</span></div>
          <form onSubmit={handleSubmit} aria-busy={loading} className="p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map(field=><div key={field.name}><label htmlFor={"contact-"+field.name} className="text-sm font-bold">{field.label}</label><input id={"contact-"+field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} value={formData[field.name]} onChange={handleChange} required className={input} /></div>)}
              <div className="sm:col-span-2"><label htmlFor="contact-service" className="text-sm font-bold">Which service do you need?</label><select id="contact-service" name="service" value={formData.service} onChange={handleChange} required className={input}><option value="" disabled>Choose a pest control service</option>{services.map(item=><option value={item} key={item}>{item}</option>)}</select></div>
              <div className="sm:col-span-2"><label htmlFor="contact-message" className="text-sm font-bold">Describe your pest concern</label><textarea id="contact-message" name="message" rows={7} value={formData.message} onChange={handleChange} placeholder="Where did the activity appear, and when did you first notice it?" required className={input + " resize-y leading-7"} /></div>
            </div>
            <button type="submit" disabled={loading} className={primary + " mt-6 w-full disabled:cursor-wait disabled:opacity-70"}>{loading ? "Sending your enquiry…" : "Send enquiry to SwiftFix"} <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
        </Reveal>
      </section>

      <EnquiryGuide />

      <section id="london-map" aria-labelledby="map-title" className={wrap + " scroll-mt-28 py-16 sm:py-24"}>
        <Reveal x={-36} className="grid items-end gap-4 lg:grid-cols-[1fr_0.7fr]">
          <h2 id="map-title" className={heading}>Pest control in Putney, London</h2><p className="max-w-lg leading-7 text-[#41577D]">We welcome enquiries from local homes, rented properties and businesses. Share your postcode to confirm availability.</p>
        </Reveal>
        <Reveal x={36} className="mt-7 grid overflow-hidden rounded-xl border border-[#B8BCC4] lg:grid-cols-[0.35fr_0.65fr]">
          <div className="flex flex-col justify-center bg-[#07385C] p-6 text-white sm:p-9">
            <MapPin size={30} className="text-[#C5E73C]" aria-hidden="true" /><h3 className="mt-4 text-3xl font-black">Putney & nearby areas</h3><p className="mt-3 leading-7 text-white/85">Putney High Street, Upper Richmond Road and riverside properties. Contact us about neighbouring South West London locations.</p>
            <a href={"https://www.google.com/maps/search/?api=1&query="+mapQuery} target="_blank" rel="noopener noreferrer" className={primary+" mt-5 self-start"}>Open Google Maps <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <iframe title="Putney, London service area map" src={"https://www.google.com/maps?q="+mapQuery+"&output=embed"} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen className="block h-[340px] w-full border-0 sm:h-[470px]" />
        </Reveal>
      </section>

      <section aria-labelledby="next-title" className="bg-[#B8BCC4]/25 py-14 sm:py-20">
        <div className={wrap}>
          <Reveal x={-32}><h2 id="next-title" className={heading}>Your next step, made clear</h2></Reveal>
          <ol className="mt-7 grid gap-5 sm:grid-cols-3">
            {[[Mail,"Send your details","Include your contact details and pest concern."],[Search,"Discuss the property","We can ask about the activity, access and availability."],[Check,"Agree what comes next","Discuss appropriate inspection, treatment or practical advice."]].map(([Icon,label,copy],index)=><li key={label}><Reveal x={index%2?24:-24} delay={index*0.06} className="border-t-4 border-[#C5E73C] bg-white p-5"><Icon size={25} aria-hidden="true" /><h3 className="mt-3 text-xl font-black">{label}</h3><p className="mt-2 leading-7 text-[#41577D]">{copy}</p></Reveal></li>)}
          </ol>
        </div>
      </section>

      <section id="faqs" aria-labelledby="faq-title" className={wrap + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"}>
        <Reveal x={-36}><h2 id="faq-title" className={heading}>Questions about getting in touch</h2><Link to="/services/" className="mt-5 inline-flex items-center gap-2 font-bold underline decoration-[#C5E73C] decoration-2 underline-offset-4">Explore our pest services <ArrowUpRight size={17} aria-hidden="true" /></Link></Reveal>
        <div className="divide-y divide-[#41577D]/25 border-y border-[#41577D]/25">{faqs.map(([question,answer],index)=><Reveal key={question} x={36} delay={index*0.05}><details className="group"><summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-4 font-black [&::-webkit-details-marker]:hidden "+focus}>{question}<ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary><p className="pb-5 leading-7 text-[#41577D]">{answer}</p></details></Reveal>)}</div>
      </section>
    </main>
  );
}