
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Nav from "../Components/Nav";
import Sidebar from "../Components/Sidebar";

import { RiProgress3Fill } from "react-icons/ri";

import {
  FaFileAlt,
  FaClock,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaPlus,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL;

const Myreport = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  
  const [expandedReports, setExpandedReports] = useState({});

 
  const [previewImage, setPreviewImage] = useState(null);

 
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setError("");

        const response = await axios.get(`${API_URL}/my-reports`, {
          withCredentials: true,
        });

        setReports(
          Array.isArray(response.data?.reports)
            ? response.data.reports
            : []
        );
      } catch (error) {
        console.log(
          error.response?.data?.message || error.message
        );

        setError("Unable to load your reports. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

 
  useEffect(() => {
    if (!previewImage) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setPreviewImage(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [previewImage]);

  // Prevent background scrolling during image preview
  useEffect(() => {
    if (!previewImage) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [previewImage]);

  // Report statistics
  const totalReports = reports.length;

  const resolvedReports = reports.filter(
    (item) => item.status === "Resolved"
  ).length;

  const pendingReports = reports.filter(
    (item) => !item.status || item.status === "Pending"
  ).length;

  const progressReports = reports.filter(
    (item) => item.status === "In Progress"
  ).length;

  // Resolution percentage
  const resolutionRate =
    totalReports > 0
      ? Math.round((resolvedReports / totalReports) * 100)
      : 0;

  // Statistics card configuration
  const stats = [
    {
      title: "Total Reports",
      mobileTitle: "Total Reports",
      value: totalReports,
      icon: FaFileAlt,
      color: "text-amber-400",
      background: "bg-amber-400/10",
      description: "Total submitted reports",
    },
    {
      title: "Resolved Reports",
      mobileTitle: "Resolved",
      value: resolvedReports,
      icon: FaCheckCircle,
      color: "text-emerald-400",
      background: "bg-emerald-400/10",
      description: "Successfully resolved",
    },
    {
      title: "Pending Reports",
      mobileTitle: "Pending",
      value: pendingReports,
      icon: FaClock,
      color: "text-yellow-400",
      background: "bg-yellow-400/10",
      description: "Waiting for action",
    },
    {
      title: "In Progress Reports",
      mobileTitle: "In Progress",
      value: progressReports,
      icon: RiProgress3Fill,
      color: "text-sky-400",
      background: "bg-sky-400/10",
      description: "Work in progress",
    },
  ];

  // Filter reports by selected status
  const filteredReports =
    statusFilter === "All"
      ? reports
      : reports.filter(
          (item) =>
            (item.status || "Pending") === statusFilter
        );

  // Expand or collapse description
  const toggleDescription = (id) => {
    setExpandedReports((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  // Status badge styling
  const getStatusStyle = (status) => {
    if (status === "Resolved") {
      return "bg-emerald-500/10 text-emerald-400";
    }

    if (status === "In Progress") {
      return "bg-sky-500/10 text-sky-400";
    }

    return "bg-yellow-500/10 text-yellow-400";
  };

  // Format report date
  const formatDate = (date) => {
    if (!date) return "Recent";

    return new Date(date).toLocaleDateString("en-IN");
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1015] pt-16 text-white">

      {/* Navigation */}
      <Nav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex">

        {/* Desktop Sidebar */}
        <div
          className={`w-0 shrink-0 transition-all duration-300 ${
            sidebarOpen ? "md:w-60" : "md:w-20"
          }`}
        >
          <Sidebar isOpen={sidebarOpen} />
        </div>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-3 text-white md:p-8 lg:p-8">

          {/* Dashboard Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 md:gap-5">

            <div className="min-w-0 flex-1">

              {/* Mobile Heading */}
              <h1 className="text-2xl font-bold tracking-tight md:hidden">
                My <span className="text-amber-400">Reports</span>
              </h1>

              {/* Desktop Heading */}
              <h1 className="hidden text-4xl font-bold md:block">
                Citizen{" "}
                <span className="text-amber-400">Dashboard</span>
              </h1>

              {/* Mobile Description */}
              <p className="mt-1 text-xs leading-5 text-zinc-400 md:hidden">
                Track your reported issues.
              </p>

              {/* Desktop Description */}
              <p className="mt-2 hidden text-zinc-400 md:block">
                Track the status of issues you've reported.
                Together, we can build a cleaner, safer and
                smarter community.
              </p>

            </div>

            {/* Report New Issue Button */}
            <button
              type="button"
              onClick={() => navigate("/report-issue")}
              className="flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300 active:scale-95 md:px-5 md:py-3 md:text-base"
            >
              <FaPlus className="text-[10px] md:text-xs" />

              <span className="md:hidden">
                New Issue
              </span>

              <span className="hidden md:inline">
                Report New Issue
              </span>
            </button>

          </div>

          {/* Statistics Cards */}
          <div className="mt-5 grid grid-cols-2 gap-3 md:mt-8 md:gap-5 lg:grid-cols-4">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="min-w-0 rounded-xl border border-zinc-800 bg-[#131720] p-3 transition-colors hover:border-zinc-700 md:p-5"
                >

                  <div className="flex items-center justify-between gap-2">

                    {/* Mobile Label */}
                    <h3 className="text-xs font-medium text-zinc-400 md:hidden">
                      {stat.mobileTitle}
                    </h3>

                    {/* Desktop Label */}
                    <h3 className="hidden text-sm font-medium text-zinc-400 md:block">
                      {stat.title}
                    </h3>

                    {/* Statistics Icon */}
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${stat.background} md:h-auto md:w-auto md:bg-transparent`}
                    >
                      <Icon
                        className={`text-sm md:text-2xl ${stat.color}`}
                      />
                    </div>

                  </div>

                  {/* Statistics Value */}
                  {loading ? (
                    <div className="mt-2 h-7 w-12 animate-pulse rounded-md bg-zinc-800 md:mt-3 md:h-9" />
                  ) : (
                    <p className="mt-2 text-2xl font-bold tabular-nums text-white md:mt-3 md:text-3xl">
                      {error ? "—" : stat.value}
                    </p>
                  )}

                  {/* Desktop Supporting Text */}
                  <p className="mt-1 hidden text-xs text-zinc-500 md:block">
                    {stat.description}
                  </p>

                </div>
              );
            })}

          </div>

          {/* Mobile Resolution Progress */}
          {!loading && !error && totalReports > 0 && (
            <div className="mt-3 rounded-xl border border-zinc-800 bg-[#131720] p-3 md:hidden">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-sm text-emerald-400" />

                  <span className="text-xs font-medium text-zinc-300">
                    Resolution Progress
                  </span>
                </div>

                <span className="text-sm font-bold text-emerald-400">
                  {resolutionRate}%
                </span>

              </div>

              {/* Progress Bar */}
              <div
                role="progressbar"
                aria-label="Report resolution progress"
                aria-valuenow={resolutionRate}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-zinc-800"
              >
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${resolutionRate}%` }}
                />
              </div>

              <p className="mt-2 text-[11px] text-zinc-500">
                {resolvedReports} of {totalReports} reports resolved
              </p>

            </div>
          )}

          {/* Submitted Reports Section */}
          <section className="mt-6 min-w-0 md:mt-10 md:rounded-xl md:border md:border-zinc-800 md:bg-[#131720] md:p-7">

            {/* Section Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3 md:gap-4 md:pb-5">

              <div className="min-w-0">

                <div className="flex items-center gap-2">

                  <h2 className="text-lg font-bold md:text-2xl">

                    <span className="md:hidden">
                      Submitted Reports
                    </span>

                    <span className="hidden md:inline">
                      Your Submitted Reports
                    </span>

                  </h2>

                  {!loading && !error && (
                    <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-300 md:hidden">
                      {totalReports}
                    </span>
                  )}

                </div>

                <p className="mt-1 hidden text-base text-zinc-400 md:block">
                  Filter reports by status to inspect progress
                  and location details.
                </p>

              </div>

              {/* Status Filters */}
              <div className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:w-auto md:flex-wrap md:overflow-visible md:pb-0">

                {["All", "Pending", "In Progress", "Resolved"].map(
                  (tab) => {
                    const active = statusFilter === tab;

                    return (
                      <button
                        key={tab}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStatusFilter(tab)}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-2.5 text-xs font-medium transition md:rounded-xl md:px-4 md:py-2 md:text-sm ${
                          active
                            ? "border border-amber-400 bg-amber-400 font-semibold text-zinc-950"
                            : "border border-zinc-800 bg-[#131720] text-zinc-400 hover:border-amber-400 hover:text-white md:bg-[#0d1015]"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  }
                )}

              </div>

            </div>

            {/* Loading State */}
            {loading ? (
              <div className="mt-4 space-y-3 md:mt-6 md:space-y-4">

                {[1, 2, 3].map((number) => (
                  <div
                    key={number}
                    className="flex animate-pulse gap-3 rounded-xl border border-zinc-800 bg-[#131720] p-3 md:h-44 md:bg-[#0d1015] md:p-5"
                  >
                    <div className="h-24 w-24 shrink-0 rounded-lg bg-zinc-800 md:h-full md:w-44" />

                    <div className="flex-1 space-y-3 py-2">
                      <div className="h-4 w-3/4 rounded bg-zinc-800" />
                      <div className="h-3 w-1/3 rounded bg-zinc-800" />
                      <div className="h-3 w-full rounded bg-zinc-800" />
                      <div className="h-3 w-2/3 rounded bg-zinc-800" />
                    </div>

                  </div>
                ))}

              </div>
            ) : error ? (

              /* Error State */
              <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-center md:mt-6">

                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-3 cursor-pointer rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                >
                  Try Again
                </button>

              </div>

            ) : filteredReports.length === 0 ? (

              /* Empty State */
              <div className="mt-4 rounded-xl border border-zinc-800 bg-[#131720] p-6 text-center md:mt-6 md:bg-[#0d1015] md:p-8">

                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/10 md:hidden">
                  <FaFileAlt className="text-xl text-amber-400" />
                </div>

                <FaFileAlt className="mx-auto mb-3 hidden text-3xl text-amber-400 md:block" />

                <h3 className="text-base font-semibold text-white md:text-lg">
                  {statusFilter === "All"
                    ? "No reports found"
                    : `No ${statusFilter.toLowerCase()} reports found`}
                </h3>

                <p className="mt-2 text-xs leading-5 text-zinc-400 md:text-sm">
                  {statusFilter === "All"
                    ? "Submit a civic issue to start tracking its progress."
                    : "There are no reports matching this status."}
                </p>

                {statusFilter === "All" ? (
                  <button
                    type="button"
                    onClick={() => navigate("/report-issue")}
                    className="mt-4 cursor-pointer rounded-lg bg-amber-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 md:hidden"
                  >
                    Report an Issue
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStatusFilter("All")}
                    className="mt-4 cursor-pointer rounded-lg border border-zinc-700 px-4 py-2.5 text-xs font-medium text-zinc-300"
                  >
                    View All Reports
                  </button>
                )}

              </div>

            ) : (

              /* Reports List */
              <div className="mt-4 space-y-3 md:mt-6 md:space-y-5">

                {filteredReports.map((item, index) => {
                  const statusLabel = item.status || "Pending";
                  const description = item.description || "";
                  const reportId = item._id || reports.indexOf(item);
                  const isExpanded = expandedReports[reportId];

                  return (
                    <article
                      key={reportId}
                      className="min-w-0 rounded-xl border border-zinc-800 bg-[#131720] p-3 transition-colors md:bg-[#0d1015] md:p-5 md:hover:border-amber-400"
                    >

                      {/* Mobile Report Card */}
                      <div className="md:hidden">

                        <div className="flex items-start gap-3">

                          {/* Mobile Thumbnail */}
                          <div className="w-24 shrink-0">

                            {item.photo ? (
                              <button
                                type="button"
                                aria-label="View complaint image"
                                onClick={() => setPreviewImage(item.photo)}
                                className="block w-full cursor-pointer overflow-hidden rounded-lg"
                              >
                                <img
                                  src={item.photo}
                                  alt={item.category || "Reported issue"}
                                  loading="lazy"
                                  className="h-24 w-full object-cover"
                                />
                              </button>
                            ) : (
                              <div className="flex h-24 w-full items-center justify-center rounded-lg border border-zinc-800 bg-[#0d1015]">
                                <FaFileAlt className="text-2xl text-amber-400/60" />
                              </div>
                            )}

                          </div>

                          {/* Mobile Report Details */}
                          <div className="min-w-0 flex-1">

                            <h3 className="break-words text-sm font-bold leading-snug text-zinc-100">
                              {item.category}
                            </h3>

                            {/* Status Badge */}
                            <span
                              className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-medium ${getStatusStyle(
                                statusLabel
                              )}`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-current" />
                              {statusLabel}
                            </span>

                            {/* Description */}
                            <p
                              className={`mt-2 break-words text-xs leading-5 text-zinc-400 ${
                                isExpanded ? "" : "line-clamp-2"
                              }`}
                            >
                              {description}
                            </p>

                            {/* Expand Description */}
                            {description.length > 0 && (
                              <button
                                type="button"
                                aria-expanded={!!isExpanded}
                                onClick={() => toggleDescription(reportId)}
                                className="mt-1 flex cursor-pointer items-center gap-1 py-1 text-[11px] font-medium text-amber-400"
                              >
                                {isExpanded ? (
                                  <>
                                    Show less
                                    <FaChevronUp className="text-[8px]" />
                                  </>
                                ) : (
                                  <>
                                    Read more
                                    <FaChevronDown className="text-[8px]" />
                                  </>
                                )}
                              </button>
                            )}

                          </div>

                        </div>

                        {/* Mobile Card Footer */}
                        <div className="mt-3 flex flex-wrap items-start justify-between gap-2 border-t border-zinc-800 pt-3">

                          {/* Location */}
                          <div className="flex min-w-0 flex-1 items-start gap-1.5">

                            <FaMapMarkerAlt className="mt-0.5 shrink-0 text-xs text-amber-400" />

                            <span className="min-w-0 break-words text-[11px] leading-4 text-zinc-400">
                              {item.location || "Location unavailable"}
                            </span>

                          </div>

                          {/* Date */}
                          <div className="flex shrink-0 items-center gap-1.5">

                            <FaCalendarAlt className="text-[10px] text-zinc-500" />

                            <span className="text-[11px] text-zinc-400">
                              {formatDate(item.date)}
                            </span>

                          </div>

                        </div>

                      </div>

                      {/* Desktop Report Card */}
                      <div className="hidden gap-5 md:flex md:flex-row">

                        {/* Desktop Image */}
                        <div className="w-44 shrink-0">

                          {item.photo ? (
                            <button
                              type="button"
                              aria-label="View complaint image"
                              onClick={() => setPreviewImage(item.photo)}
                              className="block w-full cursor-pointer overflow-hidden rounded-xl"
                            >
                              <img
                                src={item.photo}
                                alt={item.category}
                                loading="lazy"
                                className="h-44 w-full rounded-xl object-cover"
                              />
                            </button>
                          ) : (
                            <div className="flex h-44 w-full items-center justify-center rounded-xl border border-zinc-800 bg-[#131720] text-zinc-500">
                              <FaFileAlt className="text-3xl text-amber-400" />
                            </div>
                          )}

                        </div>

                        {/* Desktop Details */}
                        <div className="min-w-0 flex-1">

                          <div className="flex flex-wrap items-center justify-between gap-3">

                            <h3 className="text-xl font-bold text-white">
                              {item.category}
                            </h3>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                statusLabel
                              )}`}
                            >
                              {statusLabel}
                            </span>

                          </div>

                          <p className="mt-3 break-words text-sm leading-6 text-zinc-400">
                            {description}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-400">

                            <span className="break-words">
                              <FaMapMarkerAlt className="mr-2 inline text-amber-400" />
                              {item.location}
                            </span>

                            <span>
                              <FaCalendarAlt className="mr-2 inline text-amber-400" />
                              {formatDate(item.date)}
                            </span>

                          </div>

                        </div>

                      </div>

                    </article>
                  );
                })}

              </div>
            )}

          </section>

        </main>

      </div>

      {/* Fullscreen Image Preview */}
      {previewImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Complaint image preview"
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
        >

          {/* Close Button */}
          <button
            type="button"
            autoFocus
            aria-label="Close image preview"
            onClick={() => setPreviewImage(null)}
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <FaTimes />
          </button>

          {/* Full Image */}
          <img
            src={previewImage}
            alt="Complaint image preview"
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85dvh] max-w-full rounded-xl object-contain"
          />

        </div>
      )}

    </div>
  );
};

export default Myreport;
