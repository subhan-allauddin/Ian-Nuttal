import { FaBook, FaCube, FaChartLine } from "react-icons/fa";

export default function Projects({ isDarkMode }) {
  const projects = [
    { icon: <FaBook />, title: "Practical Programmatic", description: "THE programmatic SEO course" },
    { icon: <FaCube />, title: "Create Pages", description: "No-code tool to create programmatic SEO pages" },
    { icon: <FaChartLine />, title: "Growth List", description: "Steal proven growth tactics from the best marketers" },
  ];

  return (
    <div className="flex flex-col gap-4">
      {projects.map((project, index) => (
        <div key={index} className={`flex items-center gap-4 p-4 border rounded-lg ${isDarkMode ? "bg-[#1b1b1b]" : "bg-white"}`}>
          {project.icon}
          <div>
            <h1 className="text-2xl font-extrabold">{project.title}</h1>
            <p className="text-sm">{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
