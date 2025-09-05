"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { IoMdMail } from "react-icons/io";
import {
  FaTwitter,
  FaYoutube,
  FaLinkedin,
  FaBook,
  FaCube,
  FaChartLine,
  FaClipboardList,
  FaKey,
  FaSearch,
  FaChartBar,
} from "react-icons/fa";

type SocialItem = {
  icon: any;
  title: string;
  description: string;
  // isDarkMode: boolean;
};

type ProjectItem = {
  icon: any;
  title: string;
  description: string;
  // isDarkMode: boolean;
};

type ProjectItemWithAcquired = {
  icon: any;
  tittle: string;
  description: string;
  acquired: string;
};

// type SocialItem = {
//   icon: JSX.Element;
//   title: string;
//   description: string;
// };

// type ProjectItem = {
//   icon: JSX.Element;
//   title: string;
//   description: string;
//   acquired?: string;
// };

type EmailSubscriptionProps = {
  email: string;
  isDarkMode: boolean;
  isSubmitting: boolean;
  isSubmitted: boolean;
  successMessage: string;
  isValid: boolean;
  message: string;
  handleEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
};

const Page = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  useEffect(() => {
    const prefersDarkMode = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    setIsDarkMode(prefersDarkMode);
    document.documentElement.classList.toggle("dark", prefersDarkMode);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
    document.documentElement.classList.toggle("dark", !isDarkMode);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setIsSubmitted(false);
    setMessage("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    setTimeout(() => {
      if (emailPattern.test(email)) {
        setIsValid(true);
        setIsSubmitted(true);
        setEmail("");
        playSuccessSound();
        setSuccessMessage("Thank you! Email successfully received.");

        setTimeout(() => {
          setIsSubmitted(false);
          setIsSubmitting(false);
          setSuccessMessage("");
        }, 2000);
      } else {
        setIsValid(false);
        setIsSubmitting(false);
        setMessage("Please enter a valid email address.");
      }
    }, 2000);
  };

  const playSuccessSound = () => {
    const audio = new Audio("/notification.wav");
    audio.play().catch((err) => console.error("Error playing sound:", err));
  };

  return (
    <main
      className={`flex flex-col justify-center items-center text-center p-8 ${
        isDarkMode ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <button
        onClick={toggleTheme}
        className="fixed p-2 text-white bg-gray-800 rounded-full transition-all shadow-md right-8 top-10 hover:bg-gray-600"
      >
        {isDarkMode ? "🌙" : "🌞"}
      </button>

      <div className="flex flex-col items-center w-full gap-6 sm:w-full md:w-[400px] lg:w-[500px]">
        <HeaderSection />

        <EmailSubscription
          email={email}
          isDarkMode={isDarkMode}
          isSubmitting={isSubmitting}
          isSubmitted={isSubmitted}
          successMessage={successMessage}
          isValid={isValid}
          message={message}
          handleEmailChange={handleEmailChange}
          handleSubmit={handleSubmit}
        />

        <div className="flex flex-col gap-8 w-[90%]">
          <SectionTitle isDarkMode={isDarkMode} title="Social" />
          {socialItems.map((item, index) => (
            <SocialItem key={index} {...item} isDarkMode={isDarkMode} />
          ))}

          <SectionTitle isDarkMode={isDarkMode} title="Projects" />

          {projectItems.map((item, index) => (
            <ProjectItem key={index} {...item} isDarkMode={isDarkMode} />
          ))}

          {/* {projectItemWithAcquired.map((item, index) => {
            <ProjectItemWithAcquired
              key={index}
              {...item}
              isDarkMode={isDarkMode}
            />;
          })} */}
        </div>
      </div>
    </main>
  );
};

const HeaderSection = () => (
  <div className="flex flex-col gap-3">
    <h1 className="text-4xl font-bold">Ian Nuttall</h1>
    <p className="text-sm font-light text-gray-700 sm:text-base md:text-lg lg:text-xl">
      TLDR; serial internet biz builder, 100+ exits. Always learning, usually
      from my mistakes.
    </p>
  </div>
);

const EmailSubscription = ({
  email,
  isDarkMode,
  isSubmitting,
  isSubmitted,
  successMessage,
  isValid,
  message,
  handleEmailChange,
  handleSubmit,
}: EmailSubscriptionProps) => (
  <div
    className={`p-6 flex flex-col gap-3 w-full sm:w-[95%] rounded-lg ${
      isDarkMode ? "bg-[#00FF00] text-black" : "bg-black text-[#00FF00]"
    }`}
  >
    <h3 className="text-xl">Join Ian's List</h3>
    <p className="text-sm sm:text-base">
      Sporadic emails where I talk about what I'm working on (usually AI coding,
      programmatic SEO, and SaaS).
    </p>
    <form
      onSubmit={handleSubmit}
      className="relative flex items-center justify-center"
    >
      <span
        className={`absolute left-3 ${
          isDarkMode ? "text-black" : "text-[#00FF00]"
        }`}
      >
        <IoMdMail />
      </span>
      <input
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="Enter Your Email"
        className={`w-full py-2 pl-10 bg-transparent rounded-lg border-2 ${
          isDarkMode
            ? "text-black bg-[#00FF00] border-black"
            : "bg-black text-[#00FF00] border-[#00FF00]"
        } ${!isValid ? "border-red-500" : ""}`}
      />
      {isSubmitting && <Spinner />}
      {isSubmitted && successMessage && (
        <SuccessMessage message={successMessage} />
      )}
    </form>
    {message && <ErrorMessage message={message} />}
  </div>
);

const Spinner = () => (
  <div className="absolute w-5 h-5 border-4 border-gray-500 rounded-full right-3 animate-spin border-t-transparent"></div>
);

const SuccessMessage = ({ message }: { message: string }) => (
  <div className="absolute animate-leftToRight left-0 flex items-center w-full px-16 py-2 bg-black text-[#00FF00]">
    {message}
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <p className="mt-2 text-sm text-red-500">{message}</p>
);

const SectionTitle = ({
  isDarkMode,
  title,
}: {
  isDarkMode: boolean;
  title: string;
}) => (
  <div className="inline-flex items-center w-full mt-8">
    <hr
      className={`w-full h-px my-4 ${
        isDarkMode ? "bg-[#3f3f46]" : "bg-zinc-200"
      }`}
    />
    <span
      className={`absolute px-3 text-xs font-medium -translate-x-1/2 left-1/2 ${
        isDarkMode ? "bg-black text-[#3f3f46]" : "bg-white"
      }`}
    >
      {title}
    </span>
  </div>
);

const SocialItem = ({
  isDarkMode,
  title,
  icon,
  description,
}: {
  isDarkMode: boolean;
  title: string;
  icon: any;
  description: string;
}) => (
  <div
    className={`w-full flex items-center gap-4 p-4 border ease-in duration-300 border-gray-800 hover:border-white rounded-lg text-xl ${
      isDarkMode ? "bg-[#1b1b1b]" : "bg-white"
    }`}
  >
    {icon}
    <div>
      <h1 className="text-2xl font-extrabold text-left">{title}</h1>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  </div>
);

const ProjectItem = ({
  isDarkMode,
  title,
  icon,
  description,
}: {
  isDarkMode: boolean;
  title: string;
  icon: any;
  description: string;
}) => (
  <div
    className={`w-full flex items-center gap-4 p-4 border ease-in duration-300 border-gray-800 hover:border-white rounded-lg text-xl ${
      isDarkMode ? "bg-[#1b1b1b]" : "bg-white"
    }`}
  >
    {icon}
    <div>
      <h1 className="text-2xl font-extrabold text-left">{title}</h1>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  </div>
);

const ProjectItemWithAcquired = ({
  isDarkMode,
  title,
  icon,
  description,
  acquired,
}: {
  isDarkMode: boolean;
  title: string;
  icon: any;
  description: string;
  acquired: string;
}) => (
  <div
    className={`relative w-full flex items-center gap-4 p-4 border ease-in duration-300 border-gray-800 hover:border-white rounded-lg text-xl ${
      isDarkMode ? "bg-[#1b1b1b]" : "bg-white"
    }`}
  >
    {icon}
    <div>
      <h1 className="text-2xl font-extrabold text-left">{title}</h1>
      <p className="text-sm text-gray-600 text-left">{description}</p>
      <span
        className={`absolute top-0 right-0 text-xs px-2 py-1 rounded-bl-lg ${
          isDarkMode ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        {acquired}
      </span>
    </div>
  </div>
);

const socialItems = [
  {
    icon: <FaTwitter />,
    title: "Follow @iannuttall",
    description: "This is where I'm most active",
  },
  {
    icon: <FaYoutube />,
    title: "Subscribe to my YouTube",
    description: "If you follow me I MAY post more videos...",
  },
  {
    icon: <FaLinkedin />,
    title: "Connect on LinkedIn",
    description: "I'm really not professional enough to be on here",
  },
];

const projectItems = [
  {
    icon: <FaBook />,
    title: "Practical Programmatic",
    description: "THE programmatic SEO course",
  },
  {
    icon: <FaCube />,
    title: "Create Pages",
    description: "No-code tool to create programmatic SEO pages",
  },
  {
    icon: <FaChartLine />,
    title: "Growth List",
    description: "Steal proven growth tactics from the best marketers",
  },
];

const projectItemWithAcquired = [
  {
    icon: <FaClipboardList />,
    title: "GumTrends",
    description: "Find profitable product ideas from Gumroad",
    acquired: "acquired",
  },
  {
    icon: <FaKey />,
    title: "Keyword Metrics",
    description: "Content audit tool for better SEO",
    acquired: "acquired",
  },
  {
    icon: <FaSearch />,
    title: "URL Monitor",
    description: "Get pages indexed in Google",
    acquired: "acquired",
  },
  {
    icon: <FaChartBar />,
    title: "Niche Site Metrics",
    description: "Find high-traffic sites with low domain authority",
    acquired: "acquired",
  },
];
export default Page;

// import Header from '@/components/Header';
// import React from 'react';

// const Home = () => {
//   return (
//     <main>
//       <Header/>
//     </main>
//   )
// }

// export default Home
