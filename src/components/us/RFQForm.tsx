"use client";

import React, { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  FileText,
  Send,
  CheckCircle2,
  Building,
  Mail,
  MapPin,
  AlertCircle,
  ArrowRight,
  Video,
  Calendar,
  Clock,
  RefreshCw,
  XCircle,
  ExternalLink,
  Bell,
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { SITE_US_CONFIG } from "@/config/site-us";
import scheduleConfig from "@/config/us-meeting-schedule.json";
import {
  getUsAttributionParams,
  trackUsRfqEmailSubmitted,
  trackUsVideoMeetingBooked,
} from "@/lib/gtm";

export interface RFQFormProps {
  selectedModelCode?: string;
  onModelChange?: (modelTitle: string) => void;
  embedded?: boolean;
}

const US_SOLUTION_OPTIONS = [
  "8×20 ft Mobile Office",
  "8×28 ft Mobile Office",
  "8×8 ft Portable Booth",
  "Modular Restroom Unit",
  "Custom Builds / Custom Design",
] as const;

const EXACT_CONFIRMATION_MESSAGE =
  "Thank you for your interest in Capelton. We have received your project details and our team will follow up through your preferred method of communication.";

type FollowUpMode = "email" | "video_meeting";

interface SlotOption {
  timeCT: string;
  labelCT: string;
  available: boolean;
  blockedReason?: "grace_window" | "booked" | "calendar_busy";
}

interface DateSchedule {
  date: string;
  weekdayLabel: string;
  dateLabel: string;
  slots: SlotOption[];
}

interface ConfirmationState {
  mode: FollowUpMode;
  referenceId: string;
  manageToken?: string;
  date?: string;
  timeLabelCT?: string;
  meetingLink?: string;
  message: string;
  mailtoFallbackUrl?: string;
}

function resolveSolutionName(val?: string | null): string {
  if (!val) return "8×20 ft Mobile Office";
  const normalized = val.trim().toLowerCase();
  if (normalized.includes("custom") || normalized.includes("other")) {
    return "Custom Builds / Custom Design";
  }
  if (normalized.includes("restroom")) {
    return "Modular Restroom Unit";
  }
  if (normalized.includes("8x28") || normalized.includes("8×28") || normalized.includes("28")) {
    return "8×28 ft Mobile Office";
  }
  if (normalized.includes("8x8") || normalized.includes("8×8") || normalized.includes("booth")) {
    return "8×8 ft Portable Booth";
  }
  if (normalized.includes("8x20") || normalized.includes("8×20") || normalized.includes("20")) {
    return "8×20 ft Mobile Office";
  }
  return "8×20 ft Mobile Office";
}

function formatTime24ToCT(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix} CT`;
}

/**
 * Client-side Central Time schedule builder from src/config/us-meeting-schedule.json
 * Enforces the 60-minute grace window (now + 60 min) as immediate UI guidance and preview fallback.
 */
function buildLocalCentralSchedule(): DateSchedule[] {
  const weekdayKeys = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ] as const;

  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: scheduleConfig.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value || "00";
  const todayStr = `${get("year")}-${get("month")}-${get("day")}`;
  const nowMinutes = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const minNoticeMinutes =
    (scheduleConfig as { minNoticeMinutes?: number }).minNoticeMinutes ?? 60;
  const blocked = new Set(scheduleConfig.blockedDates || []);

  const [ty, tm, td] = todayStr.split("-").map(Number);
  const dates: DateSchedule[] = [];

  for (let offset = 0; offset <= (scheduleConfig.bookingWindowDays || 14); offset++) {
    const dt = new Date(Date.UTC(ty, tm - 1, td + offset, 12, 0, 0));
    const ymd = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(
      dt.getUTCDate()
    ).padStart(2, "0")}`;
    if (blocked.has(ymd)) continue;

    const wk = weekdayKeys[dt.getUTCDay()];
    const rawSlots =
      (scheduleConfig.weeklyAvailability as Record<string, string[]>)[wk] || [];
    if (rawSlots.length === 0) continue;

    const slots: SlotOption[] = rawSlots.map((timeCT) => {
      const [h, m] = timeCT.split(":").map(Number);
      const isWithinGraceWindow = offset === 0 && h * 60 + m < nowMinutes + minNoticeMinutes;
      return {
        timeCT,
        labelCT: formatTime24ToCT(timeCT),
        available: !isWithinGraceWindow,
        ...(isWithinGraceWindow ? { blockedReason: "grace_window" as const } : {}),
      };
    });

    if (slots.some((s) => s.available)) {
      const weekdayLabel = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        timeZone: "UTC",
      }).format(dt);
      const dateLabel = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }).format(dt);
      dates.push({ date: ymd, weekdayLabel, dateLabel, slots });
    }
  }

  return dates;
}

interface RFQFormCoreProps extends RFQFormProps {
  urlModel?: string | null;
  urlType?: string | null;
  urlManageRef?: string | null;
  urlManageToken?: string | null;
}

function RFQFormCore({
  selectedModelCode = "8×20 ft Mobile Office",
  onModelChange,
  embedded = false,
  urlModel,
  urlType,
  urlManageRef,
  urlManageToken,
}: RFQFormCoreProps) {
  const initialModel = resolveSolutionName(
    urlType === "custom" ? "Custom Builds / Custom Design" : urlModel || selectedModelCode
  );

  const [formData, setFormData] = useState({
    contactName: "",
    companyName: "",
    businessEmail: "",
    jobSiteZip: "",
    selectedModel: initialModel,
    notes: "",
  });

  const [followUpMode, setFollowUpMode] = useState<FollowUpMode>(
    urlManageRef ? "video_meeting" : "email"
  );
  const [scheduleDates, setScheduleDates] = useState<DateSchedule[]>(() =>
    buildLocalCentralSchedule()
  );
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeCT, setSelectedTimeCT] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);

  // Manage existing booking (reschedule / cancel via secure token or reference + email)
  const [showManagePanel, setShowManagePanel] = useState(Boolean(urlManageRef));
  const [manageRefId, setManageRefId] = useState(urlManageRef || "");
  const [manageToken, setManageToken] = useState(urlManageToken || "");
  const [manageEmail, setManageEmail] = useState("");
  const [manageNewDate, setManageNewDate] = useState("");
  const [manageNewTimeCT, setManageNewTimeCT] = useState("");
  const [manageStatus, setManageStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [manageBusy, setManageBusy] = useState(false);

  const fetchLiveAvailability = useCallback(async () => {
    setLoadingSlots(true);
    try {
      const resp = await fetch("/api/meetings", { cache: "no-store" });
      const isJson = resp.headers.get("content-type")?.includes("application/json");
      if (resp.ok && isJson) {
        const data = await resp.json();
        if (Array.isArray(data?.dates) && data.dates.length > 0) {
          setScheduleDates(data.dates);
          setSelectedDate((prev) =>
            prev && data.dates.some((d: DateSchedule) => d.date === prev)
              ? prev
              : data.dates[0].date
          );
          return;
        }
      }
    } catch {
      // Fallback gracefully to local Central Time schedule config
    } finally {
      setLoadingSlots(false);
    }

    const fallback = buildLocalCentralSchedule();
    setScheduleDates(fallback);
    if (fallback.length > 0) {
      setSelectedDate((prev) => prev || fallback[0].date);
    }
  }, []);

  useEffect(() => {
    if (followUpMode === "video_meeting" || showManagePanel) {
      void fetchLiveAvailability();
    }
  }, [followUpMode, showManagePanel, fetchLiveAvailability]);

  useEffect(() => {
    if (urlManageRef) {
      setFollowUpMode("video_meeting");
      setShowManagePanel(true);
      setManageRefId(urlManageRef);
      if (urlManageToken) setManageToken(urlManageToken);
    }
  }, [urlManageRef, urlManageToken]);

  useEffect(() => {
    if (urlType === "custom") {
      setFormData((prev) => ({ ...prev, selectedModel: "Custom Builds / Custom Design" }));
      if (onModelChange) onModelChange("Custom Builds / Custom Design");
    } else if (urlModel) {
      const resolved = resolveSolutionName(urlModel);
      setFormData((prev) => ({ ...prev, selectedModel: resolved }));
      if (onModelChange) onModelChange(resolved);
    } else if (selectedModelCode) {
      const resolved = resolveSolutionName(selectedModelCode);
      setFormData((prev) => ({ ...prev, selectedModel: resolved }));
    }
  }, [selectedModelCode, urlModel, urlType, onModelChange]);

  const activeDay = scheduleDates.find((d) => d.date === selectedDate) || scheduleDates[0];
  const manageDay = scheduleDates.find((d) => d.date === manageNewDate) || scheduleDates[0];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "selectedModel" && onModelChange) {
      onModelChange(value);
    }
    if (errorMessage) setErrorMessage(null);
  };

  const buildMailtoBackup = (mode: FollowUpMode, date?: string, timeLabel?: string) => {
    const subject =
      mode === "video_meeting"
        ? `Capelton US Video Meeting Request — ${formData.selectedModel} (${formData.companyName})`
        : `Capelton US Quote Request — ${formData.selectedModel} (${formData.companyName})`;
    const bodyLines = [
      `Contact Name: ${formData.contactName}`,
      `Company: ${formData.companyName}`,
      `Corporate Email: ${formData.businessEmail}`,
      `Delivery Location: ${formData.jobSiteZip}`,
      `Solution of Interest: ${formData.selectedModel}`,
      mode === "video_meeting" && date && timeLabel
        ? `Preferred Video Meeting Slot (CT): ${date} at ${timeLabel}`
        : "",
      `Notes: ${formData.notes || "N/A"}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${SITE_US_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !formData.contactName.trim() ||
      !formData.companyName.trim() ||
      !formData.businessEmail.trim() ||
      !formData.jobSiteZip.trim()
    ) {
      setErrorMessage("Please complete all required project fields below.");
      return;
    }

    if (followUpMode === "video_meeting" && (!activeDay?.date || !selectedTimeCT)) {
      setErrorMessage("Please select an available Central Time (CT) date and time slot.");
      return;
    }

    setIsSubmitting(true);
    const attribution = getUsAttributionParams();

    try {
      if (followUpMode === "email") {
        const response = await fetch("/api/rfq", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contactName: formData.contactName,
            companyName: formData.companyName,
            businessEmail: formData.businessEmail,
            jobSiteZip: formData.jobSiteZip,
            selectedModel: formData.selectedModel,
            notes: formData.notes,
            attribution,
          }),
        });

        const isJson = response.headers.get("content-type")?.includes("application/json");
        const data = isJson ? await response.json() : null;

        if (!response.ok || !data?.success) {
          throw new Error(data?.error || "Unable to submit quote request right now.");
        }

        const referenceId = data.referenceId || data.quoteId;
        setConfirmation({
          mode: "email",
          referenceId,
          message: data.message || EXACT_CONFIRMATION_MESSAGE,
        });

        // Strictly PII-free conversion event dispatched ONLY on confirmed submission
        trackUsRfqEmailSubmitted({
          model_selected: formData.selectedModel,
          delivery_region: formData.jobSiteZip,
          reference_id: referenceId,
        });
      } else {
        const chosenDate = activeDay!.date;
        const response = await fetch("/api/meetings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contactName: formData.contactName,
            companyName: formData.companyName,
            businessEmail: formData.businessEmail,
            jobSiteZip: formData.jobSiteZip,
            selectedModel: formData.selectedModel,
            notes: formData.notes,
            date: chosenDate,
            timeCT: selectedTimeCT,
            attribution,
          }),
        });

        const isJson = response.headers.get("content-type")?.includes("application/json");
        const data = isJson ? await response.json() : null;

        if (!response.ok || !data?.success) {
          if (response.status === 409 || response.status === 422) {
            void fetchLiveAvailability();
          }
          throw new Error(data?.error || "Unable to reserve the selected Central Time slot.");
        }

        const referenceId = data.referenceId || data.bookingId;
        setManageRefId(referenceId);
        if (data.manageToken) setManageToken(data.manageToken);
        setManageEmail(formData.businessEmail);

        setConfirmation({
          mode: "video_meeting",
          referenceId,
          manageToken: data.manageToken,
          date: data.date || chosenDate,
          timeLabelCT: data.timeLabelCT || formatTime24ToCT(selectedTimeCT),
          meetingLink: data.meetingLink,
          message: data.message || EXACT_CONFIRMATION_MESSAGE,
        });

        // Strictly PII-free conversion event fired ONLY after video meeting reservation is confirmed
        trackUsVideoMeetingBooked({
          model_selected: formData.selectedModel,
          delivery_region: formData.jobSiteZip,
          reference_id: referenceId,
          meeting_date_ct: `${chosenDate} ${selectedTimeCT} CT`,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      const fallbackSlotLabel = selectedTimeCT ? formatTime24ToCT(selectedTimeCT) : undefined;
      const mailtoFallbackUrl = buildMailtoBackup(
        followUpMode,
        activeDay?.date,
        fallbackSlotLabel
      );
      setErrorMessage(
        `${msg} You may retry or send your details directly to ${SITE_US_CONFIG.email}.`
      );
      if (msg.toLowerCase().includes("fetch") || msg.toLowerCase().includes("right now")) {
        setConfirmation({
          mode: followUpMode,
          referenceId: "DIRECT-EMAIL",
          date: activeDay?.date,
          timeLabelCT: fallbackSlotLabel,
          message: EXACT_CONFIRMATION_MESSAGE,
          mailtoFallbackUrl,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReschedule = async () => {
    setManageStatus(null);
    if (
      !manageRefId.trim() ||
      (!manageEmail.trim() && !manageToken.trim()) ||
      !manageDay?.date ||
      !manageNewTimeCT
    ) {
      setManageStatus({
        type: "error",
        text: "Enter your Project Reference Number, email (or secure token), and choose a new Central Time slot.",
      });
      return;
    }

    setManageBusy(true);
    try {
      const resp = await fetch("/api/meetings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: manageRefId.trim(),
          businessEmail: manageEmail.trim() || undefined,
          manageToken: manageToken.trim() || undefined,
          newDate: manageDay.date,
          newTimeCT: manageNewTimeCT,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error || "Unable to reschedule meeting.");
      }

      setManageStatus({
        type: "success",
        text: `Meeting ${data.referenceId} rescheduled to ${data.date} · ${data.timeLabelCT}. Updated invite sent.`,
      });
      if (confirmation && confirmation.referenceId === data.referenceId) {
        setConfirmation({
          ...confirmation,
          date: data.date,
          timeLabelCT: data.timeLabelCT,
        });
      }
      void fetchLiveAvailability();
    } catch (err: unknown) {
      setManageStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to reschedule meeting.",
      });
    } finally {
      setManageBusy(false);
    }
  };

  const handleCancelBooking = async () => {
    setManageStatus(null);
    if (!manageRefId.trim() || (!manageEmail.trim() && !manageToken.trim())) {
      setManageStatus({
        type: "error",
        text: "Enter your Project Reference Number and corporate email (or secure token) to cancel.",
      });
      return;
    }

    setManageBusy(true);
    try {
      const resp = await fetch("/api/meetings", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId: manageRefId.trim(),
          businessEmail: manageEmail.trim() || undefined,
          manageToken: manageToken.trim() || undefined,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error || "Unable to cancel meeting.");
      }

      setManageStatus({
        type: "success",
        text: `Meeting ${data.referenceId} has been cancelled and the time slot is now released.`,
      });
      void fetchLiveAvailability();
    } catch (err: unknown) {
      setManageStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to cancel meeting.",
      });
    } finally {
      setManageBusy(false);
    }
  };

  const resetForm = () => {
    setConfirmation(null);
    setErrorMessage(null);
    setSelectedTimeCT("");
    setShowManagePanel(false);
    setManageStatus(null);
    setFormData({
      contactName: "",
      companyName: "",
      businessEmail: "",
      jobSiteZip: "",
      selectedModel: "8×20 ft Mobile Office",
      notes: "",
    });
  };

  const formCard = (
    <>
      {confirmation ? (
        <FadeIn direction="up">
          <div className="max-w-2xl mx-auto bg-white/5 border border-capelton-green/35 backdrop-blur-xl rounded-3xl p-6 sm:p-10 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-capelton-green/20 border border-capelton-green/40 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8 text-capelton-green" />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-capelton-green block mb-1">
              {confirmation.mode === "video_meeting"
                ? "VIDEO MEETING CONFIRMED"
                : "QUOTE REQUEST RECEIVED"}
            </span>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              Project Reference:{" "}
              <span className="font-mono text-capelton-green">{confirmation.referenceId}</span>
            </h3>

            {/* Required Exact Confirmation Message */}
            <p className="text-sm sm:text-base text-white font-medium leading-relaxed mb-6">
              {confirmation.message}
            </p>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-left text-xs space-y-2 mb-6 max-w-md mx-auto">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-400">Preferred Method:</span>
                <span className="font-semibold text-white">
                  {confirmation.mode === "video_meeting"
                    ? "Video Meeting (Google Meet)"
                    : "Email (sales@capelton.us)"}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-400">Solution of Interest:</span>
                <span className="font-semibold text-white">{formData.selectedModel}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-neutral-400">Delivery Location:</span>
                <span className="font-semibold text-white">{formData.jobSiteZip}</span>
              </div>
              {confirmation.date && confirmation.timeLabelCT && (
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-400">Scheduled Slot:</span>
                  <span className="font-semibold text-capelton-green">
                    {confirmation.date} · {confirmation.timeLabelCT}
                  </span>
                </div>
              )}
              {confirmation.mode === "video_meeting" && (
                <div className="flex justify-between py-1 border-b border-white/5">
                  <span className="text-neutral-400">Calendar Reminders:</span>
                  <span className="font-semibold text-white">Immediate &amp; 30 min prior</span>
                </div>
              )}
              {confirmation.meetingLink && (
                <div className="flex justify-between items-center py-1">
                  <span className="text-neutral-400">Meeting Link:</span>
                  <a
                    href={confirmation.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-capelton-green hover:underline inline-flex items-center gap-1"
                  >
                    <span>Open Google Meet</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>

            {confirmation.mailtoFallbackUrl && (
              <div className="mb-6">
                <a
                  href={confirmation.mailtoFallbackUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-black bg-capelton-green hover:bg-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email Draft to {SITE_US_CONFIG.email}</span>
                </a>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-all cursor-pointer"
              >
                Submit Another Inquiry
              </button>

              {confirmation.mode === "video_meeting" && (
                <button
                  type="button"
                  onClick={() => setShowManagePanel((v) => !v)}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-capelton-green" />
                  <span>Reschedule or Cancel</span>
                </button>
              )}

              <a
                href={`mailto:${SITE_US_CONFIG.email}`}
                className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold text-white bg-capelton-green hover:bg-capelton-darkgreen transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{SITE_US_CONFIG.email}</span>
              </a>
            </div>

            {showManagePanel && confirmation.mode === "video_meeting" && (
              <div className="mt-6 pt-6 border-t border-white/10 text-left space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-capelton-green">
                  Reschedule or Cancel Your Video Meeting
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={manageDay?.date || ""}
                    onChange={(e) => {
                      setManageNewDate(e.target.value);
                      setManageNewTimeCT("");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[#1d222b] border border-white/15 text-white text-xs"
                  >
                    {scheduleDates.map((d) => (
                      <option key={d.date} value={d.date}>
                        {d.weekdayLabel}, {d.dateLabel} ({d.date})
                      </option>
                    ))}
                  </select>
                  <select
                    value={manageNewTimeCT}
                    onChange={(e) => setManageNewTimeCT(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#1d222b] border border-white/15 text-white text-xs"
                  >
                    <option value="">Select new CT slot...</option>
                    {(manageDay?.slots || [])
                      .filter((s) => s.available)
                      .map((s) => (
                        <option key={s.timeCT} value={s.timeCT}>
                          {s.labelCT}
                        </option>
                      ))}
                  </select>
                </div>

                {manageStatus && (
                  <p
                    className={`text-xs ${
                      manageStatus.type === "success" ? "text-capelton-green" : "text-red-300"
                    }`}
                  >
                    {manageStatus.text}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={manageBusy}
                    onClick={handleReschedule}
                    className="px-4 py-2 rounded-full text-xs font-bold bg-capelton-green text-white hover:bg-capelton-darkgreen disabled:opacity-50 cursor-pointer"
                  >
                    Confirm New Slot
                  </button>
                  <button
                    type="button"
                    disabled={manageBusy}
                    onClick={handleCancelBooking}
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-red-500/20 text-red-200 hover:bg-red-500/30 border border-red-400/30 disabled:opacity-50 cursor-pointer inline-flex items-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Cancel Meeting</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5"
        >
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Row 1: Contact Name & Company Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Contact Name &amp; Role *
              </label>
              <input
                type="text"
                name="contactName"
                required
                placeholder="e.g. Jordan Smith, Project Manager"
                value={formData.contactName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-capelton-green transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-neutral-400" />
                <span>Company / Organization *</span>
              </label>
              <input
                type="text"
                name="companyName"
                required
                placeholder="e.g. Lone Star Civil Contractors"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-capelton-green transition-colors"
              />
            </div>
          </div>

          {/* Row 2: Corporate Email & Delivery Location (Texas) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-neutral-400" />
                <span>Corporate Email *</span>
              </label>
              <input
                type="email"
                name="businessEmail"
                required
                placeholder="name@company.com"
                value={formData.businessEmail}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-capelton-green transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                <span>Delivery City / ZIP (Texas) *</span>
              </label>
              <input
                type="text"
                name="jobSiteZip"
                required
                placeholder="e.g. Dallas, TX 75001"
                value={formData.jobSiteZip}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-capelton-green transition-colors"
              />
            </div>
          </div>

          {/* Row 3: Solution Selector */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-neutral-400" />
              <span>Product / Solution of Interest *</span>
            </label>
            <select
              name="selectedModel"
              value={formData.selectedModel}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#1d222b] border border-white/15 text-white text-xs sm:text-sm focus:outline-none focus:border-capelton-green transition-colors cursor-pointer"
            >
              {US_SOLUTION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Row 4: Brief Project Notes */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Project Notes, Preferred Layout &amp; Timeline (Optional)
            </label>
            <textarea
              name="notes"
              rows={3}
              placeholder="Share layout preference (Open Plan, Private Office, w/ Restroom, Custom Design), quantity, or target delivery window..."
              value={formData.notes}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-capelton-green transition-colors"
            />
          </div>

          {/* Row 5: Dual Final Action Selector (Send via Email vs Schedule Video Meeting) */}
          <div className="pt-2 border-t border-white/10 space-y-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-capelton-green">
              Choose Your Preferred Follow-Up Method *
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setFollowUpMode("email");
                  setErrorMessage(null);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  followUpMode === "email"
                    ? "bg-capelton-green/15 border-capelton-green text-white ring-1 ring-capelton-green/40"
                    : "bg-white/[0.04] border-white/15 text-neutral-300 hover:border-white/30"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm mb-1">
                  <Mail className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>Send via Email</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug">
                  Receive a Project Reference Number &amp; quote directly from {SITE_US_CONFIG.email}.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setFollowUpMode("video_meeting");
                  setErrorMessage(null);
                }}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  followUpMode === "video_meeting"
                    ? "bg-capelton-green/15 border-capelton-green text-white ring-1 ring-capelton-green/40"
                    : "bg-white/[0.04] border-white/15 text-neutral-300 hover:border-white/30"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs sm:text-sm mb-1">
                  <Video className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>Schedule Video Meeting</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-snug">
                  Book a 30-min Google Meet consultation in Central Time (CT) with live availability.
                </p>
              </button>
            </div>

            {/* Central Time (CT) Date & Slot Picker when Schedule Video Meeting is active */}
            {followUpMode === "video_meeting" && (
              <div className="p-4 sm:p-5 rounded-2xl bg-black/40 border border-white/15 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <Calendar className="w-4 h-4 text-capelton-green" />
                    <span>{scheduleConfig.calendarName} · {scheduleConfig.timeZoneLabel}</span>
                  </div>
                  <span className="text-[11px] text-neutral-400 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-capelton-green" />
                    <span>{scheduleConfig.slotDurationMinutes} min · {scheduleConfig.meetingPlatform}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-neutral-400 bg-white/[0.03] px-3 py-2 rounded-xl border border-white/10">
                  <Bell className="w-3.5 h-3.5 text-capelton-green shrink-0" />
                  <span>
                    Slots starting within 60 minutes are automatically held so our specialist can review your project beforehand. Calendar invite includes automatic reminders.
                  </span>
                </div>

                {loadingSlots ? (
                  <p className="text-xs text-neutral-400 py-2">Loading live Central Time availability...</p>
                ) : scheduleDates.length === 0 ? (
                  <p className="text-xs text-amber-300">
                    No open slots right now. Please select &ldquo;Send via Email&rdquo; or email {SITE_US_CONFIG.email}.
                  </p>
                ) : (
                  <>
                    {/* Horizontal Date Selector */}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {scheduleDates.slice(0, 10).map((d) => {
                        const isSelected = activeDay?.date === d.date;
                        return (
                          <button
                            key={d.date}
                            type="button"
                            onClick={() => {
                              setSelectedDate(d.date);
                              setSelectedTimeCT("");
                              setErrorMessage(null);
                            }}
                            className={`px-3 py-2 rounded-xl border text-center shrink-0 min-w-[74px] transition-all cursor-pointer ${
                              isSelected
                                ? "bg-capelton-green text-white border-capelton-green font-bold"
                                : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/30"
                            }`}
                          >
                            <span className="block text-[10px] uppercase opacity-80">
                              {d.weekdayLabel}
                            </span>
                            <span className="block text-xs font-bold">{d.dateLabel}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Time Slots Grid */}
                    <div>
                      <span className="block text-[11px] font-semibold text-neutral-400 mb-2">
                        Available Slots for {activeDay?.weekdayLabel}, {activeDay?.dateLabel} (Central Time):
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                        {(activeDay?.slots || []).map((slot) => {
                          const isSelected = selectedTimeCT === slot.timeCT;
                          return (
                            <button
                              key={slot.timeCT}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => {
                                setSelectedTimeCT(slot.timeCT);
                                setErrorMessage(null);
                              }}
                              className={`py-2 px-2.5 rounded-xl text-[11px] font-semibold border transition-all ${
                                !slot.available
                                  ? "bg-white/[0.02] border-white/5 text-neutral-600 line-through cursor-not-allowed"
                                  : isSelected
                                  ? "bg-white text-black border-white font-bold cursor-pointer"
                                  : "bg-white/5 text-neutral-200 border-white/15 hover:border-capelton-green cursor-pointer"
                              }`}
                            >
                              {slot.labelCT}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Link to manage an existing video booking */}
                <div className="pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowManagePanel((v) => !v)}
                    className="text-[11px] font-semibold text-neutral-400 hover:text-capelton-green transition-colors cursor-pointer underline"
                  >
                    {showManagePanel
                      ? "Hide existing booking manager"
                      : "Already booked a video meeting? Reschedule or cancel here"}
                  </button>

                  {showManagePanel && (
                    <div className="mt-3 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          placeholder="Project Ref (e.g. CAP-US-...)"
                          value={manageRefId}
                          onChange={(e) => setManageRefId(e.target.value)}
                          className="px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs"
                        />
                        <input
                          type="email"
                          placeholder={manageToken ? "Verified via secure link" : "Corporate Email used"}
                          value={manageEmail}
                          onChange={(e) => setManageEmail(e.target.value)}
                          className="px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <select
                          value={manageDay?.date || ""}
                          onChange={(e) => {
                            setManageNewDate(e.target.value);
                            setManageNewTimeCT("");
                          }}
                          className="px-3 py-2 rounded-lg bg-[#1d222b] border border-white/15 text-white text-xs"
                        >
                          {scheduleDates.map((d) => (
                            <option key={d.date} value={d.date}>
                              {d.weekdayLabel}, {d.dateLabel}
                            </option>
                          ))}
                        </select>
                        <select
                          value={manageNewTimeCT}
                          onChange={(e) => setManageNewTimeCT(e.target.value)}
                          className="px-3 py-2 rounded-lg bg-[#1d222b] border border-white/15 text-white text-xs"
                        >
                          <option value="">New CT slot (for reschedule)...</option>
                          {(manageDay?.slots || [])
                            .filter((s) => s.available)
                            .map((s) => (
                              <option key={s.timeCT} value={s.timeCT}>
                                {s.labelCT}
                              </option>
                            ))}
                        </select>
                      </div>

                      {manageStatus && (
                        <p
                          className={`text-xs ${
                            manageStatus.type === "success" ? "text-capelton-green" : "text-red-300"
                          }`}
                        >
                          {manageStatus.text}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={manageBusy}
                          onClick={handleReschedule}
                          className="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-capelton-green text-white hover:bg-capelton-darkgreen disabled:opacity-50 cursor-pointer"
                        >
                          Reschedule Booking
                        </button>
                        <button
                          type="button"
                          disabled={manageBusy}
                          onClick={handleCancelBooking}
                          className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold bg-red-500/20 text-red-200 hover:bg-red-500/30 border border-red-400/30 disabled:opacity-50 cursor-pointer"
                        >
                          Cancel Booking
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-8 rounded-full text-sm sm:text-base font-bold text-white bg-capelton-green hover:bg-capelton-darkgreen disabled:opacity-50 transition-all duration-300 shadow-[0_4px_22px_rgba(0,177,64,0.4)] hover:shadow-[0_6px_30px_rgba(0,177,64,0.55)] flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>
                    {followUpMode === "video_meeting"
                      ? "Booking Video Meeting..."
                      : "Sending Request..."}
                  </span>
                </div>
              ) : followUpMode === "video_meeting" ? (
                <>
                  <Video className="w-4 h-4" />
                  <span>Confirm Video Meeting (CT)</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Request a Quote via Email</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-neutral-400 mt-3">
              {SITE_US_CONFIG.legalName} · Direct commercial inquiries:{" "}
              <a href={`mailto:${SITE_US_CONFIG.email}`} className="text-neutral-200 underline">
                {SITE_US_CONFIG.email}
              </a>
            </p>
          </div>
        </form>
      )}
    </>
  );

  if (embedded) {
    return (
      <div
        id="rfq"
        style={{ backgroundColor: "#0b0f14", color: "#ffffff" }}
        className="rounded-3xl p-4 sm:p-6 bg-[#0b0f14] text-white border border-black/10 shadow-xl scroll-mt-24"
      >
        {formCard}
      </div>
    );
  }

  return (
    <section
      id="rfq"
      style={{ backgroundColor: "#0b0f14", color: "#ffffff" }}
      className="py-16 sm:py-24 bg-[#0b0f14] text-white relative overflow-hidden scroll-mt-20 border-t border-white/10"
    >
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-capelton-green/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn direction="up">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-capelton-green bg-capelton-green/10 border border-capelton-green/20 mb-3">
              <FileText className="w-3.5 h-3.5" />
              <span>REQUEST A QUOTE (RFQ)</span>
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] mb-4">
              Tell Us About Your Project
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-normal leading-relaxed">
              Submit your project requirements via email to {SITE_US_CONFIG.email} or schedule a Central Time (CT) Google Meet consultation with our commercial specialist.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Commercial Support Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h4 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                <Building className="w-5 h-5 text-capelton-green" />
                <span>Direct Factory Support</span>
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                Every inquiry receives a unique Project Reference Number, published technical spec sheets, and coordinated Texas delivery planning.
              </p>
              <div className="space-y-2.5 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>Direct factory communication</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>Texas jobsite delivery coordination</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>Email RFQs or Central Time Google Meet</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-capelton-green shrink-0" />
                  <span>Standardized &amp; Custom Design options</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-black/40 border border-white/10 text-left space-y-3">
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                OFFICIAL US COMMERCIAL EMAIL
              </span>
              <p className="text-xs text-neutral-300">
                Prefer to send project drawings, tender documents, or fleet inquiries directly?
              </p>
              <a
                href={`mailto:${SITE_US_CONFIG.email}`}
                className="flex items-center gap-2 text-sm sm:text-base font-bold text-white hover:text-capelton-green transition-colors pt-1"
              >
                <Mail className="w-4 h-4 text-capelton-green shrink-0" />
                <span>{SITE_US_CONFIG.email}</span>
              </a>
            </div>
          </div>

          {/* Right Side: Dual-Channel Form */}
          <div className="lg:col-span-8">{formCard}</div>
        </div>
      </div>
    </section>
  );
}

function RFQFormWithParams(props: RFQFormProps) {
  const searchParams = useSearchParams();
  const urlModel = searchParams?.get("model");
  const urlType = searchParams?.get("type");
  const urlManageRef = searchParams?.get("manageRef");
  const urlManageToken = searchParams?.get("token");

  return (
    <RFQFormCore
      {...props}
      urlModel={urlModel}
      urlType={urlType}
      urlManageRef={urlManageRef}
      urlManageToken={urlManageToken}
    />
  );
}

export default function RFQForm(props: RFQFormProps) {
  return (
    <Suspense fallback={<RFQFormCore {...props} />}>
      <RFQFormWithParams {...props} />
    </Suspense>
  );
}
