// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   ShieldAlert,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Grid3X3,
// } from "lucide-react";
// import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const categories = ["All", "Insects", "Rodents & Wildlife", "Birds & Prevention"];

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ants Control",
//       image: "/images/ants.webp",
//       icon: Bug,
//       details:
//         "Targeted ant control for kitchens, worktops, floor edges and entry points. We inspect the activity, treat the source and help reduce the chance of ants returning.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bugs Control",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       details:
//         "Professional bed bug treatment for mattresses, bed frames, furniture and affected rooms. Our approach focuses on inspection, treatment and practical aftercare advice.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Control Treatment",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       details:
//         "Specialist treatment for carpet moths affecting carpets, rugs, wardrobes and soft furnishings. We help protect fabrics and reduce ongoing moth activity.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Treatment",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       details:
//         "Effective carpet beetle treatment for affected rooms, storage areas and fabric zones. We identify hotspots and apply targeted control methods.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Service",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       details:
//         "Cockroach control for homes, kitchens, restaurants and commercial spaces. We inspect harbourage areas and use targeted treatment to reduce infestation risks.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rats & Mice Control",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       details:
//         "Rodent control for rats and mice in homes, lofts, kitchens and business premises. We focus on inspection, safe treatment and entry-point prevention advice.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control",
//       image: "/images/flea.webp",
//       icon: Bug,
//       details:
//         "Flea treatment for affected rooms, carpets and high-traffic areas. We target the infestation cycle and provide clear guidance after treatment.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasps Nest Control",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       details:
//         "Fast wasp nest control for gardens, rooflines, sheds and property exteriors. Our team handles active nests with suitable protective methods.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Control",
//       image: "/images/bee.webp",
//       icon: Bug,
//       details:
//         "Careful bumble bee support where nests cause access or safety concerns. We always aim for responsible handling and suitable advice.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       details:
//         "Squirrel control for lofts, roof spaces and property voids. We help identify access points and provide practical treatment and proofing advice.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Proofing Services",
//       image: "/images/hygene.webp",
//       icon: Home,
//       details:
//         "Hygiene cleaning and proofing support for pest-affected areas. We help reduce contamination risks and support long-term property protection.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Birds Control Services",
//       image: "/images/birds.webp",
//       icon: Bird,
//       details:
//         "Bird control and prevention services for roofs, ledges, commercial buildings and exposed areas using practical proofing solutions.",
//     },
//   ];

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";
//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const element = document.querySelector(
//             `[data-title="${location.state.scrollToService}"]`
//           );

//           if (element) {
//             element.scrollIntoView({ behavior: "smooth", block: "center" });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter((service) => service.cat === selectedCategory);

//   return (
//     <main className="bg-[#F7F3EF] min-h-screen font-sans overflow-x-hidden">
//       <ServicesHeroSection />

//       <section className="sticky top-24 z-40 bg-white/90 backdrop-blur-md border-y border-[#111111]/10">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
//           <div className="flex items-center gap-2 text-[#111111] text-xs font-black uppercase tracking-[0.22em]">
//             <Grid3X3 className="w-4 h-4 text-[#F36F21]" />
//             Filter Services
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {categories.map((cat) => {
//               const active = selectedCategory === cat;

//               return (
//                 <button
//                   key={cat}
//                   onClick={() => setSelectedCategory(cat)}
//                   className={`px-5 py-3 text-xs font-black uppercase tracking-[0.18em] transition-colors ${
//                     active
//                       ? "bg-[#F36F21] text-white"
//                       : "bg-[#F7F3EF] text-[#111111] hover:bg-[#111111] hover:text-white"
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       <section className="py-20 md:py-28">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 space-y-20">
//           {filteredServices.map((service, index) => {
//             const Icon = service.icon;
//             const reverse = index % 2 !== 0;

//             return (
//               <article
//                 key={service.id}
//                 data-title={service.title}
//                 onClick={() => navigate("/contact-us")}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     navigate("/contact-us");
//                   }
//                 }}
//                 className={`group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center cursor-pointer border-t border-[#111111]/15 pt-12 animate-[fadeUp_0.7s_ease-out_both] ${
//                   reverse ? "lg:[&>*:first-child]:order-2" : ""
//                 }`}
//                 style={{ animationDelay: `${index * 0.04}s` }}
//               >
//                 <div className="lg:col-span-6">
//                   <div
//                     className={`relative overflow-hidden shadow-2xl ${
//                       reverse
//                         ? "rounded-tl-[180px] md:rounded-tl-[260px]"
//                         : "rounded-tr-[180px] md:rounded-tr-[260px]"
//                     }`}
//                   >
//                     <img
//                       src={service.image}
//                       alt={`PrimeShield Services Limited ${service.title} in London`}
//                       className="w-full h-[360px] md:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
//                       loading="lazy"
//                       decoding="async"
//                       onError={(e) => {
//                         e.currentTarget.style.display = "none";
//                       }}
//                     />

//                     <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent" />

//                     {/* Bottom layout elements without the top-left orange tag */}
//                     <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
//                       <span className="bg-white text-[#111111] px-4 py-3 text-xs font-black uppercase tracking-[0.18em]">
//                         {service.cat}
//                       </span>

//                       <span className="w-12 h-12 bg-[#F36F21] text-white flex items-center justify-center group-hover:bg-[#D95A13] transition-colors">
//                         <ArrowRight size={20} />
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="lg:col-span-6">
//                   <div className="max-w-xl">
//                     <div className="flex items-center gap-4 mb-7">
//                       <div className="w-14 h-14 bg-[#111111] text-white flex items-center justify-center group-hover:bg-[#F36F21] transition-colors">
//                         <Icon size={24} strokeWidth={2.2} />
//                       </div>

//                       <span className="text-[#F36F21] text-sm font-black tracking-[0.3em]">
//                         {service.id}
//                       </span>
//                     </div>

//                     <h2 className="text-[#111111] text-3xl sm:text-4xl lg:text-[48px] font-black leading-[1.12] tracking-tight group-hover:text-[#F36F21] transition-colors">
//                       {service.title}
//                     </h2>

//                     <div className="w-20 h-[3px] bg-[#F36F21] my-7" />

//                     <p className="text-[#5F5F5F] text-base md:text-lg leading-relaxed">
//                       {service.details}
//                     </p>

//                     <div className="mt-9 inline-flex items-center gap-3 bg-[#F36F21] text-white px-8 py-4 text-xs font-black uppercase tracking-[0.22em] group-hover:bg-[#D95A13] transition-colors">
//                       Contact Us
//                       <ArrowRight size={17} />
//                     </div>
//                   </div>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </section>

//       <style>{`
//         @keyframes fadeUp {
//           from {
//             opacity: 0;
//             transform: translateY(24px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>

//       <AboutCallbackSection />
//     </main>
//   );
// };

// export default Services;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   ShieldAlert,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Grid3X3,
// } from "lucide-react";
// import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const address = "40 Harrington Rd, South Kensington, London SW7 3ND";

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ants Control Kensington",
//       image: "/images/ants.webp",
//       icon: Bug,
//       details:
//         "Ant control in Kensington for kitchens, worktops, skirting boards and entry points. PrimeShield Kensington inspects the ant activity, targets the source and provides prevention advice for properties around Kensington and South Kensington.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bugs Control Kensington",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       details:
//         "Bed bug treatment in Kensington for mattresses, bed frames, furniture and affected rooms. Our team provides careful inspections, targeted treatment and clear aftercare guidance for homes, flats and rental properties.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Control Treatment Kensington",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       details:
//         "Carpet moth treatment in Kensington for carpets, rugs, wardrobes and soft furnishings. PrimeShield Kensington helps identify moth activity, protect fabric areas and reduce the risk of repeat infestation.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Treatment Kensington",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       details:
//         "Carpet beetle treatment in Kensington for affected rooms, storage spaces, fabric zones and hidden harbourage areas. We inspect hotspots and apply suitable control methods for long-term property protection.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Service Kensington",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       details:
//         "Cockroach control in Kensington for homes, kitchens, restaurants and commercial premises. Our inspection focuses on harbourage points, food-risk areas and targeted treatment to reduce infestation pressure.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rats & Mice Control Kensington",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       details:
//         "Rats and mice control in Kensington for homes, lofts, kitchens, basements and business premises. PrimeShield Kensington provides inspection, safe treatment and entry-point advice from our local base at 40 Harrington Rd, South Kensington, London SW7 3ND.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control Kensington",
//       image: "/images/flea.webp",
//       icon: Bug,
//       details:
//         "Flea treatment in Kensington for carpets, bedrooms, living spaces and high-traffic areas. Our service targets the flea cycle and includes practical guidance to help reduce activity after treatment.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasps Nest Control Kensington",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       details:
//         "Wasp nest control in Kensington for gardens, rooflines, sheds, loft spaces and property exteriors. PrimeShield Kensington handles active nests with suitable protective methods and controlled treatment.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Control Kensington",
//       image: "/images/bee.webp",
//       icon: Bug,
//       details:
//         "Bumble bee support in Kensington where nests create access, safety or property concerns. We focus on responsible advice, careful assessment and suitable handling for homes and commercial sites.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control Kensington",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       details:
//         "Squirrel control in Kensington for lofts, roof voids and property entry points. Our team helps identify access routes and provides practical treatment and proofing advice for affected buildings.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Proofing Services Kensington",
//       image: "/images/hygene.webp",
//       icon: Home,
//       details:
//         "Hygiene and proofing services in Kensington for pest-affected areas, contamination risks and vulnerable entry points. PrimeShield Kensington supports cleaner, safer and better protected properties.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Birds Control Services Kensington",
//       image: "/images/birds.webp",
//       icon: Bird,
//       details:
//         "Bird control services in Kensington for roofs, ledges, commercial buildings and exposed property areas. We provide practical proofing solutions designed to reduce nesting, fouling and repeat bird activity.",
//     },
//   ];

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";
//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const element = document.querySelector(
//             `[data-title="${location.state.scrollToService} Kensington"], [data-title="${location.state.scrollToService}"]`
//           );

//           if (element) {
//             element.scrollIntoView({ behavior: "smooth", block: "center" });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter((service) => service.cat === selectedCategory);

//   return (
//     <main className="bg-[#F7F3EF] min-h-screen font-sans overflow-x-hidden">
//       <ServicesHeroSection />

//       <section className="sticky top-24 z-40 bg-white/90 backdrop-blur-md border-y border-[#111111]/10">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
//           <div className="flex items-center gap-2 text-[#111111] text-xs font-black uppercase tracking-[0.22em]">
//             <Grid3X3 className="w-4 h-4 text-[#F36F21]" />
//             Filter Kensington Services
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {categories.map((cat) => {
//               const active = selectedCategory === cat;

//               return (
//                 <button
//                   key={cat}
//                   onClick={() => setSelectedCategory(cat)}
//                   className={`px-5 py-3 text-xs font-black uppercase tracking-[0.18em] transition-colors ${
//                     active
//                       ? "bg-[#F36F21] text-white"
//                       : "bg-[#F7F3EF] text-[#111111] hover:bg-[#111111] hover:text-white"
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       <section className="py-20 md:py-28">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 space-y-20">
//           {filteredServices.map((service, index) => {
//             const Icon = service.icon;
//             const reverse = index % 2 !== 0;

//             return (
//               <article
//                 key={service.id}
//                 data-title={service.title}
//                 onClick={() => navigate("/contact-us")}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     navigate("/contact-us");
//                   }
//                 }}
//                 className={`group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center cursor-pointer border-t border-[#111111]/15 pt-12 animate-[fadeUp_0.7s_ease-out_both] ${
//                   reverse ? "lg:[&>*:first-child]:order-2" : ""
//                 }`}
//                 style={{ animationDelay: `${index * 0.04}s` }}
//               >
//                 <div className="lg:col-span-6">
//                   <div
//                     className={`relative overflow-hidden shadow-2xl ${
//                       reverse
//                         ? "rounded-tl-[180px] md:rounded-tl-[260px]"
//                         : "rounded-tr-[180px] md:rounded-tr-[260px]"
//                     }`}
//                   >
//                     <img
//                       src={service.image}
//                       alt={`PrimeShield Kensington ${service.title} near South Kensington`}
//                       className="w-full h-[360px] md:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-500"
//                       loading="lazy"
//                       decoding="async"
//                       onError={(e) => {
//                         e.currentTarget.style.display = "none";
//                       }}
//                     />

//                     <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent" />

//                     <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
//                       <span className="bg-white text-[#111111] px-4 py-3 text-xs font-black uppercase tracking-[0.18em]">
//                         {service.cat}
//                       </span>

//                       <span className="w-12 h-12 bg-[#F36F21] text-white flex items-center justify-center group-hover:bg-[#D95A13] transition-colors">
//                         <ArrowRight size={20} />
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="lg:col-span-6">
//                   <div className="max-w-xl">
//                     <div className="flex items-center gap-4 mb-7">
//                       <div className="w-14 h-14 bg-[#111111] text-white flex items-center justify-center group-hover:bg-[#F36F21] transition-colors">
//                         <Icon size={24} strokeWidth={2.2} />
//                       </div>

//                       <span className="text-[#F36F21] text-sm font-black tracking-[0.3em]">
//                         {service.id}
//                       </span>
//                     </div>

//                     <h2 className="text-[#111111] text-3xl sm:text-4xl lg:text-[48px] font-black leading-[1.12] tracking-tight group-hover:text-[#F36F21] transition-colors">
//                       {service.title}
//                     </h2>

//                     <div className="w-20 h-[3px] bg-[#F36F21] my-7" />

//                     <p className="text-[#5F5F5F] text-base md:text-lg leading-relaxed">
//                       {service.details}
//                     </p>

//                     <p className="mt-5 text-[#5F5F5F] text-sm leading-relaxed">
//                       Serving Kensington and South Kensington from {address}.
//                     </p>

//                     <div className="mt-9 inline-flex items-center gap-3 bg-[#F36F21] text-white px-8 py-4 text-xs font-black uppercase tracking-[0.22em] group-hover:bg-[#D95A13] transition-colors">
//                       Contact Kensington Team
//                       <ArrowRight size={17} />
//                     </div>
//                   </div>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </section>

//       <style>{`
//         @keyframes fadeUp {
//           from {
//             opacity: 0;
//             transform: translateY(24px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>

//       <AboutCallbackSection />
//     </main>
//   );
// };

// export default Services;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate, Link } from "react-router-dom";
// import {
//   ShieldAlert,
//   ArrowUpRight,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Grid3X3,
//   Phone,
//   CheckCircle2,
// } from "lucide-react";
// import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const address = "65 Powster Rd, Bromley BR1 5HE";
//   const phone = "07356 271145";

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ant Control Bromley",
//       image: "/images/ants.webp",
//       icon: Bug,
//       short:
//         "Targeted control for persistent ant activity around kitchens, entry points and living spaces.",
//       details:
//         "PrimeShield Services Bromley assesses visible activity and likely access routes before applying suitable control measures for residential and commercial properties.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bug Treatment Bromley",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       short:
//         "Focused treatment for bedrooms, furniture and areas affected by bed bug activity.",
//       details:
//         "Our service combines careful inspection, targeted treatment and practical aftercare guidance to help manage bed bug activity throughout the property.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Treatment Bromley",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       short:
//         "Protection for carpets, rugs, wardrobes and other vulnerable fabric areas.",
//       details:
//         "We investigate signs of carpet moth activity and provide suitable treatment and prevention advice for affected areas.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Control Bromley",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       short:
//         "Control for beetle activity around carpets, furnishings, storage and fabric materials.",
//       details:
//         "PrimeShield Services Bromley identifies likely harbourage areas and recommends an appropriate control approach based on the property.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Bromley",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       short:
//         "Professional cockroach control for kitchens, homes, restaurants and commercial premises.",
//       details:
//         "We assess harbourage areas, food-risk zones and signs of activity before carrying out targeted treatment and providing practical prevention advice.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rat & Mice Control Bromley",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       short:
//         "Rodent control for kitchens, lofts, garages, wall voids and business premises.",
//       details:
//         "Our approach looks at evidence of activity, possible entry routes and conditions around the property before suitable control measures are recommended.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control Bromley",
//       image: "/images/flea.webp",
//       icon: Bug,
//       short:
//         "Treatment support for flea activity affecting carpets, bedrooms and living areas.",
//       details:
//         "We focus treatment on affected areas and provide practical guidance around the flea life cycle and activity following treatment.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasp Nest Removal Bromley",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       short:
//         "Professional response to active wasp nests around homes, gardens and buildings.",
//       details:
//         "PrimeShield Services Bromley assesses the nest location and applies an appropriate treatment approach for active wasp activity.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Nest Support Bromley",
//       image: "/images/bee.webp",
//       icon: Bug,
//       short:
//         "Practical assessment and advice when bumble bee nests create property concerns.",
//       details:
//         "We consider the nest location, access and circumstances before recommending the most appropriate course of action.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control Bromley",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       short:
//         "Support for squirrel activity affecting lofts, roof spaces and property structures.",
//       details:
//         "Our service investigates signs of squirrel activity and possible access routes before suitable control and proofing options are considered.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Property Proofing Bromley",
//       image: "/images/hygene.webp",
//       icon: Home,
//       short:
//         "Practical property protection against vulnerable pest access and hygiene concerns.",
//       details:
//         "We help identify areas that may allow pests to enter or return while addressing relevant hygiene and property protection concerns.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Bird Control Services Bromley",
//       image: "/images/birds.webp",
//       icon: Bird,
//       short:
//         "Bird control and proofing for roofs, ledges, commercial buildings and exposed areas.",
//       details:
//         "PrimeShield Services Bromley provides practical options designed to reduce unwanted nesting, fouling and repeated bird activity.",
//     },
//   ];

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";
//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const serviceName = location.state.scrollToService;

//           const element = document.querySelector(
//             `[data-title="${serviceName} Bromley"], [data-title="${serviceName}"]`
//           );

//           if (element) {
//             element.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.cat === selectedCategory
//         );

//   const featuredService = filteredServices[0];
//   const remainingServices = filteredServices.slice(1);

//   return (
//     <main className="bg-[#F7F3EF] min-h-screen font-sans overflow-x-hidden">
//       <ServicesHeroSection />

//       {/* Intro */}
//       <section className="py-20 md:py-28">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">

//           <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-20 items-end">

//             <div>
//               <span className="inline-flex items-center gap-3 text-[#F47B2B] text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">
//                 <span className="w-8 h-[2px] bg-[#F47B2B]" />
//                 Our Service Range
//               </span>

//               <h2 className="mt-6 text-[#292929] text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-black uppercase leading-[0.94] tracking-[-0.04em] max-w-4xl">
//                 One property.
//                 <span className="block text-[#F47B2B]">
//                   Many ways
//                 </span>
//                 pests can enter.
//               </h2>
//             </div>

//             <div className="lg:border-l border-[#292929]/15 lg:pl-10">
//               <p className="text-[#292929]/65 text-base md:text-lg leading-7">
//                 From insects appearing indoors to rodents entering hidden
//                 spaces, every pest problem has different circumstances.
//                 PrimeShield Services Bromley provides a range of focused
//                 services for homes, landlords and businesses across Bromley.
//               </p>

//               <div className="flex items-center gap-3 mt-7">
//                 <CheckCircle2
//                   size={18}
//                   className="text-[#F47B2B]"
//                 />

//                 <span className="text-[#292929] text-xs font-black uppercase tracking-[0.16em]">
//                   Residential & Commercial
//                 </span>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Filter Bar */}
//       <section className="bg-[#292929]">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-5">

//           <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">

//             <div className="flex items-center gap-4">
//               <div className="w-10 h-10 bg-[#F47B2B] text-white flex items-center justify-center">
//                 <Grid3X3 size={17} />
//               </div>

//               <div>
//                 <span className="block text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                   Browse Services
//                 </span>

//                 <span className="text-white/45 text-[10px] uppercase tracking-[0.15em]">
//                   Choose a category
//                 </span>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               {categories.map((cat) => {
//                 const active = selectedCategory === cat;

//                 return (
//                   <button
//                     key={cat}
//                     onClick={() => setSelectedCategory(cat)}
//                     className={`px-4 sm:px-5 py-3 text-[10px] sm:text-xs font-black uppercase tracking-[0.14em] transition-all ${
//                       active
//                         ? "bg-[#F47B2B] text-white"
//                         : "bg-white/10 text-white/65 hover:bg-white hover:text-[#292929]"
//                     }`}
//                   >
//                     {cat}
//                   </button>
//                 );
//               })}
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Service Directory */}
//       <section className="py-20 md:py-28">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">

//           {featuredService && (
//             <article
//               data-title={featuredService.title}
//               onClick={() => navigate("/contact-us")}
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") {
//                   navigate("/contact-us");
//                 }
//               }}
//               className="group relative grid lg:grid-cols-12 min-h-[560px] mb-16 cursor-pointer"
//             >
//               {/* Featured Image */}
//               <div className="lg:col-span-7 relative overflow-hidden min-h-[400px]">

//                 <img
//                   src={featuredService.image}
//                   alt={`PrimeShield Services Bromley ${featuredService.title}`}
//                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                   loading="lazy"
//                   decoding="async"
//                   onError={(e) => {
//                     e.currentTarget.style.display = "none";
//                   }}
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/80 via-transparent to-transparent" />

//                 <div className="absolute top-6 left-6">
//                   <span className="bg-[#F47B2B] text-white px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em]">
//                     Featured Service
//                   </span>
//                 </div>

//                 <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
//                   <span className="text-white text-6xl sm:text-8xl font-black leading-none">
//                     {featuredService.id}
//                   </span>

//                   <div className="w-14 h-14 bg-white text-[#292929] flex items-center justify-center group-hover:bg-[#F47B2B] group-hover:text-white transition-colors">
//                     <ArrowUpRight size={23} />
//                   </div>
//                 </div>
//               </div>

//               {/* Featured Content */}
//               <div className="lg:col-span-5 bg-white flex flex-col justify-center p-8 sm:p-10 lg:p-12">

//                 <div className="flex items-center gap-3 mb-7">
//                   <div className="w-11 h-11 bg-[#292929] text-white flex items-center justify-center">
//                     <featuredService.icon size={19} />
//                   </div>

//                   <span className="text-[#F47B2B] text-[10px] font-black uppercase tracking-[0.2em]">
//                     {featuredService.cat}
//                   </span>
//                 </div>

//                 <h3 className="text-[#292929] text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-[1] tracking-tight group-hover:text-[#F47B2B] transition-colors">
//                   {featuredService.title}
//                 </h3>

//                 <div className="w-16 h-[3px] bg-[#F47B2B] mt-7 mb-6" />

//                 <p className="text-[#292929]/65 text-base leading-7">
//                   {featuredService.short}
//                 </p>

//                 <p className="text-[#292929]/50 text-sm leading-6 mt-4">
//                   {featuredService.details}
//                 </p>

//                 <div className="mt-8 pt-6 border-t border-[#292929]/10 flex items-center justify-between">

//                   <span className="text-[#292929] text-[10px] font-black uppercase tracking-[0.17em]">
//                     Bromley Service
//                   </span>

//                   <span className="text-[#F47B2B] text-[10px] font-black uppercase tracking-[0.17em] flex items-center gap-2">
//                     Enquire
//                     <ArrowUpRight size={15} />
//                   </span>

//                 </div>
//               </div>
//             </article>
//           )}

//           {/* Remaining Services */}
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#292929]/15 border border-[#292929]/15">

//             {remainingServices.map((service) => {
//               const Icon = service.icon;

//               return (
//                 <article
//                   key={service.id}
//                   data-title={service.title}
//                   onClick={() => navigate("/contact-us")}
//                   role="button"
//                   tabIndex={0}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" || e.key === " ") {
//                       navigate("/contact-us");
//                     }
//                   }}
//                   className="group bg-white min-h-[430px] flex flex-col cursor-pointer"
//                 >
//                   {/* Card Image */}
//                   <div className="relative h-52 overflow-hidden">

//                     <img
//                       src={service.image}
//                       alt={`PrimeShield Services Bromley ${service.title}`}
//                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//                       loading="lazy"
//                       decoding="async"
//                       onError={(e) => {
//                         e.currentTarget.style.display = "none";
//                       }}
//                     />

//                     <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/70 via-transparent to-transparent" />

//                     <span className="absolute top-4 left-4 bg-[#292929] text-white px-3 py-2 text-[10px] font-black tracking-[0.18em]">
//                       {service.id}
//                     </span>

//                     <span className="absolute bottom-4 left-4 text-white text-[10px] font-black uppercase tracking-[0.17em]">
//                       {service.cat}
//                     </span>

//                   </div>

//                   {/* Card Content */}
//                   <div className="p-6 sm:p-7 flex flex-col flex-1">

//                     <div className="flex items-center justify-between mb-5">

//                       <div className="w-10 h-10 bg-[#F7F3EF] text-[#292929] flex items-center justify-center group-hover:bg-[#F47B2B] group-hover:text-white transition-colors">
//                         <Icon size={18} />
//                       </div>

//                       <ArrowUpRight
//                         size={20}
//                         className="text-[#292929]/30 group-hover:text-[#F47B2B] transition-colors"
//                       />

//                     </div>

//                     <h3 className="text-[#292929] text-xl sm:text-2xl font-black uppercase leading-tight group-hover:text-[#F47B2B] transition-colors">
//                       {service.title}
//                     </h3>

//                     <p className="text-[#292929]/60 text-sm leading-6 mt-4">
//                       {service.short}
//                     </p>

//                     <div className="mt-auto pt-6">
//                       <span className="inline-flex items-center gap-2 text-[#292929] text-[10px] font-black uppercase tracking-[0.18em] group-hover:text-[#F47B2B] transition-colors">
//                         View Service
//                         <ArrowRight size={14} />
//                       </span>
//                     </div>

//                   </div>
//                 </article>
//               );
//             })}

//           </div>

//           {filteredServices.length === 0 && (
//             <div className="bg-white py-20 text-center">
//               <p className="text-[#292929] font-black uppercase tracking-[0.18em]">
//                 No services found in this category.
//               </p>
//             </div>
//           )}

//         </div>
//       </section>

//       {/* Local Bromley Panel */}
//       <section className="bg-[#292929] py-20 md:py-24">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">

//           <div className="grid lg:grid-cols-12 gap-12 items-center">

//             <div className="lg:col-span-7">

//               <span className="text-[#F47B2B] text-[10px] font-black uppercase tracking-[0.25em]">
//                 Local Pest Control
//               </span>

//               <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] tracking-tight mt-5">
//                 Not sure which
//                 <span className="block text-[#F47B2B]">
//                   service you need?
//                 </span>
//               </h2>

//               <p className="text-white/60 text-sm md:text-base leading-7 max-w-2xl mt-6">
//                 You do not need to identify the pest before getting in touch.
//                 Share what you have noticed, where you have seen it and any
//                 signs of activity around the property. PrimeShield Services
//                 Bromley can help you understand the next step.
//               </p>

//             </div>

//             <div className="lg:col-span-5">

//               <div className="border border-white/15 p-7 sm:p-8">

//                 <div className="flex items-start gap-4 pb-6 border-b border-white/10">
//                   <div className="w-11 h-11 bg-[#F47B2B] text-white flex items-center justify-center shrink-0">
//                     <MapPinIcon />
//                   </div>

//                   <div>
//                     <span className="block text-white text-[10px] font-black uppercase tracking-[0.18em] mb-2">
//                       Bromley Base
//                     </span>

//                     <p className="text-white/60 text-sm leading-6">
//                       {address}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-4 py-6">
//                   <Phone
//                     size={20}
//                     className="text-[#F47B2B]"
//                   />

//                   <div>
//                     <span className="block text-white/40 text-[9px] font-black uppercase tracking-[0.18em] mb-1">
//                       Call PrimeShield
//                     </span>

//                     <a
//                       href="tel:07356271145"
//                       className="text-white font-black text-lg hover:text-[#F47B2B] transition-colors"
//                     >
//                       {phone}
//                     </a>
//                   </div>
//                 </div>

//                 <Link
//                   to="/contact-us"
//                   className="w-full inline-flex items-center justify-center gap-3 bg-[#F47B2B] text-white px-6 py-4 text-[10px] font-black uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
//                 >
//                   Contact PrimeShield
//                   <ArrowRight size={16} />
//                 </Link>

//               </div>

//             </div>

//           </div>
//         </div>
//       </section>

//       <AboutCallbackSection />
//     </main>
//   );
// };

// function MapPinIcon() {
//   return (
//     <svg
//       width="18"
//       height="18"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
//       <circle cx="12" cy="10" r="2.5" />
//     </svg>
//   );
// }

// export default Services;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate, Link } from "react-router-dom";

// import {
//   ShieldAlert,
//   ArrowUpRight,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Grid3X3,
//   Phone,
//   CheckCircle2,
// } from "lucide-react";

// import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const address = "65 Powster Rd, Bromley BR1 5HE";
//   const phone = "07356 271145";

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ant Control Bromley",
//       image: "/images/ants.webp",
//       icon: Bug,
//       short:
//         "Targeted control for persistent ant activity around kitchens, entry points and living spaces.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bug Treatment Bromley",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       short:
//         "Focused treatment for bedrooms, furniture and areas affected by bed bug activity.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Treatment Bromley",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       short:
//         "Protection for carpets, rugs, wardrobes and other vulnerable fabric areas.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Control Bromley",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       short:
//         "Control for beetle activity around carpets, furnishings, storage and fabric materials.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Bromley",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       short:
//         "Professional cockroach control for kitchens, homes, restaurants and commercial premises.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rat & Mice Control Bromley",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       short:
//         "Rodent control for kitchens, lofts, garages, wall voids and business premises.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control Bromley",
//       image: "/images/flea.webp",
//       icon: Bug,
//       short:
//         "Treatment support for flea activity affecting carpets, bedrooms and living areas.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasp Nest Removal Bromley",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       short:
//         "Professional response to active wasp nests around homes, gardens and buildings.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Nest Support Bromley",
//       image: "/images/bee.webp",
//       icon: Bug,
//       short:
//         "Practical assessment and advice when bumble bee nests create property concerns.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control Bromley",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       short:
//         "Support for squirrel activity affecting lofts, roof spaces and property structures.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Property Proofing Bromley",
//       image: "/images/hygene.webp",
//       icon: Home,
//       short:
//         "Practical property protection against vulnerable pest access and hygiene concerns.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Bird Control Services Bromley",
//       image: "/images/birds.webp",
//       icon: Bird,
//       short:
//         "Bird control and proofing for roofs, ledges, commercial buildings and exposed areas.",
//     },
//   ];

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";

//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const serviceName = location.state.scrollToService;

//           const element = document.querySelector(
//             `[data-title="${serviceName} Bromley"], [data-title="${serviceName}"]`
//           );

//           if (element) {
//             element.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.cat === selectedCategory
//         );

//   const handleServiceClick = () => {
//     navigate("/contact-us");
//   };

//   return (
//     <main className="bg-[#F7F3EF] min-h-screen font-sans overflow-x-hidden">

//       {/* =========================================================
//           HERO
//       ========================================================= */}
//       <ServicesHeroSection />

//       {/* =========================================================
//           INTRO
//       ========================================================= */}
//       <section className="py-20 md:py-28">
//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">

//           <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-20 items-end">

//             {/* LEFT */}
//             <div>

//               <span className="inline-flex items-center gap-3 text-[#F47B2B] text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">

//                 <span className="w-8 h-[2px] bg-[#F47B2B]" />

//                 Our Service Range

//               </span>

//               <h2 className="mt-6 text-[#292929] text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-black uppercase leading-[0.94] tracking-[-0.04em] max-w-4xl">

//                 One property.

//                 <span className="block text-[#F47B2B]">
//                   Many ways
//                 </span>

//                 pests can enter.

//               </h2>

//             </div>

//             {/* RIGHT */}
//             <div className="lg:border-l border-[#292929]/15 lg:pl-10">

//               <p className="text-[#292929]/65 text-base md:text-lg leading-7">

//                 From insects appearing indoors to rodents entering hidden
//                 spaces, every pest problem has different circumstances.
//                 PrimeShield Services Bromley provides a range of focused
//                 services for homes, landlords and businesses across Bromley.

//               </p>

//               <div className="flex items-center gap-3 mt-7">

//                 <CheckCircle2
//                   size={18}
//                   className="text-[#F47B2B]"
//                 />

//                 <span className="text-[#292929] text-xs font-black uppercase tracking-[0.16em]">
//                   Residential & Commercial
//                 </span>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =========================================================
//           CATEGORY FILTER
//       ========================================================= */}
//       <section className="bg-[#292929]">

//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-5">

//           <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">

//             {/* FILTER TITLE */}
//             <div className="flex items-center gap-4">

//               <div className="w-10 h-10 bg-[#F47B2B] text-white flex items-center justify-center">

//                 <Grid3X3 size={17} />

//               </div>

//               <div>

//                 <span className="block text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                   Browse Services
//                 </span>

//                 <span className="text-white/45 text-[10px] uppercase tracking-[0.15em]">
//                   Choose a category
//                 </span>

//               </div>

//             </div>

//             {/* CATEGORY BUTTONS */}
//             <div className="flex flex-wrap gap-2">

//               {categories.map((cat) => {

//                 const active = selectedCategory === cat;

//                 return (
//                   <button
//                     key={cat}
//                     onClick={() => setSelectedCategory(cat)}
//                     className={`px-4 sm:px-5 py-3 text-[10px] sm:text-xs font-black uppercase tracking-[0.14em] transition-all ${
//                       active
//                         ? "bg-[#F47B2B] text-white"
//                         : "bg-white/10 text-white/65 hover:bg-white hover:text-[#292929]"
//                     }`}
//                   >
//                     {cat}
//                   </button>
//                 );

//               })}

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           SERVICES
//       ========================================================= */}
//       <section className="py-20 md:py-28">

//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">

//           {/* SECTION HEADING */}
//           <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">

//             <div>

//               <span className="text-[#F47B2B] text-[10px] font-black uppercase tracking-[0.25em]">
//                 What We Handle
//               </span>

//               <h2 className="mt-4 text-[#292929] text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] tracking-[-0.03em]">

//                 Pest Control

//                 <span className="block text-[#F47B2B]">
//                   Services
//                 </span>

//               </h2>

//             </div>

//             <div className="md:max-w-sm">

//               <p className="text-[#292929]/55 text-sm md:text-base leading-6">

//                 Explore the services available across Bromley. Select a
//                 category above or choose a service below to get in touch.

//               </p>

//             </div>

//           </div>

//           {/* =====================================================
//               CONNECTED SERVICE GRID
//           ===================================================== */}
//           {filteredServices.length > 0 ? (

//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border-t border-l border-[#292929]/10 rounded-xl overflow-hidden">

//               {filteredServices.map((service) => {

//                 const Icon = service.icon;

//                 return (

//                   <article
//                     key={service.id}
//                     data-title={service.title}
//                     onClick={handleServiceClick}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {

//                       if (e.key === "Enter" || e.key === " ") {
//                         handleServiceClick();
//                       }

//                     }}
//                     className="group bg-white border-r border-b border-[#292929]/10 cursor-pointer flex flex-col overflow-hidden transition-colors duration-300 hover:bg-[#F7F3EF]"
//                   >

//                     {/* =================================================
//                         IMAGE
//                     ================================================= */}
//                     <div className="relative h-56 overflow-hidden">

//                       <img
//                         src={service.image}
//                         alt={`PrimeShield Services Bromley ${service.title}`}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                         loading="lazy"
//                         decoding="async"
//                         onError={(e) => {
//                           e.currentTarget.style.display = "none";
//                         }}
//                       />

//                       {/* IMAGE OVERLAY */}
//                       <div className="absolute inset-0 bg-gradient-to-t from-[#292929]/80 via-[#292929]/10 to-transparent" />

//                       {/* NUMBER */}
//                       <div className="absolute top-4 left-4">

//                         <span className="inline-flex items-center justify-center min-w-[42px] h-[32px] px-3 bg-[#292929] text-white text-[10px] font-black tracking-[0.16em]">

//                           {service.id}

//                         </span>

//                       </div>

//                       {/* CATEGORY */}
//                       <div className="absolute bottom-4 left-4 right-4">

//                         <span className="text-white text-[9px] font-black uppercase tracking-[0.18em]">

//                           {service.cat}

//                         </span>

//                       </div>

//                     </div>

//                     {/* =================================================
//                         CONTENT
//                     ================================================= */}
//                     <div className="p-6 flex flex-col flex-1">

//                       {/* ICON + ARROW */}
//                       <div className="flex items-center justify-between mb-5">

//                         <div className="w-11 h-11 bg-[#F7F3EF] text-[#292929] flex items-center justify-center group-hover:bg-[#F47B2B] group-hover:text-white transition-colors duration-300">

//                           <Icon size={19} />

//                         </div>

//                         <div className="w-9 h-9 border border-[#292929]/10 flex items-center justify-center text-[#292929]/40 group-hover:bg-[#292929] group-hover:text-white group-hover:border-[#292929] transition-all duration-300">

//                           <ArrowUpRight size={17} />

//                         </div>

//                       </div>

//                       {/* TITLE */}
//                       <h3 className="text-[#292929] text-lg sm:text-xl font-black uppercase leading-[1.05] tracking-tight group-hover:text-[#F47B2B] transition-colors duration-300">

//                         {service.title}

//                       </h3>

//                       {/* ORANGE LINE */}
//                       <div className="w-10 h-[3px] bg-[#F47B2B] mt-5 mb-4 group-hover:w-16 transition-all duration-300" />

//                       {/* DESCRIPTION */}
//                       <p className="text-[#292929]/55 text-sm leading-6">

//                         {service.short}

//                       </p>

//                       {/* BOTTOM */}
//                       <div className="mt-7 pt-5 border-t border-[#292929]/10 flex items-center justify-between">

//                         <span className="text-[#292929] text-[9px] font-black uppercase tracking-[0.16em]">

//                           Bromley

//                         </span>

//                         <span className="inline-flex items-center gap-2 text-[#F47B2B] text-[9px] font-black uppercase tracking-[0.16em]">

//                           Enquire

//                           <ArrowRight size={13} />

//                         </span>

//                       </div>

//                     </div>

//                   </article>

//                 );

//               })}

//             </div>

//           ) : (

//             /* =====================================================
//                EMPTY STATE
//             ===================================================== */
//             <div className="bg-white border border-[#292929]/10 py-20 text-center">

//               <p className="text-[#292929] font-black uppercase tracking-[0.18em]">

//                 No services found in this category.

//               </p>

//             </div>

//           )}

//         </div>

//       </section>

//       {/* =========================================================
//           LOCAL BROMLEY CTA
//       ========================================================= */}
//       <section className="bg-[#292929] py-20 md:py-24">

//         <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">

//           <div className="grid lg:grid-cols-12 gap-12 items-center">

//             {/* LEFT */}
//             <div className="lg:col-span-7">

//               <span className="text-[#F47B2B] text-[10px] font-black uppercase tracking-[0.25em]">

//                 Local Pest Control

//               </span>

//               <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.95] tracking-tight mt-5">

//                 Not sure which

//                 <span className="block text-[#F47B2B]">

//                   service you need?

//                 </span>

//               </h2>

//               <p className="text-white/60 text-sm md:text-base leading-7 max-w-2xl mt-6">

//                 You do not need to identify the pest before getting in touch.
//                 Share what you have noticed, where you have seen it and any
//                 signs of activity around the property. PrimeShield Services
//                 Bromley can help you understand the next step.

//               </p>

//             </div>

//             {/* RIGHT */}
//             <div className="lg:col-span-5">

//               <div className="border border-white/15 p-7 sm:p-8">

//                 {/* ADDRESS */}
//                 <div className="flex items-start gap-4 pb-6 border-b border-white/10">

//                   <div className="w-11 h-11 bg-[#F47B2B] text-white flex items-center justify-center shrink-0">

//                     <MapPinIcon />

//                   </div>

//                   <div>

//                     <span className="block text-white text-[10px] font-black uppercase tracking-[0.18em] mb-2">

//                       Bromley Base

//                     </span>

//                     <p className="text-white/60 text-sm leading-6">

//                       {address}

//                     </p>

//                   </div>

//                 </div>

//                 {/* PHONE */}
//                 <div className="flex items-center gap-4 py-6">

//                   <Phone
//                     size={20}
//                     className="text-[#F47B2B]"
//                   />

//                   <div>

//                     <span className="block text-white/40 text-[9px] font-black uppercase tracking-[0.18em] mb-1">

//                       Call PrimeShield

//                     </span>

//                     <a
//                       href="tel:07356271145"
//                       className="text-white font-black text-lg hover:text-[#F47B2B] transition-colors"
//                     >

//                       {phone}

//                     </a>

//                   </div>

//                 </div>

//                 {/* CTA */}
//                 <Link
//                   to="/contact-us"
//                   className="w-full inline-flex items-center justify-center gap-3 bg-[#F47B2B] text-white px-6 py-4 text-[10px] font-black uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
//                 >

//                   Contact PrimeShield

//                   <ArrowRight size={16} />

//                 </Link>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           ABOUT CALLBACK
//       ========================================================= */}
//       <AboutCallbackSection />

//     </main>
//   );
// };

// /* =============================================================
//    MAP PIN ICON
// ============================================================= */
// function MapPinIcon() {

//   return (
//     <svg
//       width="18"
//       height="18"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >

//       <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />

//       <circle
//         cx="12"
//         cy="10"
//         r="2.5"
//       />

//     </svg>
//   );
// }

// export default Services;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate, Link } from "react-router-dom";

// import {
//   ShieldAlert,
//   ArrowUpRight,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Grid3X3,
//   Phone,
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Search,
//   ShieldCheck,
// } from "lucide-react";

// import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [selectedCategory, setSelectedCategory] = useState("All");

//   /* =========================================================
//      PRIME SHIELD CARSHALTON DETAILS
//   ========================================================== */

//   const companyName = "PrimeShield Services Carshalton";
//   const phone = "07438 756809";
//   const address =
//     "36 Glebe Rd, Carshalton SM5 3EX, United Kingdom";
//   const serviceArea = "Carshalton and nearby areas";

//   /* =========================================================
//      CATEGORIES
//   ========================================================== */

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   /* =========================================================
//      SERVICES
//   ========================================================== */

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ant Control Carshalton",
//       image: "/images/ants.webp",
//       icon: Bug,
//       short:
//         "Professional support for recurring ant activity around kitchens, food areas, entry points and other parts of a property.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bug Treatment Carshalton",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       short:
//         "Focused treatment for suspected bed bug activity in bedrooms, furniture, sleeping areas and surrounding spaces.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Treatment Carshalton",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       short:
//         "Treatment support for carpet moth activity affecting carpets, rugs, wardrobes, furnishings and fabric materials.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Control Carshalton",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       short:
//         "Practical control for carpet beetle activity around fabrics, carpets, furnishings, storage areas and vulnerable materials.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Carshalton",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       short:
//         "Targeted cockroach control for kitchens, food preparation areas, homes, workplaces and commercial premises.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rat & Mice Control Carshalton",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       short:
//         "Rodent control support for signs of rats or mice around kitchens, lofts, garages, wall spaces and business properties.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control Carshalton",
//       image: "/images/flea.webp",
//       icon: Bug,
//       short:
//         "Professional treatment support where flea activity is affecting carpets, furnishings, bedrooms or living areas.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasp Nest Removal Carshalton",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       short:
//         "Professional assistance with active wasp nests located around roofs, gardens, walls, buildings and other property areas.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Nest Support Carshalton",
//       image: "/images/bee.webp",
//       icon: Bug,
//       short:
//         "Assessment and practical guidance where a bumble bee nest is creating concern around a residential or commercial property.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control Carshalton",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       short:
//         "Support for squirrel activity affecting lofts, roof spaces, cavities and other parts of the property structure.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Property Proofing Carshalton",
//       image: "/images/hygene.webp",
//       icon: Home,
//       short:
//         "Property-focused measures designed to address vulnerable access areas and pest-related hygiene concerns.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Bird Control Services Carshalton",
//       image: "/images/birds.webp",
//       icon: Bird,
//       short:
//         "Bird management and property protection for roofs, ledges, buildings, commercial premises and exposed areas.",
//     },
//   ];

//   /* =========================================================
//      HANDLE ROUTING STATE
//   ========================================================== */

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";

//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const serviceName = location.state.scrollToService;

//           const element = document.querySelector(
//             `[data-title="${serviceName} Carshalton"], [data-title="${serviceName}"]`
//           );

//           if (element) {
//             element.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   /* =========================================================
//      FILTER SERVICES
//   ========================================================== */

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.cat === selectedCategory
//         );

//   /* =========================================================
//      SERVICE CLICK
//   ========================================================== */

//   const handleServiceClick = () => {
//     navigate("/contact-us");
//   };

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-black font-sans text-white">

//       {/* =========================================================
//           HERO
//       ========================================================== */}

//       <ServicesHeroSection />

//       {/* =========================================================
//           SERVICE INTRO
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40">

//         <div className="pointer-events-none absolute left-0 top-0 h-full w-[1px] bg-[#EE6C1A]/20" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-14 lg:grid-cols-[0.55fr_1.45fr]">

//             <div className="relative">

//               <div className="flex items-center gap-3">
//                 <span className="h-2 w-2 rounded-full bg-[#EE6C1A]" />

//                 <span className="text-[9px] font-black uppercase tracking-[0.32em] text-white/30">
//                   {companyName}
//                 </span>
//               </div>

//               <p className="mt-7 text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 02 / Service Directory
//               </p>

//               <div className="mt-8 hidden h-40 w-px bg-gradient-to-b from-[#EE6C1A] to-transparent lg:block" />

//             </div>

//             <div>

//               <h2 className="max-w-5xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-8xl">

//                 Every pest problem
//                 <br />

//                 <span className="text-white/20">
//                   has its own pattern.
//                 </span>

//               </h2>

//               <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1fr_0.7fr]">

//                 <p className="max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
//                   From insects appearing around living spaces to rodents
//                   moving through hidden areas, the signs and circumstances
//                   can vary from one property to another. Our service range
//                   covers common pest problems affecting homes, rentals,
//                   workplaces and commercial premises across Carshalton.
//                 </p>

//                 <div className="border-l border-[#EE6C1A] pl-6">

//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                     Service Range
//                   </p>

//                   <p className="mt-3 text-2xl font-black leading-tight">
//                     {servicesData.length}
//                     <span className="text-white/25"> specialist areas</span>
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           CATEGORY SELECTOR
//       ========================================================== */}

//       <section className="border-y border-white/10 bg-[#151414]">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="flex flex-col gap-6 py-6 lg:flex-row lg:items-center lg:justify-between">

//             <div className="flex items-center gap-4">

//               <div className="flex h-10 w-10 items-center justify-center border border-[#EE6C1A]">
//                 <Search
//                   size={16}
//                   className="text-[#EE6C1A]"
//                 />
//               </div>

//               <div>
//                 <p className="text-[9px] font-black uppercase tracking-[0.28em] text-white/60">
//                   Explore Service Areas
//                 </p>

//                 <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-white/20">
//                   Showing {filteredServices.length} services
//                 </p>
//               </div>

//             </div>

//             <div className="flex flex-wrap gap-2">

//               {categories.map((cat) => {

//                 const active = selectedCategory === cat;

//                 return (
//                   <button
//                     key={cat}
//                     onClick={() => setSelectedCategory(cat)}
//                     className={`px-5 py-3 text-[8px] font-black uppercase tracking-[0.16em] transition-all duration-300 ${
//                       active
//                         ? "bg-[#EE6C1A] text-black"
//                         : "border border-white/10 text-white/35 hover:border-white/30 hover:text-white"
//                     }`}
//                   >
//                     {cat}
//                   </button>
//                 );

//               })}

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           SERVICE VISUAL DIRECTORY
//           COMPLETELY NEW IMAGE-LED DESIGN
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] py-24 sm:py-32">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 03 / Treatment Directory
//               </p>

//               <h2 className="mt-5 max-w-4xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-7xl">

//                 Find the
//                 <br />

//                 <span className="text-white/20">
//                   right service.
//                 </span>

//               </h2>

//             </div>

//             <div className="flex items-center gap-5">

//               <div className="text-right">

//                 <p className="text-4xl font-black text-[#EE6C1A]">
//                   {String(filteredServices.length).padStart(2, "0")}
//                 </p>

//                 <p className="mt-1 text-[8px] font-black uppercase tracking-[0.2em] text-white/25">
//                   Available
//                 </p>

//               </div>

//               <div className="h-12 w-px bg-white/10" />

//               <p className="max-w-[190px] text-xs leading-5 text-white/25">
//                 Select any service to start an enquiry with PrimeShield.
//               </p>

//             </div>

//           </div>

//           {/* =====================================================
//               LARGE ALTERNATING IMAGE PANELS
//           ====================================================== */}

//           <div className="space-y-6">

//             {filteredServices.map((service, index) => {

//               const Icon = service.icon;

//               const reversed = index % 2 !== 0;

//               return (
//                 <article
//                   key={service.id}
//                   data-title={service.title}
//                   onClick={handleServiceClick}
//                   role="button"
//                   tabIndex={0}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" || e.key === " ") {
//                       handleServiceClick();
//                     }
//                   }}
//                   className="group relative cursor-pointer overflow-hidden bg-black"
//                 >

//                   <div
//                     className={`grid min-h-[420px] lg:min-h-[500px] lg:grid-cols-2 ${
//                       reversed ? "lg:flex-row-reverse" : ""
//                     }`}
//                   >

//                     {/* =================================================
//                         IMAGE
//                     ================================================= */}

//                     <div
//                       className={`relative min-h-[300px] overflow-hidden ${
//                         reversed ? "lg:order-2" : "lg:order-1"
//                       }`}
//                     >

//                       <img
//                         src={service.image}
//                         alt={`PrimeShield Services Carshalton ${service.title}`}
//                         className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
//                         loading="lazy"
//                         decoding="async"
//                         onError={(e) => {
//                           e.currentTarget.style.display = "none";
//                         }}
//                       />

//                       <div className="absolute inset-0 bg-black/20 transition-all duration-500 group-hover:bg-black/5" />

//                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

//                       {/* IMAGE NUMBER */}

//                       <div className="absolute left-6 top-6">

//                         <div className="flex h-12 min-w-[55px] items-center justify-center bg-[#EE6C1A] px-4 text-sm font-black text-black">
//                           {service.id}
//                         </div>

//                       </div>

//                       {/* CATEGORY */}

//                       <div className="absolute bottom-6 left-6">

//                         <span className="border border-white/20 bg-black/50 px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
//                           {service.cat}
//                         </span>

//                       </div>

//                     </div>

//                     {/* =================================================
//                         INFORMATION PANEL
//                     ================================================= */}

//                     <div
//                       className={`relative flex flex-col justify-between overflow-hidden bg-[#151414] p-8 sm:p-12 lg:p-14 ${
//                         reversed ? "lg:order-1" : "lg:order-2"
//                       }`}
//                     >

//                       {/* Decorative number */}

//                       <div className="pointer-events-none absolute right-[-20px] top-[-55px] select-none text-[180px] font-black leading-none tracking-[-0.12em] text-white/[0.025]">
//                         {service.id}
//                       </div>

//                       {/* Top */}

//                       <div className="relative">

//                         <div className="flex items-center justify-between">

//                           <div className="flex h-12 w-12 items-center justify-center border border-[#EE6C1A]/40 transition-all duration-300 group-hover:border-[#EE6C1A] group-hover:bg-[#EE6C1A]">

//                             <Icon
//                               size={20}
//                               strokeWidth={1.5}
//                               className="text-[#EE6C1A] transition-colors duration-300 group-hover:text-black"
//                             />

//                           </div>

//                           <ArrowUpRight
//                             size={22}
//                             className="text-white/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EE6C1A]"
//                           />

//                         </div>

//                         <p className="mt-12 text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                           {service.cat}
//                         </p>

//                         <h3 className="mt-5 max-w-xl text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
//                           {service.title}
//                         </h3>

//                         <div className="mt-7 h-[2px] w-14 bg-[#EE6C1A] transition-all duration-500 group-hover:w-24" />

//                         <p className="mt-7 max-w-xl text-sm leading-7 text-white/35 sm:text-base">
//                           {service.short}
//                         </p>

//                       </div>

//                       {/* Bottom */}

//                       <div className="relative mt-12 border-t border-white/10 pt-6">

//                         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

//                           <div>

//                             <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/20">
//                               Service Location
//                             </p>

//                             <p className="mt-2 text-xs font-bold text-white/50">
//                               Carshalton & nearby areas
//                             </p>

//                           </div>

//                           <div className="inline-flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#EE6C1A]">

//                             Discuss This Service

//                             <div className="flex h-9 w-9 items-center justify-center border border-[#EE6C1A]/40 transition-all duration-300 group-hover:bg-[#EE6C1A]">

//                               <ArrowRight
//                                 size={15}
//                                 className="transition-colors group-hover:text-black"
//                               />

//                             </div>

//                           </div>

//                         </div>

//                       </div>

//                     </div>

//                   </div>

//                 </article>
//               );
//             })}

//           </div>

//           {/* EMPTY STATE */}

//           {filteredServices.length === 0 && (

//             <div className="border border-white/10 bg-black px-6 py-24 text-center">

//               <p className="text-sm font-black uppercase tracking-[0.2em] text-white/50">
//                 No services found in this category.
//               </p>

//             </div>

//           )}

//         </div>

//       </section>

//       {/* =========================================================
//           SERVICE ENVIRONMENTS
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch">

//             {/* LEFT STATEMENT */}

//             <div className="relative flex min-h-[500px] flex-col justify-between border border-white/10 bg-[#151414] p-8 sm:p-12">

//               <div>

//                 <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                   04 / Property Types
//                 </p>

//                 <h2 className="mt-7 text-5xl font-black leading-[0.86] tracking-[-0.055em] sm:text-6xl">

//                   Different
//                   <br />

//                   spaces.
//                   <br />

//                   <span className="text-white/20">
//                     Different
//                   </span>
//                   <br />

//                   conditions.

//                 </h2>

//               </div>

//               <div>

//                 <div className="mb-6 h-px w-16 bg-[#EE6C1A]" />

//                 <p className="max-w-md text-sm leading-7 text-white/35">
//                   Pest activity can develop in homes, rental properties,
//                   workplaces and commercial premises. The surroundings,
//                   access points and affected areas can all influence the
//                   situation.
//                 </p>

//               </div>

//             </div>

//             {/* RIGHT ENVIRONMENT LIST */}

//             <div className="grid border-y border-white/10 sm:grid-cols-2">

//               <div className="group flex min-h-[250px] flex-col justify-between border-b border-white/10 p-8 transition-colors duration-300 hover:bg-[#151414] sm:border-r sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <Home
//                     size={23}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black text-white/15">
//                     01
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Homes & Flats
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/30">
//                     Residential properties, bedrooms, kitchens, lofts,
//                     garages and other living spaces.
//                   </p>

//                 </div>

//               </div>

//               <div className="group flex min-h-[250px] flex-col justify-between border-b border-white/10 p-8 transition-colors duration-300 hover:bg-[#151414] sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <Building2
//                     size={23}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black text-white/15">
//                     02
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Commercial
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/30">
//                     Offices, shops, workplaces and other customer-facing
//                     or commercial environments.
//                   </p>

//                 </div>

//               </div>

//               <div className="group flex min-h-[250px] flex-col justify-between border-b border-white/10 p-8 transition-colors duration-300 hover:bg-[#151414] sm:border-b-0 sm:border-r sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <ShieldCheck
//                     size={23}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black text-white/15">
//                     03
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Property Care
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/30">
//                     Attention to areas where pests may enter, shelter,
//                     remain active or create recurring concerns.
//                   </p>

//                 </div>

//               </div>

//               <div className="group flex min-h-[250px] flex-col justify-between bg-[#EE6C1A] p-8 text-black transition-colors duration-300 hover:bg-white sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <MapPin
//                     size={23}
//                     strokeWidth={1.4}
//                   />

//                   <span className="text-[9px] font-black">
//                     SM5
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Local Coverage
//                   </h3>

//                   <p className="mt-4 text-xs font-semibold leading-6 text-black/55">
//                     {serviceArea} with a local point of contact in
//                     Carshalton.
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           LOCAL SERVICE BAND
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] py-24 sm:py-32">

//         <div className="absolute left-0 top-1/2 hidden h-px w-[20%] bg-[#EE6C1A]/25 lg:block" />

//         <div className="absolute right-0 top-1/2 hidden h-px w-[14%] bg-white/10 lg:block" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-12 border-y border-white/10 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                 05 / Carshalton Coverage
//               </p>

//               <h2 className="mt-6 max-w-5xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-8xl">

//                 Local knowledge.
//                 <br />

//                 <span className="text-white/20">
//                   Practical response.
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-2xl text-sm leading-7 text-white/35 sm:text-base">
//                 PrimeShield Services Carshalton provides pest control
//                 services for properties across Carshalton and nearby areas.
//                 If you have noticed unwanted activity, tell us what is
//                 happening and where it has been occurring.
//               </p>

//             </div>

//             <div className="min-w-[280px] border-l border-[#EE6C1A] pl-7 sm:min-w-[350px] sm:pl-10">

//               <div className="flex items-start gap-4">

//                 <MapPin
//                   size={20}
//                   className="mt-1 shrink-0 text-[#EE6C1A]"
//                 />

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/25">
//                     Carshalton Address
//                   </p>

//                   <p className="mt-3 text-sm font-black leading-6 text-white/75">
//                     {address}
//                   </p>

//                 </div>

//               </div>

//               <div className="mt-8 border-t border-white/10 pt-7">

//                 <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/25">
//                   Direct Contact
//                 </p>

//                 <a
//                   href="tel:07438756809"
//                   className="mt-3 inline-flex items-center gap-3 text-xl font-black text-[#EE6C1A] transition-colors hover:text-white"
//                 >
//                   <Phone size={17} />
//                   {phone}
//                 </a>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">

//         <div className="pointer-events-none absolute right-[-50px] top-[-70px] select-none text-[240px] font-black leading-none tracking-[-0.13em] text-black/[0.06]">
//           06
//         </div>

//         <div className="relative mx-auto max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14 xl:px-20">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/55">
//                 06 / Start An Enquiry
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.85] tracking-[-0.065em] sm:text-6xl lg:text-8xl">

//                 See a pest.
//                 <br />

//                 <span className="text-black/35">
//                   Tell us about it.
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-2xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 You do not need to identify the exact pest before contacting
//                 us. Describe what you have noticed, where it is happening and
//                 where your property is located.
//               </p>

//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href="tel:07438756809"
//                 className="inline-flex items-center justify-center gap-3 bg-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-black"
//               >
//                 <Phone size={17} />
//                 Call {phone}
//               </a>

//               <Link
//                 to="/contact-us"
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-black transition-all duration-300 hover:bg-black hover:text-white"
//               >
//                 Contact PrimeShield
//                 <ArrowUpRight size={16} />
//               </Link>

//             </div>

//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">

//               <CheckCircle2 size={17} />

//               <span className="text-[9px] font-black uppercase tracking-[0.2em]">
//                 Residential & Commercial
//               </span>

//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">

//               <MapPin size={13} />

//               {serviceArea}

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           ABOUT CALLBACK
//       ========================================================== */}

//       <AboutCallbackSection />

//     </main>
//   );
// };

// export default Services;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate, Link } from "react-router-dom";

// import {
//   ShieldAlert,
//   ArrowUpRight,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Phone,
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Search,
//   ShieldCheck,
// } from "lucide-react";

// import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [selectedCategory, setSelectedCategory] = useState("All");

//   /* =========================================================
//      PRIME SHIELD CARSHALTON DETAILS
//   ========================================================== */

//   const companyName = "PrimeShield Services Carshalton";
//   const phone = "07438 756809";
//   const address =
//     "36 Glebe Rd, Carshalton SM5 3EX, United Kingdom";
//   const serviceArea = "Carshalton and nearby areas";

//   /* =========================================================
//      CATEGORIES
//   ========================================================== */

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   /* =========================================================
//      SERVICES
//   ========================================================== */

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ant Control Carshalton",
//       image: "/images/ants.webp",
//       icon: Bug,
//       short:
//         "Professional support for recurring ant activity around kitchens, food areas, entry points and other parts of a property.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bug Treatment Carshalton",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       short:
//         "Focused treatment for suspected bed bug activity in bedrooms, furniture, sleeping areas and surrounding spaces.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Treatment Carshalton",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       short:
//         "Treatment support for carpet moth activity affecting carpets, rugs, wardrobes, furnishings and fabric materials.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Control Carshalton",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       short:
//         "Practical control for carpet beetle activity around fabrics, carpets, furnishings, storage areas and vulnerable materials.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Carshalton",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       short:
//         "Targeted cockroach control for kitchens, food preparation areas, homes, workplaces and commercial premises.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rat & Mice Control Carshalton",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       short:
//         "Rodent control support for signs of rats or mice around kitchens, lofts, garages, wall spaces and business properties.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control Carshalton",
//       image: "/images/flea.webp",
//       icon: Bug,
//       short:
//         "Professional treatment support where flea activity is affecting carpets, furnishings, bedrooms or living areas.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasp Nest Removal Carshalton",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       short:
//         "Professional assistance with active wasp nests located around roofs, gardens, walls, buildings and other property areas.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Nest Support Carshalton",
//       image: "/images/bee.webp",
//       icon: Bug,
//       short:
//         "Assessment and practical guidance where a bumble bee nest is creating concern around a residential or commercial property.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control Carshalton",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       short:
//         "Support for squirrel activity affecting lofts, roof spaces, cavities and other parts of the property structure.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Property Proofing Carshalton",
//       image: "/images/hygene.webp",
//       icon: Home,
//       short:
//         "Property-focused measures designed to address vulnerable access areas and pest-related hygiene concerns.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Bird Control Services Carshalton",
//       image: "/images/birds.webp",
//       icon: Bird,
//       short:
//         "Bird management and property protection for roofs, ledges, buildings, commercial premises and exposed areas.",
//     },
//   ];

//   /* =========================================================
//      HANDLE ROUTING STATE
//   ========================================================== */

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";

//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const serviceName = location.state.scrollToService;

//           const element = document.querySelector(
//             `[data-title="${serviceName} Carshalton"], [data-title="${serviceName}"]`
//           );

//           if (element) {
//             element.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   /* =========================================================
//      FILTER SERVICES
//   ========================================================== */

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.cat === selectedCategory
//         );

//   /* =========================================================
//      SERVICE CLICK
//   ========================================================== */

//   const handleServiceClick = () => {
//     navigate("/contact-us");
//   };

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-black font-sans text-white">

//       {/* =========================================================
//           HERO
//       ========================================================== */}

//       <ServicesHeroSection />

//       {/* =========================================================
//           SERVICE INTRO
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40">

//         <div className="pointer-events-none absolute left-0 top-0 h-full w-[1px] bg-[#EE6C1A]/20" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-14 lg:grid-cols-[0.55fr_1.45fr]">

//             <div className="relative">

//               <div className="flex items-center gap-3">
//                 <span className="h-2 w-2 rounded-full bg-[#EE6C1A]" />

//                 <span className="text-[9px] font-black uppercase tracking-[0.32em] text-white/30">
//                   {companyName}
//                 </span>
//               </div>

//               <p className="mt-7 text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 02 / Service Directory
//               </p>

//               <div className="mt-8 hidden h-40 w-px bg-gradient-to-b from-[#EE6C1A] to-transparent lg:block" />

//             </div>

//             <div>

//               <h2 className="max-w-5xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-8xl">

//                 Every pest problem
//                 <br />

//                 <span className="text-white/20">
//                   has its own pattern.
//                 </span>

//               </h2>

//               <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-[1fr_0.7fr]">

//                 <p className="max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
//                   From insects appearing around living spaces to rodents
//                   moving through hidden areas, the signs and circumstances
//                   can vary from one property to another. Our service range
//                   covers common pest problems affecting homes, rentals,
//                   workplaces and commercial premises across Carshalton.
//                 </p>

//                 <div className="border-l border-[#EE6C1A] pl-6">

//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                     Service Range
//                   </p>

//                   <p className="mt-3 text-2xl font-black leading-tight">
//                     {servicesData.length}
//                     <span className="text-white/25">
//                       {" "}
//                       specialist areas
//                     </span>
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           CATEGORY SELECTOR
//       ========================================================== */}

//       <section className="border-y border-white/10 bg-[#151414]">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="flex flex-col gap-6 py-6 lg:flex-row lg:items-center lg:justify-between">

//             <div className="flex items-center gap-4">

//               <div className="flex h-10 w-10 items-center justify-center border border-[#EE6C1A]">
//                 <Search
//                   size={16}
//                   className="text-[#EE6C1A]"
//                 />
//               </div>

//               <div>

//                 <p className="text-[9px] font-black uppercase tracking-[0.28em] text-white/60">
//                   Explore Service Areas
//                 </p>

//                 <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-white/20">
//                   Showing {filteredServices.length} services
//                 </p>

//               </div>

//             </div>

//             <div className="flex flex-wrap gap-2">

//               {categories.map((cat) => {

//                 const active = selectedCategory === cat;

//                 return (
//                   <button
//                     key={cat}
//                     onClick={() => setSelectedCategory(cat)}
//                     className={`px-5 py-3 text-[8px] font-black uppercase tracking-[0.16em] transition-all duration-300 ${
//                       active
//                         ? "bg-[#EE6C1A] text-black"
//                         : "border border-white/10 text-white/35 hover:border-white/30 hover:text-white"
//                     }`}
//                   >
//                     {cat}
//                   </button>
//                 );

//               })}

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           SERVICE VISUAL DIRECTORY
//           IMAGE DESIGN KEPT SAME — ONLY IMAGES ARE CIRCULAR
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] py-24 sm:py-32">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 03 / Treatment Directory
//               </p>

//               <h2 className="mt-5 max-w-4xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-7xl">

//                 Find the
//                 <br />

//                 <span className="text-white/20">
//                   right service.
//                 </span>

//               </h2>

//             </div>

//             <div className="flex items-center gap-5">

//               <div className="text-right">

//                 <p className="text-4xl font-black text-[#EE6C1A]">
//                   {String(filteredServices.length).padStart(2, "0")}
//                 </p>

//                 <p className="mt-1 text-[8px] font-black uppercase tracking-[0.2em] text-white/25">
//                   Available
//                 </p>

//               </div>

//               <div className="h-12 w-px bg-white/10" />

//               <p className="max-w-[190px] text-xs leading-5 text-white/25">
//                 Select any service to start an enquiry with PrimeShield.
//               </p>

//             </div>

//           </div>

//           {/* =====================================================
//               LARGE ALTERNATING IMAGE PANELS
//               IMAGE ITSELF IS CIRCULAR
//           ====================================================== */}

//           <div className="space-y-6">

//             {filteredServices.map((service, index) => {

//               const Icon = service.icon;

//               const reversed = index % 2 !== 0;

//               return (
//                 <article
//                   key={service.id}
//                   data-title={service.title}
//                   onClick={handleServiceClick}
//                   role="button"
//                   tabIndex={0}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" || e.key === " ") {
//                       handleServiceClick();
//                     }
//                   }}
//                   className="group relative cursor-pointer overflow-hidden bg-black"
//                 >

//                   <div
//                     className={`grid min-h-[420px] lg:min-h-[500px] lg:grid-cols-2 ${
//                       reversed ? "lg:flex-row-reverse" : ""
//                     }`}
//                   >

//                     {/* =================================================
//                         CIRCULAR IMAGE
//                     ================================================= */}

//                     <div
//                       className={`relative flex min-h-[300px] items-center justify-center overflow-hidden ${
//                         reversed ? "lg:order-2" : "lg:order-1"
//                       }`}
//                     >

//                       <div className="relative h-[280px] w-[280px] overflow-hidden rounded-full sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]">

//                         <img
//                           src={service.image}
//                           alt={`PrimeShield Services Carshalton ${service.title}`}
//                           className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
//                           loading="lazy"
//                           decoding="async"
//                           onError={(e) => {
//                             e.currentTarget.style.display = "none";
//                           }}
//                         />

//                         <div className="absolute inset-0 bg-black/20 transition-all duration-500 group-hover:bg-black/5" />

//                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

//                         {/* IMAGE NUMBER */}

//                         <div className="absolute left-5 top-5">

//                           <div className="flex h-12 min-w-[55px] items-center justify-center bg-[#EE6C1A] px-4 text-sm font-black text-black">
//                             {service.id}
//                           </div>

//                         </div>

//                         {/* CATEGORY */}

//                         <div className="absolute bottom-5 left-5">

//                           <span className="border border-white/20 bg-black/50 px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">
//                             {service.cat}
//                           </span>

//                         </div>

//                       </div>

//                     </div>

//                     {/* =================================================
//                         INFORMATION PANEL
//                     ================================================= */}

//                     <div
//                       className={`relative flex flex-col justify-between overflow-hidden bg-[#151414] p-8 sm:p-12 lg:p-14 ${
//                         reversed ? "lg:order-1" : "lg:order-2"
//                       }`}
//                     >

//                       {/* Decorative number */}

//                       <div className="pointer-events-none absolute right-[-20px] top-[-55px] select-none text-[180px] font-black leading-none tracking-[-0.12em] text-white/[0.025]">
//                         {service.id}
//                       </div>

//                       {/* Top */}

//                       <div className="relative">

//                         <div className="flex items-center justify-between">

//                           <div className="flex h-12 w-12 items-center justify-center border border-[#EE6C1A]/40 transition-all duration-300 group-hover:border-[#EE6C1A] group-hover:bg-[#EE6C1A]">

//                             <Icon
//                               size={20}
//                               strokeWidth={1.5}
//                               className="text-[#EE6C1A] transition-colors duration-300 group-hover:text-black"
//                             />

//                           </div>

//                           <ArrowUpRight
//                             size={22}
//                             className="text-white/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EE6C1A]"
//                           />

//                         </div>

//                         <p className="mt-12 text-[8px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                           {service.cat}
//                         </p>

//                         <h3 className="mt-5 max-w-xl text-3xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
//                           {service.title}
//                         </h3>

//                         <div className="mt-7 h-[2px] w-14 bg-[#EE6C1A] transition-all duration-500 group-hover:w-24" />

//                         <p className="mt-7 max-w-xl text-sm leading-7 text-white/35 sm:text-base">
//                           {service.short}
//                         </p>

//                       </div>

//                       {/* Bottom */}

//                       <div className="relative mt-12 border-t border-white/10 pt-6">

//                         <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

//                           <div>

//                             <p className="text-[8px] font-black uppercase tracking-[0.25em] text-white/20">
//                               Service Location
//                             </p>

//                             <p className="mt-2 text-xs font-bold text-white/50">
//                               Carshalton & nearby areas
//                             </p>

//                           </div>

//                           <div className="inline-flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-[#EE6C1A]">

//                             Discuss This Service

//                             <div className="flex h-9 w-9 items-center justify-center border border-[#EE6C1A]/40 transition-all duration-300 group-hover:bg-[#EE6C1A]">

//                               <ArrowRight
//                                 size={15}
//                                 className="transition-colors group-hover:text-black"
//                               />

//                             </div>

//                           </div>

//                         </div>

//                       </div>

//                     </div>

//                   </div>

//                 </article>
//               );
//             })}

//           </div>

//           {/* EMPTY STATE */}

//           {filteredServices.length === 0 && (

//             <div className="border border-white/10 bg-black px-6 py-24 text-center">

//               <p className="text-sm font-black uppercase tracking-[0.2em] text-white/50">
//                 No services found in this category.
//               </p>

//             </div>

//           )}

//         </div>

//       </section>

//       {/* =========================================================
//           SERVICE ENVIRONMENTS
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40">

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch">

//             {/* LEFT STATEMENT */}

//             <div className="relative flex min-h-[500px] flex-col justify-between border border-white/10 bg-[#151414] p-8 sm:p-12">

//               <div>

//                 <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                   04 / Property Types
//                 </p>

//                 <h2 className="mt-7 text-5xl font-black leading-[0.86] tracking-[-0.055em] sm:text-6xl">

//                   Different
//                   <br />

//                   spaces.
//                   <br />

//                   <span className="text-white/20">
//                     Different
//                   </span>
//                   <br />

//                   conditions.

//                 </h2>

//               </div>

//               <div>

//                 <div className="mb-6 h-px w-16 bg-[#EE6C1A]" />

//                 <p className="max-w-md text-sm leading-7 text-white/35">
//                   Pest activity can develop in homes, rental properties,
//                   workplaces and commercial premises. The surroundings,
//                   access points and affected areas can all influence the
//                   situation.
//                 </p>

//               </div>

//             </div>

//             {/* RIGHT ENVIRONMENT LIST */}

//             <div className="grid border-y border-white/10 sm:grid-cols-2">

//               <div className="group flex min-h-[250px] flex-col justify-between border-b border-white/10 p-8 transition-colors duration-300 hover:bg-[#151414] sm:border-r sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <Home
//                     size={23}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black text-white/15">
//                     01
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Homes & Flats
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/30">
//                     Residential properties, bedrooms, kitchens, lofts,
//                     garages and other living spaces.
//                   </p>

//                 </div>

//               </div>

//               <div className="group flex min-h-[250px] flex-col justify-between border-b border-white/10 p-8 transition-colors duration-300 hover:bg-[#151414] sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <Building2
//                     size={23}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black text-white/15">
//                     02
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Commercial
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/30">
//                     Offices, shops, workplaces and other customer-facing
//                     or commercial environments.
//                   </p>

//                 </div>

//               </div>

//               <div className="group flex min-h-[250px] flex-col justify-between border-b border-white/10 p-8 transition-colors duration-300 hover:bg-[#151414] sm:border-b-0 sm:border-r sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <ShieldCheck
//                     size={23}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[9px] font-black text-white/15">
//                     03
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Property Care
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/30">
//                     Attention to areas where pests may enter, shelter,
//                     remain active or create recurring concerns.
//                   </p>

//                 </div>

//               </div>

//               <div className="group flex min-h-[250px] flex-col justify-between bg-[#EE6C1A] p-8 text-black transition-colors duration-300 hover:bg-white sm:p-10">

//                 <div className="flex items-center justify-between">

//                   <MapPin
//                     size={23}
//                     strokeWidth={1.4}
//                   />

//                   <span className="text-[9px] font-black">
//                     SM5
//                   </span>

//                 </div>

//                 <div>

//                   <h3 className="text-2xl font-black tracking-[-0.03em]">
//                     Local Coverage
//                   </h3>

//                   <p className="mt-4 text-xs font-semibold leading-6 text-black/55">
//                     {serviceArea} with a local point of contact in
//                     Carshalton.
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           LOCAL SERVICE BAND
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] py-24 sm:py-32">

//         <div className="absolute left-0 top-1/2 hidden h-px w-[20%] bg-[#EE6C1A]/25 lg:block" />

//         <div className="absolute right-0 top-1/2 hidden h-px w-[14%] bg-white/10 lg:block" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">

//           <div className="grid gap-12 border-y border-white/10 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.3em] text-[#EE6C1A]">
//                 05 / Carshalton Coverage
//               </p>

//               <h2 className="mt-6 max-w-5xl text-5xl font-black leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-8xl">

//                 Local knowledge.
//                 <br />

//                 <span className="text-white/20">
//                   Practical response.
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-2xl text-sm leading-7 text-white/35 sm:text-base">
//                 PrimeShield Services Carshalton provides pest control
//                 services for properties across Carshalton and nearby areas.
//                 If you have noticed unwanted activity, tell us what is
//                 happening and where it has been occurring.
//               </p>

//             </div>

//             <div className="min-w-[280px] border-l border-[#EE6C1A] pl-7 sm:min-w-[350px] sm:pl-10">

//               <div className="flex items-start gap-4">

//                 <MapPin
//                   size={20}
//                   className="mt-1 shrink-0 text-[#EE6C1A]"
//                 />

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/25">
//                     Carshalton Address
//                   </p>

//                   <p className="mt-3 text-sm font-black leading-6 text-white/75">
//                     {address}
//                   </p>

//                 </div>

//               </div>

//               <div className="mt-8 border-t border-white/10 pt-7">

//                 <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/25">
//                   Direct Contact
//                 </p>

//                 <a
//                   href="tel:07438756809"
//                   className="mt-3 inline-flex items-center gap-3 text-xl font-black text-[#EE6C1A] transition-colors hover:text-white"
//                 >
//                   <Phone size={17} />
//                   {phone}
//                 </a>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">

//         <div className="pointer-events-none absolute right-[-50px] top-[-70px] select-none text-[240px] font-black leading-none tracking-[-0.13em] text-black/[0.06]">
//           06
//         </div>

//         <div className="relative mx-auto max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14 xl:px-20">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/55">
//                 06 / Start An Enquiry
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.85] tracking-[-0.065em] sm:text-6xl lg:text-8xl">

//                 See a pest.
//                 <br />

//                 <span className="text-black/35">
//                   Tell us about it.
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-2xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 You do not need to identify the exact pest before contacting
//                 us. Describe what you have noticed, where it is happening and
//                 where your property is located.
//               </p>

//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href="tel:07438756809"
//                 className="inline-flex items-center justify-center gap-3 bg-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-black"
//               >
//                 <Phone size={17} />
//                 Call {phone}
//               </a>

//               <Link
//                 to="/contact-us"
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-black transition-all duration-300 hover:bg-black hover:text-white"
//               >
//                 Contact PrimeShield
//                 <ArrowUpRight size={16} />
//               </Link>

//             </div>

//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">

//               <CheckCircle2 size={17} />

//               <span className="text-[9px] font-black uppercase tracking-[0.2em]">
//                 Residential & Commercial
//               </span>

//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">

//               <MapPin size={13} />

//               {serviceArea}

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           ABOUT CALLBACK
//       ========================================================== */}

//       <AboutCallbackSection />

//     </main>
//   );
// };

// export default Services;

// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";

// import {
//   ShieldAlert,
//   ArrowUpRight,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Phone,
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Search,
//   ShieldCheck,
//   Layers3,
//   LocateFixed,
// } from "lucide-react";

// // import AboutCallbackSection from "../components/AboutCallbackSection";
// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [hoveredService, setHoveredService] = useState(null);

//   /* =========================================================
//      PRIME SHIELD SIDCUP DETAILS
//   ========================================================== */

//   const companyName = "PrimeShield Services Sidcup";
//   const phone = "07356 295780";
//   const address = "29 Station Rd, Sidcup DA15 7DZ, United Kingdom";
//   const serviceArea = "Sidcup and nearby areas";

//   /* =========================================================
//      CATEGORIES
//   ========================================================== */

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   /* =========================================================
//      SERVICES
//   ========================================================== */

//   const servicesData = [
//     {
//       id: "01",
//       cat: "Insects",
//       title: "Ant Control Sidcup",
//       image: "/images/ants.webp",
//       icon: Bug,
//       short:
//         "Support for recurring ant activity around kitchens, food areas, entry points and other parts of the property.",
//     },
//     {
//       id: "02",
//       cat: "Insects",
//       title: "Bed Bug Treatment Sidcup",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       short:
//         "Focused treatment support for suspected bed bug activity around bedrooms, furniture, sleeping areas and surrounding spaces.",
//     },
//     {
//       id: "03",
//       cat: "Insects",
//       title: "Carpet Moth Treatment Sidcup",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       short:
//         "Treatment support for carpet moth activity affecting carpets, rugs, wardrobes, furnishings and fabric materials.",
//     },
//     {
//       id: "04",
//       cat: "Insects",
//       title: "Carpet Beetle Control Sidcup",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       short:
//         "Practical control support for carpet beetle activity around fabrics, carpets, furnishings, storage and vulnerable materials.",
//     },
//     {
//       id: "05",
//       cat: "Insects",
//       title: "Cockroach Control Sidcup",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       short:
//         "Targeted cockroach control support for kitchens, food preparation areas, homes, workplaces and commercial premises.",
//     },
//     {
//       id: "06",
//       cat: "Rodents & Wildlife",
//       title: "Rat & Mice Control Sidcup",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       short:
//         "Rodent control support for signs of rats or mice around kitchens, lofts, garages, wall spaces and business properties.",
//     },
//     {
//       id: "07",
//       cat: "Insects",
//       title: "Flea Control Sidcup",
//       image: "/images/flea.webp",
//       icon: Bug,
//       short:
//         "Professional treatment support where flea activity is affecting carpets, furnishings, bedrooms or living areas.",
//     },
//     {
//       id: "08",
//       cat: "Insects",
//       title: "Wasp Nest Removal Sidcup",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       short:
//         "Professional assistance with active wasp nests around roofs, gardens, walls, buildings and other property areas.",
//     },
//     {
//       id: "09",
//       cat: "Insects",
//       title: "Bumble Bee Nest Support Sidcup",
//       image: "/images/bee.webp",
//       icon: Bug,
//       short:
//         "Assessment and practical guidance where a bumble bee nest is creating concern around a residential or commercial property.",
//     },
//     {
//       id: "10",
//       cat: "Rodents & Wildlife",
//       title: "Squirrel Control Sidcup",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       short:
//         "Support for squirrel activity affecting lofts, roof spaces, cavities and other parts of the property structure.",
//     },
//     {
//       id: "11",
//       cat: "Birds & Prevention",
//       title: "Hygiene & Property Proofing Sidcup",
//       image: "/images/hygene.webp",
//       icon: Home,
//       short:
//         "Property-focused measures designed to address vulnerable access areas and pest-related hygiene concerns.",
//     },
//     {
//       id: "12",
//       cat: "Birds & Prevention",
//       title: "Bird Control Services Sidcup",
//       image: "/images/birds.webp",
//       icon: Bird,
//       short:
//         "Bird management and property protection for roofs, ledges, buildings, commercial premises and exposed areas.",
//     },
//   ];

//   /* =========================================================
//      HANDLE ROUTING STATE
//   ========================================================== */

//   useEffect(() => {
//     if (location.state) {
//       const targetCategory = location.state.category || "All";

//       setSelectedCategory(targetCategory);

//       if (location.state.scrollToService) {
//         const timer = setTimeout(() => {
//           const serviceName = location.state.scrollToService;

//           const element = document.querySelector(
//             `[data-title="${serviceName} Sidcup"], [data-title="${serviceName}"]`
//           );

//           if (element) {
//             element.scrollIntoView({
//               behavior: "smooth",
//               block: "center",
//             });
//           }
//         }, 300);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location]);

//   /* =========================================================
//      FILTER SERVICES
//   ========================================================== */

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.cat === selectedCategory
//         );

//   /* =========================================================
//      SERVICE CLICK
//   ========================================================== */

//   const handleServiceClick = () => {
//     navigate("/contact-us");
//   };

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-black font-sans text-white">
//       {/* =========================================================
//           HERO
//       ========================================================== */}

//       <ServicesHeroSection />

//       {/* =========================================================
//           INTRO — NEW VISUAL DIRECTION
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40">
//         <div className="pointer-events-none absolute right-0 top-0 h-full w-px bg-white/[0.04]" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
//             {/* LEFT INDEX */}

//             <div>
//               <div className="flex items-center gap-3">
//                 <span className="h-2 w-2 rounded-full bg-[#EE6C1A]" />

//                 <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30">
//                   {companyName}
//                 </span>
//               </div>

//               <div className="mt-12 flex items-end gap-5">
//                 <span className="text-[100px] font-black leading-[0.7] tracking-[-0.09em] text-[#EE6C1A]/15 sm:text-[150px]">
//                   {String(servicesData.length).padStart(2, "0")}
//                 </span>

//                 <div className="pb-2">
//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/25">
//                     Service
//                   </p>

//                   <p className="mt-2 text-sm font-black uppercase">
//                     Areas Covered
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT TEXT */}

//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#EE6C1A]">
//                 02 / What We Handle
//               </p>

//               <h2 className="mt-6 max-w-5xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-[82px]">
//                 One property.
//                 <br />
//                 <span className="text-white/15">Many possibilities.</span>
//               </h2>

//               <p className="mt-8 max-w-2xl text-sm leading-7 text-white/35 sm:text-base">
//                 Pest activity can look very different from one property to
//                 another. PrimeShield Services Sidcup covers a broad range of
//                 common pest problems, from insects and rodents to birds,
//                 wildlife and property protection.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           CATEGORY NAVIGATION
//       ========================================================== */}

//       <section className="sticky top-0 z-30 border-y border-white/10 bg-black/95 backdrop-blur-md">
//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between">
//             <div className="flex items-center gap-3">
//               <Layers3
//                 size={17}
//                 strokeWidth={1.5}
//                 className="text-[#EE6C1A]"
//               />

//               <div>
//                 <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/45">
//                   Browse Services
//                 </p>

//                 <p className="mt-1 text-[8px] uppercase tracking-[0.18em] text-white/15">
//                   {String(filteredServices.length).padStart(2, "0")} results
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-2">
//               {categories.map((cat) => {
//                 const active = selectedCategory === cat;

//                 return (
//                   <button
//                     key={cat}
//                     onClick={() => setSelectedCategory(cat)}
//                     className={`relative overflow-hidden px-5 py-3 text-[8px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
//                       active
//                         ? "bg-[#EE6C1A] text-black"
//                         : "border border-white/10 text-white/30 hover:border-[#EE6C1A]/50 hover:text-white"
//                     }`}
//                   >
//                     {cat}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           COMPLETELY NEW SERVICE EXPERIENCE

//           NO CARDS
//           NO STANDARD GRID
//           NO ALTERNATING PANELS
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] py-24 sm:py-32 lg:py-40">
//         {/* Decorative vertical axis */}

//         <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/[0.035] lg:block" />

//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           {/* SECTION HEADER */}

//           <div className="relative mb-20 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.34em] text-[#EE6C1A]">
//                 03 / Service Archive
//               </p>

//               <h2 className="mt-5 max-w-4xl text-5xl font-black uppercase leading-[0.84] tracking-[-0.065em] sm:text-6xl lg:text-[88px]">
//                 Choose your
//                 <br />
//                 <span className="text-white/15">problem.</span>
//               </h2>
//             </div>

//             <div className="max-w-xs border-l border-[#EE6C1A] pl-5">
//               <p className="text-xs leading-6 text-white/30">
//                 Select a service to start an enquiry. Each service is designed
//                 around the type of pest activity and the environment involved.
//               </p>
//             </div>
//           </div>

//           {/* =====================================================
//               SERVICE RUNWAY
//           ====================================================== */}

//           <div className="relative">
//             {/* Central line */}

//             <div className="pointer-events-none absolute bottom-0 left-[31px] top-0 w-px bg-white/10 sm:left-[51px] lg:left-1/2 lg:-translate-x-1/2" />

//             <div className="space-y-0">
//               {filteredServices.map((service, index) => {
//                 const Icon = service.icon;
//                 const isHovered = hoveredService === service.id;
//                 const isEven = index % 2 === 0;

//                 return (
//                   <article
//                     key={service.id}
//                     data-title={service.title}
//                     onClick={handleServiceClick}
//                     role="button"
//                     tabIndex={0}
//                     onMouseEnter={() => setHoveredService(service.id)}
//                     onMouseLeave={() => setHoveredService(null)}
//                     onFocus={() => setHoveredService(service.id)}
//                     onBlur={() => setHoveredService(null)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         handleServiceClick();
//                       }
//                     }}
//                     className="group relative cursor-pointer"
//                   >
//                     {/* =================================================
//                         DESKTOP SERVICE ROW
//                     ================================================== */}

//                     <div className="hidden lg:grid lg:grid-cols-[1fr_100px_1fr]">
//                       {/* LEFT SIDE */}

//                       <div
//                         className={`relative flex min-h-[370px] items-center pr-14 transition-all duration-700 ${
//                           isEven ? "lg:order-1" : "lg:order-3"
//                         }`}
//                       >
//                         {isEven ? (
//                           <div className="relative ml-auto w-full max-w-[510px]">
//                             <div
//                               className={`relative h-[300px] overflow-hidden transition-all duration-700 ${
//                                 isHovered
//                                   ? "w-full translate-x-0"
//                                   : "w-[82%] translate-x-8"
//                               }`}
//                             >
//                               <img
//                                 src={service.image}
//                                 alt={`PrimeShield Services Sidcup ${service.title}`}
//                                 className="h-full w-full object-cover grayscale-[15%] transition duration-[900ms] group-hover:scale-105"
//                                 loading="lazy"
//                                 decoding="async"
//                                 onError={(e) => {
//                                   e.currentTarget.style.display = "none";
//                                 }}
//                               />

//                               <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/20" />

//                               <div className="absolute bottom-5 left-6 flex items-center gap-3">
//                                 <Icon
//                                   size={17}
//                                   className="text-[#EE6C1A]"
//                                   strokeWidth={1.5}
//                                 />

//                                 <span className="text-[8px] font-black uppercase tracking-[0.22em] text-white/65">
//                                   {service.cat}
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         ) : (
//                           <div className="relative ml-auto w-full max-w-[510px]">
//                             <div className="relative h-[300px] overflow-hidden">
//                               <img
//                                 src={service.image}
//                                 alt={`PrimeShield Services Sidcup ${service.title}`}
//                                 className="h-full w-full object-cover grayscale-[15%] transition duration-[900ms] group-hover:scale-105"
//                                 loading="lazy"
//                                 decoding="async"
//                                 onError={(e) => {
//                                   e.currentTarget.style.display = "none";
//                                 }}
//                               />

//                               <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-transparent to-black/20" />

//                               <div className="absolute bottom-5 right-6 flex items-center gap-3">
//                                 <span className="text-[8px] font-black uppercase tracking-[0.22em] text-white/65">
//                                   {service.cat}
//                                 </span>

//                                 <Icon
//                                   size={17}
//                                   className="text-[#EE6C1A]"
//                                   strokeWidth={1.5}
//                                 />
//                               </div>
//                             </div>
//                           </div>
//                         )}
//                       </div>

//                       {/* CENTER NODE */}

//                       <div className="relative z-10 flex items-center justify-center lg:order-2">
//                         <div
//                           className={`flex h-[74px] w-[74px] items-center justify-center rounded-full border transition-all duration-500 ${
//                             isHovered
//                               ? "border-[#EE6C1A] bg-[#EE6C1A] text-black scale-110"
//                               : "border-white/15 bg-[#151414] text-white/30"
//                           }`}
//                         >
//                           <span className="text-[11px] font-black">
//                             {service.id}
//                           </span>
//                         </div>
//                       </div>

//                       {/* RIGHT SIDE */}

//                       <div
//                         className={`relative flex min-h-[370px] items-center pl-14 ${
//                           isEven ? "lg:order-3" : "lg:order-1"
//                         }`}
//                       >
//                         <div
//                           className={`w-full max-w-[520px] transition-transform duration-500 ${
//                             isHovered
//                               ? isEven
//                                 ? "translate-x-3"
//                                 : "-translate-x-3"
//                               : ""
//                           }`}
//                         >
//                           <div className="flex items-center gap-4">
//                             <span className="text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                               {String(index + 1).padStart(2, "0")} /{" "}
//                               {service.cat}
//                             </span>

//                             <span className="h-px w-10 bg-white/10" />
//                           </div>

//                           <h3 className="mt-6 text-4xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-white xl:text-5xl">
//                             {service.title}
//                           </h3>

//                           <p className="mt-6 max-w-lg text-sm leading-7 text-white/30">
//                             {service.short}
//                           </p>

//                           <div className="mt-8 flex items-center gap-4">
//                             <span className="text-[8px] font-black uppercase tracking-[0.22em] text-white/20">
//                               Sidcup & nearby areas
//                             </span>

//                             <div
//                               className={`flex h-10 w-10 items-center justify-center border transition-all duration-500 ${
//                                 isHovered
//                                   ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                                   : "border-white/10 text-white/25"
//                               }`}
//                             >
//                               <ArrowUpRight size={16} />
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* =================================================
//                         MOBILE / TABLET VERSION
//                     ================================================== */}

//                     <div className="relative flex min-h-[430px] items-end border-b border-white/10 pl-[65px] py-8 sm:min-h-[480px] sm:pl-[95px] lg:hidden">
//                       {/* Image */}

//                       <div className="absolute inset-y-8 left-[65px] right-0 overflow-hidden sm:left-[95px]">
//                         <img
//                           src={service.image}
//                           alt={`PrimeShield Services Sidcup ${service.title}`}
//                           className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
//                           loading="lazy"
//                           decoding="async"
//                           onError={(e) => {
//                             e.currentTarget.style.display = "none";
//                           }}
//                         />

//                         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
//                       </div>

//                       {/* Number */}

//                       <div
//                         className={`absolute left-0 top-1/2 z-10 flex h-[64px] w-[64px] -translate-y-1/2 items-center justify-center rounded-full border ${
//                           isHovered
//                             ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                             : "border-white/15 bg-[#151414] text-white/40"
//                         }`}
//                       >
//                         <span className="text-[10px] font-black">
//                           {service.id}
//                         </span>
//                       </div>

//                       {/* Content */}

//                       <div className="relative z-10 w-full pb-5 pr-5">
//                         <div className="flex items-center gap-3">
//                           <Icon
//                             size={16}
//                             className="text-[#EE6C1A]"
//                             strokeWidth={1.5}
//                           />

//                           <span className="text-[8px] font-black uppercase tracking-[0.24em] text-white/60">
//                             {service.cat}
//                           </span>
//                         </div>

//                         <h3 className="mt-4 max-w-xl text-3xl font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-4xl">
//                           {service.title}
//                         </h3>

//                         <p className="mt-4 max-w-xl text-xs leading-6 text-white/45">
//                           {service.short}
//                         </p>

//                         <div className="mt-6 flex items-center gap-3">
//                           <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#EE6C1A]">
//                             Discuss Service
//                           </span>

//                           <ArrowUpRight
//                             size={15}
//                             className="text-[#EE6C1A]"
//                           />
//                         </div>
//                       </div>
//                     </div>
//                   </article>
//                 );
//               })}
//             </div>
//           </div>

//           {/* EMPTY STATE */}

//           {filteredServices.length === 0 && (
//             <div className="border border-white/10 bg-black px-6 py-24 text-center">
//               <p className="text-sm font-black uppercase tracking-[0.2em] text-white/50">
//                 No services found in this category.
//               </p>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* =========================================================
//           SERVICE PHILOSOPHY — DIFFERENT VISUAL
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="grid gap-0 border border-white/10 lg:grid-cols-[0.9fr_1.1fr]">
//             {/* LARGE STATEMENT */}

//             <div className="relative overflow-hidden border-b border-white/10 bg-[#151414] p-8 sm:p-12 lg:border-b-0 lg:border-r lg:p-16">
//               <div className="pointer-events-none absolute right-[-80px] top-[-90px] text-[260px] font-black leading-none tracking-[-0.15em] text-white/[0.025]">
//                 PS
//               </div>

//               <p className="relative text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 04 / Our Focus
//               </p>

//               <h2 className="relative mt-8 max-w-xl text-5xl font-black uppercase leading-[0.85] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
//                 The right
//                 <br />
//                 response
//                 <br />
//                 <span className="text-white/15">starts with</span>
//                 <br />
//                 understanding.
//               </h2>
//             </div>

//             {/* THREE PRINCIPLES */}

//             <div className="grid sm:grid-cols-3">
//               <div className="border-b border-white/10 p-7 sm:border-b-0 sm:border-r sm:p-9">
//                 <div className="flex h-11 w-11 items-center justify-center border border-[#EE6C1A]/40">
//                   <Search
//                     size={18}
//                     strokeWidth={1.5}
//                     className="text-[#EE6C1A]"
//                   />
//                 </div>

//                 <p className="mt-9 text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                   01
//                 </p>

//                 <h3 className="mt-3 text-xl font-black uppercase">
//                   Identify
//                 </h3>

//                 <p className="mt-4 text-xs leading-6 text-white/25">
//                   Look at the signs, location and circumstances surrounding
//                   the pest activity.
//                 </p>
//               </div>

//               <div className="border-b border-white/10 p-7 sm:border-b-0 sm:border-r sm:p-9">
//                 <div className="flex h-11 w-11 items-center justify-center border border-[#EE6C1A]/40">
//                   <LocateFixed
//                     size={18}
//                     strokeWidth={1.5}
//                     className="text-[#EE6C1A]"
//                   />
//                 </div>

//                 <p className="mt-9 text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                   02
//                 </p>

//                 <h3 className="mt-3 text-xl font-black uppercase">
//                   Respond
//                 </h3>

//                 <p className="mt-4 text-xs leading-6 text-white/25">
//                   Consider the affected environment and the type of support
//                   the situation may require.
//                 </p>
//               </div>

//               <div className="p-7 sm:p-9">
//                 <div className="flex h-11 w-11 items-center justify-center border border-[#EE6C1A]/40">
//                   <ShieldCheck
//                     size={18}
//                     strokeWidth={1.5}
//                     className="text-[#EE6C1A]"
//                   />
//                 </div>

//                 <p className="mt-9 text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                   03
//                 </p>

//                 <h3 className="mt-3 text-xl font-black uppercase">
//                   Protect
//                 </h3>

//                 <p className="mt-4 text-xs leading-6 text-white/25">
//                   Focus on practical measures that help address the problem
//                   and reduce future pest activity.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           PROPERTY ENVIRONMENTS
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] py-24 sm:py-32 lg:py-40">
//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="mb-14 max-w-3xl">
//             <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//               05 / Where We Work
//             </p>

//             <h2 className="mt-6 text-5xl font-black uppercase leading-[0.86] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
//               Homes.
//               <br />
//               <span className="text-white/15">Businesses.</span>
//               <br />
//               Properties.
//             </h2>
//           </div>

//           <div className="grid gap-px bg-white/10 md:grid-cols-3">
//             {/* HOME */}

//             <div className="group relative min-h-[360px] bg-[#151414] p-8 transition-colors duration-500 hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//               <div className="flex items-start justify-between">
//                 <Home
//                   size={24}
//                   strokeWidth={1.3}
//                   className="text-[#EE6C1A] transition-colors group-hover:text-black"
//                 />

//                 <span className="text-[8px] font-black opacity-20">
//                   01
//                 </span>
//               </div>

//               <div className="absolute bottom-9 left-8 right-8 sm:left-10 sm:right-10">
//                 <h3 className="text-3xl font-black uppercase tracking-[-0.04em]">
//                   Homes & Flats
//                 </h3>

//                 <p className="mt-4 max-w-sm text-xs leading-6 text-white/25 transition-colors group-hover:text-black/55">
//                   Residential properties, bedrooms, kitchens, lofts, garages
//                   and other living spaces across Sidcup.
//                 </p>
//               </div>
//             </div>

//             {/* COMMERCIAL */}

//             <div className="group relative min-h-[360px] bg-[#151414] p-8 transition-colors duration-500 hover:bg-[#EE6C1A] hover:text-black sm:p-10">
//               <div className="flex items-start justify-between">
//                 <Building2
//                   size={24}
//                   strokeWidth={1.3}
//                   className="text-[#EE6C1A] transition-colors group-hover:text-black"
//                 />

//                 <span className="text-[8px] font-black opacity-20">
//                   02
//                 </span>
//               </div>

//               <div className="absolute bottom-9 left-8 right-8 sm:left-10 sm:right-10">
//                 <h3 className="text-3xl font-black uppercase tracking-[-0.04em]">
//                   Commercial
//                 </h3>

//                 <p className="mt-4 max-w-sm text-xs leading-6 text-white/25 transition-colors group-hover:text-black/55">
//                   Offices, shops, workplaces and other commercial environments
//                   where pest activity can become a concern.
//                 </p>
//               </div>
//             </div>

//             {/* LOCAL */}

//             <div className="group relative min-h-[360px] bg-[#EE6C1A] p-8 text-black transition-colors duration-500 hover:bg-black hover:text-white sm:p-10">
//               <div className="flex items-start justify-between">
//                 <MapPin size={24} strokeWidth={1.3} />

//                 <span className="text-[8px] font-black opacity-40">
//                   03
//                 </span>
//               </div>

//               <div className="absolute bottom-9 left-8 right-8 sm:left-10 sm:right-10">
//                 <h3 className="text-3xl font-black uppercase tracking-[-0.04em]">
//                   Sidcup & Nearby
//                 </h3>

//                 <p className="mt-4 max-w-sm text-xs font-semibold leading-6 text-black/55 transition-colors group-hover:text-white/35">
//                   Local pest control support from PrimeShield Services Sidcup
//                   for properties across Sidcup and surrounding areas.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           SIDCUP LOCAL BAND
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-black py-24 sm:py-32">
//         <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14 xl:px-20">
//           <div className="relative overflow-hidden border border-white/10 bg-[#151414]">
//             {/* Giant decorative circle */}

//             <div className="pointer-events-none absolute right-[-120px] top-[-150px] h-[430px] w-[430px] rounded-full border border-[#EE6C1A]/10" />

//             <div className="relative grid lg:grid-cols-[1fr_0.8fr]">
//               <div className="border-b border-white/10 p-8 sm:p-12 lg:border-b-0 lg:border-r lg:p-16">
//                 <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                   06 / Local Service
//                 </p>

//                 <h2 className="mt-7 max-w-4xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                   Pest control
//                   <br />
//                   <span className="text-white/15">in Sidcup.</span>
//                 </h2>

//                 <p className="mt-8 max-w-xl text-sm leading-7 text-white/30">
//                   PrimeShield Services Sidcup provides practical pest control
//                   support for homes, flats, rental properties, workplaces and
//                   commercial premises across Sidcup and nearby areas.
//                 </p>
//               </div>

//               <div className="p-8 sm:p-12 lg:p-16">
//                 <div className="flex items-start gap-4">
//                   <MapPin
//                     size={20}
//                     className="mt-1 shrink-0 text-[#EE6C1A]"
//                   />

//                   <div>
//                     <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/20">
//                       Local Address
//                     </p>

//                     <p className="mt-3 max-w-sm text-sm font-black leading-6 text-white/65">
//                       {address}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-10 border-t border-white/10 pt-8">
//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-white/20">
//                     Direct Enquiries
//                   </p>

//                   <a
//                     href="tel:07356295780"
//                     className="mt-3 flex items-center gap-3 text-2xl font-black text-[#EE6C1A] transition-colors hover:text-white"
//                   >
//                     <Phone size={18} />
//                     {phone}
//                   </a>
//                 </div>

//                 <div className="mt-8 flex items-center gap-3">
//                   <CheckCircle2
//                     size={16}
//                     className="text-[#EE6C1A]"
//                   />

//                   <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/35">
//                     {serviceArea}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-black">
//         <div className="pointer-events-none absolute right-[-80px] top-[-120px] text-[300px] font-black leading-none tracking-[-0.15em] text-black/[0.055]">
//           07
//         </div>

//         <div className="relative mx-auto max-w-[1500px] px-5 py-24 sm:px-8 sm:py-32 lg:px-14 xl:px-20">
//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
//             <div>
//               <p className="text-[9px] font-black uppercase tracking-[0.35em] text-black/55">
//                 07 / Start An Enquiry
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black uppercase leading-[0.84] tracking-[-0.065em] sm:text-6xl lg:text-[88px]">
//                 Not sure what
//                 <br />
//                 <span className="text-black/30">you are dealing with?</span>
//               </h2>

//               <p className="mt-8 max-w-2xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 You do not need to know the exact pest before getting in
//                 touch. Tell PrimeShield Services Sidcup what you have noticed,
//                 where it is happening and where your property is located.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3">
//               <a
//                 href="tel:07356295780"
//                 className="inline-flex items-center justify-center gap-3 bg-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-black"
//               >
//                 <Phone size={17} />
//                 Call {phone}
//               </a>

//               <button
//                 onClick={() => navigate("/contact-us")}
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-black transition-all duration-300 hover:bg-black hover:text-white"
//               >
//                 Contact PrimeShield
//                 <ArrowUpRight size={16} />
//               </button>
//             </div>
//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">
//             <div className="flex items-center gap-3">
//               <CheckCircle2 size={17} />

//               <span className="text-[9px] font-black uppercase tracking-[0.2em]">
//                 Residential & Commercial
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">
//               <MapPin size={13} />
//               {serviceArea}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* =========================================================
//           CALLBACK
//       ========================================================== */}

//       {/* <AboutCallbackSection /> */}
//     </main>
//   );
// };

// export default Services;

// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion } from "framer-motion";

// import {
//   ShieldAlert,
//   ArrowUpRight,
//   Bug,
//   Rat,
//   Bird,
//   Sparkles,
//   Home,
//   Phone,
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Search,
//   ShieldCheck,
//   Layers3,
//   LocateFixed,
//   MousePointer2,
// } from "lucide-react";

// import ServicesHeroSection from "../components/ServicesHeroSection";

// const Services = () => {
//   const location = useLocation();

//   const [selectedCategory, setSelectedCategory] = useState("All");

//   /* =========================================================
//      PRIME SHIELD PIMLICO DETAILS
//   ========================================================== */

//   const companyName = "PrimeShield Pimlico";

//   const phone = "+44 7405 203539";

//   const address =
//     "91 Cambridge St, Pimlico, London SW1V 4PY, United Kingdom";

//   const serviceArea = "Pimlico and nearby areas";

//   /* =========================================================
//      CATEGORIES
//   ========================================================== */

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   /* =========================================================
//      SERVICES
//   ========================================================== */

//   const servicesData = [
//     {
//       id: "01",
//       category: "Insects",
//       title: "Ant Control Pimlico",
//       image: "/images/ants.webp",
//       icon: Bug,
//       text:
//         "Practical ant control for activity around kitchens, food areas, cupboards, entrances and other parts of Pimlico properties.",
//     },

//     {
//       id: "02",
//       category: "Insects",
//       title: "Bed Bug Treatment Pimlico",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       text:
//         "Focused support for suspected bed bug activity around bedrooms, beds, furniture, upholstery and nearby living spaces.",
//     },

//     {
//       id: "03",
//       category: "Insects",
//       title: "Carpet Moth Treatment Pimlico",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       text:
//         "Targeted treatment support where carpet moth activity is affecting carpets, rugs, wardrobes, furnishings or fabrics.",
//     },

//     {
//       id: "04",
//       category: "Insects",
//       title: "Carpet Beetle Control Pimlico",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       text:
//         "Professional control for carpet beetle activity around carpets, fabrics, furnishings, storage areas and vulnerable materials.",
//     },

//     {
//       id: "05",
//       category: "Insects",
//       title: "Cockroach Control Pimlico",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       text:
//         "Focused cockroach control for kitchens, food preparation areas, flats, homes, workplaces and commercial premises.",
//     },

//     {
//       id: "06",
//       category: "Rodents & Wildlife",
//       title: "Rat & Mice Control Pimlico",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       text:
//         "Rodent control for signs of rats or mice around kitchens, cupboards, lofts, wall spaces, communal areas and businesses.",
//     },

//     {
//       id: "07",
//       category: "Insects",
//       title: "Flea Control Pimlico",
//       image: "/images/flea.webp",
//       icon: Bug,
//       text:
//         "Treatment support for flea activity affecting carpets, furniture, bedrooms, living rooms and other occupied areas.",
//     },

//     {
//       id: "08",
//       category: "Insects",
//       title: "Wasp Nest Removal Pimlico",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       text:
//         "Professional assistance with active wasp nests around roofs, gardens, walls, extensions, outbuildings and properties.",
//     },

//     {
//       id: "09",
//       category: "Insects",
//       title: "Bumble Bee Nest Support Pimlico",
//       image: "/images/bee.webp",
//       icon: Bug,
//       text:
//         "Assessment and practical guidance when a bumble bee nest is causing concern around a home, garden or commercial property.",
//     },

//     {
//       id: "10",
//       category: "Rodents & Wildlife",
//       title: "Squirrel Control Pimlico",
//       image: "/images/squirrel.webp",
//       icon: Rat,
//       text:
//         "Support for squirrel activity affecting roof spaces, lofts, cavities and other areas where wildlife can gain access.",
//     },

//     {
//       id: "11",
//       category: "Birds & Prevention",
//       title: "Hygiene & Property Proofing Pimlico",
//       image: "/images/hygene.webp",
//       icon: Home,
//       text:
//         "Practical property measures designed around vulnerable access points, pest entry routes and hygiene concerns.",
//     },

//     {
//       id: "12",
//       category: "Birds & Prevention",
//       title: "Bird Control Services Pimlico",
//       image: "/images/birds.webp",
//       icon: Bird,
//       text:
//         "Bird management and property protection for roofs, ledges, buildings, commercial premises and exposed areas.",
//     },
//   ];

//   /* =========================================================
//      HANDLE ROUTING STATE
//   ========================================================== */

//   useEffect(() => {
//     if (!location.state) return;

//     const targetCategory = location.state.category || "All";

//     if (categories.includes(targetCategory)) {
//       setSelectedCategory(targetCategory);
//     }

//     if (location.state.scrollToService) {
//       const timer = setTimeout(() => {
//         const serviceName = location.state.scrollToService;

//         const element = document.querySelector(
//           `[data-title="${serviceName} Pimlico"], [data-title="${serviceName}"]`
//         );

//         if (element) {
//           element.scrollIntoView({
//             behavior: "smooth",
//             block: "center",
//           });
//         }
//       }, 300);

//       return () => clearTimeout(timer);
//     }
//   }, [location]);

//   /* =========================================================
//      FILTER
//   ========================================================== */

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.category === selectedCategory
//         );

//   /* =========================================================
//      ORGANIC CARD STYLES
//   ========================================================== */

//   const rotations = [
//     "md:-rotate-2",
//     "md:rotate-1",
//     "md:-rotate-1",
//     "md:rotate-2",
//     "md:-rotate-1",
//     "md:rotate-1",
//   ];

//   const shapes = [
//     "rounded-[58%_42%_55%_45%/42%_55%_45%_58%]",
//     "rounded-[42%_58%_46%_54%/58%_40%_60%_42%]",
//     "rounded-[52%_48%_40%_60%/45%_62%_38%_55%]",
//     "rounded-[45%_55%_60%_40%/52%_40%_60%_48%]",
//     "rounded-[60%_40%_48%_52%/40%_58%_42%_60%]",
//     "rounded-[48%_52%_55%_45%/60%_42%_58%_40%]",
//   ];

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-[#050505] font-sans text-[#E8E3DE]">

//       {/* =========================================================
//           HERO
//       ========================================================== */}

//       <ServicesHeroSection />

//       {/* =========================================================
//           INTRO / SERVICE DIRECTORY
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#E8E3DE] py-24 text-[#050505] sm:py-28 lg:py-36">

//         <div className="pointer-events-none absolute -left-32 top-16 h-72 w-72 rounded-full border border-black/10" />

//         <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full border border-black/10" />

//         <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">

//           <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">

//             <div>

//               <div className="flex items-center gap-3">

//                 <span className="h-2 w-2 rounded-full bg-[#EE6C1A]" />

//                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-black/40">
//                   {companyName}
//                 </span>

//               </div>

//               <p className="mt-10 text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 01 · What we deal with
//               </p>

//               <h2 className="mt-6 max-w-xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.055em] sm:text-5xl lg:text-[4.4rem]">
//                 Pest problems

//                 <span className="block text-black/20">
//                   rarely stay simple.
//                 </span>
//               </h2>

//             </div>

//             <div className="max-w-xl lg:justify-self-end">

//               <p className="text-sm leading-7 text-black/55 sm:text-base">
//                 From insects appearing in kitchens to rodents moving through
//                 hidden spaces, pest activity can affect every type of
//                 property. PrimeShield Pimlico provides focused support across
//                 Pimlico and nearby areas, with services selected around the
//                 problem rather than a one-size-fits-all approach.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">

//                 <div className="border border-black/10 px-4 py-3">
//                   <span className="text-[8px] font-black uppercase tracking-[0.2em]">
//                     {servicesData.length} Services
//                   </span>
//                 </div>

//                 <div className="border border-black/10 px-4 py-3">
//                   <span className="text-[8px] font-black uppercase tracking-[0.2em]">
//                     Residential
//                   </span>
//                 </div>

//                 <div className="border border-black/10 px-4 py-3">
//                   <span className="text-[8px] font-black uppercase tracking-[0.2em]">
//                     Commercial
//                   </span>
//                 </div>

//               </div>

//             </div>

//           </div>

//           {/* =====================================================
//               CATEGORY FILTER
//           ====================================================== */}

//           <div className="mt-20 border-t border-black/10 pt-6 lg:mt-24">

//             <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

//               <div className="flex items-center gap-3">

//                 <Layers3
//                   size={17}
//                   strokeWidth={1.5}
//                   className="text-[#EE6C1A]"
//                 />

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.28em]">
//                     Explore services
//                   </p>

//                   <p className="mt-1 text-[8px] uppercase tracking-[0.18em] text-black/30">
//                     {String(filteredServices.length).padStart(2, "0")} shown
//                   </p>

//                 </div>

//               </div>

//               <div className="flex flex-wrap gap-2">

//                 {categories.map((category) => {

//                   const active = selectedCategory === category;

//                   return (
//                     <button
//                       key={category}
//                       type="button"
//                       onClick={() => setSelectedCategory(category)}
//                       className={`border px-5 py-3 text-[8px] font-black uppercase tracking-[0.15em] transition-all duration-300 ${
//                         active
//                           ? "border-[#EE6C1A] bg-[#EE6C1A] text-black"
//                           : "border-black/10 text-black/45 hover:border-[#EE6C1A] hover:text-black"
//                       }`}
//                     >
//                       {category}
//                     </button>
//                   );

//                 })}

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           ORGANIC SERVICE COLLECTION
//           DARK #151414
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#151414] pb-28 pt-16 text-[#E8E3DE] sm:pb-36 sm:pt-20 lg:pb-44">

//         {/* Decorative circles */}

//         <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full border border-white/[0.04]" />

//         <div className="pointer-events-none absolute right-[-180px] top-[35%] h-[520px] w-[520px] rounded-full border border-[#EE6C1A]/[0.06]" />

//         <div className="pointer-events-none absolute bottom-[-180px] left-[35%] h-[400px] w-[400px] rounded-full border border-white/[0.035]" />

//         <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">

//           {/* SECTION HEADER */}

//           <div className="mb-20 flex flex-col gap-8 border-t border-white/10 pt-8 sm:mb-24 lg:flex-row lg:items-end lg:justify-between">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 02 · Our services
//               </p>

//               <h2 className="mt-6 max-w-4xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-[6rem]">

//                 Different pests.

//                 <br />

//                 <span className="text-white/15">
//                   Different problems.
//                 </span>

//               </h2>

//             </div>

//             <div className="max-w-sm lg:pb-2">

//               <p className="text-sm leading-7 text-white/35">
//                 Explore the pest-control services available from PrimeShield
//                 Pimlico. Every service is built around the type of pest,
//                 where activity is appearing and the property involved.
//               </p>

//             </div>

//           </div>

//           {/* SERVICE GRID */}

//           <div className="grid gap-20 md:grid-cols-2 md:gap-x-10 md:gap-y-28 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-32">

//             {filteredServices.map((service, index) => {

//               const Icon = service.icon;

//               const shape = shapes[index % shapes.length];

//               const rotation = rotations[index % rotations.length];

//               return (
//                 <Link
//                   key={service.id}
//                   to="/contact-us/"
//                   data-title={service.title}
//                   className={`group block h-full ${rotation}`}
//                 >

//                   <motion.article
//                     whileHover={{
//                       y: -10,
//                       rotate: 0,
//                     }}
//                     transition={{
//                       duration: 0.35,
//                       ease: "easeOut",
//                     }}
//                     className="relative h-full cursor-pointer"
//                   >

//                     {/* =================================================
//                         ORGANIC IMAGE
//                     ================================================== */}

//                     <div className="relative mx-auto h-[285px] w-[285px] max-w-full sm:h-[315px] sm:w-[315px]">

//                       <div
//                         className={`absolute inset-0 overflow-hidden bg-[#050505] ${shape}`}
//                       >

//                         <img
//                           src={service.image}
//                           alt={`PrimeShield Pimlico ${service.title}`}
//                           className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
//                           loading="lazy"
//                           decoding="async"
//                           onError={(e) => {
//                             e.currentTarget.style.display = "none";
//                           }}
//                         />

//                         {/* Image overlay */}

//                         <div className="absolute inset-0 bg-black/20 transition duration-500 group-hover:bg-black/5" />

//                         {/* Orange hover wash */}

//                         <div className="absolute inset-0 bg-[#EE6C1A]/10 opacity-0 transition duration-500 group-hover:opacity-100" />

//                       </div>

//                       {/* NUMBER */}

//                       <span className="absolute -left-2 top-5 text-[10px] font-black tracking-[0.18em] text-[#EE6C1A]">
//                         {service.id}
//                       </span>

//                       {/* ICON */}

//                       <div className="absolute -bottom-3 -right-2 flex h-14 w-14 items-center justify-center rounded-full bg-[#EE6C1A] text-[#050505] shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition duration-300 group-hover:scale-110 group-hover:rotate-6">

//                         <Icon
//                           size={19}
//                           strokeWidth={1.7}
//                         />

//                       </div>

//                       {/* Decorative ring */}

//                       <div className="absolute -bottom-7 -right-6 h-20 w-20 rounded-full border border-[#EE6C1A]/20 transition duration-500 group-hover:scale-125" />

//                     </div>

//                     {/* =================================================
//                         SERVICE CONTENT
//                     ================================================== */}

//                     <div className="mt-11 px-3 text-center">

//                       {/* Category */}

//                       <div className="flex items-center justify-center gap-3">

//                         <span className="h-px w-5 bg-[#EE6C1A]/50" />

//                         <p className="text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                           {service.category}
//                         </p>

//                         <span className="h-px w-5 bg-[#EE6C1A]/50" />

//                       </div>

//                       {/* Title */}

//                       <h3 className="mt-4 text-2xl font-black leading-[1] tracking-[-0.045em] text-[#E8E3DE] transition-colors duration-300 group-hover:text-[#EE6C1A] sm:text-[1.65rem]">
//                         {service.title}
//                       </h3>

//                       {/* Description */}

//                       <p className="mx-auto mt-5 max-w-[330px] text-xs leading-6 text-white/35 transition-colors duration-300 group-hover:text-white/50">
//                         {service.text}
//                       </p>

//                       {/* CTA */}

//                       <div className="mt-7 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-white/50 transition-all duration-300 group-hover:gap-3 group-hover:text-[#EE6C1A]">

//                         View service

//                         <ArrowUpRight
//                           size={14}
//                           strokeWidth={2}
//                         />

//                       </div>

//                     </div>

//                     {/* Bottom line */}

//                     <div className="mx-auto mt-8 h-px w-10 bg-white/10 transition-all duration-500 group-hover:w-20 group-hover:bg-[#EE6C1A]" />

//                   </motion.article>

//                 </Link>
//               );

//             })}

//           </div>

//           {/* EMPTY STATE */}

//           {filteredServices.length === 0 && (
//             <div className="py-24 text-center">

//               <p className="text-sm font-black uppercase tracking-[0.2em] text-white/30">
//                 No services found in this category.
//               </p>

//             </div>
//           )}

//         </div>

//       </section>

//       {/* =========================================================
//           SERVICE APPROACH
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#050505] py-24 sm:py-32 lg:py-40">

//         <div className="pointer-events-none absolute left-[-180px] top-[-180px] h-[500px] w-[500px] rounded-full border border-[#EE6C1A]/10" />

//         <div className="pointer-events-none absolute bottom-[-220px] right-[-160px] h-[560px] w-[560px] rounded-full border border-white/[0.05]" />

//         <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">

//           <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 03 · How we approach it
//               </p>

//               <h2 className="mt-6 max-w-xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.065em] sm:text-6xl lg:text-[5.2rem]">

//                 See the

//                 <br />

//                 <span className="text-white/15">
//                   problem.
//                 </span>

//                 <br />

//                 Understand

//                 <br />

//                 the property.

//               </h2>

//             </div>

//             <div className="lg:pt-10">

//               <p className="max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
//                 Effective pest control is not only about identifying what has
//                 been seen. Location, access, property conditions and the
//                 pattern of activity can all influence what happens next.
//                 PrimeShield Pimlico keeps the process focused, practical and
//                 clear.
//               </p>

//               <div className="mt-12 grid border-t border-white/10 sm:grid-cols-3">

//                 {/* IDENTIFY */}

//                 <div className="border-b border-white/10 py-8 sm:border-b-0 sm:border-r sm:pr-7">

//                   <Search
//                     size={20}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <p className="mt-7 text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                     01
//                   </p>

//                   <h3 className="mt-3 text-xl font-black uppercase">
//                     Identify
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/25">
//                     Understand the signs and where activity has been noticed.
//                   </p>

//                 </div>

//                 {/* ASSESS */}

//                 <div className="border-b border-white/10 py-8 sm:border-b-0 sm:border-r sm:px-7">

//                   <LocateFixed
//                     size={20}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <p className="mt-7 text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                     02
//                   </p>

//                   <h3 className="mt-3 text-xl font-black uppercase">
//                     Assess
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/25">
//                     Consider the surrounding environment and likely access
//                     points.
//                   </p>

//                 </div>

//                 {/* RESPOND */}

//                 <div className="py-8 sm:pl-7">

//                   <ShieldCheck
//                     size={20}
//                     strokeWidth={1.4}
//                     className="text-[#EE6C1A]"
//                   />

//                   <p className="mt-7 text-[8px] font-black uppercase tracking-[0.28em] text-[#EE6C1A]">
//                     03
//                   </p>

//                   <h3 className="mt-3 text-xl font-black uppercase">
//                     Respond
//                   </h3>

//                   <p className="mt-4 text-xs leading-6 text-white/25">
//                     Match the response to the pest issue and property
//                     involved.
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           PROPERTY TYPES
//       ========================================================== */}

//       <section className="bg-[#151414] py-24 sm:py-32 lg:py-40">

//         <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">

//           <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 04 · Property types
//               </p>

//               <h2 className="mt-6 max-w-3xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.06em] sm:text-6xl lg:text-[5.8rem]">

//                 Different

//                 <br />

//                 buildings.

//                 <br />

//                 <span className="text-white/15">
//                   Different needs.
//                 </span>

//               </h2>

//             </div>

//             <p className="max-w-sm text-sm leading-7 text-white/30">
//               Pest activity can behave differently in a flat, family home,
//               workplace or shared building. Our services are available for
//               residential and commercial properties across Pimlico and nearby
//               areas.
//             </p>

//           </div>

//           <div className="mt-20 grid gap-px bg-white/10 md:grid-cols-3">

//             {/* RESIDENTIAL */}

//             <div className="group relative min-h-[380px] bg-[#151414] p-8 transition-all duration-500 hover:bg-[#E8E3DE] hover:text-[#050505] sm:p-10">

//               <div className="flex items-start justify-between">

//                 <Home
//                   size={25}
//                   strokeWidth={1.3}
//                   className="text-[#EE6C1A]"
//                 />

//                 <span className="text-[8px] font-black text-white/20 group-hover:text-black/20">
//                   01
//                 </span>

//               </div>

//               <div className="absolute bottom-9 left-8 right-8 sm:left-10 sm:right-10">

//                 <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A]">
//                   Residential
//                 </p>

//                 <h3 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em]">
//                   Homes & Flats
//                 </h3>

//                 <p className="mt-4 text-xs leading-6 text-white/25 transition-colors group-hover:text-black/50">
//                   Pest-control support for homes, flats, bedrooms, kitchens,
//                   lofts, garages and other residential spaces.
//                 </p>

//               </div>

//             </div>

//             {/* COMMERCIAL */}

//             <div className="group relative min-h-[380px] bg-[#151414] p-8 transition-all duration-500 hover:bg-[#EE6C1A] hover:text-black sm:p-10">

//               <div className="flex items-start justify-between">

//                 <Building2
//                   size={25}
//                   strokeWidth={1.3}
//                   className="text-[#EE6C1A] transition-colors group-hover:text-black"
//                 />

//                 <span className="text-[8px] font-black text-white/20 group-hover:text-black/30">
//                   02
//                 </span>

//               </div>

//               <div className="absolute bottom-9 left-8 right-8 sm:left-10 sm:right-10">

//                 <p className="text-[8px] font-black uppercase tracking-[0.25em] text-[#EE6C1A] group-hover:text-black/60">
//                   Commercial
//                 </p>

//                 <h3 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em]">
//                   Workplaces
//                 </h3>

//                 <p className="mt-4 text-xs leading-6 text-white/25 transition-colors group-hover:text-black/55">
//                   Support for offices, shops, workplaces, communal areas and
//                   other commercial environments.
//                 </p>

//               </div>

//             </div>

//             {/* LOCAL */}

//             <div className="group relative min-h-[380px] bg-[#EE6C1A] p-8 text-black transition-all duration-500 hover:bg-[#E8E3DE] sm:p-10">

//               <div className="flex items-start justify-between">

//                 <MapPin
//                   size={25}
//                   strokeWidth={1.3}
//                 />

//                 <span className="text-[8px] font-black opacity-40">
//                   03
//                 </span>

//               </div>

//               <div className="absolute bottom-9 left-8 right-8 sm:left-10 sm:right-10">

//                 <p className="text-[8px] font-black uppercase tracking-[0.25em] text-black/45">
//                   Local coverage
//                 </p>

//                 <h3 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em]">
//                   Pimlico & Nearby
//                 </h3>

//                 <p className="mt-4 text-xs font-semibold leading-6 text-black/55">
//                   Local pest-control support from PrimeShield Pimlico for
//                   properties across Pimlico and surrounding areas.
//                 </p>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           LOCAL PIMLICO
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#E8E3DE] py-24 text-[#050505] sm:py-32 lg:py-40">

//         <div className="pointer-events-none absolute right-[-150px] top-[-180px] text-[280px] font-black leading-none tracking-[-0.14em] text-black/[0.035]">
//           SW1V
//         </div>

//         <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">

//           <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 05 · Local coverage
//               </p>

//               <h2 className="mt-6 max-w-5xl text-6xl font-black uppercase leading-[0.8] tracking-[-0.07em] sm:text-7xl lg:text-[9rem]">
//                 PIMLICO
//               </h2>

//               <div className="mt-8 flex flex-wrap gap-2">

//                 <span className="border border-black/10 px-4 py-3 text-[8px] font-black uppercase tracking-[0.2em]">
//                   SW1V
//                 </span>

//                 <span className="border border-black/10 px-4 py-3 text-[8px] font-black uppercase tracking-[0.2em]">
//                   Pimlico
//                 </span>

//                 <span className="border border-black/10 px-4 py-3 text-[8px] font-black uppercase tracking-[0.2em]">
//                   Nearby Areas
//                 </span>

//               </div>

//             </div>

//             <div className="border-t border-black/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">

//               <div className="flex items-start gap-4">

//                 <MapPin
//                   size={20}
//                   className="mt-1 shrink-0 text-[#EE6C1A]"
//                 />

//                 <div>

//                   <p className="text-[8px] font-black uppercase tracking-[0.28em] text-black/35">
//                     Local address
//                   </p>

//                   <p className="mt-3 text-sm font-black leading-6">
//                     {address}
//                   </p>

//                 </div>

//               </div>

//               <div className="mt-9 border-t border-black/10 pt-8">

//                 <p className="text-[8px] font-black uppercase tracking-[0.28em] text-black/35">
//                   Direct enquiries
//                 </p>

//                 <a
//                   href="tel:+447405203539"
//                   className="mt-3 flex items-center gap-3 text-2xl font-black text-[#EE6C1A] transition hover:text-black"
//                 >
//                   <Phone size={18} />
//                   {phone}
//                 </a>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           QUICK SERVICE GUIDE
//       ========================================================== */}

//       <section className="bg-[#050505] py-24 sm:py-32">

//         <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">

//           <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.32em] text-[#EE6C1A]">
//                 06 · Need help choosing?
//               </p>

//               <h2 className="mt-6 max-w-lg text-5xl font-black uppercase leading-[0.85] tracking-[-0.065em] sm:text-6xl">

//                 Start with

//                 <br />

//                 <span className="text-white/15">
//                   what you've seen.
//                 </span>

//               </h2>

//             </div>

//             <div className="border-t border-white/10">

//               {/* ITEM 01 */}

//               <div className="flex gap-6 border-b border-white/10 py-7">

//                 <MousePointer2
//                   size={18}
//                   className="mt-1 shrink-0 text-[#EE6C1A]"
//                 />

//                 <div>

//                   <h3 className="text-lg font-black uppercase">
//                     Not sure which service you need?
//                   </h3>

//                   <p className="mt-3 max-w-2xl text-xs leading-6 text-white/30">
//                     You do not have to identify the exact pest before making
//                     contact. Tell us what you have noticed, where it is
//                     happening and what type of property you have.
//                   </p>

//                 </div>

//               </div>

//               {/* ITEM 02 */}

//               <div className="flex gap-6 border-b border-white/10 py-7">

//                 <ShieldCheck
//                   size={18}
//                   className="mt-1 shrink-0 text-[#EE6C1A]"
//                 />

//                 <div>

//                   <h3 className="text-lg font-black uppercase">
//                     Residential or commercial
//                   </h3>

//                   <p className="mt-3 max-w-2xl text-xs leading-6 text-white/30">
//                     PrimeShield Pimlico provides pest-control support for
//                     homes, flats, rental properties, workplaces and commercial
//                     premises across the local service area.
//                   </p>

//                 </div>

//               </div>

//               {/* ITEM 03 */}

//               <div className="flex gap-6 py-7">

//                 <CheckCircle2
//                   size={18}
//                   className="mt-1 shrink-0 text-[#EE6C1A]"
//                 />

//                 <div>

//                   <h3 className="text-lg font-black uppercase">
//                     Clear next steps
//                   </h3>

//                   <p className="mt-3 max-w-2xl text-xs leading-6 text-white/30">
//                     Once you get in touch, the pest issue and property can be
//                     discussed so the next step is clear.
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>

//       {/* =========================================================
//           FINAL CTA
//       ========================================================== */}

//       <section className="relative overflow-hidden bg-[#EE6C1A] text-[#050505]">

//         <div className="pointer-events-none absolute -right-24 -top-28 text-[280px] font-black leading-none tracking-[-0.15em] text-black/[0.05]">
//           PS
//         </div>

//         <div className="relative mx-auto max-w-[1380px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>

//               <p className="text-[9px] font-black uppercase tracking-[0.34em] text-black/55">
//                 07 · Start an enquiry
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black uppercase leading-[0.83] tracking-[-0.07em] sm:text-6xl lg:text-[6.5rem]">

//                 Something

//                 <br />

//                 <span className="text-black/25">
//                   unwanted moved in?
//                 </span>

//               </h2>

//               <p className="mt-8 max-w-2xl text-sm font-semibold leading-7 text-black/55 sm:text-base">
//                 Tell PrimeShield Pimlico what you have noticed and where the
//                 activity is occurring. You do not need to know exactly which
//                 pest you are dealing with before getting in touch.
//               </p>

//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href="tel:+447405203539"
//                 className="inline-flex items-center justify-center gap-3 bg-[#050505] px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-black"
//               >
//                 <Phone size={17} />
//                 Call {phone}
//               </a>

//               <Link
//                 to="/contact-us/"
//                 className="inline-flex items-center justify-center gap-3 border-2 border-black px-8 py-5 text-xs font-black uppercase tracking-[0.18em] text-black transition hover:bg-black hover:text-white"
//               >
//                 Contact PrimeShield
//                 <ArrowUpRight size={16} />
//               </Link>

//             </div>

//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-black/20 pt-6 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">

//               <CheckCircle2 size={17} />

//               <span className="text-[9px] font-black uppercase tracking-[0.2em]">
//                 Residential & Commercial
//               </span>

//             </div>

//             <div className="flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.18em] text-black/50">

//               <MapPin size={13} />

//               {serviceArea}

//             </div>

//           </div>

//         </div>

//       </section>

//     </main>
//   );
// };

// export default Services;

// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   ArrowUpRight,
//   ArrowRight,
//   Bug,
//   Rat,
//   Bird,
//   Home,
//   Phone,
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Search,
//   ShieldCheck,
//   Layers3,
//   Menu,
//   X,
//   Sparkles,
//   ShieldAlert,
//   Mouse,
// } from "lucide-react";

// const Services = () => {
//   const location = useLocation();

//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const companyName = "Knockout Pest Control";
//   const phone = "074 389 85903";
//   const phoneHref = "tel:07438985903";
//   const email = "info@knockoutpestcontrol.uk";
//   const emailHref = "mailto:info@knockoutpestcontrol.uk";
//   const address = "Tooting, London";
//   const serviceArea = "Tooting and surrounding London areas";

//   const categories = [
//     "All",
//     "Insects",
//     "Rodents & Wildlife",
//     "Birds & Prevention",
//   ];

//   const servicesData = [
//     {
//       id: "01",
//       category: "Insects",
//       title: "Ant Control",
//       subtitle: "Ant activity",
//       image: "/images/ants.webp",
//       icon: Bug,
//       text: "Deal with ant activity around kitchens, food storage areas, cupboards, entrances and other parts of your property.",
//       detail: "For homes and businesses",
//     },
//     {
//       id: "02",
//       category: "Insects",
//       title: "Bed Bug Treatment",
//       subtitle: "Bed bugs",
//       image: "/images/bedbugs.webp",
//       icon: Bug,
//       text: "Focused treatment for suspected bed bug activity around beds, mattresses, furniture, upholstery and bedrooms.",
//       detail: "Targeted indoor treatment",
//     },
//     {
//       id: "03",
//       category: "Insects",
//       title: "Carpet Moth Treatment",
//       subtitle: "Carpet moths",
//       image: "/images/moths.webp",
//       icon: Sparkles,
//       text: "Treatment support for carpet moth problems affecting rugs, carpets, wardrobes, furnishings and stored fabrics.",
//       detail: "Protect carpets and fabrics",
//     },
//     {
//       id: "04",
//       category: "Insects",
//       title: "Carpet Beetle Control",
//       subtitle: "Carpet beetles",
//       image: "/images/beetle.webp",
//       icon: Bug,
//       text: "Address carpet beetle activity around soft furnishings, clothing, carpets, storage spaces and vulnerable materials.",
//       detail: "Inspection and treatment",
//     },
//     {
//       id: "05",
//       category: "Insects",
//       title: "Cockroach Control",
//       subtitle: "Cockroaches",
//       image: "/images/cockroach.webp",
//       icon: Bug,
//       text: "Professional help with cockroach activity in kitchens, food preparation spaces, homes, flats and commercial premises.",
//       detail: "Domestic and commercial",
//     },
//     {
//       id: "06",
//       category: "Rodents & Wildlife",
//       title: "Rat & Mice Control",
//       subtitle: "Rodent control",
//       image: "/images/rodents.webp",
//       icon: Rat,
//       text: "Respond to signs of rats and mice in kitchens, lofts, cupboards, wall cavities, communal spaces and workplaces.",
//       detail: "Identify activity and access",
//     },
//     {
//       id: "07",
//       category: "Insects",
//       title: "Flea Control",
//       subtitle: "Flea treatment",
//       image: "/images/flea.webp",
//       icon: Bug,
//       text: "Treatment support for flea activity affecting carpets, furniture, bedrooms, living areas and other indoor spaces.",
//       detail: "Indoor pest treatment",
//     },
//     {
//       id: "08",
//       category: "Insects",
//       title: "Wasp Nest Removal",
//       subtitle: "Wasp nests",
//       image: "/images/wasps.webp",
//       icon: ShieldAlert,
//       text: "Professional assistance with active wasp nests around roof spaces, gardens, walls, extensions and outbuildings.",
//       detail: "Help with active nests",
//     },
//     {
//       id: "09",
//       category: "Insects",
//       title: "Bumble Bee Nest Support",
//       subtitle: "Bumble bees",
//       image: "/images/bee.webp",
//       icon: Bug,
//       text: "Assessment and guidance when a bumble bee nest is causing concern around a home, garden or business property.",
//       detail: "Responsible nest assessment",
//     },
//     {
//       id: "10",
//       category: "Rodents & Wildlife",
//       title: "Squirrel Control",
//       subtitle: "Squirrel activity",
//       image: "/images/squirrel.webp",
//       icon: Mouse,
//       text: "Support for squirrel activity in lofts, roof spaces, cavities and other parts of a building where access may be possible.",
//       detail: "Property-focused solutions",
//     },
//     {
//       id: "11",
//       category: "Birds & Prevention",
//       title: "Hygiene & Property Proofing",
//       subtitle: "Pest prevention",
//       image: "/images/hygene.webp",
//       icon: Home,
//       text: "Practical measures to address vulnerable access points, pest entry routes and property hygiene concerns.",
//       detail: "Prevention and proofing",
//     },
//     {
//       id: "12",
//       category: "Birds & Prevention",
//       title: "Bird Control Services",
//       subtitle: "Bird management",
//       image: "/images/birds.webp",
//       icon: Bird,
//       text: "Bird management and property protection for roofs, ledges, buildings, commercial premises and exposed areas.",
//       detail: "Building protection",
//     },
//   ];

//   useEffect(() => {
//     if (!location.state) return;

//     const targetCategory = location.state.category || "All";

//     if (categories.includes(targetCategory)) {
//       setSelectedCategory(targetCategory);
//     }

//     if (location.state.scrollToService) {
//       const timer = setTimeout(() => {
//         const serviceName = location.state.scrollToService;

//         const elements = document.querySelectorAll("[data-service]");

//         const target = Array.from(elements).find((element) => {
//           return (
//             element.dataset.service === serviceName ||
//             element.dataset.title === serviceName ||
//             element.dataset.title === `${serviceName} Tooting`
//           );
//         });

//         if (target) {
//           target.scrollIntoView({
//             behavior: "smooth",
//             block: "center",
//           });
//         }
//       }, 350);

//       return () => clearTimeout(timer);
//     }
//   }, [location]);

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (service) => service.category === selectedCategory
//         );

//   return (
//     <main className="min-h-screen overflow-hidden bg-white font-sans text-[#02262F]">

//       {/* =====================================================
//           HERO SECTION
//       ====================================================== */}

//       <section className="relative overflow-hidden bg-[#02262F] text-white">

//         <div className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full border border-white/[0.07]" />
//         <div className="pointer-events-none absolute -right-12 -top-12 h-[350px] w-[350px] rounded-full border border-white/[0.07]" />
//         <div className="pointer-events-none absolute bottom-[-220px] left-[38%] h-[450px] w-[450px] rounded-full bg-[#FE312F]/10 blur-3xl" />

//         <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:px-12 lg:pb-36 lg:pt-40">

//           <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">

//             <div>

//               <div className="inline-flex items-center gap-3 rounded-full border border-white/15 px-4 py-2.5">
//                 <span className="h-2 w-2 rounded-full bg-[#FE312F]" />
//                 <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">
//                   {companyName} · Tooting, London
//                 </span>
//               </div>

//               <p className="mt-12 text-xs font-bold uppercase tracking-[0.3em] text-[#FE312F]">
//                 Pest control services
//               </p>

//               <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.94] tracking-[-0.065em] sm:text-6xl lg:text-[6.5rem]">
//                 Take back
//                 <span className="block text-[#FE312F]">
//                   your space.
//                 </span>
//               </h1>

//               <p className="mt-8 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
//                 From unwanted insects to rodent activity and bird-related
//                 concerns, Knockout Pest Control provides practical pest
//                 management support for residential and commercial properties.
//               </p>

//               <div className="mt-10 flex flex-col gap-4 sm:flex-row">

//                 <Link
//                   to="/contact-us/"
//                   className="inline-flex items-center justify-center gap-3 rounded-md bg-[#FE312F] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.13em] text-white transition duration-300 hover:bg-white hover:text-[#02262F]"
//                 >
//                   Discuss your pest problem
//                   <ArrowUpRight size={17} />
//                 </Link>

//                 <a
//                   href={phoneHref}
//                   className="inline-flex items-center justify-center gap-3 rounded-md border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-[0.13em] text-white transition duration-300 hover:border-[#FE312F] hover:text-[#FE312F]"
//                 >
//                   <Phone size={16} />
//                   {phone}
//                 </a>

//               </div>

//               <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7">

//                 <div className="flex items-center gap-2 text-xs text-white/60">
//                   <Home size={16} className="text-[#FE312F]" />
//                   Residential properties
//                 </div>

//                 <div className="flex items-center gap-2 text-xs text-white/60">
//                   <Building2 size={16} className="text-[#FE312F]" />
//                   Commercial premises
//                 </div>

//               </div>

//             </div>

//             <div className="relative mx-auto w-full max-w-[530px]">

//               <div className="absolute -right-4 -top-5 h-28 w-28 rounded-full bg-[#FE312F] sm:-right-7 sm:-top-7" />

//               <div className="relative overflow-hidden rounded-[10px] bg-[#465859]">

//                 <img
//                   src="/images/servicehero.webp"
//                   alt="Pest control service"
//                   className="h-[390px] w-full object-cover sm:h-[510px]"
//                   loading="eager"
//                   decoding="async"
//                 />

//                 <div className="absolute inset-0 bg-gradient-to-t from-[#02262F]/95 via-[#02262F]/10 to-transparent" />

//                 <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

//                   <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FE312F]">
//                     One place for pest solutions
//                   </p>

//                   <h2 className="mt-3 max-w-sm text-3xl font-black leading-tight text-white sm:text-4xl">
//                     Identify the issue.
//                     <span className="block text-white/55">
//                       Plan the response.
//                     </span>
//                   </h2>

//                 </div>

//               </div>

//               <div className="absolute -bottom-5 -left-4 rounded-md bg-[#FE312F] px-6 py-5 text-white shadow-xl sm:-left-8">

//                 <p className="text-3xl font-black leading-none">
//                   12
//                 </p>

//                 <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.16em]">
//                   Pest services
//                 </p>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           INTRODUCTION / SERVICE DIRECTORY
//       ====================================================== */}

//       <section className="bg-white py-20 sm:py-28 lg:py-32">

//         <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">

//             <div>

//               <div className="flex items-center gap-3">
//                 <span className="h-[3px] w-9 bg-[#FE312F]" />
//                 <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#465859]">
//                   Our service range
//                 </p>
//               </div>

//               <h2 className="mt-7 max-w-2xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#02262F] sm:text-5xl lg:text-6xl">
//                 The right response
//                 <span className="block text-[#FE312F]">
//                   starts here.
//                 </span>
//               </h2>

//             </div>

//             <div className="max-w-2xl lg:justify-self-end">

//               <p className="text-sm leading-8 text-[#4A5B57] sm:text-base">
//                 Every pest issue comes with its own challenges. The location,
//                 level of activity and type of property all matter. Explore
//                 our services to find the support that best matches what is
//                 happening at your property.
//               </p>

//               <div className="mt-7 flex flex-wrap gap-3">

//                 <span className="rounded-md bg-[#F5F6F5] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-[#465859]">
//                   Insect management
//                 </span>

//                 <span className="rounded-md bg-[#F5F6F5] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-[#465859]">
//                   Rodent control
//                 </span>

//                 <span className="rounded-md bg-[#F5F6F5] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-[#465859]">
//                   Property protection
//                 </span>

//               </div>

//             </div>

//           </div>

//           {/* CATEGORY FILTER */}

//           <div className="mt-16 border-y border-[#E7EBE9] py-6">

//             <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

//               <div className="flex items-center gap-3">

//                 <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#FE312F]/10 text-[#FE312F]">
//                   <Layers3 size={19} />
//                 </div>

//                 <div>
//                   <p className="text-xs font-extrabold uppercase tracking-[0.13em] text-[#02262F]">
//                     Browse by category
//                   </p>

//                   <p className="mt-1 text-[10px] text-[#4A5B57]">
//                     Showing {filteredServices.length} services
//                   </p>
//                 </div>

//               </div>

//               <div className="flex flex-wrap gap-2">

//                 {categories.map((category) => {
//                   const active = selectedCategory === category;

//                   return (
//                     <button
//                       key={category}
//                       type="button"
//                       onClick={() => setSelectedCategory(category)}
//                       className={`rounded-md border px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] transition-all duration-300 ${
//                         active
//                           ? "border-[#FE312F] bg-[#FE312F] text-white shadow-md shadow-[#FE312F]/15"
//                           : "border-[#E2E7E5] bg-white text-[#465859] hover:border-[#FE312F] hover:text-[#FE312F]"
//                       }`}
//                     >
//                       {category}
//                     </button>
//                   );
//                 })}

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           SERVICE COLLECTION
//       ====================================================== */}

//       <section className="bg-[#F5F7F6] py-20 sm:py-28 lg:py-32">

//         <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

//           <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

//             <div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#FE312F]">
//                 Explore what we do
//               </p>

//               <h2 className="mt-5 max-w-3xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#02262F] sm:text-5xl lg:text-6xl">
//                 Pest problems,
//                 <span className="text-[#465859]/35"> handled with focus.</span>
//               </h2>

//             </div>

//             <p className="max-w-sm text-sm leading-7 text-[#4A5B57]">
//               Choose a service to learn more or get in touch with our team
//               about the activity you have noticed.
//             </p>

//           </div>

//           {/* SERVICE GRID */}

//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

//             {filteredServices.map((service) => {
//               const Icon = service.icon;

//               return (
//                 <Link
//                   key={service.id}
//                   to="/contact-us/"
//                   data-service={service.subtitle}
//                   data-title={service.title}
//                   className="group block"
//                 >

//                   <article className="h-full overflow-hidden rounded-xl border border-[#E5EAE8] bg-white transition-all duration-300 hover:-translate-y-2 hover:border-[#FE312F]/35 hover:shadow-[0_20px_50px_rgba(2,38,47,0.09)]">

//                     {/* IMAGE */}

//                     <div className="relative h-[245px] overflow-hidden bg-[#465859] sm:h-[265px]">

//                       <img
//                         src={service.image}
//                         alt={`${service.title} - ${companyName}`}
//                         className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                         loading="lazy"
//                         decoding="async"
//                         onError={(e) => {
//                           e.currentTarget.style.display = "none";
//                         }}
//                       />

//                       <div className="absolute inset-0 bg-gradient-to-t from-[#02262F]/65 via-transparent to-transparent" />

//                       <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-md bg-white text-[#FE312F] shadow-lg">
//                         <Icon size={19} strokeWidth={1.8} />
//                       </div>

//                       <div className="absolute right-5 top-5 rounded-md bg-[#FE312F] px-3 py-2 text-[9px] font-black tracking-[0.15em] text-white">
//                         {service.id}
//                       </div>

//                       <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">

//                         <span className="rounded-full border border-white/30 bg-[#02262F]/45 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-white backdrop-blur-sm">
//                           {service.category}
//                         </span>

//                         <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#02262F] transition-all duration-300 group-hover:bg-[#FE312F] group-hover:text-white">
//                           <ArrowUpRight size={17} />
//                         </span>

//                       </div>

//                     </div>

//                     {/* CONTENT */}

//                     <div className="p-6 sm:p-7">

//                       <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#FE312F]">
//                         {service.detail}
//                       </p>

//                       <h3 className="mt-3 text-2xl font-black leading-tight tracking-[-0.04em] text-[#02262F] transition-colors group-hover:text-[#FE312F]">
//                         {service.title}
//                       </h3>

//                       <p className="mt-4 min-h-[72px] text-xs leading-6 text-[#4A5B57] sm:text-[13px]">
//                         {service.text}
//                       </p>

//                       <div className="mt-6 flex items-center justify-between border-t border-[#E9EDEA] pt-5">

//                         <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#465859] transition-colors group-hover:text-[#FE312F]">
//                           Enquire about service
//                         </span>

//                         <ArrowRight
//                           size={17}
//                           className="text-[#FE312F] transition-transform duration-300 group-hover:translate-x-1"
//                         />

//                       </div>

//                     </div>

//                   </article>

//                 </Link>
//               );
//             })}

//           </div>

//           {filteredServices.length === 0 && (
//             <div className="py-20 text-center">
//               <p className="text-sm font-bold text-[#465859]">
//                 No services are available in this category.
//               </p>
//             </div>
//           )}

//         </div>
//       </section>

//       {/* =====================================================
//           OUR METHOD
//       ====================================================== */}

//       <section className="relative overflow-hidden bg-[#02262F] py-20 text-white sm:py-28 lg:py-32">

//         <div className="pointer-events-none absolute -right-48 top-[-180px] h-[550px] w-[550px] rounded-full border border-white/[0.06]" />
//         <div className="pointer-events-none absolute -right-20 top-[-80px] h-[350px] w-[350px] rounded-full border border-[#FE312F]/20" />

//         <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">

//             <div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#FE312F]">
//                 A considered approach
//               </p>

//               <h2 className="mt-6 max-w-xl text-5xl font-black leading-[0.94] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
//                 More than
//                 <span className="block text-[#FE312F]">
//                   a quick fix.
//                 </span>
//               </h2>

//               <p className="mt-8 max-w-md text-sm leading-8 text-white/55">
//                 Understanding the pest and its surroundings helps shape a
//                 more suitable response. We focus on the details that matter
//                 before deciding what action is appropriate.
//               </p>

//               <Link
//                 to="/contact-us/"
//                 className="mt-9 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.15em] text-white transition-colors hover:text-[#FE312F]"
//               >
//                 Talk to our team
//                 <ArrowUpRight size={17} />
//               </Link>

//             </div>

//             <div className="grid gap-4 sm:grid-cols-2">

//               <div className="rounded-xl border border-white/10 bg-white/[0.045] p-7 sm:p-8">

//                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FE312F] text-white">
//                   <Search size={22} />
//                 </div>

//                 <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FE312F]">
//                   Step 01
//                 </p>

//                 <h3 className="mt-3 text-2xl font-black">
//                   Understand
//                 </h3>

//                 <p className="mt-4 text-xs leading-7 text-white/50">
//                   Establish what has been noticed, where the activity is
//                   appearing and which areas may be affected.
//                 </p>

//               </div>

//               <div className="rounded-xl border border-white/10 bg-white/[0.045] p-7 sm:p-8 sm:translate-y-10">

//                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FE312F] text-white">
//                   <MapPin size={22} />
//                 </div>

//                 <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FE312F]">
//                   Step 02
//                 </p>

//                 <h3 className="mt-3 text-2xl font-black">
//                   Assess
//                 </h3>

//                 <p className="mt-4 text-xs leading-7 text-white/50">
//                   Consider the property layout, surrounding conditions
//                   and possible routes through which pests may enter.
//                 </p>

//               </div>

//               <div className="rounded-xl border border-white/10 bg-white/[0.045] p-7 sm:p-8">

//                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FE312F] text-white">
//                   <ShieldCheck size={22} />
//                 </div>

//                 <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FE312F]">
//                   Step 03
//                 </p>

//                 <h3 className="mt-3 text-2xl font-black">
//                   Respond
//                 </h3>

//                 <p className="mt-4 text-xs leading-7 text-white/50">
//                   Select a practical course of action based on the pest
//                   issue, property type and conditions involved.
//                 </p>

//               </div>

//               <div className="rounded-xl border border-white/10 bg-white/[0.045] p-7 sm:p-8 sm:translate-y-10">

//                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FE312F] text-white">
//                   <CheckCircle2 size={22} />
//                 </div>

//                 <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#FE312F]">
//                   Step 04
//                 </p>

//                 <h3 className="mt-3 text-2xl font-black">
//                   Advise
//                 </h3>

//                 <p className="mt-4 text-xs leading-7 text-white/50">
//                   Discuss relevant prevention measures and practical
//                   steps that may help reduce future pest activity.
//                 </p>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           PROPERTY TYPES
//       ====================================================== */}

//       <section className="bg-white py-20 sm:py-28 lg:py-32">

//         <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

//           <div className="max-w-3xl">

//             <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#FE312F]">
//               Who we work with
//             </p>

//             <h2 className="mt-6 text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#02262F] sm:text-5xl lg:text-6xl">
//               Every property deserves
//               <span className="text-[#FE312F]"> the right attention.</span>
//             </h2>

//             <p className="mt-6 max-w-2xl text-sm leading-8 text-[#4A5B57]">
//               Different buildings bring different pest-control challenges.
//               Our services cover a range of residential and commercial
//               environments.
//             </p>

//           </div>

//           <div className="mt-14 grid gap-5 md:grid-cols-3">

//             <div className="group relative min-h-[320px] overflow-hidden rounded-xl bg-[#F4F6F5] p-8 transition-all duration-300 hover:bg-[#02262F] sm:p-9">

//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FE312F] text-white">
//                 <Home size={25} />
//               </div>

//               <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FE312F]">
//                 Residential properties
//               </p>

//               <h3 className="mt-4 text-3xl font-black leading-tight text-[#02262F] transition-colors group-hover:text-white">
//                 Homes & Flats
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#4A5B57] transition-colors group-hover:text-white/55">
//                 Pest-control support for houses, flats, bedrooms, kitchens,
//                 lofts, garages and shared residential spaces.
//               </p>

//               <ArrowUpRight
//                 size={22}
//                 className="absolute right-8 top-9 text-[#FE312F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//               />

//             </div>

//             <div className="group relative min-h-[320px] overflow-hidden rounded-xl bg-[#F4F6F5] p-8 transition-all duration-300 hover:bg-[#02262F] sm:p-9">

//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FE312F] text-white">
//                 <Building2 size={25} />
//               </div>

//               <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FE312F]">
//                 Business premises
//               </p>

//               <h3 className="mt-4 text-3xl font-black leading-tight text-[#02262F] transition-colors group-hover:text-white">
//                 Offices & Shops
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-[#4A5B57] transition-colors group-hover:text-white/55">
//                 Support for offices, shops, warehouses, workplaces and
//                 other commercial environments.
//               </p>

//               <ArrowUpRight
//                 size={22}
//                 className="absolute right-8 top-9 text-[#FE312F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//               />

//             </div>

//             <div className="group relative min-h-[320px] overflow-hidden rounded-xl bg-[#FE312F] p-8 transition-all duration-300 hover:bg-[#02262F] sm:p-9">

//               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#FE312F]">
//                 <MapPin size={25} />
//               </div>

//               <p className="mt-12 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/75">
//                 Our local base
//               </p>

//               <h3 className="mt-4 text-3xl font-black leading-tight text-white">
//                 Tooting, London
//               </h3>

//               <p className="mt-4 text-sm leading-7 text-white/80">
//                 Contact Knockout Pest Control to discuss pest-control
//                 requirements in Tooting and surrounding London areas.
//               </p>

//               <ArrowUpRight
//                 size={22}
//                 className="absolute right-8 top-9 text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//               />

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           SECONDARY IMAGE / PROPERTY PROTECTION
//       ====================================================== */}

//       <section className="overflow-hidden bg-[#F5F7F6] py-20 sm:py-28">

//         <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">

//           <div className="relative">

//             <div className="absolute -left-4 -top-4 h-28 w-28 rounded-tl-xl border-l-4 border-t-4 border-[#FE312F] sm:-left-6 sm:-top-6" />

//             <div className="relative overflow-hidden rounded-xl">

//               <img
//                 src="/images/hygene.webp"
//                 alt="Property hygiene and pest prevention"
//                 className="h-[350px] w-full object-cover sm:h-[480px]"
//                 loading="lazy"
//                 decoding="async"
//               />

//               <div className="absolute inset-0 bg-gradient-to-t from-[#02262F]/45 to-transparent" />

//             </div>

//             <div className="absolute -bottom-6 right-5 rounded-lg bg-white p-5 shadow-xl sm:right-8 sm:p-6">

//               <div className="flex items-center gap-3">

//                 <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FE312F]/10 text-[#FE312F]">
//                   <ShieldCheck size={22} />
//                 </div>

//                 <div>
//                   <p className="text-sm font-black text-[#02262F]">
//                     Prevention matters
//                   </p>
//                   <p className="mt-1 text-[10px] text-[#4A5B57]">
//                     Practical property protection
//                   </p>
//                 </div>

//               </div>

//             </div>

//           </div>

//           <div className="pt-5 lg:pt-0">

//             <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#FE312F]">
//               Looking beyond the immediate issue
//             </p>

//             <h2 className="mt-6 text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#02262F] sm:text-5xl lg:text-6xl">
//               Protecting a property
//               <span className="text-[#FE312F]"> starts with the details.</span>
//             </h2>

//             <p className="mt-7 text-sm leading-8 text-[#4A5B57]">
//               Treating visible pest activity is only one part of managing
//               a pest problem. Entry points, gaps, waste areas and conditions
//               around a building can also influence pest activity.
//             </p>

//             <p className="mt-5 text-sm leading-8 text-[#4A5B57]">
//               Where appropriate, property proofing and practical prevention
//               advice can form part of a wider approach to helping reduce
//               the likelihood of pests returning.
//             </p>

//             <div className="mt-8 space-y-4">

//               <div className="flex items-center gap-3">
//                 <CheckCircle2 size={19} className="shrink-0 text-[#FE312F]" />
//                 <span className="text-sm font-semibold text-[#465859]">
//                   Consideration of possible entry points
//                 </span>
//               </div>

//               <div className="flex items-center gap-3">
//                 <CheckCircle2 size={19} className="shrink-0 text-[#FE312F]" />
//                 <span className="text-sm font-semibold text-[#465859]">
//                   Practical property-proofing guidance
//                 </span>
//               </div>

//               <div className="flex items-center gap-3">
//                 <CheckCircle2 size={19} className="shrink-0 text-[#FE312F]" />
//                 <span className="text-sm font-semibold text-[#465859]">
//                   Advice based on the pest issue
//                 </span>
//               </div>

//             </div>

//             <Link
//               to="/contact-us/"
//               className="mt-10 inline-flex items-center gap-3 rounded-md bg-[#02262F] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.13em] text-white transition duration-300 hover:bg-[#FE312F]"
//             >
//               Make an enquiry
//               <ArrowUpRight size={17} />
//             </Link>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           LOCAL COVERAGE
//       ====================================================== */}

//       <section className="bg-white py-20 sm:py-28">

//         <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">

//             <div>

//               <div className="flex items-center gap-3">
//                 <span className="h-[3px] w-9 bg-[#FE312F]" />
//                 <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#465859]">
//                   Based in London
//                 </p>
//               </div>

//               <h2 className="mt-7 text-5xl font-black leading-[0.9] tracking-[-0.06em] text-[#02262F] sm:text-6xl lg:text-8xl">
//                 TOOTING
//                 <span className="mt-2 block text-[#FE312F]">
//                   LONDON.
//                 </span>
//               </h2>

//               <p className="mt-8 max-w-xl text-sm leading-8 text-[#4A5B57] sm:text-base">
//                 Knockout Pest Control is based in Tooting, London. Get in
//                 touch to discuss the pest issue at your property and
//                 availability for your location.
//               </p>

//               <div className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#F5F7F6] px-5 py-4">

//                 <MapPin size={19} className="text-[#FE312F]" />

//                 <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#465859]">
//                   {address}
//                 </span>

//               </div>

//             </div>

//             <div className="rounded-xl bg-[#02262F] p-8 text-white sm:p-10">

//               <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#FE312F]">
//                 Get in touch
//               </p>

//               <h3 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
//                 Tell us what is happening.
//               </h3>

//               <p className="mt-5 text-sm leading-7 text-white/55">
//                 Share what you have noticed, where the activity is occurring
//                 and what type of property needs attention.
//               </p>

//               <div className="mt-9 space-y-5 border-t border-white/15 pt-7">

//                 <a
//                   href={phoneHref}
//                   className="flex items-center gap-4 transition-colors hover:text-[#FE312F]"
//                 >

//                   <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FE312F] text-white">
//                     <Phone size={19} />
//                   </span>

//                   <span>
//                     <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
//                       Call our team
//                     </span>
//                     <span className="mt-1 block text-lg font-black">
//                       {phone}
//                     </span>
//                   </span>

//                 </a>

//                 <a
//                   href={emailHref}
//                   className="flex items-center gap-4 transition-colors hover:text-[#FE312F]"
//                 >

//                   <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#FE312F]">
//                     <ArrowUpRight size={19} />
//                   </span>

//                   <span className="min-w-0">
//                     <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
//                       Send an email
//                     </span>
//                     <span className="mt-1 block break-all text-sm font-bold sm:text-base">
//                       {email}
//                     </span>
//                   </span>

//                 </a>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           QUICK GUIDANCE
//       ====================================================== */}

//       <section className="bg-[#F5F7F6] py-20 sm:py-28">

//         <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

//           <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

//             <div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#FE312F]">
//                 Before you contact us
//               </p>

//               <h2 className="mt-6 max-w-lg text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#02262F] sm:text-5xl lg:text-6xl">
//                 Not sure what pest you're dealing with?
//               </h2>

//               <p className="mt-6 max-w-md text-sm leading-8 text-[#4A5B57]">
//                 You do not need to know the exact pest before getting in
//                 touch. A description of what you have seen is a useful
//                 starting point.
//               </p>

//               <Link
//                 to="/contact-us/"
//                 className="mt-8 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.15em] text-[#FE312F] transition-colors hover:text-[#02262F]"
//               >
//                 Contact Knockout
//                 <ArrowUpRight size={17} />
//               </Link>

//             </div>

//             <div className="divide-y divide-[#DDE4E1] border-y border-[#DDE4E1]">

//               <div className="flex gap-5 py-7 sm:gap-7">

//                 <span className="text-sm font-black text-[#FE312F]">
//                   01
//                 </span>

//                 <div>
//                   <h3 className="text-lg font-black text-[#02262F]">
//                     Describe what you have noticed
//                   </h3>

//                   <p className="mt-3 text-sm leading-7 text-[#4A5B57]">
//                     Tell us what you have seen, such as droppings, insect
//                     activity, damage or unusual sounds.
//                   </p>
//                 </div>

//               </div>

//               <div className="flex gap-5 py-7 sm:gap-7">

//                 <span className="text-sm font-black text-[#FE312F]">
//                   02
//                 </span>

//                 <div>
//                   <h3 className="text-lg font-black text-[#02262F]">
//                     Explain where the problem is
//                   </h3>

//                   <p className="mt-3 text-sm leading-7 text-[#4A5B57]">
//                     Let us know whether the activity is in a kitchen,
//                     bedroom, loft, garden, workplace or another area.
//                   </p>
//                 </div>

//               </div>

//               <div className="flex gap-5 py-7 sm:gap-7">

//                 <span className="text-sm font-black text-[#FE312F]">
//                   03
//                 </span>

//                 <div>
//                   <h3 className="text-lg font-black text-[#02262F]">
//                     Tell us about your property
//                   </h3>

//                   <p className="mt-3 text-sm leading-7 text-[#4A5B57]">
//                     Mention whether it is a house, flat, rental property,
//                     office, shop or another commercial space.
//                   </p>
//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>
//       </section>

//       {/* =====================================================
//           FINAL CONTACT SECTION
//       ====================================================== */}

//       <section className="relative overflow-hidden bg-[#FE312F] text-white">

//         <div className="pointer-events-none absolute -right-24 -top-28 text-[240px] font-black leading-none tracking-[-0.12em] text-white/[0.08] sm:text-[330px]">
//           K
//         </div>

//         <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">

//           <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

//             <div>

//               <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-white/75">
//                 Knockout Pest Control · Tooting, London
//               </p>

//               <h2 className="mt-7 max-w-5xl text-5xl font-black leading-[0.9] tracking-[-0.065em] sm:text-6xl lg:text-[6.5rem]">
//                 Ready to deal
//                 <span className="block text-[#02262F]">
//                   with the problem?
//                 </span>
//               </h2>

//               <p className="mt-7 max-w-2xl text-sm leading-8 text-white/85 sm:text-base">
//                 Get in touch with Knockout Pest Control. Tell us about the
//                 pest activity at your property and let us help you understand
//                 the next steps.
//               </p>

//             </div>

//             <div className="flex flex-col gap-3">

//               <a
//                 href={phoneHref}
//                 className="inline-flex items-center justify-center gap-3 rounded-md bg-[#02262F] px-8 py-5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition duration-300 hover:bg-white hover:text-[#02262F]"
//               >
//                 <Phone size={17} />
//                 Call {phone}
//               </a>

//               <Link
//                 to="/contact-us/"
//                 className="inline-flex items-center justify-center gap-3 rounded-md border-2 border-white px-8 py-5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition duration-300 hover:bg-white hover:text-[#02262F]"
//               >
//                 Contact us
//                 <ArrowUpRight size={17} />
//               </Link>

//             </div>

//           </div>

//           <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/30 pt-7 sm:flex-row sm:items-center">

//             <div className="flex items-center gap-3">
//               <CheckCircle2 size={18} />
//               <span className="text-[10px] font-extrabold uppercase tracking-[0.18em]">
//                 Residential & Commercial Pest Control
//               </span>
//             </div>

//             <div className="flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/80">
//               <MapPin size={15} />
//               {serviceArea}
//             </div>

//           </div>

//         </div>
//       </section>

//     </main>
//   );
// };

// export default Services;
// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Bug,
//   Rat,
//   Bird,
//   Home,
//   Phone,
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Sparkles,
//   ShieldAlert,
//   Mouse,
//   Mail,
// } from "lucide-react";

// /* ==============================================
//    BUSINESS DETAILS
// ============================================== */

// const categories = [
//   "All",
//   "Insects",
//   "Rodents & Wildlife",
//   "Birds & Prevention",
// ];

// const phone = "+44 7440 681717";
// const phoneHref = "tel:+447440681717";
// const email = "info@oakridgepestcontrol.uk";

// /* ==============================================
//    SERVICES DATA
// ============================================== */

// const servicesData = [
//   {
//     id: "01",
//     category: "Insects",
//     title: "Ant Control",
//     subtitle: "Ant activity",
//     image: "/images/ants.webp",
//     text: "Persistent ant trails can indicate a nearby colony. We assess activity around entrances and food storage to determine suitable treatment.",
//     icon: Bug,
//   },
//   {
//     id: "02",
//     category: "Insects",
//     title: "Bed Bug Treatment",
//     subtitle: "Bed bugs",
//     image: "/images/bedbugs.webp",
//     text: "Unexplained marks on bedding or insects around furniture deserve careful investigation. Discuss targeted bed bug treatment with our team.",
//     icon: Bug,
//   },
//   {
//     id: "03",
//     category: "Insects",
//     title: "Carpet Moth Treatment",
//     subtitle: "Carpet moths",
//     image: "/images/moths.webp",
//     text: "Protect vulnerable wool carpets, rugs and clothing by identifying moth activity and affected materials.",
//     icon: Sparkles,
//   },
//   {
//     id: "04",
//     category: "Insects",
//     title: "Carpet Beetle Control",
//     subtitle: "Carpet beetles",
//     image: "/images/beetle.webp",
//     text: "Investigate larvae, shed skins and damage to natural fibres with an approach suited to the affected rooms.",
//     icon: Bug,
//   },
//   {
//     id: "05",
//     category: "Insects",
//     title: "Cockroach Control",
//     subtitle: "Cockroaches",
//     image: "/images/cockroach.webp",
//     text: "Address concealed cockroach activity around appliances, cupboards and food-handling areas.",
//     icon: Bug,
//   },
//   {
//     id: "06",
//     category: "Rodents & Wildlife",
//     title: "Rat & Mice Control",
//     subtitle: "Rodent control",
//     image: "/images/rodents.webp",
//     text: "Scratching, gnaw marks and droppings may indicate rodent activity. We consider likely access routes and suitable control options.",
//     icon: Rat,
//   },
//   {
//     id: "07",
//     category: "Insects",
//     title: "Flea Control",
//     subtitle: "Flea treatment",
//     image: "/images/flea.webp",
//     text: "Persistent flea activity in soft furnishings and living spaces may require targeted indoor treatment.",
//     icon: Bug,
//   },
//   {
//     id: "08",
//     category: "Insects",
//     title: "Wasp Nest Removal",
//     subtitle: "Wasp nests",
//     image: "/images/wasps.webp",
//     text: "Seek professional help with suspected nests around eaves, walls and gardens. Avoid disturbing active nests.",
//     icon: ShieldAlert,
//   },
//   {
//     id: "09",
//     category: "Insects",
//     title: "Bumble Bee Nest Support",
//     subtitle: "Bumble bees",
//     image: "/images/bee.webp",
//     text: "We offer assessment and guidance for bumble bee nests, prioritising appropriate, responsible options.",
//     icon: Bug,
//   },
//   {
//     id: "10",
//     category: "Rodents & Wildlife",
//     title: "Squirrel Control",
//     subtitle: "Squirrel activity",
//     image: "/images/squirrel.webp",
//     text: "Unusual noises in roof spaces may indicate squirrel activity. Discuss assessment and lawful management options.",
//     icon: Mouse,
//   },
//   {
//     id: "11",
//     category: "Birds & Prevention",
//     title: "Hygiene & Property Proofing",
//     subtitle: "Pest prevention",
//     image: "/images/hygene.webp",
//     text: "Reduce opportunities for pest entry with practical proofing and guidance on property hygiene.",
//     icon: Home,
//   },
//   {
//     id: "12",
//     category: "Birds & Prevention",
//     title: "Bird Control Services",
//     subtitle: "Bird management",
//     image: "/images/birds.webp",
//     text: "Discuss suitable bird deterrents and building protection, including netting or spikes where appropriate.",
//     icon: Bird,
//   },
// ];

// /* ==============================================
//    SEASONAL PEST GUIDE
// ============================================== */

// const seasons = [
//   {
//     name: "Spring",
//     title: "Activity begins to increase",
//     text: "Ant trails and early wasp activity may become more noticeable as temperatures rise.",
//     image: "/images/ants.webp",
//     alt: "Ant activity",
//     category: "Insects",
//   },
//   {
//     name: "Summer",
//     title: "Watch outdoor activity",
//     text: "Wasps and other insects may be more active around gardens, entrances and food areas.",
//     image: "/images/wasps.webp",
//     alt: "Wasp activity",
//     category: "Insects",
//   },
//   {
//     name: "Autumn",
//     title: "Check sheltered spaces",
//     text: "Rodents may seek warmth and shelter as outdoor conditions change.",
//     image: "/images/rodents.webp",
//     alt: "Rodent activity",
//     category: "Rodents & Wildlife",
//   },
//   {
//     name: "Winter",
//     title: "Pay attention indoors",
//     text: "Rodent activity can continue indoors. Bed bugs can also occur throughout the year.",
//     image: "/images/bedbugs.webp",
//     alt: "Bed bug treatment",
//     category: "Insects",
//   },
// ];

// /* ==============================================
//    ANIMATIONS
// ============================================== */

// function Reveal({ children, className = "" }) {
//   const reduced = useReducedMotion();

//   return (
//     <motion.div
//       className={className}
//       initial={reduced ? false : { opacity: 0, y: 16 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.08 }}
//       transition={{ duration: reduced ? 0 : 0.45 }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// /* ==============================================
//    SHARED STYLING
// ============================================== */

// const buttonStyle =
//   "inline-flex items-center justify-center gap-3 rounded-full bg-[#FE6387] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#A82252] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

// const wrap =
//   "mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14";

// /* ==============================================
//    SERVICES PAGE
// ============================================== */

// export default function Services() {
//   const location = useLocation();
//   const reduced = useReducedMotion();

//   const [selectedCategory, setSelectedCategory] =
//     useState("All");

//   const [season, setSeason] = useState(0);

//   const currentSeason = seasons[season];

//   /* PAGE SEO */

//   useEffect(() => {
//     document.title =
//       "Pest Control Services Greenwich | Oakridge Pest Control UK";

//     let meta = document.querySelector(
//       'meta[name="description"]'
//     );

//     if (!meta) {
//       meta = document.createElement("meta");
//       meta.name = "description";
//       document.head.appendChild(meta);
//     }

//     meta.content =
//       "Explore Oakridge Pest Control UK services in Greenwich, London, including rodents, bed bugs, ants, wasps, bird proofing and property prevention.";
//   }, []);

//   /* CATEGORY AND SERVICE SCROLL FUNCTIONALITY */

//   useEffect(() => {
//     const state = location.state;

//     if (!state) return;

//     const normalise = (value) =>
//       String(value || "")
//         .toLowerCase()
//         .replace(/\s+(tooting|greenwich)(, london)?$/i, "")
//         .trim();

//     const target = servicesData.find((s) =>
//       [s.title, s.subtitle, s.id].some(
//         (v) =>
//           normalise(v) ===
//           normalise(state.scrollToService)
//       )
//     );

//     const category = categories.includes(state.category)
//       ? state.category
//       : "All";

//     setSelectedCategory(
//       target &&
//         category !== "All" &&
//         category !== target.category
//         ? target.category
//         : category
//     );

//     if (!target) return;

//     const timer = setTimeout(() => {
//       document
//         .getElementById(`service-${target.id}`)
//         ?.scrollIntoView({
//           behavior: reduced ? "auto" : "smooth",
//           block: "center",
//         });
//     }, 350);

//     return () => clearTimeout(timer);
//   }, [location, reduced]);

//   const filteredServices =
//     selectedCategory === "All"
//       ? servicesData
//       : servicesData.filter(
//           (s) => s.category === selectedCategory
//         );

//   const browse = (category) => {
//     setSelectedCategory(category);

//     document
//       .getElementById("service-directory")
//       ?.scrollIntoView({
//         behavior: reduced ? "auto" : "smooth",
//       });
//   };

//   return (
//     <main
//       className="min-h-screen overflow-x-hidden bg-[#FFF5F2] text-[#FE6387]"
//       style={{
//         fontFamily: "Arial, Helvetica, sans-serif",
//       }}
//     >
//       {/* ==========================================
//           HERO SECTION
//       ========================================== */}

//       <section className="pt-6 sm:pt-10">
//         <div className={wrap}>
//           <div className="overflow-hidden rounded-[28px] bg-white lg:grid lg:grid-cols-[1fr_0.85fr]">
//             <Reveal className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
//               <div className="flex items-center gap-2 text-sm font-bold text-[#AC3054]">
//                 <MapPin size={17} />

//                 Greenwich, London
//               </div>

//               <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
//                 Pest control services for a{" "}
//                 <span className="text-[#AC3054]">
//                   protected property.
//                 </span>
//               </h1>

//               <p className="mt-6 max-w-xl text-base leading-8 text-[#FE6387]/75">
//                 From insects in living spaces to rodents
//                 and unwanted activity around buildings,
//                 Oakridge Pest Control UK helps you explore
//                 the right response for your property.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">
//                 <button
//                   type="button"
//                   onClick={() => browse("All")}
//                   className={buttonStyle}
//                 >
//                   Browse services
//                   <ArrowRight size={18} />
//                 </button>

//                 <a
//                   href={phoneHref}
//                   className="inline-flex items-center gap-3 rounded-full border border-[#FE6387]/20 px-6 py-4 font-bold"
//                 >
//                   <Phone size={17} />

//                   {phone}
//                 </a>
//               </div>

//               <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#FE6387]/10 pt-6">
//                 <div className="flex items-center gap-3">
//                   <Home
//                     size={24}
//                     className="text-[#AC3054]"
//                   />

//                   <span className="text-sm font-bold">
//                     Residential
//                   </span>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <Building2
//                     size={24}
//                     className="text-[#AC3054]"
//                   />

//                   <span className="text-sm font-bold">
//                     Commercial
//                   </span>
//                 </div>
//               </div>
//             </Reveal>

//             <div className="relative min-h-[340px] bg-gradient-to-br from-[#FFA58A] to-[#FF4081] p-4 sm:p-6">
//               <img
//                 src="/images/servicehero.webp"
//                 alt="Professional pest control services for Greenwich properties"
//                 fetchPriority="high"
//                 className="h-[340px] w-full rounded-[90px_18px_90px_18px] object-cover lg:absolute lg:inset-6 lg:h-[calc(100%-48px)] lg:w-[calc(100%-48px)]"
//               />

//               <div className="absolute bottom-8 right-8 rounded-2xl bg-white p-5 sm:bottom-12 sm:right-12">
//                 <p className="text-4xl font-bold text-[#AC3054]">
//                   12
//                 </p>

//                 <p className="mt-1 text-sm font-bold">
//                   Service options
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           SERVICE DIRECTORY
//       ========================================== */}

//       <section
//         id="service-directory"
//         className="scroll-mt-24 py-20 sm:py-28"
//       >
//         <div className={wrap}>
//           <Reveal>
//             <p className="text-sm font-bold text-[#AC3054]">
//               Explore our expertise
//             </p>

//             <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
//               Find the service you need
//             </h2>

//             <p className="mt-4 max-w-2xl leading-7 text-[#FE6387]/75">
//               Choose a category or select any service to
//               discuss your pest concern directly with
//               Oakridge.
//             </p>
//           </Reveal>

//           {/* CATEGORY FILTERS */}

//           <div className="mt-9 flex flex-wrap items-center gap-2 rounded-2xl border border-[#FE6387]/10 bg-white p-3">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 type="button"
//                 aria-pressed={
//                   selectedCategory === category
//                 }
//                 onClick={() =>
//                   setSelectedCategory(category)
//                 }
//                 className={`rounded-xl px-5 py-3 text-sm font-bold transition-colors ${
//                   selectedCategory === category
//                     ? "bg-[#FE6387] text-white"
//                     : "hover:bg-[#FFF5F2]"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}

//             <span
//               aria-live="polite"
//               className="px-3 text-sm text-[#FE6387]/70 sm:ml-auto"
//             >
//               {filteredServices.length} services
//             </span>
//           </div>

//           {/* SERVICE CARDS */}

//           <div className="mt-7 grid gap-5 xl:grid-cols-2">
//             {filteredServices.map((service) => {
//               const Icon = service.icon;

//               return (
//                 <Reveal
//                   key={service.id}
//                   className="h-full"
//                 >
//                   <Link
//                     id={`service-${service.id}`}
//                     to="/contact-us/"
//                     data-service={service.subtitle}
//                     data-title={service.title}
//                     className="group grid h-full overflow-hidden rounded-2xl border border-[#FE6387]/15 bg-white transition-colors hover:border-[#FF4081] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:grid-cols-[58px_160px_1fr] xl:grid-cols-[56px_140px_1fr] 2xl:grid-cols-[64px_175px_1fr]"
//                   >
//                     {/* NUMBER AND ICON */}

//                     <div className="flex items-center justify-between gap-3 bg-gradient-to-b from-[#FFA58A] to-[#FF5891] px-4 py-3 text-white sm:flex-col sm:justify-center sm:px-2">
//                       <span className="text-2xl font-bold">
//                         {service.id}
//                       </span>

//                       <Icon size={24} />
//                     </div>

//                     {/* SERVICE IMAGE */}

//                     <div className="overflow-hidden bg-[#FFA58A]/20 sm:[clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
//                       <img
//                         src={service.image}
//                         alt={`${service.title} in Greenwich, London`}
//                         loading="lazy"
//                         decoding="async"
//                         className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none sm:h-full sm:min-h-[210px]"
//                       />
//                     </div>

//                     {/* SERVICE CONTENT */}

//                     <div className="flex min-w-0 items-center gap-3 p-5">
//                       <div className="min-w-0 flex-1">
//                         <p className="text-xs font-bold text-[#AC3054]">
//                           {service.category}
//                         </p>

//                         <h3 className="mt-2 text-xl font-bold leading-tight">
//                           {service.title}
//                         </h3>

//                         <p className="mt-3 text-sm leading-6 text-[#FE6387]/75">
//                           {service.text}
//                         </p>

//                         <span className="mt-4 inline-block text-sm font-bold text-[#AC3054]">
//                           Enquire about this service
//                         </span>
//                       </div>

//                       <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FE6387] text-white transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
//                         <ArrowRight size={18} />
//                       </span>
//                     </div>
//                   </Link>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           INTERACTIVE SEASONAL PEST GUIDE
//       ========================================== */}

//       <section className="bg-[#FE6387] py-20 text-white sm:py-28">
//         <div className={wrap}>
//           <Reveal>
//             <p className="text-sm font-bold text-white">
//               Seasonal pest guide
//             </p>

//             <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
//               Different seasons, different concerns
//             </h2>

//             <p className="mt-4 max-w-2xl leading-7 text-white">
//               Pest activity varies with weather and
//               surroundings. Select a season to explore
//               common concerns in London.
//             </p>
//           </Reveal>

//           {/* SEASON BUTTONS */}

//           <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
//             {seasons.map((item, i) => (
//               <button
//                 key={item.name}
//                 type="button"
//                 aria-pressed={season === i}
//                 onClick={() => setSeason(i)}
//                 className={`rounded-xl border border-white/30 p-4 text-left font-bold transition-colors ${
//                   season === i
//                     ? "bg-white text-[#FE6387]"
//                     : "text-white hover:bg-white/10"
//                 }`}
//               >
//                 <span className="mr-3 opacity-70">
//                   0{i + 1}
//                 </span>

//                 {item.name}
//               </button>
//             ))}
//           </div>

//           {/* SELECTED SEASON CONTENT */}

//           <div className="mt-5 grid overflow-hidden rounded-2xl bg-white text-[#FE6387] md:grid-cols-2">
//             <img
//               src={currentSeason.image}
//               alt={currentSeason.alt}
//               loading="lazy"
//               className="h-64 w-full object-cover md:h-full md:min-h-[290px]"
//             />

//             <div
//               aria-live="polite"
//               className="p-8 sm:p-12"
//             >
//               <h3 className="text-2xl font-bold sm:text-3xl">
//                 {currentSeason.title}
//               </h3>

//               <p className="mt-5 leading-8">
//                 {currentSeason.text}
//               </p>

//               <button
//                 type="button"
//                 onClick={() =>
//                   browse(currentSeason.category)
//                 }
//                 className={`${buttonStyle} mt-7`}
//               >
//                 Explore related services
//                 <ArrowRight size={18} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           PEST ACTIVITY WARNING SIGNS
//       ========================================== */}

//       <section className="bg-white py-20 sm:py-28">
//         <div className={wrap}>
//           <Reveal>
//             <p className="text-sm font-bold text-[#AC3054]">
//               Early warning signs
//             </p>

//             <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
//               Small signs worth noticing
//             </h2>

//             <p className="mt-4 max-w-2xl leading-7">
//               These indicators are not a diagnosis, but
//               they can help you decide when to seek
//               advice.
//             </p>
//           </Reveal>

//           <div className="mt-10 grid gap-4 md:grid-cols-3">
//             {[
//               {
//                 icon: Rat,
//                 title: "Unusual sounds",
//                 text: "Scratching or movement in walls and lofts may indicate rodents or other wildlife.",
//               },
//               {
//                 icon: Bug,
//                 title: "Repeated insect sightings",
//                 text: "Recurring insects, shed skins or damage to fabrics may warrant investigation.",
//               },
//               {
//                 icon: Bird,
//                 title: "Activity around roofs",
//                 text: "Repeated nesting activity or droppings around ledges may require a property assessment.",
//               },
//             ].map((item, i) => (
//               <Reveal
//                 key={item.title}
//                 className="h-full"
//               >
//                 <div className="h-full rounded-2xl bg-[#FFF5F2] p-7">
//                   <div className="flex items-center justify-between">
//                     <item.icon
//                       size={30}
//                       className="text-[#AC3054]"
//                     />

//                     <span className="text-3xl font-bold text-[#AC3054]">
//                       0{i + 1}
//                     </span>
//                   </div>

//                   <h3 className="mt-8 text-xl font-bold">
//                     {item.title}
//                   </h3>

//                   <p className="mt-4 leading-7">
//                     {item.text}
//                   </p>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ==========================================
//           PROPERTY PROTECTION GUIDE
//       ========================================== */}

//       <section className="py-20 sm:py-28">
//         <div
//           className={`${wrap} grid items-center gap-10 lg:grid-cols-2`}
//         >
//           <Reveal>
//             <img
//               src="/images/hygene.webp"
//               alt="Property hygiene and pest entry point prevention"
//               loading="lazy"
//               decoding="async"
//               className="h-[360px] w-full rounded-[20px_100px_20px_100px] object-cover sm:h-[470px]"
//             />
//           </Reveal>

//           <Reveal>
//             <p className="text-sm font-bold text-[#AC3054]">
//               Property protection guide
//             </p>

//             <h2 className="mt-3 text-3xl font-bold sm:text-5xl">
//               Make your building less inviting to pests
//             </h2>

//             <p className="mt-5 leading-8">
//               Simple upkeep and suitable proofing can help
//               reduce opportunities for pests to enter or
//               find food and shelter.
//             </p>

//             <div className="mt-7 divide-y divide-[#FE6387]/15 border-y border-[#FE6387]/15">
//               {[
//                 "Store food securely and clear spills promptly.",
//                 "Keep waste containers closed and maintained.",
//                 "Check damaged vents and gaps around doors.",
//                 "Seek advice before sealing potentially active pest entrances.",
//               ].map((text) => (
//                 <div
//                   key={text}
//                   className="flex items-start gap-3 py-4"
//                 >
//                   <CheckCircle2
//                     size={20}
//                     className="mt-1 shrink-0 text-[#AC3054]"
//                   />

//                   <p className="leading-7">
//                     {text}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             <Link
//               to="/contact-us/"
//               className={`${buttonStyle} mt-7`}
//             >
//               Discuss property proofing
//               <ArrowUpRight size={18} />
//             </Link>
//           </Reveal>
//         </div>
//       </section>

//       {/* ==========================================
//           FINAL CONTACT SECTION
//           UPDATED WHITE TEXT
//       ========================================== */}

//       <section className="bg-white py-16 sm:py-24">
//         <div className={wrap}>
//           <div className="grid overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FFA58A] to-[#FF5891] text-white lg:grid-cols-2">
//             {/* LEFT SIDE */}

//             <Reveal className="p-8 text-white sm:p-14">
//               <p className="flex items-center gap-2 font-bold text-white">
//                 <MapPin size={19} />

//                 Greenwich, London
//               </p>

//               <h2 className="mt-5 text-3xl font-bold text-white sm:text-5xl">
//                 Let us know what your property needs.
//               </h2>

//               <p className="mt-5 max-w-lg leading-8 text-white">
//                 Contact Oakridge Pest Control UK with your
//                 postcode and the pest activity you have
//                 noticed. We can discuss suitable options
//                 and availability for your home or business.
//               </p>

//               <Link
//                 to="/contact-us/"
//                 className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-[#FE6387] transition-colors hover:bg-[#FFF5F2]"
//               >
//                 Contact Oakridge
//                 <ArrowUpRight size={18} />
//               </Link>
//             </Reveal>

//             {/* RIGHT SIDE */}

//             <div className="flex flex-col justify-center gap-4 bg-[#FE6387] p-8 text-white sm:p-14">
//               {/* PHONE */}

//               <a
//                 href={phoneHref}
//                 className="flex items-center gap-4 rounded-xl border border-white/30 p-5 transition-colors hover:bg-white/10"
//               >
//                 <Phone className="shrink-0 text-white" />

//                 <span>
//                   <span className="block text-sm text-white">
//                     Call our team
//                   </span>

//                   <strong className="text-white">
//                     {phone}
//                   </strong>
//                 </span>
//               </a>

//               {/* EMAIL */}

//               <a
//                 href={`mailto:${email}`}
//                 className="flex items-center gap-4 rounded-xl border border-white/30 p-5 transition-colors hover:bg-white/10"
//               >
//                 <Mail className="shrink-0 text-white" />

//                 <span className="min-w-0">
//                   <span className="block text-sm text-white">
//                     Email us
//                   </span>

//                   <strong className="break-all text-white">
//                     {email}
//                   </strong>
//                 </span>
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }















// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowDown, ArrowUpRight, Armchair, BedDouble, ChefHat, DoorOpen, House, MapPin, Phone, Plus } from "lucide-react";

// const businessName = "Urban Shield Pest Control Services";
// const siteUrl = "https://www.urbanshieldpestcontrol.uk/";
// const pageUrl = siteUrl + "services/";
// const title = "Pest Control Services in London | Urban Shield";
// const description = "Explore Urban Shield's London pest control services for rats, mice, bed bugs, wasps, cockroaches and more. Enquire about treatment and property proofing.";
// const heroImage = "/images/servicehero.webp";
// const emailAddress = "info@urbanshieldpestcontrol.uk";
// const phoneHref = "tel:+447417410339";

// const originalServices = [
//   {
//     id: "01",
//     category: "Insects",
//     title: "Ant Control",
//     subtitle: "Ant activity",
//     image: "/images/ants.webp",
//     text: "Persistent ant trails can indicate a nearby colony. We assess activity around entrances and food storage to determine suitable treatment.",
//   },
//   {
//     id: "02",
//     category: "Insects",
//     title: "Bed Bug Treatment",
//     subtitle: "Bed bugs",
//     image: "/images/bedbugs.webp",
//     text: "Unexplained marks on bedding or insects around furniture deserve careful investigation. Discuss targeted bed bug treatment with our team.",
//   },
//   {
//     id: "03",
//     category: "Insects",
//     title: "Carpet Moth Treatment",
//     subtitle: "Carpet moths",
//     image: "/images/moths.webp",
//     text: "Protect vulnerable wool carpets, rugs and clothing by identifying moth activity and affected materials.",
//   },
//   {
//     id: "04",
//     category: "Insects",
//     title: "Carpet Beetle Control",
//     subtitle: "Carpet beetles",
//     image: "/images/beetle.webp",
//     text: "Investigate larvae, shed skins and damage to natural fibres with an approach suited to the affected rooms.",
//   },
//   {
//     id: "05",
//     category: "Insects",
//     title: "Cockroach Control",
//     subtitle: "Cockroaches",
//     image: "/images/cockroach.webp",
//     text: "Address concealed cockroach activity around appliances, cupboards and food-handling areas.",
//   },
//   {
//     id: "06",
//     category: "Rodents & Wildlife",
//     title: "Rat & Mice Control",
//     subtitle: "Rodent control",
//     image: "/images/rodents.webp",
//     text: "Scratching, gnaw marks and droppings may indicate rodent activity. We consider likely access routes and suitable control options.",
//   },
//   {
//     id: "07",
//     category: "Insects",
//     title: "Flea Control",
//     subtitle: "Flea treatment",
//     image: "/images/flea.webp",
//     text: "Persistent flea activity in soft furnishings and living spaces may require targeted indoor treatment.",
//   },
//   {
//     id: "08",
//     category: "Insects",
//     title: "Wasp Nest Removal",
//     subtitle: "Wasp nests",
//     image: "/images/wasps.webp",
//     text: "Seek professional help with suspected nests around eaves, walls and gardens. Avoid disturbing active nests.",
//   },
//   {
//     id: "09",
//     category: "Insects",
//     title: "Bumble Bee Nest Support",
//     subtitle: "Bumble bees",
//     image: "/images/bee.webp",
//     text: "We offer assessment and guidance for bumble bee nests, prioritising appropriate, responsible options.",
//   },
//   {
//     id: "10",
//     category: "Rodents & Wildlife",
//     title: "Squirrel Control",
//     subtitle: "Squirrel activity",
//     image: "/images/squirrel.webp",
//     text: "Unusual noises in roof spaces may indicate squirrel activity. Discuss assessment and lawful management options.",
//   },
//   {
//     id: "11",
//     category: "Birds & Prevention",
//     title: "Hygiene & Property Proofing",
//     subtitle: "Pest prevention",
//     image: "/images/hygene.webp",
//     text: "Reduce opportunities for pest entry with practical proofing and guidance on property hygiene.",
//   },
//   {
//     id: "12",
//     category: "Birds & Prevention",
//     title: "Bird Control Services",
//     subtitle: "Bird management",
//     image: "/images/birds.webp",
//     text: "Discuss suitable bird deterrents and building protection, including netting or spikes where appropriate.",
//   },
// ];

// const signsById = {
//   "01": "Repeated trails around skirting boards, door thresholds, food storage or kitchen worktops.",
//   "02": "Insects, shed skins or dark marks along mattress seams, bed frames and headboards.",
//   "03": "Irregular damage to wool carpets or rugs, especially under furniture or along the edges.",
//   "04": "Small hairy larvae, shed skins or thinning patches around carpets and natural fabrics.",
//   "05": "Cockroach sightings at night or dark specks near appliances, sinks and food storage.",
//   "06": "Droppings, gnawed packaging or scratching behind walls, cupboards and floorboards.",
//   "07": "Small jumping insects around carpets, upholstery or pet bedding.",
//   "08": "Wasps regularly entering the same opening in a roofline, shed, wall or garden structure.",
//   "09": "Bumblebees repeatedly entering the same sheltered spot in a garden or building.",
//   "10": "Scrambling in the loft, disturbed insulation or repeated activity around a roof opening.",
//   "11": "Gaps around pipes, vents or doors and recurring pest sightings in the same areas.",
//   "12": "Recurring perching, nesting activity or accumulations of droppings around ledges and canopies.",
// };

// const serviceOrder = ["06", "02", "08", "05", "01", "07", "03", "04", "10", "09", "12", "11"];
// const services = serviceOrder.map((id) => originalServices.find((service) => service.id === id));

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
//       email: emailAddress,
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
//       "@type": "CollectionPage",
//       mainEntity: { "@id": pageUrl + "#service-list" },
//       "@id": pageUrl + "#services",
//       url: pageUrl,
//       name: title,
//       description,
//       isPartOf: { "@id": siteUrl + "#website" },
//       about: { "@id": siteUrl + "#business" },
//       inLanguage: "en-GB",
//     },
//     {
//       "@type": "ItemList",
//       "@id": pageUrl + "#service-list",
//       itemListElement: services.map((service, index) => ({
//         "@type": "ListItem",
//         position: index + 1,
//         item: {
//           "@type": "Service",
//           name: service.title,
//           url: pageUrl + "#service-" + service.id,
//           description: service.text,
//           provider: { "@id": siteUrl + "#business" },
//           areaServed: { "@type": "City", name: "London" },
//         },
//       })),
//     },
//   ],
// };

// function useServicesMetadata() {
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

// const faqs = [
//   ["Which pest control services can I enquire about in London?", "We take enquiries about rats, mice, squirrels, bed bugs, ants, cockroaches, fleas, carpet moths, carpet beetles, wasp nests, bumblebee nest assessments, bird proofing and property proofing."],
//   ["How much does pest control cost?", "Costs depend on the type of pest, the extent of the activity, access and the work required. Tell us where the activity is and give us the postcode so we can discuss the likely next steps and costs."],
//   ["Can you help with a London business or rental property?", "Yes. We take enquiries from tenants, landlords, property managers and businesses. Tell us who can give access and whether any shared or food-handling areas are affected."],
//   ["What should I do if I’m unsure which pest I’ve seen?", "Note the location, when you noticed it and any visible signs. Share a photo if you can get one safely. Keep clear of suspected active nests and tell us where the insects are entering."],
// ];

// const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
// const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b3b05]";
// const primary = "inline-flex min-h-12 items-center justify-center gap-2 bg-[#FD670B] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#ff9c60] motion-reduce:transition-none " + focus;
// const secondary = "inline-flex min-h-12 items-center justify-center gap-2 border border-[#b74707] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#ffe4cc] motion-reduce:transition-none " + focus;
// const sectionTitle = "text-balance text-4xl font-black leading-[0.95] tracking-[-0.045em] sm:text-5xl xl:text-6xl";

// function Reveal({ children, className, x = 0, delay = 0 }) {
//   const reducedMotion = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={false}
//       whileInView={reducedMotion ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.3, 1] }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function normalise(value) {
//   return String(value || "").trim().toLowerCase().replace(/\s+(tooting|greenwich)(, london)?$/i, "");
// }

// function getNavigationTarget(location) {
//   const requested = normalise(location.state?.scrollToService);
//   const hash = location.hash.slice(1);
//   const hashTarget = services.find((service) => hash === "service-" + service.id);
//   if (hashTarget) return hashTarget;
//   if (!requested) return undefined;

//   return services.find((service) =>
//     [service.title, service.subtitle, service.id].some((value) => normalise(value) === requested)
//   );
// }

// const propertyAreas = [
//   {
//     id: "loft",
//     label: "Loft & roofline",
//     icon: House,
//     placement: "col-span-2 min-h-20 sm:min-h-24",
//     intro: "Check where noises, repeated insect flight or bird activity are concentrated.",
//     ids: ["10", "08", "06", "12"],
//   },
//   {
//     id: "bedroom",
//     label: "Bedroom",
//     icon: BedDouble,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Look for visible signs around mattress seams, furniture and the edges of carpets.",
//     ids: ["02", "03", "04", "07"],
//   },
//   {
//     id: "living",
//     label: "Living areas",
//     icon: Armchair,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Check soft furnishings, the underside of rugs and quiet areas beneath furniture.",
//     ids: ["07", "03", "04", "01"],
//   },
//   {
//     id: "kitchen",
//     label: "Kitchen",
//     icon: ChefHat,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Note activity near food storage, skirting, appliances and gaps around pipes.",
//     ids: ["06", "05", "01", "11"],
//   },
//   {
//     id: "outside",
//     label: "Outside & entrances",
//     icon: DoorOpen,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Observe recurring activity around doors, walls, garden structures and exterior ledges.",
//     ids: ["11", "08", "09", "12"],
//   },
// ];

// function PropertyGuide() {
//   const [activeId, setActiveId] = useState("kitchen");
//   const reducedMotion = useReducedMotion();
//   const area = propertyAreas.find((item) => item.id === activeId);
//   const featured = services.find((service) => service.id === area.ids[0]);

//   return (
//     <section id="property-guide" aria-labelledby="guide-title" className={wrap + " scroll-mt-28 py-14 sm:py-20"}>
//       <Reveal x={-38}>
//         <h2 id="guide-title" className={sectionTitle}>Where did you notice activity?</h2>
//         <p className="mt-4 max-w-xl leading-7">Choose an area on the property diagram to see likely signs and relevant services.</p>
//       </Reveal>

//       <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
//         <Reveal x={-36}>
//           <div className="relative mx-auto max-w-[620px] px-2 pt-10 sm:px-6 sm:pt-[4.5rem]">
//             <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[5.8rem] bg-[#FD670B] [clip-path:polygon(50%_0,100%_74%,100%_80%,50%_8%,0_80%,0_74%)] sm:h-[8.2rem]" />
//             <div role="group" aria-label="Choose a property area" className="relative grid grid-cols-2 border-2 border-[#FD670B] bg-[#FD670B]">
//               {propertyAreas.map(({ id, label, icon: Icon, placement }) => (
//                 <button
//                   type="button"
//                   key={id}
//                   aria-controls="area-services"
//                   aria-pressed={id === activeId}
//                   onClick={() => setActiveId(id)}
//                   className={"flex flex-col items-center justify-center gap-2 border border-[#FD670B] bg-[#fffaf4] p-3 text-center text-sm font-black transition-colors hover:bg-[#ffe4cc] focus-visible:z-10 aria-pressed:bg-[#FD670B] motion-reduce:transition-none sm:text-base " + placement + " " + focus}
//                 >
//                   <Icon size={26} className="text-[#863205]" aria-hidden="true" />
//                   {label}
//                 </button>
//               ))}
//             </div>
//             <div aria-hidden="true" className="mx-auto h-3 w-full bg-[#ffe4cc]" />
//           </div>
//         </Reveal>

//         <Reveal x={38} className="border-l-4 border-[#FD670B] bg-[#fffaf4] p-5 sm:p-8">
//           <div id="area-services">
//             <motion.div
//               key={area.id}
//               initial={reducedMotion ? false : { opacity: 0, x: 12 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: reducedMotion ? 0 : 0.28 }}
//             >
//               <h3 className="text-3xl font-black tracking-tight" aria-live="polite">{area.label}</h3>
//               <p className="mt-3 leading-7">{area.intro}</p>
//               <img
//                 src={featured.image}
//                 alt={featured.subtitle}
//                 loading="lazy"
//                 decoding="async"
//                 className="mt-5 aspect-[16/8] w-full object-cover"
//               />
//               <ul className="mt-5 divide-y divide-[#FD670B]/35 border-y border-[#FD670B]/35">
//                 {area.ids.map((id) => {
//                   const service = services.find((item) => item.id === id);
//                   return (
//                     <li key={id}>
//                       <Link to={"#service-" + id} preventScrollReset className={"flex min-h-12 items-center justify-between gap-3 px-1 py-3 font-bold hover:bg-[#ffe4cc] " + focus}>
//                         {service.title} <ArrowUpRight size={17} className="shrink-0 text-[#9b3b05]" aria-hidden="true" />
//                       </Link>
//                     </li>
//                   );
//                 })}
//               </ul>
//             </motion.div>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// const galleryGroups = [
//   { id: "rodents-and-wildlife", label: "Rodents & Wildlife" },
//   { id: "insects", label: "Insects" },
//   { id: "birds-and-prevention", label: "Birds & Prevention" },
// ];

// function ServiceIndex() {
//   const location = useLocation();
//   const reducedMotion = useReducedMotion();
//   const target = getNavigationTarget(location);

//   useEffect(() => {
//     if (!target) return;
//     const frame = window.requestAnimationFrame(() => {
//       document.getElementById("service-" + target.id)?.scrollIntoView({
//         behavior: reducedMotion ? "instant" : "smooth",
//         block: "start",
//       });
//     });
//     return () => window.cancelAnimationFrame(frame);
//   }, [location.key, target, reducedMotion]);

//   return (
//     <section id="service-directory" aria-labelledby="directory-title" className="scroll-mt-28 border-y border-[#FD670B]/45 bg-[#fffaf4] py-14 sm:py-20">
//       <div className={wrap}>
//         <Reveal x={-34} className="grid items-end gap-4 border-b border-[#FD670B] pb-7 lg:grid-cols-[1fr_0.75fr]">
//           <h2 id="directory-title" className={sectionTitle}>All pest services</h2>
//           <p className="max-w-md leading-7">Browse by pest type to compare the signs you’ve noticed and find the right service.</p>
//         </Reveal>
//         <nav aria-label="Jump to a service category" className="mt-4 flex flex-wrap gap-2 sm:gap-3">
//           {galleryGroups.map(({ id, label }) => (
//             <a key={id} href={"#" + id} className={secondary}>
//               {label} <ArrowDown size={15} aria-hidden="true" />
//             </a>
//           ))}
//         </nav>

//         {galleryGroups.map(({ id, label }) => (
//           <section key={id} id={id} aria-labelledby={id + "-title"} className="mt-12 scroll-mt-28 sm:mt-16">
//             <Reveal x={-34} className="border-b border-[#FD670B]/55 pb-4">
//               <h3 id={id + "-title"} className="text-3xl font-black tracking-tight sm:text-4xl">{label}</h3>
//             </Reveal>
//             <div className="mt-5 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:gap-x-9">
//               {services.filter((service) => service.category === label).map((service, index) => (
//                 <article
//                   key={service.id}
//                   id={"service-" + service.id}
//                   aria-labelledby={"service-title-" + service.id}
//                   className="scroll-mt-28"
//                 >
//                   <Reveal x={index % 2 === 0 ? -28 : 28}>
//                     <div className="group relative isolate aspect-[16/10] overflow-hidden bg-[#ffe4cc] sm:aspect-[16/9]">
//                       <img
//                         src={service.image}
//                         alt={service.subtitle}
//                         loading="lazy"
//                         decoding="async"
//                         className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
//                       />
//                       <h4 id={"service-title-" + service.id} className="absolute bottom-0 left-0 max-w-[93%] border-t-4 border-[#FD670B] bg-[#FFF4E7] px-4 py-3 text-xl font-black leading-tight sm:px-5 sm:text-2xl">
//                         {service.title}
//                       </h4>
//                     </div>
//                   </Reveal>
//                   <Reveal x={index % 2 === 0 ? 20 : -20} delay={0.04} className="border-b border-[#FD670B]/45 pb-5 pt-4">
//                     <p className="leading-7"><strong>Signs to look for.</strong> {signsById[service.id]}</p>
//                     <p className="mt-2 leading-7">{service.text}</p>
//                     <Link
//                       to="/contact-us/"
//                       data-service={service.subtitle}
//                       data-title={service.title}
//                       className={"mt-3 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-[#FD670B] decoration-2 underline-offset-4 " + focus}
//                       aria-label={"Enquire about " + service.title}
//                     >
//                       Enquire about this service <ArrowUpRight size={16} className="text-[#9b3b05]" aria-hidden="true" />
//                     </Link>
//                   </Reveal>
//                 </article>
//               ))}
//             </div>
//           </section>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default function Services() {
//   useServicesMetadata();

//   return (
//     <main className="overflow-x-clip bg-[#FFF4E7] text-black">
//       <section aria-labelledby="services-title" className="border-b border-[#FD670B]/45 bg-[#ffe4cc]">
//         <div className={wrap + " pb-8 pt-11 sm:pb-12 sm:pt-16"}>
//           <p className="mb-4 flex items-center gap-2 text-sm font-bold"><MapPin size={17} className="text-[#9b3b05]" aria-hidden="true" /> London, United Kingdom</p>
//           <h1 id="services-title" className="max-w-5xl text-balance text-[clamp(2.9rem,8vw,7.5rem)] font-black leading-[0.88] tracking-[-0.06em]">
//             Pest control services in London
//           </h1>
//           <div className="mt-7 grid gap-5 border-t border-[#FD670B] pt-5 lg:grid-cols-[1fr_auto] lg:items-center">
//             <p className="max-w-xl leading-7">Find help for the part of your property that’s affected, from scratching in the loft to pest activity around beds, kitchens and entrances.</p>
//             <div className="flex flex-wrap gap-3">
//               <a href="#property-guide" className={primary}>Explore the property <ArrowDown size={17} aria-hidden="true" /></a>
//               <a href="#service-directory" className={secondary}>See all services</a>
//             </div>
//           </div>
//           <img src={heroImage} alt="Pest control technician at work" fetchPriority="high" className="mt-8 h-40 w-full object-cover object-center sm:h-52 lg:h-64" />
//         </div>
//       </section>

//       <PropertyGuide />
//       <ServiceIndex />
//       <section aria-labelledby="coverage-title" className="border-y border-[#FD670B]/45 bg-[#ffe4cc] py-12 sm:py-16">
//         <div className={wrap + " grid items-center gap-7 lg:grid-cols-[1fr_auto]"}>
//           <Reveal x={-40}>
//             <h2 id="coverage-title" className={sectionTitle}>Check availability in London</h2>
//             <p className="mt-4 max-w-3xl leading-7">
//               We take enquiries across North, South, East, West and Central London, including Greenwich, Lewisham, Camden, Ealing and Tower Hamlets. Tell us your postcode, where you noticed the activity and whether it’s a home or a business.
//             </p>
//           </Reveal>
//           <Reveal x={40} className="flex flex-wrap gap-3">
//             <Link to="/contact-us/" className={primary}>Check your postcode <ArrowUpRight size={17} aria-hidden="true" /></Link>
//             <a href={phoneHref} className={secondary}><Phone size={16} className="text-[#9b3b05]" aria-hidden="true" /> 07417 410339</a>
//           </Reveal>
//         </div>
//       </section>

//       <section aria-labelledby="service-faq-title" className={wrap + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]"}>
//         <Reveal x={-40}><h2 id="service-faq-title" className={sectionTitle}>Pest control FAQs</h2></Reveal>
//         <div className="border-t border-[#FD670B]/45">
//           {faqs.map(([question, answer], index) => (
//             <Reveal key={question} x={40} delay={index * 0.07}>
//               <details className="group border-b border-[#FD670B]/45 open:bg-[#fffaf4]">
//                 <summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold marker:content-none [&::-webkit-details-marker]:hidden " + focus}>
//                   {question}
//                   <Plus size={21} className="shrink-0 text-[#9b3b05] transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
//                 </summary>
//                 <p className="px-4 pb-5 leading-7">{answer}</p>
//               </details>
//             </Reveal>
//           ))}
//           <a href={"mailto:" + emailAddress} className={"mt-5 inline-block max-w-full break-all font-bold underline decoration-[#FD670B] underline-offset-4 " + focus}>
//             {emailAddress}
//           </a>
//         </div>
//       </section>
//     </main>
//   );
// }























// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";
// import { ArrowDown, ArrowUpRight, Armchair, BedDouble, ChefHat, DoorOpen, House, MapPin, Phone, Plus } from "lucide-react";

// const businessName = "Urban Shield Pest Control Services";
// const siteUrl = "https://www.urbanshieldpestcontrol.uk/";
// const pageUrl = siteUrl + "services/";
// const title = "Pest Control Services in London | Urban Shield";
// const description = "Explore Urban Shield's London pest control services for rats, mice, bed bugs, wasps, cockroaches and more. Enquire about treatment and property proofing.";
// const heroImage = "/images/servicehero.webp";
// const emailAddress = "info@urbanshieldpestcontrol.uk";
// const phoneHref = "tel:+447417410339";

// const originalServices = [
//   {
//     id: "01",
//     category: "Insects",
//     title: "Ant Control",
//     subtitle: "Ant activity",
//     image: "/images/ants.webp",
//     text: "Persistent ant trails can indicate a nearby colony. We assess activity around entrances and food storage to determine suitable treatment.",
//   },
//   {
//     id: "02",
//     category: "Insects",
//     title: "Bed Bug Treatment",
//     subtitle: "Bed bugs",
//     image: "/images/bedbugs.webp",
//     text: "Unexplained marks on bedding or insects around furniture deserve careful investigation. Discuss targeted bed bug treatment with our team.",
//   },
//   {
//     id: "03",
//     category: "Insects",
//     title: "Carpet Moth Treatment",
//     subtitle: "Carpet moths",
//     image: "/images/moths.webp",
//     text: "Protect vulnerable wool carpets, rugs and clothing by identifying moth activity and affected materials.",
//   },
//   {
//     id: "04",
//     category: "Insects",
//     title: "Carpet Beetle Control",
//     subtitle: "Carpet beetles",
//     image: "/images/beetle.webp",
//     text: "Investigate larvae, shed skins and damage to natural fibres with an approach suited to the affected rooms.",
//   },
//   {
//     id: "05",
//     category: "Insects",
//     title: "Cockroach Control",
//     subtitle: "Cockroaches",
//     image: "/images/cockroach.webp",
//     text: "Address concealed cockroach activity around appliances, cupboards and food-handling areas.",
//   },
//   {
//     id: "06",
//     category: "Rodents & Wildlife",
//     title: "Rat & Mice Control",
//     subtitle: "Rodent control",
//     image: "/images/rodents.webp",
//     text: "Scratching, gnaw marks and droppings may indicate rodent activity. We consider likely access routes and suitable control options.",
//   },
//   {
//     id: "07",
//     category: "Insects",
//     title: "Flea Control",
//     subtitle: "Flea treatment",
//     image: "/images/flea.webp",
//     text: "Persistent flea activity in soft furnishings and living spaces may require targeted indoor treatment.",
//   },
//   {
//     id: "08",
//     category: "Insects",
//     title: "Wasp Nest Removal",
//     subtitle: "Wasp nests",
//     image: "/images/wasps.webp",
//     text: "Seek professional help with suspected nests around eaves, walls and gardens. Avoid disturbing active nests.",
//   },
//   {
//     id: "09",
//     category: "Insects",
//     title: "Bumble Bee Nest Support",
//     subtitle: "Bumble bees",
//     image: "/images/bee.webp",
//     text: "We offer assessment and guidance for bumble bee nests, prioritising appropriate, responsible options.",
//   },
//   {
//     id: "10",
//     category: "Rodents & Wildlife",
//     title: "Squirrel Control",
//     subtitle: "Squirrel activity",
//     image: "/images/squirrel.webp",
//     text: "Unusual noises in roof spaces may indicate squirrel activity. Discuss assessment and lawful management options.",
//   },
//   {
//     id: "11",
//     category: "Birds & Prevention",
//     title: "Hygiene & Property Proofing",
//     subtitle: "Pest prevention",
//     image: "/images/hygene.webp",
//     text: "Reduce opportunities for pest entry with practical proofing and guidance on property hygiene.",
//   },
//   {
//     id: "12",
//     category: "Birds & Prevention",
//     title: "Bird Control Services",
//     subtitle: "Bird management",
//     image: "/images/birds.webp",
//     text: "Discuss suitable bird deterrents and building protection, including netting or spikes where appropriate.",
//   },
// ];

// const signsById = {
//   "01": "Repeated trails around skirting boards, door thresholds, food storage or kitchen worktops.",
//   "02": "Insects, shed skins or dark marks along mattress seams, bed frames and headboards.",
//   "03": "Irregular damage to wool carpets or rugs, especially under furniture or along the edges.",
//   "04": "Small hairy larvae, shed skins or thinning patches around carpets and natural fabrics.",
//   "05": "Cockroach sightings at night or dark specks near appliances, sinks and food storage.",
//   "06": "Droppings, gnawed packaging or scratching behind walls, cupboards and floorboards.",
//   "07": "Small jumping insects around carpets, upholstery or pet bedding.",
//   "08": "Wasps regularly entering the same opening in a roofline, shed, wall or garden structure.",
//   "09": "Bumblebees repeatedly entering the same sheltered spot in a garden or building.",
//   "10": "Scrambling in the loft, disturbed insulation or repeated activity around a roof opening.",
//   "11": "Gaps around pipes, vents or doors and recurring pest sightings in the same areas.",
//   "12": "Recurring perching, nesting activity or accumulations of droppings around ledges and canopies.",
// };

// const serviceOrder = ["06", "02", "08", "05", "01", "07", "03", "04", "10", "09", "12", "11"];
// const services = serviceOrder.map((id) => originalServices.find((service) => service.id === id));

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
//       email: emailAddress,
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
//       "@type": "CollectionPage",
//       mainEntity: { "@id": pageUrl + "#service-list" },
//       "@id": pageUrl + "#services",
//       url: pageUrl,
//       name: title,
//       description,
//       isPartOf: { "@id": siteUrl + "#website" },
//       about: { "@id": siteUrl + "#business" },
//       inLanguage: "en-GB",
//     },
//     {
//       "@type": "ItemList",
//       "@id": pageUrl + "#service-list",
//       itemListElement: services.map((service, index) => ({
//         "@type": "ListItem",
//         position: index + 1,
//         item: {
//           "@type": "Service",
//           name: service.title,
//           url: pageUrl + "#service-" + service.id,
//           description: service.text,
//           provider: { "@id": siteUrl + "#business" },
//           areaServed: { "@type": "City", name: "London" },
//         },
//       })),
//     },
//   ],
// };

// function useServicesMetadata() {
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

// const faqs = [
//   ["Which pest control services can I enquire about in London?", "We take enquiries about rats, mice, squirrels, bed bugs, ants, cockroaches, fleas, carpet moths, carpet beetles, wasp nests, bumblebee nest assessments, bird proofing and property proofing."],
//   ["How much does pest control cost?", "Costs depend on the type of pest, the extent of the activity, access and the work required. Tell us where the activity is and give us the postcode so we can discuss the likely next steps and costs."],
//   ["Can you help with a London business or rental property?", "Yes. We take enquiries from tenants, landlords, property managers and businesses. Tell us who can give access and whether any shared or food-handling areas are affected."],
//   ["What should I do if I’m unsure which pest I’ve seen?", "Note the location, when you noticed it and any visible signs. Share a photo if you can get one safely. Keep clear of suspected active nests and tell us where the insects are entering."],
// ];

// const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
// const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b3b05]";
// const primary = "inline-flex min-h-12 items-center justify-center gap-2 bg-[#FD670B] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#ff9c60] motion-reduce:transition-none " + focus;
// const secondary = "inline-flex min-h-12 items-center justify-center gap-2 border border-[#b74707] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#ffe4cc] motion-reduce:transition-none " + focus;
// const sectionTitle = "text-balance text-4xl font-black leading-[0.95] tracking-[-0.045em] sm:text-5xl xl:text-6xl";

// function Reveal({ children, className, x = 0, delay = 0 }) {
//   const reducedMotion = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={false}
//       whileInView={reducedMotion ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.3, 1] }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function normalise(value) {
//   return String(value || "").trim().toLowerCase().replace(/\s+(tooting|greenwich)(, london)?$/i, "");
// }

// function getNavigationTarget(location) {
//   const requested = normalise(location.state?.scrollToService);
//   const hash = location.hash.slice(1);
//   const hashTarget = services.find((service) => hash === "service-" + service.id);
//   if (hashTarget) return hashTarget;
//   if (!requested) return undefined;

//   return services.find((service) =>
//     [service.title, service.subtitle, service.id].some((value) => normalise(value) === requested)
//   );
// }

// const propertyAreas = [
//   {
//     id: "loft",
//     label: "Loft & roofline",
//     icon: House,
//     placement: "col-span-2 min-h-20 sm:min-h-24",
//     intro: "Check where noises, repeated insect flight or bird activity are concentrated.",
//     ids: ["10", "08", "06", "12"],
//   },
//   {
//     id: "bedroom",
//     label: "Bedroom",
//     icon: BedDouble,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Look for visible signs around mattress seams, furniture and the edges of carpets.",
//     ids: ["02", "03", "04", "07"],
//   },
//   {
//     id: "living",
//     label: "Living areas",
//     icon: Armchair,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Check soft furnishings, the underside of rugs and quiet areas beneath furniture.",
//     ids: ["07", "03", "04", "01"],
//   },
//   {
//     id: "kitchen",
//     label: "Kitchen",
//     icon: ChefHat,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Note activity near food storage, skirting, appliances and gaps around pipes.",
//     ids: ["06", "05", "01", "11"],
//   },
//   {
//     id: "outside",
//     label: "Outside & entrances",
//     icon: DoorOpen,
//     placement: "min-h-28 sm:min-h-32",
//     intro: "Observe recurring activity around doors, walls, garden structures and exterior ledges.",
//     ids: ["11", "08", "09", "12"],
//   },
// ];

// function PropertyGuide() {
//   const [activeId, setActiveId] = useState("kitchen");
//   const reducedMotion = useReducedMotion();
//   const area = propertyAreas.find((item) => item.id === activeId);
//   const featured = services.find((service) => service.id === area.ids[0]);

//   return (
//     <section id="property-guide" aria-labelledby="guide-title" className={wrap + " scroll-mt-28 py-14 sm:py-20"}>
//       <Reveal x={-38}>
//         <h2 id="guide-title" className={sectionTitle}>Where did you notice activity?</h2>
//         <p className="mt-4 max-w-xl leading-7">Choose an area on the property diagram to see likely signs and relevant services.</p>
//       </Reveal>

//       <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
//         <Reveal x={-36}>
//           <div className="relative mx-auto max-w-[620px] px-2 pt-10 sm:px-6 sm:pt-[4.5rem]">
//             <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[5.8rem] bg-[#FD670B] [clip-path:polygon(50%_0,100%_74%,100%_80%,50%_8%,0_80%,0_74%)] sm:h-[8.2rem]" />
//             <div role="group" aria-label="Choose a property area" className="relative grid grid-cols-2 border-2 border-[#FD670B] bg-[#FD670B]">
//               {propertyAreas.map(({ id, label, icon: Icon, placement }) => (
//                 <button
//                   type="button"
//                   key={id}
//                   aria-controls="area-services"
//                   aria-pressed={id === activeId}
//                   onClick={() => setActiveId(id)}
//                   className={"flex flex-col items-center justify-center gap-2 border border-[#FD670B] bg-[#fffaf4] p-3 text-center text-sm font-black transition-colors hover:bg-[#ffe4cc] focus-visible:z-10 aria-pressed:bg-[#FD670B] motion-reduce:transition-none sm:text-base " + placement + " " + focus}
//                 >
//                   <Icon size={26} className="text-[#863205]" aria-hidden="true" />
//                   {label}
//                 </button>
//               ))}
//             </div>
//             <div aria-hidden="true" className="mx-auto h-3 w-full bg-[#ffe4cc]" />
//           </div>
//         </Reveal>

//         <Reveal x={38} className="border-l-4 border-[#FD670B] bg-[#fffaf4] p-5 sm:p-8">
//           <div id="area-services">
//             <motion.div
//               key={area.id}
//               initial={reducedMotion ? false : { opacity: 0, x: 12 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: reducedMotion ? 0 : 0.28 }}
//             >
//               <h3 className="text-3xl font-black tracking-tight" aria-live="polite">{area.label}</h3>
//               <p className="mt-3 leading-7">{area.intro}</p>
//               <img
//                 src={featured.image}
//                 alt={featured.subtitle}
//                 loading="lazy"
//                 decoding="async"
//                 className="mt-5 aspect-[16/8] w-full object-cover"
//               />
//               <ul className="mt-5 divide-y divide-[#FD670B]/35 border-y border-[#FD670B]/35">
//                 {area.ids.map((id) => {
//                   const service = services.find((item) => item.id === id);
//                   return (
//                     <li key={id}>
//                       <Link to={"#service-" + id} preventScrollReset className={"flex min-h-12 items-center justify-between gap-3 px-1 py-3 font-bold hover:bg-[#ffe4cc] " + focus}>
//                         {service.title} <ArrowUpRight size={17} className="shrink-0 text-[#9b3b05]" aria-hidden="true" />
//                       </Link>
//                     </li>
//                   );
//                 })}
//               </ul>
//             </motion.div>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// const galleryGroups = [
//   { id: "rodents-and-wildlife", label: "Rodents & Wildlife" },
//   { id: "insects", label: "Insects" },
//   { id: "birds-and-prevention", label: "Birds & Prevention" },
// ];

// function ServiceIndex() {
//   const location = useLocation();
//   const reducedMotion = useReducedMotion();
//   const target = getNavigationTarget(location);

//   useEffect(() => {
//     if (!target) return;
//     const frame = window.requestAnimationFrame(() => {
//       document.getElementById("service-" + target.id)?.scrollIntoView({
//         behavior: reducedMotion ? "instant" : "smooth",
//         block: "start",
//       });
//     });
//     return () => window.cancelAnimationFrame(frame);
//   }, [location.key, target, reducedMotion]);

//   return (
//     <section id="service-directory" aria-labelledby="directory-title" className="scroll-mt-28 border-y border-[#FD670B]/45 bg-[#fffaf4] py-14 sm:py-20">
//       <div className={wrap}>
//         <Reveal x={-34} className="grid items-end gap-4 border-b border-[#FD670B] pb-7 lg:grid-cols-[1fr_0.75fr]">
//           <h2 id="directory-title" className={sectionTitle}>All pest services</h2>
//           <p className="max-w-md leading-7">Browse by pest type to compare the signs you’ve noticed and find the right service.</p>
//         </Reveal>
//         <nav aria-label="Jump to a service category" className="mt-4 flex flex-wrap gap-2 sm:gap-3">
//           {galleryGroups.map(({ id, label }) => (
//             <a key={id} href={"#" + id} className={secondary}>
//               {label} <ArrowDown size={15} aria-hidden="true" />
//             </a>
//           ))}
//         </nav>

//         {galleryGroups.map(({ id, label }) => (
//           <section key={id} id={id} aria-labelledby={id + "-title"} className="mt-12 scroll-mt-28 sm:mt-16">
//             <Reveal x={-34} className="border-b border-[#FD670B]/55 pb-4">
//               <h3 id={id + "-title"} className="text-3xl font-black tracking-tight sm:text-4xl">{label}</h3>
//             </Reveal>
//             <div className="mt-5 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:gap-x-9">
//               {services.filter((service) => service.category === label).map((service, index) => (
//                 <article
//                   key={service.id}
//                   id={"service-" + service.id}
//                   aria-labelledby={"service-title-" + service.id}
//                   className="scroll-mt-28"
//                 >
//                   <Reveal x={index % 2 === 0 ? -28 : 28}>
//                     <div className="group relative isolate aspect-[16/10] overflow-hidden bg-[#ffe4cc] sm:aspect-[16/9]">
//                       <img
//                         src={service.image}
//                         alt={service.subtitle}
//                         loading="lazy"
//                         decoding="async"
//                         className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
//                       />
//                       <h4 id={"service-title-" + service.id} className="absolute bottom-0 left-0 max-w-[93%] border-t-4 border-[#FD670B] bg-[#FFF4E7] px-4 py-3 text-xl font-black leading-tight sm:px-5 sm:text-2xl">
//                         {service.title}
//                       </h4>
//                     </div>
//                   </Reveal>
//                   <Reveal x={index % 2 === 0 ? 20 : -20} delay={0.04} className="border-b border-[#FD670B]/45 pb-5 pt-4">
//                     <p className="leading-7"><strong>Signs to look for.</strong> {signsById[service.id]}</p>
//                     <p className="mt-2 leading-7">{service.text}</p>
//                     <Link
//                       to="/contact-us/"
//                       data-service={service.subtitle}
//                       data-title={service.title}
//                       className={"mt-3 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-[#FD670B] decoration-2 underline-offset-4 " + focus}
//                       aria-label={"Enquire about " + service.title}
//                     >
//                       Enquire about this service <ArrowUpRight size={16} className="text-[#9b3b05]" aria-hidden="true" />
//                     </Link>
//                   </Reveal>
//                 </article>
//               ))}
//             </div>
//           </section>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default function Services() {
//   useServicesMetadata();

//   return (
//     <main className="overflow-x-clip bg-[#FFF4E7] text-black">
//       <section aria-labelledby="services-title" className="border-b border-[#FD670B]/45 bg-[#ffe4cc]">
//         <div className={wrap + " pb-8 pt-11 sm:pb-12 sm:pt-16"}>
//           <p className="mb-4 flex items-center gap-2 text-sm font-bold"><MapPin size={17} className="text-[#9b3b05]" aria-hidden="true" /> London, United Kingdom</p>
//           <h1 id="services-title" className="max-w-5xl text-balance text-[clamp(2.9rem,8vw,7.5rem)] font-black leading-[0.88] tracking-[-0.06em]">
//             Pest control services in London
//           </h1>
//           <div className="mt-7 grid gap-5 border-t border-[#FD670B] pt-5 lg:grid-cols-[1fr_auto] lg:items-center">
//             <p className="max-w-xl leading-7">Find help for the part of your property that’s affected, from scratching in the loft to pest activity around beds, kitchens and entrances.</p>
//             <div className="flex flex-wrap gap-3">
//               <a href="#property-guide" className={primary}>Explore the property <ArrowDown size={17} aria-hidden="true" /></a>
//               <a href="#service-directory" className={secondary}>See all services</a>
//             </div>
//           </div>
//           <img src={heroImage} alt="Pest control technician at work" fetchPriority="high" width={1942} height={809} className="mt-8 block h-auto w-full" />
//         </div>
//       </section>

//       <PropertyGuide />
//       <ServiceIndex />
//       <section aria-labelledby="coverage-title" className="border-y border-[#FD670B]/45 bg-[#ffe4cc] py-12 sm:py-16">
//         <div className={wrap + " grid items-center gap-7 lg:grid-cols-[1fr_auto]"}>
//           <Reveal x={-40}>
//             <h2 id="coverage-title" className={sectionTitle}>Check availability in London</h2>
//             <p className="mt-4 max-w-3xl leading-7">
//               We take enquiries across North, South, East, West and Central London, including Greenwich, Lewisham, Camden, Ealing and Tower Hamlets. Tell us your postcode, where you noticed the activity and whether it’s a home or a business.
//             </p>
//           </Reveal>
//           <Reveal x={40} className="flex flex-wrap gap-3">
//             <Link to="/contact-us/" className={primary}>Check your postcode <ArrowUpRight size={17} aria-hidden="true" /></Link>
//             <a href={phoneHref} className={secondary}><Phone size={16} className="text-[#9b3b05]" aria-hidden="true" /> 07417 410339</a>
//           </Reveal>
//         </div>
//       </section>

//       <section aria-labelledby="service-faq-title" className={wrap + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]"}>
//         <Reveal x={-40}><h2 id="service-faq-title" className={sectionTitle}>Pest control FAQs</h2></Reveal>
//         <div className="border-t border-[#FD670B]/45">
//           {faqs.map(([question, answer], index) => (
//             <Reveal key={question} x={40} delay={index * 0.07}>
//               <details className="group border-b border-[#FD670B]/45 open:bg-[#fffaf4]">
//                 <summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold marker:content-none [&::-webkit-details-marker]:hidden " + focus}>
//                   {question}
//                   <Plus size={21} className="shrink-0 text-[#9b3b05] transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
//                 </summary>
//                 <p className="px-4 pb-5 leading-7">{answer}</p>
//               </details>
//             </Reveal>
//           ))}
//           <a href={"mailto:" + emailAddress} className={"mt-5 inline-block max-w-full break-all font-bold underline decoration-[#FD670B] underline-offset-4 " + focus}>
//             {emailAddress}
//           </a>
//         </div>
//       </section>
//     </main>
//   );
// }


















import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, MapPin, Phone } from "lucide-react";

const businessName = "SwiftFix Pest Control Services";
const siteUrl = "https://swiftfixpestcontrol.uk/";
const pageUrl = siteUrl + "services/";
const title = "Pest Control Services in Putney | SwiftFix Pest Control";
const description = "Explore SwiftFix pest control services in Putney, London, including rat and mouse control, bed bugs, wasp nests, cockroaches and property proofing.";
const heroImage = "/images/swiftfix-services-hero.webp";
const coverageImage = "/images/swiftfix-putney-riverside.webp";
const preventionImage = "/images/swiftfix-prevention-check.webp";
const emailAddress = "info@swiftfixpestcontrol.uk";
const phoneHref = "tel:+447466548311";

const services = [
  { id: "06", category: "Rodents & Wildlife", title: "Rat & Mice Control", subtitle: "Rodent control", image: "/images/swiftfix-rat-control.webp", alt: "Rat near a property wall", text: "Investigate rodent activity around homes, shops and commercial premises, with practical advice on entry routes.", signs: "Fresh droppings, gnawed food packaging or scratching in concealed spaces.", approach: "Discuss inspection of accessible areas, appropriate rodent control and potential proofing." },
  { id: "02", category: "Insects", title: "Bed Bug Treatment", subtitle: "Bed bugs", image: "/images/swiftfix-bed-bugs.webp", alt: "Bed bug on mattress fabric", text: "Target suspected bed bug activity in bedrooms, furnished rentals and accommodation.", signs: "Dark marks, shed skins or live insects near mattress seams, bed frames and headboards.", approach: "Discuss identification, affected rooms, preparation and appropriate treatment." },
  { id: "01", category: "Insects", title: "Ant Control", subtitle: "Ant activity", image: "/images/swiftfix-ants.webp", alt: "Ant trail along a surface", text: "Find where recurring ant trails are appearing indoors and around entrances.", signs: "Repeated trails near kitchens, thresholds or food storage.", approach: "Assess the location and discuss suitable control and practical prevention." },
  { id: "05", category: "Insects", title: "Cockroach Control", subtitle: "Cockroaches", image: "/images/swiftfix-cockroaches.webp", alt: "Cockroach near skirting", text: "Address suspected cockroach activity in residential kitchens and commercial food areas.", signs: "Insects after dark, droppings or activity behind appliances.", approach: "Discuss inspection of harbourage, monitoring and treatment options." },
  { id: "07", category: "Insects", title: "Flea Control", subtitle: "Flea treatment", image: "/images/swiftfix-fleas.webp", alt: "Flea among carpet fibres", text: "Explore treatment options for recurring fleas in carpets, furnishings and living areas.", signs: "Small jumping insects around carpet edges or pet bedding.", approach: "Discuss the affected rooms, preparation and appropriate indoor management." },
  { id: "03", category: "Insects", title: "Carpet Moth Treatment", subtitle: "Carpet moths", image: "/images/swiftfix-carpet-moths.webp", alt: "Carpet moth on woven fibres", text: "Investigate damage to wool rugs, carpets and other vulnerable natural fabrics.", signs: "Bare patches or moth activity around furniture and carpet edges.", approach: "Identify affected textiles and discuss inspection and suitable treatment." },
  { id: "04", category: "Insects", title: "Carpet Beetle Control", subtitle: "Carpet beetles", image: "/images/swiftfix-carpet-beetles.webp", alt: "Carpet beetle on textile", text: "Identify suspected carpet beetle activity in vulnerable furnishings and fabrics.", signs: "Hairy larvae, shed skins and irregular damage to natural fibres.", approach: "Discuss affected materials and steps to manage recurring activity." },
  { id: "08", category: "Insects", title: "Wasp Nest Removal", subtitle: "Wasp nests", image: "/images/swiftfix-wasp-nest.webp", alt: "Wasps around a sheltered nest", text: "Enquire about a suspected wasp nest around a roofline, garden shed or wall.", signs: "Wasps repeatedly flying into the same sheltered opening.", approach: "Keep away from the nest and discuss access and suitable treatment with us." },
  { id: "09", category: "Insects", title: "Bumble Bee Nest Support", subtitle: "Bumble bees", image: "/images/swiftfix-bumblebees.webp", alt: "Bumblebee on a flower", text: "Get guidance about bumblebee nesting activity where it affects use of a property.", signs: "Bumblebees repeatedly entering a sheltered space.", approach: "Discuss assessment and responsible options appropriate to the species and situation." },
  { id: "10", category: "Rodents & Wildlife", title: "Squirrel Control", subtitle: "Squirrel activity", image: "/images/swiftfix-squirrels.webp", alt: "Grey squirrel near a roofline", text: "Discuss suspected squirrel access to loft spaces and roof structures.", signs: "Scrambling noises, disturbance in lofts or repeated roof access.", approach: "Discuss assessment, lawful management and appropriate proofing." },
  { id: "12", category: "Birds & Prevention", title: "Bird Control Services", subtitle: "Bird management", image: "/images/swiftfix-bird-control.webp", alt: "Pigeon near a building ledge", text: "Explore options for managing persistent bird activity around buildings.", signs: "Frequent perching activity, nesting or droppings around ledges.", approach: "Discuss property assessment and suitable deterrents where appropriate." },
  { id: "11", category: "Birds & Prevention", title: "Hygiene & Property Proofing", subtitle: "Pest prevention", image: "/images/swiftfix-property-proofing.webp", alt: "Technician checking a building access point", text: "Reduce opportunities for recurring pests by assessing access points and property conditions.", signs: "Gaps around pipes, vents or doors and repeated sightings in the same area.", approach: "Identify vulnerable areas and discuss appropriate proofing and hygiene measures." },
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
      email: emailAddress,
      areaServed: { "@type": "Place", name: "Putney, London" },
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
      "@type": "CollectionPage",
      mainEntity: { "@id": pageUrl + "#service-list" },
      "@id": pageUrl + "#services",
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": siteUrl + "#website" },
      about: { "@id": siteUrl + "#business" },
      inLanguage: "en-GB",
    },
    {
      "@type": "ItemList",
      "@id": pageUrl + "#service-list",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.title,
          url: pageUrl + "#service-" + service.id,
          description: service.text,
          provider: { "@id": siteUrl + "#business" },
          areaServed: { "@type": "Place", name: "Putney, London" },
        },
      })),
    },
  ],
};

function useServicesMetadata() {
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

const faqs = [
  ["What pest control services do you offer in Putney?", "We take enquiries about rats, mice, bed bugs, ants, cockroaches, fleas, carpet moths, carpet beetles, wasps, bumblebee nests, squirrels, bird control and property proofing."],
  ["Can I book pest control for a business or home?", "Yes. Choose a service and use the contact page to share your property details, postcode and pest concern. We can discuss access and availability."],
  ["How much will a pest control visit cost?", "The cost depends on the pest, the extent of activity, the building and the work required. Tell us the details so we can discuss the next step."],
  ["What if I do not know which pest I have?", "Describe unusual sounds, sightings and where they occur. If you can take a clear photo from a safe position, mention it in your enquiry."],
  ["Can you advise on recurring infestations?", "Yes. We can discuss vulnerable areas, potential access routes, monitoring and appropriate prevention as part of your enquiry."],
];

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#41577D]";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#C5E73C] px-5 py-3 text-sm font-extrabold text-[#07385C] transition-colors hover:bg-[#d8ef7b] motion-reduce:transition-none " + focus;
const secondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#07385C] px-5 py-3 text-sm font-extrabold text-[#07385C] hover:bg-[#B8BCC4]/25 " + focus;
const heading = "text-balance text-4xl font-black leading-[0.97] tracking-[-0.045em] sm:text-5xl xl:text-6xl";

function Reveal({ children, className, x = 0, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial={false} whileInView={reduced ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.35, 1] }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function normalise(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+in putney(, london)?$/i, "");
}

function getTarget(location) {
  const hash = location.hash.slice(1);
  const requested = normalise(location.state?.scrollToService);
  return services.find((item) => hash === "service-" + item.id) ||
    (requested && services.find((item) => [item.title, item.subtitle, item.id].some((value) => normalise(value) === requested))) ||
    undefined;
}

function BookService({ service, className = "" }) {
  return (
    <Link to="/contact-us/" state={{ service: service.title }} data-service={service.subtitle} data-title={service.title} aria-label={"Book service: " + service.title} className={primary + " " + className}>
      Book Service <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

function ServiceConsole({ selected, setSelected }) {
  const reduced = useReducedMotion();
  const active = services.find((item) => item.id === selected) || services[0];

  return (
    <section id="service-console" aria-labelledby="console-heading" className="scroll-mt-28 bg-[#07385C] py-14 text-white sm:py-20">
      <div className={wrap + " grid items-start gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:gap-12"}>
        <Reveal x={-34}>
          <h2 id="console-heading" className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Explore your pest concern</h2>
          <p className="mt-3 leading-6 text-white/85">Select a service for common signs and suggested next steps.</p>
          <div role="group" aria-label="Select a pest control service" className="mt-5 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
            {services.map((item) => (
              <button key={item.id} type="button" onClick={() => setSelected(item.id)} aria-pressed={active.id === item.id} aria-controls="service-preview" className={"flex min-h-11 items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " + (active.id === item.id ? "bg-[#C5E73C] text-[#07385C]" : "bg-[#41577D]/45 hover:bg-[#41577D]")}>
                {item.title}<ArrowRight size={16} className="shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal x={34} className="min-w-0">
          <div id="service-preview" aria-live="polite">
            <motion.div key={active.id} initial={reduced ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.3 }}>
              <img src={active.image} alt={active.alt} loading="lazy" className="aspect-[16/9] w-full rounded-lg object-cover sm:aspect-[16/8]" />
              <div className="pt-5">
                <h3 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">{active.title}</h3>
                <p className="mt-3 max-w-2xl leading-7 text-white/90">{active.text}</p>
                <dl className="mt-5 grid gap-5 border-t border-white/30 pt-4 sm:grid-cols-2 sm:divide-x sm:divide-white/25">
                  <div><dt className="flex items-center gap-2 font-black text-[#C5E73C]"><Check size={17} aria-hidden="true" /> Common signs</dt><dd className="mt-2 leading-7">{active.signs}</dd></div>
                  <div className="sm:pl-5"><dt className="flex items-center gap-2 font-black text-[#C5E73C]"><Check size={17} aria-hidden="true" /> How we can help</dt><dd className="mt-2 leading-7">{active.approach}</dd></div>
                </dl>
                <BookService service={active} className="mt-6" />
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceGallery({ setSelected }) {
  const location = useLocation();
  const reduced = useReducedMotion();
  const target = getTarget(location);

  useEffect(() => {
    if (!target) return;
    setSelected(target.id);
    let next;
    const first = window.requestAnimationFrame(() => {
      next = window.requestAnimationFrame(() => {
        document.getElementById("service-" + target.id)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
      });
    });
    return () => {
      window.cancelAnimationFrame(first);
      if (next !== undefined) window.cancelAnimationFrame(next);
    };
  }, [location.key, target, reduced, setSelected]);

  function explore(service) {
    setSelected(service.id);
    document.getElementById("service-console")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  }

  return (
    <section id="service-directory" aria-labelledby="directory-heading" className={wrap + " scroll-mt-28 py-16 sm:py-24"}>
      <Reveal x={-36}><h2 id="directory-heading" className={heading}>Our complete pest control service range</h2><p className="mt-4 max-w-2xl leading-7 text-[#41577D]">Professional pest control enquiries for Putney homes, landlords and businesses. Explore each service or book the one you need.</p></Reveal>
      <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <article key={service.id} id={"service-" + service.id} aria-labelledby={"title-" + service.id} className="scroll-mt-28">
            <Reveal x={index % 2 ? 28 : -28} delay={(index % 3) * 0.05} className="flex h-full flex-col overflow-hidden rounded-lg border border-[#B8BCC4]/65 bg-white">
              <button type="button" aria-label={"Explore " + service.title} onClick={() => explore(service)} className="group relative block w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#07385C]">
                <img src={service.image} alt={service.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-24 bg-[#C5E73C]" />
              </button>
              <div className="flex flex-1 flex-col p-5">
                <h3 id={"title-" + service.id} className="text-xl font-black leading-tight">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#41577D]">{service.text}</p>
                <BookService service={service} className="mt-4 self-start" />
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(services[0].id);
  useServicesMetadata();
  return (
    <main className="overflow-x-clip bg-white text-[#07385C]">
      <section aria-labelledby="services-title" className={wrap + " grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12"}>
        <div>
          <p className="mb-4 flex items-center gap-2 font-bold text-[#41577D]"><MapPin size={18} aria-hidden="true" /> Putney, London</p>
          <h1 id="services-title" className="text-balance text-[clamp(3rem,6.6vw,7rem)] font-black leading-[0.9] tracking-[-0.06em]">Professional pest control services in Putney</h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-[#41577D]">Find the right option for unwanted pest activity in your home or business, from rodent management to insect control and practical property proofing.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#service-console" className={primary}>Explore services <ArrowDown size={18} aria-hidden="true" /></a>
            <Link to="/contact-us/" className={secondary}>Book an enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="relative isolate grid grid-cols-[1.18fr_0.82fr] items-stretch gap-3">
          <div aria-hidden="true" className="absolute -right-2 -top-2 -z-10 h-2/3 w-1/3 bg-[#C5E73C]" />
          <img src={heroImage} alt="SwiftFix pest control technician inspecting a Putney property" fetchPriority="high" className="aspect-[4/5] h-full w-full rounded-lg object-cover" />
          <img src={coverageImage} alt="Putney riverside in London" loading="lazy" className="aspect-[4/5] h-full w-full rounded-lg object-cover" />
        </div>
      </section>
      <ServiceConsole selected={selected} setSelected={setSelected} />
      <ServiceGallery setSelected={setSelected} />
      <section aria-labelledby="prevention-title" className="bg-[#B8BCC4]/25 py-14 sm:py-20">
        <div className={wrap + " grid items-center gap-8 lg:grid-cols-2 lg:gap-14"}>
          <Reveal x={-36}><img src={preventionImage} alt="Pest control technician checking property access points" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover" /></Reveal>
          <Reveal x={36}><h2 id="prevention-title" className={heading}>Reduce the risk of repeat pest activity</h2><p className="mt-4 leading-7">Good property maintenance can help limit the opportunities pests have to find food, shelter and entry points.</p>
            <ul className="mt-5 grid gap-3">{["Keep food and waste in suitable closed containers.","Report damaged vents, pipe gaps and worn door seals.","Check storage areas and report changes in pest activity.","Ask about appropriate proofing and monitoring."].map((item)=><li key={item} className="flex items-start gap-3 leading-6"><span className="grid size-6 shrink-0 place-items-center rounded bg-[#C5E73C]"><Check size={16} aria-hidden="true" /></span>{item}</li>)}</ul>
          </Reveal>
        </div>
      </section>
      <section aria-labelledby="coverage-title" className="bg-[#41577D] py-12 text-white sm:py-16">
        <div className={wrap + " grid items-center gap-6 lg:grid-cols-[1fr_auto]"}>
          <Reveal x={-32}><h2 id="coverage-title" className={heading}>Local pest control across Putney</h2><p className="mt-4 max-w-2xl leading-7">From Putney High Street and Upper Richmond Road to riverside properties, we welcome residential and commercial enquiries in Putney and surrounding South West London. Share your postcode to discuss availability.</p></Reveal>
          <Reveal x={32} className="flex flex-wrap gap-3"><Link to="/contact-us/" className={primary}>Arrange a service <ArrowUpRight size={18} aria-hidden="true" /></Link><a href={phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white px-5 py-3 text-sm font-bold hover:bg-white/10"><Phone size={17} aria-hidden="true" />074 665 48311</a></Reveal>
        </div>
      </section>
      <section aria-labelledby="faq-title" className={wrap + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"}>
        <Reveal x={-36}><h2 id="faq-title" className={heading}>Common service questions</h2><p className="mt-4 leading-7 text-[#41577D]">Find information before arranging pest control in Putney.</p></Reveal>
        <div className="divide-y divide-[#41577D]/25 border-y border-[#41577D]/25">
          {faqs.map(([question,answer], index)=><Reveal key={question} x={36} delay={index*0.05}><details className="group"><summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-4 font-black [&::-webkit-details-marker]:hidden " + focus}>{question}<ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary><p className="pb-5 leading-7 text-[#41577D]">{answer}</p></details></Reveal>)}
        </div>
      </section>
    </main>
  );
}