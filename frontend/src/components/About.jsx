import React from "react";
import { Form } from "react-router-dom";

function About(){
    return(
        <div>
        Hi this is about;
        </div>
    );

}
export default About;

// export default About ;
// import React from "react";

// export default function About() {
//   const stats = [
//     { label: "Years", value: "6" },
//     { label: "Stores", value: "3" },
//     { label: "Events/yr", value: "24+" },
//     { label: "Local Authors", value: "120+" },
//   ];

//   const founders = [
//     {
//       name: "Anita Rao",
//       title: "Co-founder & CEO",
//       bio: "Bookseller, community organiser, and champion of local authors.",
//       img: "/assets/founder-anita.jpg",
//     },
//     {
//       name: "Rahul Mehta",
//       title: "Co-founder & Operations",
//       bio: "Operations lead who makes sure books arrive on time and shelves stay neat.",
//       img: "/assets/founder-rahul.jpg",
//     },
//   ];

//   const timeline = [
//     { year: "2018", text: "Book Nook founded — first store opens." },
//     { year: "2019", text: "Launched community reading nights and indie author series." },
//     { year: "2021", text: "Expanded to second store and launched online shop." },
//     { year: "2023", text: "Same-day city delivery & third store in Koramangala." },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-slate-900 dark:text-white px-4 py-12">
//       <div className="max-w-6xl mx-auto space-y-10">
//         {/* Hero */}
//         <section className="bg-white dark:bg-slate-800 rounded-lg shadow p-8 text-center">
//           <h1 className="text-3xl md:text-4xl font-extrabold text-pink-600">About Book Nook</h1>
//           <p className="mt-3 text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
//             We create warm, local spaces for readers, writers, and curious minds. From curated fiction
//             to community events and author meet-ups — Book Nook is where stories connect people.
//           </p>

//           <div className="mt-6 flex flex-wrap justify-center gap-6">
//             {stats.map((s) => (
//               <div key={s.label} className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 w-28">
//                 <div className="text-2xl font-bold text-center">{s.value}</div>
//                 <div className="text-xs text-center text-gray-600 dark:text-gray-300 mt-1">{s.label}</div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Mission & Values */}
//         <section className="grid md:grid-cols-2 gap-6">
//           <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
//             <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
//             <p className="text-gray-700 dark:text-gray-300">
//               To build inviting places where readers discover books, where local voices are celebrated,
//               and where learning and imagination thrive. We believe independent bookstores strengthen
//               communities — one reader at a time.
//             </p>
//             <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
//               <li>• Curated, hand-picked selections</li>
//               <li>• Support local authors & publishers</li>
//               <li>• Host free events and reading groups</li>
//             </ul>
//           </div>

//           <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
//             <h2 className="text-2xl font-semibold mb-3">Our Values</h2>
//             <div className="grid grid-cols-1 gap-3">
//               <div className="p-3 rounded border dark:border-slate-700">
//                 <strong>Community</strong>
//                 <div className="text-sm text-gray-600 dark:text-gray-300">Spaces for conversation and connection.</div>
//               </div>
//               <div className="p-3 rounded border dark:border-slate-700">
//                 <strong>Curiosity</strong>
//                 <div className="text-sm text-gray-600 dark:text-gray-300">We champion discovery over trends.</div>
//               </div>
//               <div className="p-3 rounded border dark:border-slate-700">
//                 <strong>Integrity</strong>
//                 <div className="text-sm text-gray-600 dark:text-gray-300">Fair partnerships with authors & publishers.</div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Timeline */}
//         <section className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
//           <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
//           <ol className="space-y-4">
//             {timeline.map((t) => (
//               <li key={t.year} className="flex items-start gap-4">
//                 <div className="w-16 flex-shrink-0 text-pink-600 font-bold">{t.year}</div>
//                 <div className="text-gray-700 dark:text-gray-300">{t.text}</div>
//               </li>
//             ))}
//           </ol>
//         </section>

//         {/* Founders / Team */}
//         <section className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
//           <h2 className="text-2xl font-semibold mb-4">Founders</h2>
//           <div className="grid md:grid-cols-2 gap-4">
//             {founders.map((f) => (
//               <div key={f.name} className="flex items-center gap-4 p-3 border rounded dark:border-slate-700">
//                 <img src={f.img} alt={f.name} className="w-20 h-20 object-cover rounded" />
//                 <div>
//                   <div className="font-semibold">{f.name}</div>
//                   <div className="text-sm text-gray-600 dark:text-gray-300">{f.title}</div>
//                   <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">{f.bio}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 text-center">
//           <h3 className="text-xl font-semibold">Want to partner or host an event?</h3>
//           <p className="mt-2 text-gray-600 dark:text-gray-300">We love collaborations — workshops, readings, school visits, and more.</p>
//           <div className="mt-4 flex flex-col sm:flex-row justify-center gap-3">
//             <a href="mailto:partnerships@booknook.example" className="px-4 py-2 rounded bg-pink-500 text-white">Contact Us</a>
//             <a href="/press" className="px-4 py-2 rounded border">Press Kit</a>
//           </div>
//         </section>

//         {/* Footer small contact */}
//         <footer className="text-center text-sm text-gray-600 dark:text-gray-300">
//           <div>Visit us: 42 Reader Lane, Bengaluru</div>
//           <div className="mt-1">Email: <a href="mailto:hello@booknook.example" className="underline text-pink-500">hello@booknook.example</a></div>
//         </footer>
//       </div>
//     </div>
//   );
// }
