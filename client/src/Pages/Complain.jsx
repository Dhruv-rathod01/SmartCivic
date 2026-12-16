import Nav from "../Components/Nav";
import Sidebar from "../Components/Sidebar";
import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";
import categories from "../Components/Categories";
import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaCloudUploadAlt, FaCamera, FaMapMarkerAlt} from "react-icons/fa";
import { FiAlertCircle, FiCrosshair } from "react-icons/fi";
import { MdOutlineMyLocation } from "react-icons/md";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

import { FaCheckCircle, FaSyncAlt } from "react-icons/fa";

const Complain = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const loc = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [category, setCategory] = useState(
    loc.state ? loc.state.selectedCategory : ""
  );
  const [location, setLocation] = useState("");
  const [accuracy, setAccuracy] = useState(null);
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photo) {
      setPreviewUrl("");
      return;
    }
    const objectUrl = URL.createObjectURL(photo);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [photo]);

  const playClickSound = () => {
    const audio = new Audio("/audio/sent.mp3");
    audio.volume = 1.0;
    audio.play().catch(() => {});
  };
const handleSubmit = async (e) => {
    e.preventDefault();

    if (locationLoading || !coordinates || !location.trim()) {
        setError("Please detect your location first.");
        return;
    }

    try {
        setLoading(true);
        setError("");

        const formData = new FormData();
        formData.append("category", category);
        formData.append("description", description);
        formData.append("location", location);

        
        formData.append("latitude", coordinates.latitude);
        formData.append("longitude", coordinates.longitude);

        if (photo) {
            formData.append("photo", photo);
        }

        const response = await axios.post(`${API_URL}/post`, formData, {
            withCredentials: true,
        });

        if (response.data.success === true) {
            playClickSound();
            setSubmitted(true);
            setPhoto(null);
            setCategory("");
            setLocation("");
            setDescription("");

           
            setCoordinates(null);
            setAccuracy(null);

            const issueInput = document.getElementById("issuePhoto");
            const cameraInput = document.getElementById("cameraPhoto");

            if (issueInput) issueInput.value = "";
            if (cameraInput) cameraInput.value = "";

            setTimeout(() => {
                setSubmitted(false);
            }, 3000);
        }
    } catch (err) {
        console.log(err.response?.data?.message || err.message);
        setError(err.response?.data?.message || "Report submission failed.");
    } finally {
        setLoading(false);
    }
};
    const detectlocation = async () => {
       
      setError("");
    setLocationLoading(true);

    setCoordinates(null);
    setLocation("");
    setAccuracy(null);

    try {
        let position;

        if (Capacitor.isNativePlatform()) {

            const permission = await Geolocation.requestPermissions();

            if (
                permission.location !== "granted" &&
                permission.coarseLocation !== "granted"
            ) {
                throw new Error("Location permission denied");
            }

            position = await Geolocation.getCurrentPosition({
                enableHighAccuracy: true,
                timeout: 15000
            });

        } else {

            position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(
                    resolve,
                    reject,
                    { timeout: 15000 }
                );
            });

        }

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        const Accuracy = position.coords.accuracy;

        const response = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=en`,
            { timeout: 15000 }
        );

        const address = response.data.address;

        setLocation(
            [
                address.neighbourhood,
                address.suburb,
                address.city || address.town || address.village,
                address.state_district || address.county,
                address.state
            ].filter(Boolean).join(", ")
        );

        setAccuracy(Accuracy);

        setCoordinates({
            latitude: latitude,
            longitude: longitude
        });

   }  catch (error) {
    console.error(error);
    setError(error.message || "Location detection failed");
} finally {
    setLocationLoading(false);
}
};
  return (
    <div className="min-h-screen w-full bg-[#0d1015] pt-16 text-white">
      <Nav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">
        <div
         className={`w-0 shrink-0 transition-all duration-300 ${
  sidebarOpen ? "md:w-60" : "md:w-20"
}`}
        >
          <Sidebar isOpen={sidebarOpen} />
        </div>

        <main className="min-w-0 flex-1 p-5 text-white md:p-8 lg:p-10">
          <section className="mx-auto mt-6 max-w-4xl rounded-2xl border border-zinc-800 bg-[#131720] p-6 shadow-xl shadow-black/20 md:p-10">
            <div className="mb-8 border-b border-zinc-800 pb-6">
              <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                Report a <span className="text-amber-400">New Issue</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400 md:text-base">
                Help improve your community by reporting issues. Please provide a
                clear photo and description.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="mb-3 block text-sm font-semibold text-white">
                  Issue Photo <span className="text-red-400">*</span>
                </label>

                <div className="rounded-xl border-2 border-dashed border-zinc-700 bg-[#0d1015] p-6 text-center transition hover:border-amber-400">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Selected issue preview"
                      className="mx-auto mb-3 h-40 w-full max-w-xs rounded-xl object-cover border border-zinc-800"
                    />
                  ) : (
                    <FaCloudUploadAlt className="mx-auto mb-3 text-4xl text-amber-400" />
                  )}

                  <p className="text-base font-medium text-white">
                    {photo ? photo.name : "Upload your issue photo"}
                  </p>

                  <p className="mt-2 text-sm text-zinc-400">
                    Choose an existing image or capture a new one
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    PNG, JPG or JPEG
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <label
                      htmlFor="issuePhoto"
                      className="cursor-pointer rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
                    >
                      Choose Photo
                    </label>

                    <label
                      htmlFor="cameraPhoto"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-400/40 px-4 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-400/10"
                    >
                      <FaCamera />
                      Take Photo
                    </label>
                  </div>

                  <input
                    type="file"
                    id="issuePhoto"
                    name="issuePhoto"
                    accept="image/png,image/jpeg"
                    required={!photo}
                    className="hidden"
                    onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                  />

                  <input
                    type="file"
                    id="cameraPhoto"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-white"
                >
                  Confirm Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="w-full rounded-lg border border-zinc-800 bg-[#0d1015] px-4 py-3 text-white outline-none transition focus:border-amber-400"
                >
                  <option value="" disabled>
                    Select an issue category
                  </option>

                  {categories.map((item) => (
                    <option key={item.title} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="location"
                className="text-sm font-semibold text-white"
              >
                Location
              </label>

              {location && (
                <span className="flex items-center gap-1.5 text-xs font-medium text-green-400">
                  <FaCheckCircle />
                  GPS Captured
                </span>
              )}
            </div>

              <div className="relative">
                <FaMapMarkerAlt className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={location}
                  placeholder="Detect current location"
                  readOnly
                  className="w-full rounded-lg border border-zinc-800 bg-[#0d1015] pl-10 pr-28 py-3 text-white outline-none placeholder:text-zinc-500"
                />

                        <button
          type="button"
          onClick={detectlocation}
          disabled={locationLoading}
          aria-label="Detect current location"
          className="absolute right-2 top-1/2 -translate-y-1/2 flex cursor-pointer items-center justify-center gap-2 rounded-md bg-amber-400/10 px-3 py-2 text-sm text-amber-400 transition hover:bg-amber-400/20 md:min-w-[100px]"
        >
          {locationLoading ? (
            <AiOutlineLoading3Quarters className="animate-spin text-xl" />
          ) : (
            <>
              {location ? (
                <FaSyncAlt />
              ) : (
                <MdOutlineMyLocation className="text-xl" />
              )}

              <span className="hidden md:inline">
                {location ? "Refresh" : "Detect"}
              </span>
            </>
          )}
        </button>
              </div>
                              <p className={`mt-2 flex items-center gap-1.5 text-xs ${
                  accuracy !== null ? "text-green-400" : "text-zinc-500"
                }`}>
                  {accuracy !== null ? (
                    <>
                      <FiCrosshair />
                      Location accuracy: ±{Math.round(accuracy)} metres
                    </>
                  ) : (
                    <>
                      <FiAlertCircle />
                      Enable location access to submit your report.
                    </>
                  )}
                </p>
            </div>

              <div className="mb-6">
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-semibold text-white"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-lg border border-zinc-800 bg-[#0d1015] px-4 py-3 text-white outline-none transition placeholder:text-zinc-500 focus:border-amber-400"
                />
              </div>

              {error && (
                <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
                  {error}
                </div>
              )}

              {submitted && (
                <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">
                  Your civic report has been submitted successfully.
                </div>
              )}

              <button
                type="submit"
                disabled={loading || submitted}
                className="mt-2 w-full cursor-pointer rounded-lg bg-amber-400 px-4 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading
                  ? "Submitting..."
                  : submitted
                  ? "✓ Thank You!"
                  : "Submit Report"}
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Complain;