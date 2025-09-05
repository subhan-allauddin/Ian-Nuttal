import { useState } from "react";
import { IoMdMail } from "react-icons/io";

export default function SubscriptionForm({ isDarkMode }) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        setIsSubmitted(true);
        setEmail("");
        setMessage("Thank you! Email successfully received.");
      } else {
        setMessage("Please enter a valid email address.");
      }
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center justify-center">
      <span className={`absolute left-3 ${isDarkMode ? "text-black" : "text-[#00FF00]"}`}>
        <IoMdMail />
      </span>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Your Email"
        className={`w-full py-2 pl-10 bg-transparent rounded-lg border-2 ${
          isDarkMode ? "text-black bg-[#00FF00]" : "bg-black text-[#00FF00]"
        }`}
      />
      {isSubmitting && <div className="absolute right-3 w-5 h-5 animate-spin">...</div>}
      {isSubmitted && message && <p className="mt-2 text-sm text-green-500">{message}</p>}
    </form>
  );
}
