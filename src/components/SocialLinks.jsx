import { FaTwitter, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function SocialLinks({ isDarkMode }) {
  const socials = [
    { icon: <FaTwitter />, title: "Follow @iannuttall", description: "This is where I'm most active." },
    { icon: <FaYoutube />, title: "Subscribe to my YouTube", description: "If you follow me, I MAY post more videos..." },
    { icon: <FaLinkedin />, title: "Connect on LinkedIn", description: "I'm really not professional enough to be on here." },
  ];

  return (
    <div className="flex flex-col gap-4">
      {socials.map((social, index) => (
        <div key={index} className={`flex items-center gap-4 p-4 border rounded-lg ${isDarkMode ? "bg-[#1b1b1b]" : "bg-white"}`}>
          {social.icon}
          <div>
            <h1 className="text-2xl font-extrabold">{social.title}</h1>
            <p className="text-sm">{social.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
