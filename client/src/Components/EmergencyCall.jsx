
import { FaPhoneAlt, FaTimes } from "react-icons/fa";

const EmergencyCall = ({ isOpen, setIsOpen }) => {


  const emergencyNumbers = [
    { name: "Emergency Services", number: "112" },
    { name: "Ambulance", number: "108" },
    { name: "Fire Brigade", number: "101" },
  ];

  return (
    <div className="fixed bottom-40 right-3 z-50 md:bottom-28 md:right-6">

      {isOpen && (
        <div className="absolute bottom-16 right-0 w-72 rounded-2xl border border-zinc-700 bg-[#131720] p-4 text-white shadow-2xl">

          <h2 className="mb-1 text-lg font-semibold text-red-400">
            Emergency Helpline
          </h2>

          <p className="mb-4 text-xs text-zinc-400">
            Select a number to contact emergency services.
          </p>

          {emergencyNumbers.map((item) => (
            <a
              key={item.number}
              href={`tel:${item.number}`}
              className="mb-2 flex items-center justify-between rounded-xl border border-zinc-800 bg-[#191e27] p-3 transition hover:border-red-500"
            >
              <div>
                <h3 className="text-sm font-medium">
                  {item.name}
                </h3>

                <p className="text-sm text-red-400">
                  {item.number}
                </p>
              </div>

              <FaPhoneAlt className="text-red-400" />
            </a>
          ))}

          <p className="mt-3 text-xs text-zinc-500">
            For emergencies only. In India, dial 112 for immediate help.
          </p>

        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close helpline" : "Emergency helpline"}
        className="flex h-11 w-11 md:h-14 md:w-14 cursor-pointer items-center justify-center rounded-full bg-red-500 text-xl text-white shadow-lg shadow-red-500/20 transition-all duration-300 hover:scale-110 hover:bg-red-400"
      >
        {isOpen ? <FaTimes /> : <FaPhoneAlt />}
      </button>

    </div>
  );
};

export default EmergencyCall;