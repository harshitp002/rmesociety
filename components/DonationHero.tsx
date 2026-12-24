
"use client";

import { useState } from "react";
import {
  Heart,
  Gift,
  AlertTriangle,
  ArrowUpRight,
  HandHeart,
} from "lucide-react";

const amounts = [20, 50, 100, 200];

export default function DonationHero() {
  const [amount, setAmount] = useState("100");
  const [payment, setPayment] = useState("Credit Card");

  return (
    <section className="relative isolate min-h-[780px] overflow-hidden bg-[#062c25]">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center grayscale"
        style={{
          backgroundImage:
            "url('/images/donation-hero-bg.jpg')",
          backgroundPosition: "center 38%",
        }}
      />

      {/* DARK GREEN OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062c25] via-[#062c25]/80 to-black/55" />

      {/* HERO CONTENT */}
      <div className="relative mx-auto max-w-[1240px] px-5 pt-16 md:px-8 md:pt-14">

        {/* EYEBROW */}
        <div className="mb-3 flex items-center gap-3 text-[#ffc000]">
          <HandHeart size={23} />

          <span className="font-serif text-base italic">
            Start Donating Poor People
          </span>
        </div>

        {/* HEADING */}
        <h1 className="max-w-[600px] text-[34px] font-bold leading-[1.15] text-white sm:text-[42px] lg:text-[46px]">
          Join The{" "}
          <span className="text-[#ffc000]">
            Community
          </span>{" "}
          To Give
          <br />
          Education For Children
        </h1>

        {/* DECORATIVE HEART */}
        <Heart
          className="absolute right-[5%] top-[100px] hidden h-[190px] w-[190px] -rotate-12 text-[#eab900] lg:block"
          strokeWidth={1.3}
        />

        {/* DONATION CARD */}
        <div className="relative z-10 mt-9 grid min-h-[465px] overflow-hidden rounded-[20px] bg-white shadow-2xl md:grid-cols-[1fr_1fr] lg:mt-9">

          {/* LEFT: DONATION FORM */}
          <div className="relative z-10 p-6 sm:p-8 lg:p-10">

            <h2 className="mb-7 text-[21px] font-bold text-[#17372e]">
              Support Where It Counts.
            </h2>

            {/* DONATION AMOUNT */}
            <label className="mb-3 block text-[15px] font-semibold text-[#17372e]">
              Your Donation:
            </label>

            <div className="mb-3 flex h-[43px] items-center gap-3 rounded-full bg-[#f0f0f0] px-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b332a] text-white">
                <span className="font-bold">$</span>
              </div>

              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#263b32] outline-none"
                aria-label="Donation amount"
              />

            </div>

            {/* PRESET AMOUNTS */}
            <div className="mb-6 grid grid-cols-5 gap-2">

              {amounts.map((value) => (
                <button
                  key={value}
                  onClick={() => setAmount(String(value))}
                  className={`rounded-full border px-2 py-2 text-xs font-semibold transition ${
                    amount === String(value)
                      ? "border-[#103b30] bg-[#103b30] text-white"
                      : "border-[#dedede] bg-white text-[#263b32] hover:border-[#0c8c75]"
                  }`}
                >
                  {value}
                </button>
              ))}

              <button
                onClick={() => setAmount("")}
                className={`hidden rounded-full border px-2 py-2 text-xs font-semibold sm:block ${
                  !amount
                    ? "border-[#103b30] bg-[#103b30] text-white"
                    : "border-[#dedede] text-[#263b32]"
                }`}
              >
                Custom
              </button>

            </div>

            {/* PAYMENT METHOD */}
            <h3 className="mb-3 text-[15px] font-semibold text-[#17372e]">
              Select Payment Method
            </h3>

            <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">

              {["Test Donation", "Offline Donation", "Credit Card"].map(
                (method) => (
                  <label
                    key={method}
                    className="flex cursor-pointer items-center gap-1.5 text-[11px] text-[#46544e]"
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={payment === method}
                      onChange={() => setPayment(method)}
                      className="accent-[#008b75]"
                    />
                    {method}
                  </label>
                )
              )}

            </div>

            {/* DONATE BUTTON */}
            <button
              onClick={() => {
                console.log({
                  amount,
                  payment,
                });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#ffbd08] px-7 py-3.5 text-xs font-bold text-[#142d25] transition hover:bg-[#e8aa00]"
            >
              Donate Now
              <ArrowUpRight size={15} />
            </button>

          </div>

          {/* RIGHT: DONATION IMAGE */}
          <div className="relative min-h-[350px] overflow-hidden md:min-h-full">

            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/images/donate/donate.png')",
              }}
            />

            {/* Light image overlay */}
            <div className="absolute inset-0 bg-[#17372e]/10" />

            {/* Brush edge decoration */}
            <div
              className="absolute -left-1 top-0 hidden h-full w-[65px] bg-white md:block"
              style={{
                clipPath:
                  "polygon(0 0, 85% 0, 65% 5%, 90% 9%, 50% 14%, 75% 19%, 45% 25%, 90% 30%, 55% 36%, 75% 43%, 40% 50%, 80% 57%, 50% 64%, 90% 70%, 55% 78%, 75% 85%, 45% 91%, 85% 96%, 65% 100%, 0 100%)",
              }}
            />

          </div>

        </div>

      </div>

      {/* BOTTOM YELLOW BRUSH */}
      <div className="absolute bottom-0 left-0 -z-0 h-[100px] w-[420px] max-w-full overflow-hidden">

        <svg
          viewBox="0 0 420 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 0 H420 L390 25 L350 35 L380 45 L310 62 L345 65 L260 84 L0 100 Z"
            fill="#ffc000"
          />
          <path
            d="M0 85 L340 30 M0 94 L375 42 M0 100 L310 55"
            fill="none"
            stroke="#ffc000"
            strokeWidth="5"
          />
        </svg>

      </div>
    </section>
  );
}
