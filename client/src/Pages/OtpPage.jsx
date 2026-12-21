import { useEffect, useRef, useState } from "react";

export default function OtpPage({
  email = "",
  length = 6,
  onVerify,
  onResend,
  onBack,
  onContinue,
}) {
  const [digits, setDigits] = useState(() =>
    Array(length).fill("")
  );

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [resending, setResending] = useState(false);

  const inputsRef = useRef([]);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const errorTimerRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      clearTimeout(errorTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const id = setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);

    return () => clearTimeout(id);
  }, [secondsLeft]);

  useEffect(() => {
    if (status === "idle" && !resending) {
      inputsRef.current[0]?.focus();
    }
  }, [status, resending]);

  function extractErrorMessage(error) {
    return (
      error?.response?.data?.message ||
      error?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again."
    );
  }

  async function verify(value) {
    if (
      busyRef.current ||
      value.length !== length ||
      !/^\d+$/.test(value)
    ) {
      return;
    }

    busyRef.current = true;

    setStatus("checking");
    setErrorMessage("");

    try {
      if (typeof onVerify !== "function") {
        throw new Error(
          "Verification is not available right now."
        );
      }

      const result = await onVerify(String(value));

      if (!mountedRef.current) return;

      const ok =
        result === true ||
        (
          result &&
          typeof result === "object" &&
          result.success === true
        );

      if (ok) {
        setErrorMessage("");
        setStatus("success");
      } else {
        const message =
          result &&
          typeof result === "object" &&
          result.message
            ? String(result.message)
            : "That code isn't right.";

        showError(message);
      }

    } catch (error) {
      if (!mountedRef.current) return;

      showError(extractErrorMessage(error));
    }
  }

  function showError(message) {
    setErrorMessage(message);
    setStatus("error");

    clearTimeout(errorTimerRef.current);

    errorTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;

      setDigits(Array(length).fill(""));
      busyRef.current = false;
      setStatus("idle");
    }, 1600);
  }

  function updateDigits(next) {
    setDigits(next);
    setErrorMessage("");

    if (next.every((digit) => /^\d$/.test(digit))) {
      verify(next.join(""));
    }
  }

  function handleChange(index, rawValue) {
    if (
      busyRef.current ||
      status !== "idle" ||
      resending
    ) {
      return;
    }

    const value = rawValue.replace(/\D/g, "");
    const next = [...digits];

    if (!value) {
      next[index] = "";
      updateDigits(next);
      return;
    }

    const start = value.length >= length ? 0 : index;

    const incoming = value
      .slice(0, length - start)
      .split("");

    incoming.forEach((digit, offset) => {
      next[start + offset] = digit;
    });

    updateDigits(next);

    const nextIndex = Math.min(
      start + incoming.length,
      length - 1
    );

    if (!busyRef.current) {
      inputsRef.current[nextIndex]?.focus();
    }
  }

  function handleKeyDown(index, event) {
    if (
      busyRef.current ||
      status !== "idle" ||
      resending
    ) {
      return;
    }

    if (
      event.key === "Backspace" &&
      !digits[index] &&
      index > 0
    ) {
      event.preventDefault();

      const next = [...digits];

      next[index - 1] = "";

      setDigits(next);
      setErrorMessage("");

      inputsRef.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();

      inputsRef.current[index - 1]?.focus();
    }

    if (
      event.key === "ArrowRight" &&
      index < length - 1
    ) {
      event.preventDefault();

      inputsRef.current[index + 1]?.focus();
    }
  }

  function handlePaste(event, index) {
    event.preventDefault();

    if (
      busyRef.current ||
      status !== "idle" ||
      resending
    ) {
      return;
    }

    const value = event.clipboardData
      .getData("text")
      .replace(/\D/g, "");

    if (value) {
      handleChange(
        value.length >= length ? 0 : index,
        value
      );
    }
  }

  async function handleResend() {
    if (
      secondsLeft > 0 ||
      resending ||
      busyRef.current ||
      status !== "idle"
    ) {
      return;
    }

    busyRef.current = true;

    setResending(true);
    setErrorMessage("");

    try {
      if (typeof onResend !== "function") {
        throw new Error("Resend is not available.");
      }

      await onResend();

      if (!mountedRef.current) return;

      setSecondsLeft(60);
      setDigits(Array(length).fill(""));
      setStatus("idle");

    } catch (error) {
      if (!mountedRef.current) return;

      setErrorMessage(extractErrorMessage(error));

    } finally {
      if (mountedRef.current) {
        busyRef.current = false;
        setResending(false);
      }
    }
  }

  return (
    <main className="smartcivic-otp flex min-h-screen min-h-[100dvh] w-full overflow-y-auto bg-[#0d1015] font-sans text-white sm:items-center sm:justify-center sm:p-6">

      <OtpKeyframes />

      <section className="mx-auto flex min-h-[100dvh] w-full max-w-[430px] flex-col bg-[#0d1015] px-6 py-7 min-[380px]:px-7 sm:my-auto sm:min-h-[520px] sm:rounded-[28px] sm:border sm:border-[#27272a] sm:bg-[#131720] sm:px-8 sm:py-9 sm:shadow-[0_24px_60px_rgba(0,0,0,.45)]">

        {status !== "success" && (
          <button
            type="button"
            onClick={onBack}
            disabled={
              status === "checking" ||
              status === "error" ||
              resending
            }
            className="-ml-1 self-start rounded-lg px-1 py-1.5 text-[15px] text-[#a1a1aa] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Back
          </button>
        )}

        <div
          key={status}
          className="flex flex-1 animate-[otp-fade-slide_.35s_ease] flex-col items-center justify-center py-8"
        >

          {status === "checking" && (
            <>

              <EnvelopeIcon />

              <h1 className="mt-7 text-center text-[28px] font-semibold tracking-tight text-white sm:text-[30px]">
                Checking your code
              </h1>

              <p className="mt-2.5 break-all text-center text-[15px] leading-relaxed text-[#a1a1aa]">

                Verifying the code sent to{" "}

                <span className="font-semibold text-white">
                  {email}
                </span>

              </p>

              <BlobLoader />

            </>
          )}

          {status === "success" && (
            <>

              <SuccessCheck />

              <h1 className="mt-7 text-center text-[30px] font-semibold tracking-tight text-white">
                You&apos;re verified
              </h1>

              <p className="mt-2.5 text-center text-[15px] leading-relaxed text-[#a1a1aa]">
                Your email is confirmed.
              </p>

              <button
                type="button"
                onClick={onContinue || onBack}
                className="mt-[52px] w-full cursor-pointer rounded-2xl bg-amber-400 p-4 text-base font-semibold text-[#1a1405] transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/30 active:scale-[.985]"
              >
                Continue to Home
              </button>

            </>
          )}

          {(status === "idle" || status === "error") && (
            <>

              <EnvelopeIcon />

              {status === "error" ? (
                <>

                  <h1 className="mt-7 text-center text-[30px] font-semibold tracking-tight text-white">
                    Let&apos;s try again
                  </h1>

                  <p
                    role="alert"
                    className="mt-2.5 text-center text-[15px] leading-relaxed text-red-400"
                  >
                    {errorMessage || "That code isn't right."}
                  </p>

                </>
              ) : (
                <>

                  <h1 className="mt-7 text-center text-[30px] font-semibold tracking-tight text-white">
                    Check your email
                  </h1>

                  <p className="mt-2.5 text-center text-[15px] leading-relaxed text-[#a1a1aa]">

                    Enter the code sent to

                    <span className="mt-1 block break-all font-semibold text-white">
                      {email}
                    </span>

                  </p>

                </>
              )}

              <div
                className={`mt-11 grid w-full max-w-[348px] gap-1.5 min-[360px]:gap-2 min-[400px]:gap-2.5 ${
                  status === "error"
                    ? "animate-[otp-shake_.45s_ease]"
                    : ""
                }`}
                style={{
                  gridTemplateColumns: `repeat(${length}, minmax(0, 1fr))`,
                }}
              >

                {digits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      inputsRef.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    enterKeyHint="done"
                    autoComplete={
                      index === 0
                        ? "one-time-code"
                        : "off"
                    }
                    aria-label={`Digit ${index + 1} of ${length}`}
                    aria-invalid={status === "error"}
                    maxLength={length}
                    value={digit}
                    autoFocus={
                      index === 0 && status === "idle"
                    }
                    disabled={
                      status === "error" || resending
                    }
                    onChange={(event) =>
                      handleChange(
                        index,
                        event.target.value
                      )
                    }
                    onKeyDown={(event) =>
                      handleKeyDown(index, event)
                    }
                    onPaste={(event) =>
                      handlePaste(event, index)
                    }
                    onFocus={(event) =>
                      event.target.select()
                    }
                    className={[
                      "h-[54px] w-full min-w-0 rounded-[14px] border text-center",
                      "text-[22px] font-semibold caret-amber-400",
                      "outline-none transition-all duration-150",
                      "min-[380px]:h-[60px] min-[380px]:text-2xl",
                      "focus:-translate-y-0.5 focus:border-amber-400 focus:bg-[#141820]",
                      "focus:shadow-[0_0_0_4px_rgba(251,191,36,.16)]",
                      "disabled:cursor-not-allowed",
                      status === "error"
                        ? "border-red-500/60 bg-red-500/10 text-red-400"
                        : digit
                          ? "border-amber-400/50 bg-[#141820] text-white"
                          : "border-[#343943] bg-[#141820] text-white",
                    ].join(" ")}
                  />
                ))}

              </div>

              {status === "idle" && errorMessage && (
                <p
                  role="alert"
                  className="mt-5 text-center text-sm leading-relaxed text-red-400"
                >
                  {errorMessage}
                </p>
              )}

              <div className="mt-7 text-center text-sm text-[#a1a1aa]">

                {resending ? (

                  <span role="status">
                    Sending code...
                  </span>

                ) : secondsLeft > 0 ? (

                  <>

                    Resend code in{" "}

                    <span className="font-medium tabular-nums text-amber-400">
                      {secondsLeft}s
                    </span>

                  </>

                ) : (

                  <>

                    Didn&apos;t get it?{" "}

                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={
                        resending || status !== "idle"
                      }
                      className="cursor-pointer font-semibold text-amber-400 transition-colors hover:text-amber-300 hover:underline disabled:opacity-50"
                    >
                      Resend code
                    </button>

                  </>

                )}

              </div>

              <p className="mt-4 text-center text-xs text-zinc-500">
                Your code is valid for 5 minutes.
              </p>

            </>
          )}

        </div>

      </section>

    </main>
  );
}

function EnvelopeIcon() {
  return (
    <svg
      viewBox="0 0 96 72"
      aria-hidden="true"
      className="h-auto w-[92px] animate-[otp-float_3s_ease-in-out_infinite] drop-shadow-[0_14px_24px_rgba(217,119,6,.28)]"
    >

      <defs>

        <linearGradient
          id="otp-envelope-gradient"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >

          <stop
            offset="0%"
            stopColor="#fde68a"
          />

          <stop
            offset="55%"
            stopColor="#fbbf24"
          />

          <stop
            offset="100%"
            stopColor="#d97706"
          />

        </linearGradient>

      </defs>

      <rect
        x="4"
        y="6"
        width="88"
        height="60"
        rx="10"
        fill="url(#otp-envelope-gradient)"
      />

      <path
        d="M6 14 L48 44 L90 14"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <circle
        cx="48"
        cy="36"
        r="8"
        fill="#ffffff"
        fillOpacity="0.92"
      />

    </svg>
  );
}

function BlobLoader() {
  return (
    <div
      role="status"
      aria-label="Checking your code"
      className="relative mt-14 h-[150px] w-[150px] animate-[otp-spin_2.6s_linear_infinite] sm:mt-16"
    >

      {Array.from({ length: 6 }).map((_, index) => (

        <span
          key={index}
          className="absolute left-1/2 top-1/2 -ml-[17px] -mt-6 h-12 w-[34px]"
          style={{
            transform: `rotate(${index * 60}deg) translateY(-52px) rotate(${index * 28}deg)`,
          }}
        >

          <span
            className="block h-full w-full animate-[otp-pulse_1.2s_ease-in-out_infinite] rounded-[50%] bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600"
            style={{
              animationDelay: `${index * 0.14}s`,
            }}
          />

        </span>

      ))}

    </div>
  );
}

function SuccessCheck() {
  return (
    <div
      aria-hidden="true"
      className="grid h-[88px] w-[88px] animate-[otp-pop_.65s_cubic-bezier(.2,1.6,.4,1)] place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-[0_18px_34px_rgba(16,185,129,.30)]"
    >

      <svg
        viewBox="0 0 52 52"
        className="h-12 w-12"
      >

        <path
          d="M14 27 L23 36 L39 18"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="100"
          className="otp-success-check animate-[otp-draw_.45s_ease_.25s_forwards]"
        />

      </svg>

    </div>
  );
}

function OtpKeyframes() {
  return (
    <style>{`

      @keyframes otp-float {
        0%, 100% {
          transform: translateY(0);
        }

        50% {
          transform: translateY(-6px);
        }
      }

      @keyframes otp-fade-slide {
        from {
          opacity: 0;
          transform: translateY(10px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes otp-shake {
        0%, 100% {
          transform: translateX(0);
        }

        20% {
          transform: translateX(-9px);
        }

        40% {
          transform: translateX(8px);
        }

        60% {
          transform: translateX(-6px);
        }

        80% {
          transform: translateX(4px);
        }
      }

      @keyframes otp-spin {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }

      @keyframes otp-pulse {
        0%, 100% {
          opacity: .55;
          transform: scale(.82);
        }

        50% {
          opacity: 1;
          transform: scale(1.08);
        }
      }

      @keyframes otp-pop {
        0% {
          transform: scale(.5);
          opacity: 0;
        }

        60% {
          transform: scale(1.08);
          opacity: 1;
        }

        80% {
          transform: scale(.97);
        }

        100% {
          transform: scale(1);
          opacity: 1;
        }
      }

      @keyframes otp-draw {
        to {
          stroke-dashoffset: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {

        .smartcivic-otp *,
        .smartcivic-otp *::before,
        .smartcivic-otp *::after {
          animation: none !important;
          transition: none !important;
        }

        .smartcivic-otp .otp-success-check {
          stroke-dashoffset: 0 !important;
        }

      }

    `}</style>
  );
}