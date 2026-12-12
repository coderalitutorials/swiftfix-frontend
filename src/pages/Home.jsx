


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import { Link } from "react-router-dom";
// import { ArrowDown, ArrowRight, ArrowUpRight, ClipboardList, Mail, MapPin, Phone, Plus, Search } from "lucide-react";
// import { motion, useReducedMotion } from "framer-motion";

// const businessName = "Urban Shield Pest Control Services";
// const phoneNumber = "+44 7417 410339";
// const phoneHref = "tel:+447417410339";
// const emailAddress = "info@urbanshieldpestcontrol.uk";
// const address = "London, United Kingdom";
// const serviceArea = "London";
// const siteUrl = "https://www.urbanshieldpestcontrol.uk/";

// const images = {
//   logo: "/images/oakridge-logo.png",
//   hero: "/images/oakridge-hero.webp",
//   rodents: "/images/rodents.webp",
//   bedbugs: "/images/bedbugs.webp",
//   wasps: "/images/wasps.webp",
//   inspection: "/images/birds.webp",
//   residential: "/images/inspection.webp",
//   commercial: "/images/oakridge-commercial.webp",
//   greenwich: "/images/oakridge-greenwich.webp",
// };

// const title = "Urban Shield Pest Control Services";
// const description =
//   "Urban Shield provides pest control for London homes and businesses. Enquire about rats, mice, bed bugs, wasp nests or bird proofing, or request a callback.";

// const metadata = [
//   ["meta", "name", "description", "content", description],
//   ["link", "rel", "canonical", "href", siteUrl],
//   ["meta", "property", "og:type", "content", "website"],
//   ["meta", "property", "og:locale", "content", "en_GB"],
//   ["meta", "property", "og:site_name", "content", businessName],
//   ["meta", "property", "og:title", "content", title],
//   ["meta", "property", "og:description", "content", description],
//   ["meta", "property", "og:url", "content", siteUrl],
//   ["meta", "property", "og:image", "content", new URL(images.greenwich, siteUrl).href],
//   ["meta", "name", "twitter:card", "content", "summary_large_image"],
//   ["meta", "name", "twitter:title", "content", title],
//   ["meta", "name", "twitter:description", "content", description],
//   ["meta", "name", "twitter:image", "content", new URL(images.greenwich, siteUrl).href],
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
//       "@type": "WebPage",
//       "@id": siteUrl + "#home",
//       url: siteUrl,
//       name: title,
//       description,
//       isPartOf: { "@id": siteUrl + "#website" },
//       about: { "@id": siteUrl + "#business" },
//       inLanguage: "en-GB",
//     },
//   ],
// };

// function useHomeMetadata() {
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

// const pests = [
//   {
//     label: "Rats & mice",
//     title: "Rat and mouse control in London",
//     signs: "Droppings near food, gnaw marks on packaging or scratching noises behind walls.",
//     next: "Tell us where the signs are concentrated. We can discuss a rodent inspection and whether access points need to be addressed.",
//     image: images.rodents,
//     alt: "Mouse near a skirting board",
//   },
//   {
//     label: "Bed bugs",
//     title: "Bed bug treatment in London",
//     signs: "Small insects, shed skins or dark marks around mattress seams, headboards or bed frames.",
//     next: "Note which rooms show signs and where you spotted them. We can discuss inspection, preparation and treatment options for the property.",
//     image: images.bedbugs,
//     alt: "Checking a mattress seam for bed bug activity",
//   },
//   {
//     label: "Wasps",
//     title: "Wasp nest control in London",
//     signs: "Wasps repeatedly entering the same gap in a wall, shed or roofline.",
//     next: "Keep clear of the suspected nest. Tell us where the wasps are entering and how that area can be accessed.",
//     image: images.wasps,
//     alt: "Wasp nest in a sheltered space",
//   },
//   {
//     label: "Birds",
//     title: "Bird proofing in London",
//     signs: "Repeated perching, nesting activity or droppings around ledges, canopies and rooflines.",
//     next: "Tell us which part of the building is affected. We can discuss a survey and suitable proofing for the site.",
//     image: images.inspection,
//     alt: "Bird activity around a property",
//   },
// ];

// const visitSteps = [
//   {
//     icon: ClipboardList,
//     title: "Describe the activity",
//     description: "Start with your postcode, the affected room or area, and when you first noticed the signs.",
//   },
//   {
//     icon: Search,
//     title: "Discuss an inspection",
//     description: "We’ll ask about access and the property so we can advise whether a visit is the next step.",
//   },
//   {
//     icon: ArrowRight,
//     title: "Agree the next steps",
//     description: "Once the issue is understood, we can discuss suitable treatment or proofing and what preparation may be needed.",
//   },
// ];

// const questions = [
//   ["How much does pest control cost in London?", "The cost depends on the pest, the extent of the activity, access and the work required. Share your postcode and a description of the issue so we can discuss likely costs."],
//   ["Do you cover my postcode?", "Urban Shield takes enquiries across North, South, East, West and Central London. Contact us with your postcode to confirm availability at your address."],
//   ["Can landlords and businesses arrange pest control?", "Yes. We take enquiries from landlords, property managers and businesses, as well as homeowners and tenants. Share any access instructions or restrictions when you contact us."],
//   ["What if I’m unsure which pest I’ve seen?", "Tell us where the activity appeared and what you noticed. If you can take a clear photo from a safe position, mention it when you get in touch."],
// ];

// const wrapper = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
// const headline = "text-balance text-4xl font-black leading-[0.98] tracking-[-0.045em] sm:text-5xl xl:text-6xl";
// const button = "inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FD670B] motion-reduce:transition-none";
// const primary = button + " bg-[#FD670B] hover:bg-[#ff9c60]";
// const secondary = button + " border border-[#FD670B] bg-[#FFF4E7] hover:bg-[#ffe4cc]";
// const textLink = "inline-flex items-center gap-2 font-bold underline decoration-[#FD670B] decoration-2 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FD670B]";
// const emptyForm = { name: "", postcode: "", phone: "" };
// const fields = [
//   { name: "name", label: "Full name", type: "text", autoComplete: "name" },
//   { name: "postcode", label: "Property postcode", type: "text", autoComplete: "postal-code" },
//   { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
// ];

// function Reveal({ children, className, direction = "up", delay = 0 }) {
//   const reducedMotion = useReducedMotion();
//   const x = { left: -54, right: 54 }[direction] ?? 0;

//   return (
//     <motion.div
//       className={className}
//       initial={false}
//       whileInView={reducedMotion ? undefined : { x: [x, 0], y: [x ? 0 : 26, 0], opacity: [0.3, 1] }}
//       viewport={{ once: true, amount: 0.18 }}
//       transition={{ duration: 0.66, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function PestFinder() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const reducedMotion = useReducedMotion();

//   return (
//     <section id="pest-finder" aria-labelledby="finder-heading" className={wrapper + " scroll-mt-24 pb-16 pt-14 sm:pb-24 sm:pt-20"}>
//       <Reveal direction="left">
//         <h2 id="finder-heading" className={headline}>What have you noticed?</h2>
//         <p className="mt-4 max-w-2xl leading-7">Select a pest to check the common signs and find out what to do next.</p>
//       </Reveal>

//       <Reveal direction="right" className="mt-7">
//         <div role="group" aria-label="Choose a pest" className="grid grid-cols-2 gap-px border border-[#FD670B] bg-[#FD670B] sm:grid-cols-4">
//           {pests.map((pest, index) => (
//             <button
//               key={pest.label}
//               type="button"
//               aria-pressed={activeIndex === index}
//               aria-controls={"pest-panel-" + index}
//               onClick={() => setActiveIndex(index)}
//               className="min-h-14 bg-[#FFF4E7] px-3 py-3 text-sm font-black transition-colors hover:bg-[#ffe4cc] focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FD670B] aria-pressed:bg-[#FD670B] motion-reduce:transition-none sm:text-lg"
//             >
//               {pest.label}
//             </button>
//           ))}
//         </div>
//       </Reveal>

//       <div aria-live="polite" className="mt-6 sm:mt-9">
//         {pests.map((pest, index) => (
//           <motion.article
//             key={pest.label}
//             id={"pest-panel-" + index}
//             hidden={activeIndex !== index}
//             initial={false}
//             animate={activeIndex === index && !reducedMotion ? { opacity: [0.4, 1], y: [12, 0] } : { opacity: 1, y: 0 }}
//             transition={{ duration: reducedMotion ? 0 : 0.35 }}
//           >
//             <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
//               <div className="aspect-[16/9] overflow-hidden bg-[#ffe4cc]">
//                 {activeIndex === index && <img src={pest.image} alt={pest.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />}
//               </div>
//               <div>
//                 <h3 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{pest.title}</h3>
//                 <div aria-hidden="true" className="my-4 h-1 w-14 bg-[#FD670B]" />
//                 <p className="leading-7"><strong>Common signs.</strong> {pest.signs}</p>
//                 <p className="mt-3 leading-7"><strong>What to do next.</strong> {pest.next}</p>
//                 <a href="#callback" className={primary + " mt-6"}>Request a callback <ArrowUpRight size={17} aria-hidden="true" /></a>
//               </div>
//             </div>
//           </motion.article>
//         ))}
//       </div>

//       <Link to="/services/" className={textLink + " mt-7"}>Explore all pest control services <ArrowUpRight size={17} aria-hidden="true" /></Link>
//     </section>
//   );
// }

// function CallbackSection() {
//   const [formData, setFormData] = useState(emptyForm);
//   const [loading, setLoading] = useState(false);
//   const [phoneError, setPhoneError] = useState("");

//   function handleChange(event) {
//     const { name, value } = event.target;
//     setFormData((previous) => ({ ...previous, [name]: value }));
//     if (name === "phone") setPhoneError("");
//   }

//   async function handleSubmit(event) {
//     event.preventDefault();
//     if (loading) return;

//     if (!formData.phone.trim()) {
//       setPhoneError("Please enter your phone number.");
//       return;
//     }

//     setLoading(true);
//     try {
//       await toast.promise(
//         axios.post("https://oakridge-backend.vercel.app/api/callback", {
//           ...formData,
//           area: serviceArea,
//           business: businessName,
//           address,
//           phoneNumber,
//         }),
//         {
//           loading: "Sending your callback request…",
//           success: "Callback requested. Urban Shield will contact you about your enquiry.",
//           error: (error) =>
//             error.response?.data?.message || "Your request could not be sent. Please try again.",
//         },
//         { style: { background: "#FFF4E7", color: "#000", border: "1px solid #FD670B" } }
//       );
//       setFormData(emptyForm);
//     } catch {
//       // The toast displays the request error. Preserve the entered details for a retry.
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <section id="callback" aria-labelledby="callback-title" className="scroll-mt-24 bg-[#ffe4cc] py-14 sm:py-20">
//       <div className={wrapper + " grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"}>
//         <Reveal direction="left">
//           <h2 id="callback-title" className={headline}>Talk to Urban Shield</h2>
//           <p className="mt-4 max-w-md leading-7">Leave your details and we’ll call to discuss the pest activity at your property.</p>
//           <div className="mt-5 grid gap-3">
//             <a href={phoneHref} className={textLink + " justify-self-start"}><Phone size={17} className="text-[#b74707]" aria-hidden="true" /> 07417 410339</a>
//             <a href={"mailto:" + emailAddress} className={textLink + " min-w-0 break-all justify-self-start"}><Mail size={17} className="shrink-0 text-[#b74707]" aria-hidden="true" /> {emailAddress}</a>
//           </div>
//         </Reveal>

//         <Reveal direction="right" className="border-t-4 border-[#FD670B] bg-[#FFF4E7] p-5 sm:p-8">
//           <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
//             {fields.map((field) => (
//               <div key={field.name} className={field.name === "phone" ? "sm:col-span-2" : ""}>
//                 <label htmlFor={"callback-" + field.name} className="mb-2 block text-sm font-bold">{field.label}</label>
//                 <input
//                   id={"callback-" + field.name}
//                   name={field.name}
//                   autoComplete={field.autoComplete}
//                   type={field.type}
//                   value={formData[field.name]}
//                   onChange={handleChange}
//                   required
//                   aria-invalid={field.name === "phone" && Boolean(phoneError)}
//                   aria-describedby={field.name === "phone" && phoneError ? "callback-phone-error" : undefined}
//                   className="min-h-12 w-full border border-[#b74707] bg-[#fffaf4] px-3 text-base focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#FD670B]"
//                 />
//                 {field.name === "phone" && phoneError && <p id="callback-phone-error" role="alert" className="mt-2 text-sm font-bold">{phoneError}</p>}
//               </div>
//             ))}
//             <button type="submit" disabled={loading} className={primary + " mt-1 justify-self-start disabled:cursor-wait disabled:opacity-70 sm:col-span-2"}>
//               {loading ? "Sending…" : "Send callback request"} <ArrowRight size={17} aria-hidden="true" />
//             </button>
//           </form>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// export default function HomePage() {
//   useHomeMetadata();

//   return (
//     <main className="overflow-x-clip bg-[#FFF4E7] text-black">
//       <Toaster position="top-center" containerStyle={{ top: 100, zIndex: 999999 }} />

//       <section aria-labelledby="home-title" className="relative isolate">
//         <div className="h-[300px] bg-[#ffe4cc] sm:h-[420px] lg:h-[clamp(420px,49vw,650px)]">
//           <img
//             src={images.greenwich}
//             alt="Greenwich, London"
//             fetchPriority="high"
//             className="h-full w-full object-cover object-center"
//           />
//         </div>
//         <div className={wrapper + " relative -mt-24 sm:-mt-36 lg:-mt-52"}>
//           <div className="max-w-3xl border-b-4 border-[#FD670B] bg-[#FFF4E7] px-5 pb-6 pt-6 sm:px-9 sm:pb-8 sm:pt-8 lg:px-12">
//             <p className="mb-4 flex items-center gap-2 text-sm font-bold">
//               <MapPin size={18} className="text-[#b74707]" aria-hidden="true" /> London, United Kingdom
//             </p>
//             <h1 id="home-title" className="max-w-2xl text-balance text-[clamp(2.55rem,7vw,6.5rem)] font-black leading-[0.95] tracking-[-0.055em]">
//               Pest control across London
//             </h1>
//             <p className="mt-5 max-w-xl leading-7">
//               Urban Shield Pest Control Services helps London homes and businesses with rats, mice, bed bugs, wasp nests and bird proofing.
//             </p>
//             <div className="mt-6 flex flex-wrap gap-3">
//               <a href="#pest-finder" className={primary}>Find your pest <ArrowDown size={17} aria-hidden="true" /></a>
//               <a href="#callback" className={secondary}>Request a callback <ArrowUpRight size={17} aria-hidden="true" /></a>
//             </div>
//           </div>
//         </div>
//       </section>

//       <PestFinder />

//       <section aria-labelledby="visit-title" className="border-y border-[#FD670B]/35 bg-[#fffaf4] py-16 sm:py-24">
//         <div className={wrapper + " grid items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16"}>
//           <Reveal direction="left" className="relative pb-3 pr-3 sm:pb-5 sm:pr-5">
//             <div aria-hidden="true" className="absolute bottom-0 right-0 h-2/3 w-2/3 bg-[#FD670B]" />
//             <img src={images.hero} alt="Pest control technician at work" loading="lazy" decoding="async" className="relative aspect-[5/4] w-full object-cover" />
//           </Reveal>
//           <div>
//             <Reveal direction="right"><h2 id="visit-title" className={headline}>What happens when you get in touch?</h2></Reveal>
//             <ol className="mt-7 divide-y divide-[#FD670B]/40 border-y border-[#FD670B]/40">
//               {visitSteps.map(({ icon: Icon, title: stepTitle, description: stepDescription }, index) => (
//                 <li key={stepTitle}>
//                   <Reveal direction="right" delay={index * 0.08} className="flex gap-4 py-4">
//                     <Icon size={22} className="mt-1 shrink-0 text-[#b74707]" aria-hidden="true" />
//                     <div>
//                       <h3 className="text-lg font-black">{stepTitle}</h3>
//                       <p className="mt-1 leading-6">{stepDescription}</p>
//                     </div>
//                   </Reveal>
//                 </li>
//               ))}
//             </ol>
//             <Link to="/about-us/" className={textLink + " mt-6"}>About Urban Shield <ArrowUpRight size={17} aria-hidden="true" /></Link>
//           </div>
//         </div>
//       </section>

//       <section aria-labelledby="access-title" className={wrapper + " py-16 sm:py-24"}>
//         <div className="grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
//           <Reveal direction="left">
//             <h2 id="access-title" className={headline}>Pest control for London properties</h2>
//             <p className="mt-5 max-w-lg leading-7">
//               Contact us about a home, rented flat, business or managed premises. The layout, how the building is used and who can provide access help determine the next step.
//             </p>
//             <Link to="/contact-us/" className={textLink + " mt-6"}>Discuss your property <ArrowUpRight size={17} aria-hidden="true" /></Link>
//           </Reveal>
//           <Reveal direction="right" className="grid grid-cols-2 gap-3 sm:gap-5">
//             <figure>
//               <img src={images.residential} alt="Residential pest inspection" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
//               <figcaption className="mt-3 border-t border-[#FD670B] pt-3 font-bold">Homes, flats and rentals</figcaption>
//             </figure>
//             <figure className="mt-8 sm:mt-14">
//               <img src={images.commercial} alt="Commercial premises in London" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
//               <figcaption className="mt-3 border-t border-[#FD670B] pt-3 font-bold">Businesses and managed premises</figcaption>
//             </figure>
//           </Reveal>
//         </div>

//         <Reveal direction="left" className="mt-12 grid gap-4 border-y border-[#FD670B]/50 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-5">
//           <MapPin size={28} className="text-[#b74707]" aria-hidden="true" />
//           <div>
//             <h3 className="text-xl font-black">Check your London postcode</h3>
//             <p className="mt-1 leading-6">We take enquiries from across London, including Greenwich, Lewisham, Camden, Ealing, Tower Hamlets and Central London. Share the property postcode to confirm availability.</p>
//           </div>
//           <a href="#callback" className={secondary + " justify-self-start"}>Check availability <ArrowUpRight size={17} aria-hidden="true" /></a>
//         </Reveal>
//       </section>

//       <CallbackSection />

//       <section id="faqs" aria-labelledby="faq-title" className={wrapper + " grid gap-7 py-16 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14"}>
//         <Reveal direction="left"><h2 id="faq-title" className={headline}>Pest control questions</h2></Reveal>
//         <div className="border-t border-[#FD670B]/45">
//           {questions.map(([question, answer], index) => (
//             <Reveal key={question} direction="right" delay={index * 0.07}>
//               <details className="group border-b border-[#FD670B]/45 open:bg-[#fffaf4]">
//                 <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-3 py-5 font-bold marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FD670B] [&::-webkit-details-marker]:hidden">
//                   {question}
//                   <Plus size={20} className="shrink-0 text-[#b74707] transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
//                 </summary>
//                 <p className="max-w-2xl px-3 pb-5 leading-7">{answer}</p>
//               </details>
//             </Reveal>
//           ))}
//         </div>
//       </section>
//     </main>
//   );
// }
















// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";
// import { Link } from "react-router-dom";
// import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Mail, MapPin, Phone, Search, ShieldCheck } from "lucide-react";
// import { motion, useReducedMotion } from "framer-motion";

// const businessName = "SwiftFix Pest Control Services";
// const phoneNumber = "074 665 48311";
// const phoneHref = "tel:+447466548311";
// const emailAddress = "info@swiftfixpestcontrol.uk";
// const address = "Putney, London, United Kingdom";
// const serviceArea = "Putney, London";
// const siteUrl = "https://swiftfixpestcontrol.uk/";

// const images = {
//   logo: "/images/swiftfix-logo.png",
//   hero: "/images/swiftfix-hero-inspection.webp",
//   heroSecondary: "/images/swiftfix-hero-property-check.webp",
//   rats: "/images/swiftfix-rat-control.webp",
//   mice: "/images/swiftfix-mice-control.webp",
//   wasps: "/images/swiftfix-wasp-nest.webp",
//   bedbugs: "/images/swiftfix-bed-bugs.webp",
//   houses: "/images/swiftfix-putney-houses.webp",
//   flats: "/images/swiftfix-putney-apartments.webp",
//   retail: "/images/swiftfix-putney-retail.webp",
//   commercial: "/images/swiftfix-putney-commercial.webp",
//   process: "/images/swiftfix-inspection-process.webp",
//   entryPoints: "/images/swiftfix-entry-points.webp",
//   putney: "/images/swiftfix-putney-riverside.webp",
// };

// const title = "SwiftFix Pest Control Services | Pest Control Putney";
// const description = "SwiftFix provides pest control in Putney for homes and businesses. Enquire about rats, mice, bed bugs and wasp nests. Call 074 665 48311.";

// const metadata = [
//   ["meta", "name", "description", "content", description],
//   ["link", "rel", "canonical", "href", siteUrl],
//   ["meta", "property", "og:type", "content", "website"],
//   ["meta", "property", "og:locale", "content", "en_GB"],
//   ["meta", "property", "og:site_name", "content", businessName],
//   ["meta", "property", "og:title", "content", title],
//   ["meta", "property", "og:description", "content", description],
//   ["meta", "property", "og:url", "content", siteUrl],
//   ["meta", "property", "og:image", "content", new URL(images.hero, siteUrl).href],
//   ["meta", "name", "twitter:card", "content", "summary_large_image"],
//   ["meta", "name", "twitter:title", "content", title],
//   ["meta", "name", "twitter:description", "content", description],
//   ["meta", "name", "twitter:image", "content", new URL(images.hero, siteUrl).href],
// ];

// const structuredData = {
//   "@context": "https://schema.org",
//   "@graph": [
//     {
//       "@type": "Organization",
//       "@id": siteUrl + "#business",
//       name: businessName,
//       url: siteUrl,
//       telephone: "+447466548311",
//       email: emailAddress,
//       logo: new URL(images.logo, siteUrl).href,
//       areaServed: { "@type": "Place", name: "Putney, South West London" },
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
//       "@type": "WebPage",
//       "@id": siteUrl + "#home",
//       url: siteUrl,
//       name: title,
//       description,
//       isPartOf: { "@id": siteUrl + "#website" },
//       about: { "@id": siteUrl + "#business" },
//       inLanguage: "en-GB",
//     },
//   ],
// };

// function useHomeMetadata() {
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
//     script.textContent = JSON.stringify({
//       ...structuredData,
//       "@graph": [
//         ...structuredData["@graph"],
//         {
//           "@type": "ItemList",
//           "@id": siteUrl + "#pest-services",
//           itemListElement: pests.map((pest, index) => ({
//             "@type": "ListItem",
//             position: index + 1,
//             item: {
//               "@type": "Service",
//               name: pest.title,
//               serviceType: pest.label + " pest control",
//               provider: { "@id": siteUrl + "#business" },
//               areaServed: { "@type": "Place", name: "Putney, South West London" },
//               url: siteUrl + "services/",
//             },
//           })),
//         },
//         {
//           "@type": "FAQPage",
//           "@id": siteUrl + "#faqs",
//           mainEntity: questions.map(([question, answer]) => ({
//             "@type": "Question",
//             name: question,
//             acceptedAnswer: { "@type": "Answer", text: answer },
//           })),
//         },
//       ],
//     });
//     document.head.append(script);

//     return () => {
//       document.title = previousTitle;
//       restore.forEach((cleanup) => cleanup());
//       script.remove();
//     };
//   }, []);
// }

// const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
// const heading = "text-balance text-4xl font-black leading-[0.97] tracking-[-0.045em] sm:text-5xl xl:text-6xl";
// const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#41577D]";
// const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#C5E73C] px-5 py-3 text-sm font-extrabold text-[#07385C] transition-colors hover:bg-[#d8ef7b] motion-reduce:transition-none " + focus;
// const secondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#07385C] px-5 py-3 text-sm font-extrabold text-[#07385C] transition-colors hover:bg-[#B8BCC4]/25 motion-reduce:transition-none " + focus;
// const emptyForm = { name: "", postcode: "", phone: "" };
// const fields = [
//   { name: "name", label: "Your name", type: "text", autoComplete: "name" },
//   { name: "postcode", label: "Property postcode", type: "text", autoComplete: "postal-code" },
//   { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
// ];

// const pests = [
//   { label: "Rats", title: "Rat control in Putney", image: images.rats, alt: "Brown rat beside a wall", signs: "Droppings, gnawing or activity near bins, drains and utility areas.", next: "Tell us where the activity is concentrated, including any suspected routes into the building." },
//   { label: "Wasps", title: "Wasp nest treatment in Putney", image: images.wasps, alt: "Wasps around a sheltered nest", signs: "Repeated wasp flight to the same gap in roof eaves, sheds or walls.", next: "Keep clear of the nest and describe its location so we can discuss access and treatment." },
//   { label: "Bed bugs", title: "Bed bug treatment in Putney", image: images.bedbugs, alt: "Bed bug on mattress fabric", signs: "Small insects, dark marks or shed skins around beds and upholstered furniture.", next: "Explain which rooms are affected so we can discuss inspection and preparation requirements." },
//   { label: "Mice", title: "Mouse control in Putney", image: images.mice, alt: "House mouse near a skirting board", signs: "Small droppings near cupboards, damaged food packaging or scratching sounds.", next: "Describe the food storage areas, pipe gaps or rooms where you have seen activity." },
// ];

// const properties = [
//   { title: "Houses", image: images.houses, alt: "Residential homes in Putney", text: "Kitchens, gardens, extensions and lofts." },
//   { title: "Flats", image: images.flats, alt: "Modern apartment buildings in Putney", text: "Individual flats and shared entrances." },
//   { title: "Shops & hospitality", image: images.retail, alt: "Putney high street retail premises", text: "Food storage, customer areas and deliveries." },
//   { title: "Commercial premises", image: images.commercial, alt: "Modern commercial premises in South West London", text: "Offices, stockrooms and service areas." },
// ];

// const risks = [
//   { label: "Roof & eaves", position: "top-[15%] left-[26%]", text: "Repeated insect flight or unusual loft noises may provide clues about activity near the roofline." },
//   { label: "Vents & air bricks", position: "top-[33%] right-[8%]", text: "Report damaged vent covers or gaps around air bricks when discussing property proofing." },
//   { label: "Pipe openings", position: "bottom-[22%] left-[12%]", text: "Look for signs near accessible pipe openings or under cupboards. Seek advice before sealing an active route." },
//   { label: "Door thresholds", position: "bottom-[8%] right-[18%]", text: "Tell us about worn seals, gaps below doors or repeated sightings near entrances." },
// ];

// const questions = [
//   ["What pest control services are available in Putney?", "SwiftFix takes enquiries about rats, mice, bed bugs, wasp nests and other pest issues affecting homes and businesses. Visit our services page for the full list."],
//   ["How do I arrange a pest inspection in Putney?", "Call 074 665 48311 or send your name, postcode and telephone number using our callback form. We can discuss the issue and availability."],
//   ["How much does pest control in Putney cost?", "The cost depends on which pest is involved, the extent of activity, the property and the work required. Share those details and we can discuss the appropriate options."],
//   ["Can a landlord or business request pest control?", "Yes. Tell us who can provide access and whether activity affects multiple rooms, commercial stock or communal spaces."],
//   ["What if I cannot identify the pest?", "Describe the sightings, noises or other signs, and the location where you noticed them. If available, a clear photo taken from a safe position may help."],
//   ["Do you cover surrounding South West London areas?", "We welcome enquiries from Putney and surrounding South West London, including Roehampton, Wandsworth and nearby areas. Please give us your postcode to confirm availability."],
// ];

// function Reveal({ children, className, x = 0, delay = 0 }) {
//   const reduced = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={false}
//       whileInView={reduced ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.35, 1] }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// function ServicesMosaic() {
//   const [selected, setSelected] = useState(0);
//   const reduced = useReducedMotion();
//   const pest = pests[selected];

//   return (
//     <section id="pest-finder" aria-labelledby="pest-title" className={wrap + " scroll-mt-28 py-16 sm:py-24"}>
//       <Reveal x={-36} className="grid items-end gap-5 lg:grid-cols-[1fr_auto]">
//         <div>
//           <h2 id="pest-title" className={heading}>Recognise the pest.<br />Find the right help.</h2>
//           <p className="mt-4 max-w-xl leading-7 text-[#41577D]">Explore four common pest problems affecting Putney properties. Select an image to see the signs and enquiry options.</p>
//         </div>
//         <Link to="/services/" className={secondary + " justify-self-start"}>All pest services <ArrowUpRight size={17} aria-hidden="true" /></Link>
//       </Reveal>
//       <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[220px_220px]">
//         {pests.map((item, index) => (
//           <button
//             key={item.label}
//             type="button"
//             onClick={() => setSelected(index)}
//             aria-pressed={selected === index}
//             aria-controls="pest-detail"
//             className={"group relative isolate min-h-56 overflow-hidden rounded-lg text-left text-white " + focus + " " + (index === 0 ? "lg:col-span-5 lg:row-span-2" : index === 1 ? "lg:col-span-7" : index === 2 ? "lg:col-span-4" : "lg:col-span-3")}
//           >
//             <img src={item.image} alt={item.alt} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
//             <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07385C] via-[#07385C]/20 to-transparent" aria-hidden="true" />
//             <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
//               <span><span className="block text-2xl font-black sm:text-3xl">{item.label}</span><span className="mt-1 block max-w-xs text-sm font-semibold text-white/95">{item.title}</span></span>
//               <span className={"grid size-11 shrink-0 place-items-center rounded-full " + (selected === index ? "bg-[#C5E73C] text-[#07385C]" : "bg-white text-[#07385C]")}><ArrowUpRight size={20} aria-hidden="true" /></span>
//             </div>
//             {selected === index && <span className="pointer-events-none absolute inset-0 rounded-lg ring-4 ring-inset ring-[#C5E73C]" aria-hidden="true" />}
//           </button>
//         ))}
//       </div>
//       <Reveal x={36} className="mt-5 overflow-hidden rounded-lg bg-[#B8BCC4]/25">
//         <div id="pest-detail" aria-live="polite">
//           <motion.div key={pest.label} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.28 }} className="grid items-center gap-5 p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
//             <div><h3 className="text-2xl font-black sm:text-3xl">{pest.title}</h3><p className="mt-3 font-semibold">Common signs</p><p className="mt-1 leading-7">{pest.signs}</p></div>
//             <div><h4 className="font-black">What to tell us</h4><p className="mt-1 leading-7">{pest.next}</p><Link to="/services/" className={primary + " mt-4"}>Explore treatment options <ArrowRight size={17} aria-hidden="true" /></Link></div>
//           </motion.div>
//         </div>
//       </Reveal>
//     </section>
//   );
// }

// function EntryPoints() {
//   const [active, setActive] = useState(0);
//   const risk = risks[active];
//   return (
//     <section aria-labelledby="risk-title" className="bg-[#07385C] py-16 text-white sm:py-24">
//       <div className={wrap + " grid items-center gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"}>
//         <Reveal x={-40}>
//           <h2 id="risk-title" className={heading}>Where pests find a way in</h2>
//           <p className="mt-5 max-w-md leading-7 text-white/80">Select an area of the building to explore common entry points and what to report.</p>
//           <div role="group" aria-label="Choose a building entry point" className="mt-6 flex flex-wrap gap-2">
//             {risks.map((item, index) => (
//               <button type="button" key={item.label} aria-pressed={index === active} aria-controls="entry-note" onClick={() => setActive(index)} className={"rounded-md border border-[#C5E73C]/75 px-3 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " + (index === active ? "bg-[#C5E73C] text-[#07385C]" : "text-white hover:bg-white/10")}>{item.label}</button>
//             ))}
//           </div>
//           <div id="entry-note" aria-live="polite" className="mt-5 border-l-4 border-[#C5E73C] pl-4"><h3 className="font-black text-[#C5E73C]">{risk.label}</h3><p className="mt-2 leading-7">{risk.text}</p></div>
//         </Reveal>
//         <Reveal x={40} className="relative mx-auto w-full max-w-xl">
//           <div className="relative mx-auto aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#41577D]">
//             <img src={images.entryPoints} alt="Illustration of a Putney house showing common pest entry points" loading="lazy" className="h-full w-full object-cover" />
//             <div className="pointer-events-none absolute inset-0 bg-[#07385C]/15" aria-hidden="true" />
//             {risks.map((item, index) => (
//               <button key={item.label} type="button" aria-label={item.label} aria-pressed={index === active} aria-controls="entry-note" onClick={() => setActive(index)} className={"absolute grid size-11 place-items-center rounded-full border-2 border-[#07385C] text-base font-black shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-white " + item.position + " " + (index === active ? "scale-110 bg-[#C5E73C] text-[#07385C]" : "bg-white text-[#07385C]")}>{index + 1}</button>
//             ))}
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// function CallbackSection() {
//   const [formData, setFormData] = useState(emptyForm);
//   const [loading, setLoading] = useState(false);
//   const [phoneError, setPhoneError] = useState("");

//   function handleChange(event) {
//     const { name, value } = event.target;
//     setFormData((previous) => ({ ...previous, [name]: value }));
//     if (name === "phone") setPhoneError("");
//   }

//   async function handleSubmit(event) {
//     event.preventDefault();
//     if (loading) return;

//     if (!formData.phone.trim()) {
//       setPhoneError("Please enter your phone number.");
//       return;
//     }

//     setLoading(true);
//     try {
//       await toast.promise(
//         axios.post("https://swiftfix-backend.vercel.app/api/callback", {
//           ...formData,
//           area: serviceArea,
//           business: businessName,
//           address,
//           phoneNumber,
//         }),
//         {
//           loading: "Sending your callback request…",
//           success: "Callback requested. SwiftFix will contact you about your enquiry.",
//           error: (error) =>
//             error.response?.data?.message || "Your request could not be sent. Please try again.",
//         },
//         { style: { background: "#FFFFFF", color: "#07385C", border: "1px solid #C5E73C" } }
//       );
//       setFormData(emptyForm);
//     } catch {
//       // The toast displays the request error. Preserve the entered details for a retry.
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <section id="callback" aria-labelledby="callback-title" className="scroll-mt-28 bg-[#C5E73C] py-14 sm:py-20">
//       <div className={wrap + " grid items-center gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"}>
//         <Reveal x={-36}>
//           <h2 id="callback-title" className={heading}>Let's get your pest concern sorted.</h2>
//           <p className="mt-4 max-w-md leading-7">Leave your details and we’ll contact you to discuss the activity, your property and available options.</p>
//           <a href={phoneHref} className="mt-5 inline-flex items-center gap-2 font-black underline underline-offset-4"><Phone size={18} aria-hidden="true" />{phoneNumber}</a>
//         </Reveal>
//         <Reveal x={36} className="rounded-xl bg-white p-5 shadow-sm sm:p-8">
//           <form onSubmit={handleSubmit} aria-busy={loading} className="grid gap-4 sm:grid-cols-2">
//             {fields.map((field) => (
//               <div key={field.name} className={field.name === "phone" ? "sm:col-span-2" : ""}>
//                 <label htmlFor={"callback-" + field.name} className="mb-2 block text-sm font-bold">{field.label}</label>
//                 <input id={"callback-" + field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} value={formData[field.name]} onChange={handleChange} required aria-invalid={field.name === "phone" && Boolean(phoneError)} aria-describedby={field.name === "phone" && phoneError ? "callback-phone-error" : undefined} className="min-h-12 w-full rounded-md border border-[#41577D] bg-white px-3 text-base focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#41577D]" />
//                 {field.name === "phone" && phoneError && <p id="callback-phone-error" role="alert" className="mt-2 text-sm font-bold">{phoneError}</p>}
//               </div>
//             ))}
//             <button type="submit" disabled={loading} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#07385C] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#41577D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-70 sm:col-span-2">{loading ? "Sending…" : "Request my callback"} <ArrowRight size={17} aria-hidden="true" /></button>
//           </form>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// export default function HomePage() {
//   useHomeMetadata();
//   return (
//     <main className="overflow-x-clip bg-white text-[#07385C]">
//       <Toaster position="top-center" containerStyle={{ top: 100, zIndex: 999999 }} />
//       <section aria-labelledby="home-title" className={wrap + " grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-14"}>
//         <div>
//           <p className="mb-5 flex items-center gap-2 font-bold text-[#41577D]"><MapPin size={18} aria-hidden="true" /> Putney, London</p>
//           <h1 id="home-title" className="text-balance text-[clamp(3rem,7vw,7.4rem)] font-black leading-[0.9] tracking-[-0.065em]">Putney pest control.<br /><span className="text-[#41577D]">Closer to home.</span></h1>
//           <p className="mt-6 max-w-lg text-lg leading-8">SwiftFix Pest Control Services helps homes and businesses in Putney with pest inspection, treatment and property proofing. Tell us what you’ve spotted and we’ll discuss the next step.</p>
//           <div className="mt-7 flex flex-wrap gap-3"><a href="#callback" className={primary}>Request a callback <ArrowRight size={18} aria-hidden="true" /></a><Link to="/services/" className={secondary}>Explore services <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
//         </div>
//         <div className="relative isolate grid gap-3 sm:grid-cols-[1fr_0.9fr] lg:grid-cols-1">
//           <div className="absolute -right-2 -top-3 -z-10 size-40 rounded-full bg-[#C5E73C] sm:size-56" aria-hidden="true" />
//           <img src={images.hero} alt="Pest control technician inspecting a Putney property" fetchPriority="high" className="aspect-[16/10] w-full rounded-lg object-cover lg:aspect-[16/8]" />
//           <img src={images.heroSecondary} alt="Professional technician checking a property access point" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover lg:aspect-[16/8]" />
//         </div>
//       </section>
//       <div className="bg-[#C5E73C]">
//         <div className={wrap + " grid divide-y divide-[#07385C]/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0"}>
//           <Link to="/contact-us/" className="flex items-center gap-3 py-5 sm:px-5"><CalendarDays size={25} aria-hidden="true" /><span><strong className="block">Arrange a visit</strong><span className="text-sm">Discuss availability</span></span></Link>
//           <a href={phoneHref} className="flex items-center gap-3 py-5 sm:px-5"><Phone size={25} aria-hidden="true" /><span><strong className="block">Speak to us</strong><span className="text-sm">{phoneNumber}</span></span></a>
//           <a href="#callback" className="flex items-center gap-3 py-5 sm:px-5"><Mail size={25} aria-hidden="true" /><span><strong className="block">Request a callback</strong><span className="text-sm">Leave your contact details</span></span></a>
//         </div>
//       </div>
//       <section aria-labelledby="properties-title" className={wrap + " pb-2 pt-16 sm:pt-24"}>
//         <Reveal x={-36}><h2 id="properties-title" className={heading}>Pest support for every type of property</h2><p className="mt-4 max-w-2xl leading-7 text-[#41577D]">From local flats and family homes to Putney shops and workplaces, the property itself influences the right approach.</p></Reveal>
//         <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {properties.map((property, index) => (
//             <Reveal key={property.title} x={index % 2 === 0 ? -24 : 24} delay={index * 0.05}>
//               <article>
//                 <Link to="/contact-us/" className={"group block " + focus}>
//                   <div className="overflow-hidden rounded-lg"><img src={property.image} alt={property.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" /></div>
//                   <h3 className="mt-3 flex items-center justify-between gap-2 text-lg font-black">{property.title}<ArrowUpRight size={18} aria-hidden="true" /></h3>
//                 </Link>
//                 <p className="mt-1 text-sm leading-6 text-[#41577D]">{property.text}</p>
//               </article>
//             </Reveal>
//           ))}
//         </div>
//       </section>

//       <ServicesMosaic />
//       <EntryPoints />

//       <section aria-labelledby="process-title" className="bg-[#41577D] py-16 text-white sm:py-24">
//         <div className={wrap + " grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr]"}>
//           <Reveal x={-36}>
//             <h2 id="process-title" className={heading}>From first signs to practical next steps</h2>
//             <p className="mt-4 max-w-lg leading-7">We discuss the issue, the site and an appropriate plan for the affected area.</p>
//             <ol className="mt-7 grid gap-5 sm:grid-cols-3">
//               {[[Search,"Understand","Share the pest signs and where they appear."],[CalendarDays,"Plan","Discuss suitable options, access and preparation."],[ShieldCheck,"Prevent","Consider vulnerable points and future monitoring."]].map(([Icon,label,copy])=>(
//                 <li key={label} className="border-t border-white/40 pt-4">
//                   <span className="grid size-12 place-items-center rounded-full bg-[#C5E73C] text-[#07385C]"><Icon size={21} aria-hidden="true" /></span><h3 className="mt-3 text-lg font-black">{label}</h3><p className="mt-2 text-sm leading-6 text-white/90">{copy}</p>
//                 </li>
//               ))}
//             </ol>
//             <Link to="/about-us/" className="mt-6 inline-flex items-center gap-2 font-bold text-[#C5E73C] underline underline-offset-4">Get to know SwiftFix <ArrowUpRight size={17} aria-hidden="true" /></Link>
//           </Reveal>
//           <Reveal x={36}><img src={images.process} alt="Pest technician assessing access points at a property" loading="lazy" className="aspect-[5/4] w-full rounded-lg object-cover" /></Reveal>
//         </div>
//       </section>

//       <CallbackSection />

//       <section aria-labelledby="coverage-title" className={wrap + " grid items-center gap-8 py-16 sm:py-24 lg:grid-cols-2 lg:gap-14"}>
//         <Reveal x={-36}><img src={images.putney} alt="Putney riverside and local South West London properties" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover" /></Reveal>
//         <Reveal x={36}>
//           <p className="mb-3 flex items-center gap-2 font-bold text-[#41577D]"><MapPin size={18} aria-hidden="true" /> South West London</p>
//           <h2 id="coverage-title" className={heading}>Local pest control in Putney</h2>
//           <p className="mt-5 leading-7">We take pest control enquiries from Putney, including properties near the High Street, the riverside and Upper Richmond Road. Nearby enquiries, including Roehampton and Wandsworth, are welcome. Share your postcode to confirm availability.</p>
//           <Link to="/contact-us/" className={primary + " mt-6"}>Check your postcode <ArrowUpRight size={17} aria-hidden="true" /></Link>
//         </Reveal>
//       </section>

//       <section id="faqs" aria-labelledby="faq-title" className="bg-[#B8BCC4]/25 py-14 sm:py-20">
//         <div className={wrap + " grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14"}>
//           <Reveal x={-36}><h2 id="faq-title" className={heading}>Your pest control questions, answered.</h2><p className="mt-4 max-w-sm leading-7">Useful information before arranging an enquiry in Putney.</p></Reveal>
//           <div className="divide-y divide-[#41577D]/25 border-y border-[#41577D]/25">
//             {questions.map(([question,answer],index)=>(
//               <Reveal key={question} x={36} delay={index * 0.045}>
//                 <details className="group"><summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-black [&::-webkit-details-marker]:hidden " + focus}>{question}<ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary><p className="pb-5 leading-7 text-[#41577D]">{answer}</p></details>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }




























import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Mail, MapPin, Phone, Search, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const businessName = "SwiftFix Pest Control Services";
const phoneNumber = "074 665 48311";
const phoneHref = "tel:+447466548311";
const emailAddress = "info@swiftfixpestcontrol.uk";
const address = "Putney, London, United Kingdom";
const serviceArea = "Putney, London";
const siteUrl = "https://swiftfixpestcontrol.uk/";

const images = {
  logo: "/images/swiftfix-logo.png",
  hero: "/images/swiftfix-hero-inspection.webp",
  heroSecondary: "/images/swiftfix-hero-property-check.webp",
  rats: "/images/swiftfix-rat-control.webp",
  mice: "/images/swiftfix-mice-control.webp",
  wasps: "/images/swiftfix-wasp-nest.webp",
  bedbugs: "/images/swiftfix-bed-bugs.webp",
  houses: "/images/swiftfix-putney-houses.webp",
  flats: "/images/swiftfix-putney-apartments.webp",
  retail: "/images/swiftfix-putney-retail.webp",
  commercial: "/images/swiftfix-putney-commercial.webp",
  process: "/images/swiftfix-inspection-process.webp",
  entryPoints: "/images/swiftfix-entry-points.webp",
  putney: "/images/swiftfix-putney-riverside.webp",
};

const title = "SwiftFix Pest Control Services | Pest Control Putney";
const description = "SwiftFix provides pest control in Putney for homes and businesses. Enquire about rats, mice, bed bugs and wasp nests. Call 074 665 48311.";

const metadata = [
  ["meta", "name", "description", "content", description],
  ["link", "rel", "canonical", "href", siteUrl],
  ["meta", "property", "og:type", "content", "website"],
  ["meta", "property", "og:locale", "content", "en_GB"],
  ["meta", "property", "og:site_name", "content", businessName],
  ["meta", "property", "og:title", "content", title],
  ["meta", "property", "og:description", "content", description],
  ["meta", "property", "og:url", "content", siteUrl],
  ["meta", "property", "og:image", "content", new URL(images.hero, siteUrl).href],
  ["meta", "name", "twitter:card", "content", "summary_large_image"],
  ["meta", "name", "twitter:title", "content", title],
  ["meta", "name", "twitter:description", "content", description],
  ["meta", "name", "twitter:image", "content", new URL(images.hero, siteUrl).href],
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
      logo: new URL(images.logo, siteUrl).href,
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
      "@type": "WebPage",
      "@id": siteUrl + "#home",
      url: siteUrl,
      name: title,
      description,
      isPartOf: { "@id": siteUrl + "#website" },
      about: { "@id": siteUrl + "#business" },
      inLanguage: "en-GB",
    },
  ],
};

function useHomeMetadata() {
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
          "@type": "ItemList",
          "@id": siteUrl + "#pest-services",
          itemListElement: pests.map((pest, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: pest.title,
              serviceType: pest.label + " pest control",
              provider: { "@id": siteUrl + "#business" },
              areaServed: { "@type": "Place", name: "Putney, South West London" },
              url: siteUrl + "services/",
            },
          })),
        },
        {
          "@type": "FAQPage",
          "@id": siteUrl + "#faqs",
          mainEntity: questions.map(([question, answer]) => ({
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

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 xl:px-14";
const heading = "text-balance text-4xl font-black leading-[0.97] tracking-[-0.045em] sm:text-5xl xl:text-6xl";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#41577D]";
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#C5E73C] px-5 py-3 text-sm font-extrabold text-[#07385C] transition-colors hover:bg-[#d8ef7b] motion-reduce:transition-none " + focus;
const secondary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#07385C] px-5 py-3 text-sm font-extrabold text-[#07385C] transition-colors hover:bg-[#B8BCC4]/25 motion-reduce:transition-none " + focus;
const emptyForm = { name: "", postcode: "", phone: "" };
const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "postcode", label: "Property postcode", type: "text", autoComplete: "postal-code" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
];

const pests = [
  { label: "Rats", service: "Rat & Mouse Control", title: "Rat control in Putney", image: images.rats, alt: "Brown rat beside a wall", signs: "Droppings, gnawing or activity near bins, drains and utility areas.", next: "Tell us where the activity is concentrated, including any suspected routes into the building." },
  { label: "Wasps", service: "Wasp Nest Removal", title: "Wasp nest treatment in Putney", image: images.wasps, alt: "Wasps around a sheltered nest", signs: "Repeated wasp flight to the same gap in roof eaves, sheds or walls.", next: "Keep clear of the nest and describe its location so we can discuss access and treatment." },
  { label: "Bed bugs", service: "Bed Bug Treatment", title: "Bed bug treatment in Putney", image: images.bedbugs, alt: "Bed bug on mattress fabric", signs: "Small insects, dark marks or shed skins around beds and upholstered furniture.", next: "Explain which rooms are affected so we can discuss inspection and preparation requirements." },
  { label: "Mice", service: "Rat & Mouse Control", title: "Mouse control in Putney", image: images.mice, alt: "House mouse near a skirting board", signs: "Small droppings near cupboards, damaged food packaging or scratching sounds.", next: "Describe the food storage areas, pipe gaps or rooms where you have seen activity." },
];

const properties = [
  { title: "Houses", image: images.houses, alt: "Residential homes in Putney", text: "Kitchens, gardens, extensions and lofts." },
  { title: "Flats", image: images.flats, alt: "Modern apartment buildings in Putney", text: "Individual flats and shared entrances." },
  { title: "Shops & hospitality", image: images.retail, alt: "Putney high street retail premises", text: "Food storage, customer areas and deliveries." },
  { title: "Commercial premises", image: images.commercial, alt: "Modern commercial premises in South West London", text: "Offices, stockrooms and service areas." },
];

const risks = [
  { label: "Roof & eaves", position: "top-[15%] left-[26%]", text: "Repeated insect flight or unusual loft noises may provide clues about activity near the roofline." },
  { label: "Vents & air bricks", position: "top-[33%] right-[8%]", text: "Report damaged vent covers or gaps around air bricks when discussing property proofing." },
  { label: "Pipe openings", position: "bottom-[22%] left-[12%]", text: "Look for signs near accessible pipe openings or under cupboards. Seek advice before sealing an active route." },
  { label: "Door thresholds", position: "bottom-[8%] right-[18%]", text: "Tell us about worn seals, gaps below doors or repeated sightings near entrances." },
];

const questions = [
  ["What pest control services are available in Putney?", "SwiftFix takes enquiries about rats, mice, bed bugs, wasp nests and other pest issues affecting homes and businesses. Visit our services page for the full list."],
  ["How do I arrange a pest inspection in Putney?", "Call 074 665 48311 or send your name, postcode and telephone number using our callback form. We can discuss the issue and availability."],
  ["How much does pest control in Putney cost?", "The cost depends on which pest is involved, the extent of activity, the property and the work required. Share those details and we can discuss the appropriate options."],
  ["Can a landlord or business request pest control?", "Yes. Tell us who can provide access and whether activity affects multiple rooms, commercial stock or communal spaces."],
  ["What if I cannot identify the pest?", "Describe the sightings, noises or other signs, and the location where you noticed them. If available, a clear photo taken from a safe position may help."],
  ["Do you cover surrounding South West London areas?", "We welcome enquiries from Putney and surrounding South West London, including Roehampton, Wandsworth and nearby areas. Please give us your postcode to confirm availability."],
];

function Reveal({ children, className, x = 0, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { x: [x, 0], y: [x ? 0 : 22, 0], opacity: [0.35, 1] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ServicesMosaic() {
  return (
    <section id="pest-finder" aria-labelledby="pest-title" className={wrap + " scroll-mt-28 py-16 sm:py-24"}>
      <Reveal x={-36} className="grid items-end gap-5 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 id="pest-title" className={heading}>Recognise the pest.<br />Find the right help.</h2>
          <p className="mt-4 max-w-xl leading-7 text-[#41577D]">Explore four common pest problems affecting Putney properties. Choose a pest control service to send us an enquiry.</p>
        </div>
        <Link to="/services/" className={secondary + " justify-self-start"}>All pest services <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </Reveal>
      <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[220px_220px]">
        {pests.map((item, index) => (
          <Link
            key={item.label}
            to="/contact-us/"
            state={{ service: item.service }}
            className={"group relative isolate block min-h-56 overflow-hidden rounded-lg text-left text-white " + focus + " " + (index === 0 ? "lg:col-span-5 lg:row-span-2" : index === 1 ? "lg:col-span-7" : index === 2 ? "lg:col-span-4" : "lg:col-span-3")}
          >
            <img src={item.image} alt={item.alt} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07385C] via-[#07385C]/20 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
              <span><span className="block text-2xl font-black sm:text-3xl">{item.label}</span><span className="mt-1 block max-w-xs text-sm font-semibold text-white/95">{item.title}</span></span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#07385C] group-hover:bg-[#C5E73C] group-focus-visible:bg-[#C5E73C]"><ArrowUpRight size={20} aria-hidden="true" /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function EntryPoints() {
  const [active, setActive] = useState(0);
  const risk = risks[active];
  return (
    <section aria-labelledby="risk-title" className="bg-[#07385C] py-16 text-white sm:py-24">
      <div className={wrap + " grid items-center gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"}>
        <Reveal x={-40}>
          <h2 id="risk-title" className={heading}>Where pests find a way in</h2>
          <p className="mt-5 max-w-md leading-7 text-white/80">Select an area of the building to explore common entry points and what to report.</p>
          <div role="group" aria-label="Choose a building entry point" className="mt-6 flex flex-wrap gap-2">
            {risks.map((item, index) => (
              <button type="button" key={item.label} aria-pressed={index === active} aria-controls="entry-note" onClick={() => setActive(index)} className={"rounded-md border border-[#C5E73C]/75 px-3 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white " + (index === active ? "bg-[#C5E73C] text-[#07385C]" : "text-white hover:bg-white/10")}>{item.label}</button>
            ))}
          </div>
          <div id="entry-note" aria-live="polite" className="mt-5 border-l-4 border-[#C5E73C] pl-4"><h3 className="font-black text-[#C5E73C]">{risk.label}</h3><p className="mt-2 leading-7">{risk.text}</p></div>
        </Reveal>
        <Reveal x={40} className="relative mx-auto w-full max-w-xl">
          <div className="relative mx-auto aspect-[5/4] w-full overflow-hidden rounded-xl bg-[#41577D]">
            <img src={images.entryPoints} alt="Illustration of a Putney house showing common pest entry points" loading="lazy" className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-[#07385C]/15" aria-hidden="true" />
            {risks.map((item, index) => (
              <button key={item.label} type="button" aria-label={item.label} aria-pressed={index === active} aria-controls="entry-note" onClick={() => setActive(index)} className={"absolute grid size-11 place-items-center rounded-full border-2 border-[#07385C] text-base font-black shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-white " + item.position + " " + (index === active ? "scale-110 bg-[#C5E73C] text-[#07385C]" : "bg-white text-[#07385C]")}>{index + 1}</button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CallbackSection() {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (name === "phone") setPhoneError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    if (!formData.phone.trim()) {
      setPhoneError("Please enter your phone number.");
      return;
    }

    setLoading(true);
    try {
      await toast.promise(
        axios.post("https://swiftfix-backend.vercel.app/api/callback", {
          ...formData,
          area: serviceArea,
          business: businessName,
          address,
          phoneNumber,
        }),
        {
          loading: "Sending your callback request…",
          success: "Callback requested. SwiftFix will contact you about your enquiry.",
          error: (error) =>
            error.response?.data?.message || "Your request could not be sent. Please try again.",
        },
        { style: { background: "#FFFFFF", color: "#07385C", border: "1px solid #C5E73C" } }
      );
      setFormData(emptyForm);
    } catch {
      // The toast displays the request error. Preserve the entered details for a retry.
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="callback" aria-labelledby="callback-title" className="scroll-mt-28 bg-[#C5E73C] py-14 sm:py-20">
      <div className={wrap + " grid items-center gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"}>
        <Reveal x={-36}>
          <h2 id="callback-title" className={heading}>Let's get your pest concern sorted.</h2>
          <p className="mt-4 max-w-md leading-7">Leave your details and we’ll contact you to discuss the activity, your property and available options.</p>
          <a href={phoneHref} className="mt-5 inline-flex items-center gap-2 font-black underline underline-offset-4"><Phone size={18} aria-hidden="true" />{phoneNumber}</a>
        </Reveal>
        <Reveal x={36} className="rounded-xl bg-white p-5 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit} aria-busy={loading} className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.name === "phone" ? "sm:col-span-2" : ""}>
                <label htmlFor={"callback-" + field.name} className="mb-2 block text-sm font-bold">{field.label}</label>
                <input id={"callback-" + field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} value={formData[field.name]} onChange={handleChange} required aria-invalid={field.name === "phone" && Boolean(phoneError)} aria-describedby={field.name === "phone" && phoneError ? "callback-phone-error" : undefined} className="min-h-12 w-full rounded-md border border-[#41577D] bg-white px-3 text-base focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#41577D]" />
                {field.name === "phone" && phoneError && <p id="callback-phone-error" role="alert" className="mt-2 text-sm font-bold">{phoneError}</p>}
              </div>
            ))}
            <button type="submit" disabled={loading} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#07385C] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#41577D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-70 sm:col-span-2">{loading ? "Sending…" : "Request my callback"} <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default function HomePage() {
  useHomeMetadata();
  return (
    <main className="overflow-x-clip bg-white text-[#07385C]">
      <Toaster position="top-center" containerStyle={{ top: 100, zIndex: 999999 }} />
      <section aria-labelledby="home-title" className={wrap + " grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-14"}>
        <div>
          <p className="mb-5 flex items-center gap-2 font-bold text-[#41577D]"><MapPin size={18} aria-hidden="true" /> Putney, London</p>
          <h1 id="home-title" className="text-balance text-[clamp(3rem,7vw,7.4rem)] font-black leading-[0.9] tracking-[-0.065em]">Putney pest control.<br /><span className="text-[#41577D]">Closer to home.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-8">SwiftFix Pest Control Services helps homes and businesses in Putney with pest inspection, treatment and property proofing. Tell us what you’ve spotted and we’ll discuss the next step.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#callback" className={primary}>Request a callback <ArrowRight size={18} aria-hidden="true" /></a><Link to="/services/" className={secondary}>Explore services <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        </div>
        <div className="relative isolate grid gap-3 sm:grid-cols-[1fr_0.9fr] lg:grid-cols-1">
          <div className="absolute -right-2 -top-3 -z-10 size-40 rounded-full bg-[#C5E73C] sm:size-56" aria-hidden="true" />
          <img src={images.hero} alt="Pest control technician inspecting a Putney property" fetchPriority="high" className="aspect-[16/10] w-full rounded-lg object-cover lg:aspect-[16/8]" />
          <img src={images.heroSecondary} alt="Professional technician checking a property access point" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover lg:aspect-[16/8]" />
        </div>
      </section>
      <div className="bg-[#C5E73C]">
        <div className={wrap + " grid divide-y divide-[#07385C]/25 sm:grid-cols-3 sm:divide-x sm:divide-y-0"}>
          <Link to="/contact-us/" className="flex items-center gap-3 py-5 sm:px-5"><CalendarDays size={25} aria-hidden="true" /><span><strong className="block">Arrange a visit</strong><span className="text-sm">Discuss availability</span></span></Link>
          <a href={phoneHref} className="flex items-center gap-3 py-5 sm:px-5"><Phone size={25} aria-hidden="true" /><span><strong className="block">Speak to us</strong><span className="text-sm">{phoneNumber}</span></span></a>
          <a href="#callback" className="flex items-center gap-3 py-5 sm:px-5"><Mail size={25} aria-hidden="true" /><span><strong className="block">Request a callback</strong><span className="text-sm">Leave your contact details</span></span></a>
        </div>
      </div>
      <section aria-labelledby="properties-title" className={wrap + " pb-2 pt-16 sm:pt-24"}>
        <Reveal x={-36}><h2 id="properties-title" className={heading}>Pest support for every type of property</h2><p className="mt-4 max-w-2xl leading-7 text-[#41577D]">From local flats and family homes to Putney shops and workplaces, the property itself influences the right approach.</p></Reveal>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((property, index) => (
            <Reveal key={property.title} x={index % 2 === 0 ? -24 : 24} delay={index * 0.05}>
              <article>
                <Link to="/contact-us/" className={"group block " + focus}>
                  <div className="overflow-hidden rounded-lg"><img src={property.image} alt={property.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" /></div>
                  <h3 className="mt-3 flex items-center justify-between gap-2 text-lg font-black">{property.title}<ArrowUpRight size={18} aria-hidden="true" /></h3>
                  <p className="mt-1 text-sm leading-6 text-[#41577D]">{property.text}</p>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ServicesMosaic />
      <EntryPoints />

      <section aria-labelledby="process-title" className="bg-[#41577D] py-16 text-white sm:py-24">
        <div className={wrap + " grid items-center gap-9 lg:grid-cols-[1.15fr_0.85fr]"}>
          <Reveal x={-36}>
            <h2 id="process-title" className={heading}>From first signs to practical next steps</h2>
            <p className="mt-4 max-w-lg leading-7">We discuss the issue, the site and an appropriate plan for the affected area.</p>
            <ol className="mt-7 grid gap-5 sm:grid-cols-3">
              {[[Search,"Understand","Share the pest signs and where they appear."],[CalendarDays,"Plan","Discuss suitable options, access and preparation."],[ShieldCheck,"Prevent","Consider vulnerable points and future monitoring."]].map(([Icon,label,copy])=>(
                <li key={label} className="border-t border-white/40 pt-4">
                  <span className="grid size-12 place-items-center rounded-full bg-[#C5E73C] text-[#07385C]"><Icon size={21} aria-hidden="true" /></span><h3 className="mt-3 text-lg font-black">{label}</h3><p className="mt-2 text-sm leading-6 text-white/90">{copy}</p>
                </li>
              ))}
            </ol>
            <Link to="/about-us/" className="mt-6 inline-flex items-center gap-2 font-bold text-[#C5E73C] underline underline-offset-4">Get to know SwiftFix <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal x={36}><img src={images.process} alt="Pest technician assessing access points at a property" loading="lazy" className="aspect-[5/4] w-full rounded-lg object-cover" /></Reveal>
        </div>
      </section>

      <CallbackSection />

      <section aria-labelledby="coverage-title" className={wrap + " grid items-center gap-8 py-16 sm:py-24 lg:grid-cols-2 lg:gap-14"}>
        <Reveal x={-36}><img src={images.putney} alt="Putney riverside and local South West London properties" loading="lazy" className="aspect-[16/10] w-full rounded-lg object-cover" /></Reveal>
        <Reveal x={36}>
          <p className="mb-3 flex items-center gap-2 font-bold text-[#41577D]"><MapPin size={18} aria-hidden="true" /> South West London</p>
          <h2 id="coverage-title" className={heading}>Local pest control in Putney</h2>
          <p className="mt-5 leading-7">We take pest control enquiries from Putney, including properties near the High Street, the riverside and Upper Richmond Road. Nearby enquiries, including Roehampton and Wandsworth, are welcome. Share your postcode to confirm availability.</p>
          <Link to="/contact-us/" className={primary + " mt-6"}>Check your postcode <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </Reveal>
      </section>

      <section id="faqs" aria-labelledby="faq-title" className="bg-[#B8BCC4]/25 py-14 sm:py-20">
        <div className={wrap + " grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14"}>
          <Reveal x={-36}><h2 id="faq-title" className={heading}>Your pest control questions, answered.</h2><p className="mt-4 max-w-sm leading-7">Useful information before arranging an enquiry in Putney.</p></Reveal>
          <div className="divide-y divide-[#41577D]/25 border-y border-[#41577D]/25">
            {questions.map(([question,answer],index)=>(
              <Reveal key={question} x={36} delay={index * 0.045}>
                <details className="group"><summary className={"flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-black [&::-webkit-details-marker]:hidden " + focus}>{question}<ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" /></summary><p className="pb-5 leading-7 text-[#41577D]">{answer}</p></details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}