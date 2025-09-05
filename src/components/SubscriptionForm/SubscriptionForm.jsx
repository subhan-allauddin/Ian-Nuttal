"use client";
import {EmailSubscriptionProps} from "../../utils/types"
const EmailSubscription = ({
      email,
      isDarkMode,
      isSubmitting,
      isSubmitted,
      successMessage,
      isValid,
      message,
      handleEmailChange,
      handleSubmit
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

    export default EmailSubscription;