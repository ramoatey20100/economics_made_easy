export default function TeacherResourceWebsite() {
  const resources = [
    {
      title: "Introduction to Economics Notes",
      type: "PDF Notes",
      link: "#",
      description: "Lesson notes on basic economic concepts for SHS students.",
    },
    {
      title: "Demand and Supply Slides",
      type: "Presentation",
      link: "#",
      description: "Class slides explaining demand, supply, and equilibrium.",
    },
    {
      title: "WASSCE Past Questions",
      type: "External Link",
      link: "https://waeconline.org.ng",
      description: "Practice past questions and examiner reports.",
    },
    {
      title: "YouTube Economics Lessons",
      type: "Video Resource",
      link: "https://www.youtube.com",
      description: "Curated economics videos for revision and independent learning.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-blue-900 text-white py-10 px-6 shadow-lg">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-3">Mr. Nenebi's Learning Hub</h1>
          <p className="text-lg max-w-2xl">
            Access lesson notes, slides, assignments, revision materials,
            and useful educational links prepared for students.
          </p>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-10">
        <div className="bg-white rounded-3xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4">About This Website</h2>
          <p className="leading-7 text-base">
            This website was created to help students access teaching and
            learning materials anytime and anywhere. Students can download
            notes, view assignments, revise lessons, and visit recommended
            educational websites.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search learning materials..."
            className="flex-1 p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <select className="p-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600">
            <option>All Categories</option>
            <option>Notes</option>
            <option>Assignments</option>
            <option>Past Questions</option>
            <option>Videos</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((resource, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold">{resource.title}</h3>
                <span className="text-sm bg-blue-100 text-blue-900 px-3 py-1 rounded-full">
                  {resource.type}
                </span>
              </div>

              <p className="text-gray-600 mb-5 leading-6">
                {resource.description}
              </p>

              <a
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-800 text-white px-5 py-2 rounded-2xl hover:bg-blue-900 transition"
              >
                Open Resource
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-12 px-6 mt-10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Useful Websites</h2>
            <ul className="space-y-3 text-blue-800">
              <li>
                <a
                  href="https://www.khanacademy.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Khan Academy
                </a>
              </li>
              <li>
                <a
                  href="https://www.britannica.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Encyclopaedia Britannica
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Educational YouTube Channels
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Contact Teacher</h2>
            <p className="leading-7 text-gray-700">
              Students may contact the teacher for clarification on lessons,
              assignments, and additional support.
            </p>

            <div className="mt-4 space-y-2">
              <p>Email: yourname@email.com</p>
              <p>WhatsApp: +233 XX XXX XXXX</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-blue-950 text-white py-6 text-center mt-10">
        <p>
          © 2026 Mr. Nenebi's Learning Hub. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
