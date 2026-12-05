"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import ThankYouPopup from "@/components/thank-you-popup";

const inputClass =
  "w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]";

export default function LoginSection() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState("");

  // Demo only: nothing is sent to a server.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setMessage(
      isSignUp
        ? "Your sign up details have been received."
        : "Your sign in details have been received."
    );
  };

  return (
    <section className="py-10 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 bg-[#f3f8ff] flex items-center justify-center p-6">
            <Image
              src="/images/homepage/signup-light.svg"
              alt="Person completing an online assessment"
              width={480}
              height={400}
              className="w-full h-auto"
            />
          </div>

          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              <h2 className="text-xl font-bold text-white mb-6">
                {isSignUp ? "Sign up for Skill Kwiz" : "Sign in to Skill Kwiz"}
              </h2>

              <form
                key={isSignUp ? "signup" : "signin"}
                className="space-y-4"
                onSubmit={handleSubmit}
              >
                {isSignUp && (
                  <input type="text" placeholder="Full Name" required className={inputClass} />
                )}
                <input type="email" placeholder="Email" required className={inputClass} />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  minLength={6}
                  className={inputClass}
                />

                {!isSignUp && (
                  <div className="flex items-center justify-between">
                    <label className="flex items-center text-white">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a href="#" className="text-white hover:underline">
                      Forget Password?
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                >
                  {isSignUp ? "Sign Up" : "Sign In"}
                </button>

                <p className="text-center text-white">
                  {isSignUp ? "Already have an account? " : "Don't have an account? "}
                  <button
                    type="button"
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="font-semibold text-[#f6c648] underline"
                  >
                    {isSignUp ? "Sign In" : "Sign Up"}
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      <ThankYouPopup open={!!message} message={message} onClose={() => setMessage("")} />
    </section>
  );
}
