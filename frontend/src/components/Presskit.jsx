import React from "react";

export default function PressKit() {
  const quickFacts = [
    { label: "Founded", value: "2018" },
    { label: "Headquarters", value: "Bengaluru, India" },
    { label: "Stores", value: "3 (and online store)" },
    { label: "Specialty", value: "Curated fiction & indie publishers" },
  ];

  const founders = [
    {
      name: "Anita Rao",
      title: "Co-founder & CEO",
      bio: "Anita co-founded Book Nook to create a friendly space for readers and local authors.",
      image: "/assets/founder-anita.jpg", // replace with real path
    },
    {
      name: "Rahul Mehta",
      title: "Co-founder & Operations",
      bio: "Rahul leads store operations and partnerships with publishers.",
      image: "/assets/founder-rahul.jpg",
    },
  ];

  const pressReleases = [
    {
      id: 1,
      date: "2025-05-01",
      title: "Book Nook launches city-wide same-day delivery",
      file: "/assets/press-releases/sameday-launch.pdf",
    },
    {
      id: 2,
      date: "2024-11-15",
      title: "Book Nook opens third store in Koramangala",
      file: "/assets/press-releases/koramangala-opening.pdf",
    },
  ];

  const logos = [
    { alt: "Book Nook logo (color)", src: "/assets/logos/logo-color.png", size: "png, 1200×400" },
    { alt: "Book Nook logo (mono)", src: "/assets/logos/logo-mono.png", size: "svg, vector" },
  ];

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 dark:bg-slate-900 dark:text-white px-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="bg-white dark:bg-slate-800 shadow-lg rounded-lg p-6">
          <header className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">Press Kit — Book Nook</h1>
              <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">
                Media assets, press releases, logos and contact info for journalists.
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-pink-100 text-pink-700">For media</span>
            </div>
          </header>

          {/* Quick facts + Download all */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="md:col-span-2">
              <h2 className="text-lg font-semibold mb-2">Quick facts</h2>
              <ul className="grid grid-cols-2 gap-2">
                {quickFacts.map((f) => (
                  <li key={f.label} className="text-sm">
                    <strong className="block text-gray-700 dark:text-gray-200">{f.label}</strong>
                    <span className="text-gray-600 dark:text-gray-300">{f.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start justify-center">
              <button
                onClick={() => alert("Replace this with actual zip download or API endpoint")}
                className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 duration-150"
              >
                Download full press kit
              </button>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Includes logos, bios & press releases (PDF)</p>
            </div>
          </section>

          {/* Logos */}
          <section className="mb-6">
            <h3 className="text-md font-semibold mb-2">Logos & Brand</h3>
            <div className="flex gap-4 items-center">
              {logos.map((l) => (
                <div key={l.src} className="text-center">
                  <img src={l.src} alt={l.alt} className="h-16 object-contain bg-white p-2 rounded" />
                  <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">{l.size}</div>
                  <a href={l.src} download className="block text-xs text-blue-500 underline mt-1">Download</a>
                </div>
              ))}
            </div>
          </section>

          {/* Founders */}
          <section className="mb-6">
            <h3 className="text-md font-semibold mb-2">Founder bios</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {founders.map((f) => (
                <div key={f.name} className="p-3 border rounded-md flex gap-3">
                  <img src={f.image} alt={f.name} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <div className="font-semibold">{f.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">{f.title}</div>
                    <p className="text-sm mt-2 text-gray-700 dark:text-gray-200">{f.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Press releases */}
          <section className="mb-6">
            <h3 className="text-md font-semibold mb-2">Press releases</h3>
            <ul className="space-y-3">
              {pressReleases.map((p) => (
                <li key={p.id} className="p-3 border rounded-md flex items-center justify-between">
                  <div>
                    <div className="font-medium">{p.title}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300 mt-1">{p.date}</div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <a href={p.file} download className="text-sm underline text-blue-500">Download PDF</a>
                    <button
                      onClick={() => alert("Preview not implemented — open the PDF URL or implement modal")}
                      className="text-sm px-3 py-1 border rounded"
                    >
                      Preview
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Media contact */}
          <section className="mb-6 p-4 border rounded-md bg-gray-50 dark:bg-slate-700">
            <h3 className="font-semibold mb-2">Media contact</h3>
            <p className="text-sm text-gray-700 dark:text-gray-200">
              For interviews, images, or more information, contact:
            </p>
            <div className="mt-3 text-sm">
              <div><strong>Priya Sharma</strong> — Head of PR</div>
              <div className="text-xs text-gray-600 dark:text-gray-300">Email: <a href="mailto:press@booknook.example" className="underline text-blue-500">press@booknook.example</a></div>
              <div className="text-xs text-gray-600 dark:text-gray-300">Phone: +91 98xx xxx xxx</div>
            </div>
          </section>

          {/* Social & newsroom */}
          <section className="mb-4">
            <h3 className="text-md font-semibold mb-2">Newsroom & social</h3>
            <p className="text-sm text-gray-700 dark:text-gray-200">Follow our updates:</p>
            <div className="flex gap-3 mt-3">
              <a className="px-3 py-1 border rounded text-sm" href="#" onClick={(e)=>e.preventDefault()}>X / @booknook</a>
              <a className="px-3 py-1 border rounded text-sm" href="#" onClick={(e)=>e.preventDefault()}>Instagram</a>
              <a className="px-3 py-1 border rounded text-sm" href="#" onClick={(e)=>e.preventDefault()}>LinkedIn</a>
            </div>
          </section>

          <footer className="text-sm text-gray-600 dark:text-gray-300 text-center">
            © {new Date().getFullYear()} Book Nook — For media assets not included here, email <a href="mailto:press@booknook.example" className="underline text-blue-500">press@booknook.example</a>.
          </footer>
        </div>
      </div>
    </div>
  );
}
