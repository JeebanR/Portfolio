import { FaHtml5, FaJs, FaReact, FaNode, FaLinkedin } from "react-icons/fa";
import { SiTypescript, SiExpress, SiMongodb } from "react-icons/si";

function Sidebar({ setSection, section }) {
  return (
    <aside className="w-64 bg-white shadow-lg p-4 flex flex-col justify-between">
      {/* Profile */}
      <div>
        <div className="text-center mb-6">
          <img
            src="https://via.placeholder.com/100"
            alt="profile"
            className="w-24 h-24 rounded-full mx-auto"
          />
          <h2 className="mt-2 text-xl font-bold">Your Name</h2>
          <p className="text-sm text-gray-600">
            I turn ideas into seamless digital experiences.
          </p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          <button
            className={`w-full text-left px-3 py-2 rounded ${
              section === "about" ? "bg-blue-600 text-white" : "hover:bg-gray-200"
            }`}
            onClick={() => setSection("about")}
          >
            About
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded ${
              section === "works" ? "bg-blue-600 text-white" : "hover:bg-gray-200"
            }`}
            onClick={() => setSection("works")}
          >
            Works
          </button>
          <button
            className={`w-full text-left px-3 py-2 rounded ${
              section === "contact" ? "bg-blue-600 text-white" : "hover:bg-gray-200"
            }`}
            onClick={() => setSection("contact")}
          >
            Contact
          </button>
        </nav>

        {/* Skills */}
        <div className="mt-6 grid grid-cols-4 gap-2 text-blue-600">
          <FaHtml5 size={24} />
          <FaJs size={24} />
          <SiTypescript size={24} />
          <FaReact size={24} />
          <FaNode size={24} />
          <SiExpress size={24} />
          <SiMongodb size={24} />
          <FaLinkedin size={24} />
        </div>
      </div>

      {/* Footer */}
      <p className="text-xs text-center text-gray-500 mt-6">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </p>
    </aside>
  );
}

export default Sidebar;
