import React, { useState, useMemo, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  BookOpen,
  Link2,
  Unlink,
  Plus,
  ArrowUpRight,
  Monitor,
  FilePlus2,
  List,
  Grid,
  Compass,
} from "lucide-react";
import {
  formatDateIso,
  parseDateIso,
  getLiturgicalDayInfo,
  getMonthCalendarGrid,
  getUpcomingLiturgicalDates,
  getLiturgicalYearSpans,
  lookupKjvSnippetForRef,
  LITURGICAL_SEASONS,
  type LiturgicalSeasonId,
  type SuggestedPassage,
} from "../data/liturgicalCalendar";
import type { SermonDocument, SermonScheduleLink, PreachingMode } from "../db/db";

interface LiturgicalCalendarOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  allSermons: SermonDocument[];
  activeSermonId: string;
  scheduleLinks: SermonScheduleLink[];
  initialDateIso?: string;
  onLinkSermonToDate: (
    dateIso: string,
    sermonId: string,
    serviceLabel: string
  ) => Promise<void>;
  onUnlinkSchedule: (linkId: string) => Promise<void>;
  onOpenSermonInEditor: (sermonId: string) => void;
  onLaunchSermonInPulpit: (sermonId: string) => void;
  onCreateAndLinkSermon: (params: {
    dateIso: string;
    observanceName: string;
    seasonName: string;
    primaryText: string;
    preachingMode: PreachingMode;
    serviceLabel: string;
  }) => Promise<void>;
  onJumpToScriptureRef: (ref: string) => void;
  onInsertScriptureCard: (ref: string, text: string, noteContext?: string) => void;
}

type CalendarViewTab = "month" | "upcoming" | "year";

const WEEKDAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SERVICE_LABEL_OPTIONS = [
  "Sunday Morning",
  "Sunday Evening",
  "Midweek Service",
  "Special Feast / Vigil",
];

export const LiturgicalCalendarOverlay: React.FC<LiturgicalCalendarOverlayProps> = ({
  isOpen,
  onClose,
  allSermons,
  activeSermonId,
  scheduleLinks,
  initialDateIso,
  onLinkSermonToDate,
  onUnlinkSchedule,
  onOpenSermonInEditor,
  onLaunchSermonInPulpit,
  onCreateAndLinkSermon,
  onJumpToScriptureRef,
  onInsertScriptureCard,
}) => {
  const todayIso = useMemo(() => formatDateIso(new Date()), []);

  const [viewTab, setViewTab] = useState<CalendarViewTab>("month");
  const [selectedDateIso, setSelectedDateIso] = useState<string>(
    initialDateIso || todayIso
  );
  const [visibleYear, setVisibleYear] = useState<number>(() =>
    parseDateIso(initialDateIso || todayIso).getFullYear()
  );
  const [visibleMonth, setVisibleMonth] = useState<number>(() =>
    parseDateIso(initialDateIso || todayIso).getMonth()
  );
  const [seasonFilter, setSeasonFilter] = useState<LiturgicalSeasonId | "all">("all");

  // Assignment form state
  const [selectedSermonToLink, setSelectedSermonToLink] = useState<string>(
    activeSermonId || allSermons[0]?.id || ""
  );
  const [serviceLabel, setServiceLabel] = useState<string>("Sunday Morning");
  const [newSermonMode, setNewSermonMode] = useState<PreachingMode>("Expository");
  const [isLinking, setIsLinking] = useState<boolean>(false);

  // Sync initialDateIso when overlay opens
  useEffect(() => {
    if (isOpen) {
      const targetIso = initialDateIso || todayIso;
      const d = parseDateIso(targetIso);
      setSelectedDateIso(targetIso);
      setVisibleYear(d.getFullYear());
      setVisibleMonth(d.getMonth());
    }
  }, [isOpen, initialDateIso, todayIso]);

  // Keep default sermon dropdown synced with active sermon
  useEffect(() => {
    if (activeSermonId) {
      setSelectedSermonToLink(activeSermonId);
    } else if (allSermons.length > 0 && !selectedSermonToLink) {
      setSelectedSermonToLink(allSermons[0].id);
    }
  }, [activeSermonId, allSermons, selectedSermonToLink]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const sermonMap = useMemo(() => {
    const map = new Map<string, SermonDocument>();
    for (const s of allSermons) {
      map.set(s.id, s);
    }
    return map;
  }, [allSermons]);

  const linksByDate = useMemo(() => {
    const map = new Map<string, SermonScheduleLink[]>();
    for (const link of scheduleLinks) {
      const existing = map.get(link.dateIso) || [];
      existing.push(link);
      map.set(link.dateIso, existing);
    }
    return map;
  }, [scheduleLinks]);

  const monthGrid = useMemo(
    () => getMonthCalendarGrid(visibleYear, visibleMonth),
    [visibleYear, visibleMonth]
  );

  const selectedDayInfo = useMemo(
    () => getLiturgicalDayInfo(selectedDateIso),
    [selectedDateIso]
  );

  const selectedDateLinks = useMemo(
    () => linksByDate.get(selectedDateIso) || [],
    [linksByDate, selectedDateIso]
  );

  const upcomingDates = useMemo(() => {
    const list = getUpcomingLiturgicalDates(new Date(), 24);
    if (seasonFilter === "all") return list;
    return list.filter((d) => d.season.id === seasonFilter);
  }, [seasonFilter]);

  const yearSpans = useMemo(
    () => getLiturgicalYearSpans(visibleYear),
    [visibleYear]
  );

  const seasonScheduledCounts = useMemo(() => {
    const counts: Record<LiturgicalSeasonId, number> = {
      advent: 0,
      christmas: 0,
      epiphany: 0,
      lent: 0,
      holy_week: 0,
      easter: 0,
      pentecost: 0,
      ordinary: 0,
    };
    for (const link of scheduleLinks) {
      const d = parseDateIso(link.dateIso);
      if (d.getFullYear() === visibleYear) {
        const info = getLiturgicalDayInfo(d);
        counts[info.season.id] += 1;
      }
    }
    return counts;
  }, [scheduleLinks, visibleYear]);

  if (!isOpen) return null;

  const handleStepMonth = (delta: number) => {
    const next = new Date(visibleYear, visibleMonth + delta, 1, 12, 0, 0, 0);
    setVisibleYear(next.getFullYear());
    setVisibleMonth(next.getMonth());
  };

  const handleJumpToday = () => {
    const now = new Date();
    setSelectedDateIso(todayIso);
    setVisibleYear(now.getFullYear());
    setVisibleMonth(now.getMonth());
  };

  const handleSelectDate = (dateIso: string) => {
    setSelectedDateIso(dateIso);
    const d = parseDateIso(dateIso);
    setVisibleYear(d.getFullYear());
    setVisibleMonth(d.getMonth());
  };

  const handleConfirmLink = async () => {
    if (!selectedSermonToLink) return;
    setIsLinking(true);
    try {
      await onLinkSermonToDate(selectedDateIso, selectedSermonToLink, serviceLabel);
    } finally {
      setIsLinking(false);
    }
  };

  const handleCreateFromPassage = async (passage: SuggestedPassage) => {
    setIsLinking(true);
    try {
      await onCreateAndLinkSermon({
        dateIso: selectedDateIso,
        observanceName: selectedDayInfo.observanceName,
        seasonName: selectedDayInfo.season.name,
        primaryText: passage.ref,
        preachingMode: newSermonMode,
        serviceLabel,
      });
      onClose();
    } finally {
      setIsLinking(false);
    }
  };

  const handleInsertPassage = (passage: SuggestedPassage) => {
    const snippet = lookupKjvSnippetForRef(passage.ref);
    onInsertScriptureCard(
      passage.ref,
      snippet,
      `${selectedDayInfo.observanceName} · ${passage.role}`
    );
  };

  const activeColorName =
    selectedDayInfo.colorOverride || selectedDayInfo.season.colorName;
  const activeSwatchHex =
    selectedDayInfo.colorSwatchOverrideHex || selectedDayInfo.season.swatchHex;

  const formattedSelectedFullDate = selectedDayInfo.date.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Liturgical Year & Sermon Calendar Overlay"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1340px] h-[90vh] bg-white dark:bg-black border border-neutral-300 dark:border-neutral-800 rounded-lg overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Overlay Header */}
        <div className="px-5 py-3.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-neutral-900 dark:text-amber-400 shrink-0" />
              <h2 className="text-base font-bold tracking-tight text-neutral-900 dark:text-white truncate">
                Liturgical Year &amp; Preaching Calendar
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
              <span>{selectedDayInfo.lectionaryYear}</span>
              <span aria-hidden="true">·</span>
              <span>
                {scheduleLinks.length}{" "}
                {scheduleLinks.length === 1
                  ? "scheduled manuscript"
                  : "scheduled manuscripts"}
              </span>
              <span aria-hidden="true">·</span>
              <span>Click any date to assign manuscripts or explore seasonal KJV texts</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* View Mode Segmented Switcher */}
            <div className="flex items-center bg-neutral-200/80 dark:bg-neutral-900 p-0.5 rounded border border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setViewTab("month")}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  viewTab === "month"
                    ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-amber-400 shadow-2xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Month Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewTab("upcoming")}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  viewTab === "upcoming"
                    ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-amber-400 shadow-2xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Upcoming Sundays</span>
              </button>
              <button
                type="button"
                onClick={() => setViewTab("year")}
                className={`px-3 py-1.5 text-xs font-medium rounded flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  viewTab === "year"
                    ? "bg-white dark:bg-neutral-800 text-neutral-900 dark:text-amber-400 shadow-2xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Church Year</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Liturgical Calendar Overlay"
              className="p-2 text-neutral-500 hover:text-neutral-900 dark:hover:text-white rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Body: Left Calendar / Schedule Canvas + Right Selected Day & Lectionary Inspector */}
        <div className="flex-1 grid grid-cols-12 min-h-0 overflow-hidden">
          {/* Left 8 Columns: Month Grid / Upcoming Sundays / Year Seasons */}
          <div className="col-span-12 lg:col-span-8 flex flex-col min-h-0 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black">
            {/* Sub-toolbar: Month/Year Navigation + Season Legend */}
            <div className="px-5 py-3 border-b border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-white dark:bg-black">
              {viewTab === "month" && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStepMonth(-1)}
                    className="h-8 px-2.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1 whitespace-nowrap"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <div className="min-w-[155px] text-center text-sm font-bold text-neutral-900 dark:text-white tabular-nums">
                    {MONTH_NAMES[visibleMonth]} {visibleYear}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleStepMonth(1)}
                    className="h-8 px-2.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleJumpToday}
                    className="h-8 px-3 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap"
                  >
                    Today
                  </button>
                </div>
              )}

              {viewTab === "upcoming" && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                    Filter Season:
                  </span>
                  <div className="flex items-center gap-1 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSeasonFilter("all")}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                        seasonFilter === "all"
                          ? "bg-neutral-900 dark:bg-amber-400 text-white dark:text-black"
                          : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                      }`}
                    >
                      All Seasons
                    </button>
                    {(Object.keys(LITURGICAL_SEASONS) as LiturgicalSeasonId[]).map(
                      (sId) => (
                        <button
                          key={sId}
                          type="button"
                          onClick={() => setSeasonFilter(sId)}
                          className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                            seasonFilter === sId
                              ? "bg-neutral-900 dark:bg-amber-400 text-white dark:text-black"
                              : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                          }`}
                        >
                          {LITURGICAL_SEASONS[sId].shortName}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}

              {viewTab === "year" && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleYear((y) => y - 1)}
                    className="h-8 px-2.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>{visibleYear - 1}</span>
                  </button>
                  <div className="px-3 text-sm font-bold text-neutral-900 dark:text-white tabular-nums">
                    Liturgical Year {visibleYear}
                  </div>
                  <button
                    type="button"
                    onClick={() => setVisibleYear((y) => y + 1)}
                    className="h-8 px-2.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1"
                  >
                    <span>{visibleYear + 1}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Compact Unboxed Liturgical Color Legend */}
              <div className="hidden xl:flex items-center gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-2.5 h-0.5"
                    style={{ backgroundColor: "#6D28D9" }}
                  />
                  Advent / Lent
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-2.5 h-0.5"
                    style={{ backgroundColor: "#D97706" }}
                  />
                  Christmas / Easter
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-2.5 h-0.5"
                    style={{ backgroundColor: "#DC2626" }}
                  />
                  Holy Week / Pentecost
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-2.5 h-0.5"
                    style={{ backgroundColor: "#15803D" }}
                  />
                  Ordinary / Epiphany
                </span>
              </div>
            </div>

            {/* VIEW 1: MONTH GRID */}
            {viewTab === "month" && (
              <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
                {/* 7 Weekday Column Headers */}
                <div className="grid grid-cols-7 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 shrink-0">
                  {WEEKDAY_HEADERS.map((wd, idx) => (
                    <div
                      key={wd}
                      className={`px-2.5 py-2 text-[11px] font-semibold tracking-tight ${
                        idx === 0
                          ? "text-neutral-900 dark:text-amber-400"
                          : "text-neutral-500 dark:text-neutral-400"
                      }`}
                    >
                      {wd}
                    </div>
                  ))}
                </div>

                {/* 6x7 Date Cells */}
                <div className="flex-1 grid grid-cols-7 grid-rows-6 min-h-0 overflow-y-auto">
                  {monthGrid.map(({ dayInfo, inCurrentMonth }) => {
                    const isSelected = dayInfo.dateIso === selectedDateIso;
                    const isToday = dayInfo.dateIso === todayIso;
                    const dayLinks = linksByDate.get(dayInfo.dateIso) || [];
                    const barColor =
                      dayInfo.colorSwatchOverrideHex || dayInfo.season.swatchHex;

                    return (
                      <button
                        key={dayInfo.dateIso}
                        type="button"
                        onClick={() => handleSelectDate(dayInfo.dateIso)}
                        style={{
                          borderTopColor: inCurrentMonth ? barColor : undefined,
                        }}
                        className={`text-left p-2 border-r border-b border-neutral-200 dark:border-neutral-800 border-t-2 flex flex-col justify-between gap-1 transition-colors min-h-[82px] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 dark:focus-visible:ring-amber-400 ${
                          !inCurrentMonth
                            ? "bg-neutral-50/60 dark:bg-neutral-950/60 text-neutral-400 dark:text-neutral-600 border-t-transparent"
                            : isSelected
                            ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white"
                            : "bg-white dark:bg-black hover:bg-neutral-50 dark:hover:bg-neutral-950 text-neutral-900 dark:text-neutral-100"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1 w-full">
                          <span
                            className={`text-xs font-mono-tabular font-semibold leading-none ${
                              isToday
                                ? "underline underline-offset-4 text-neutral-950 dark:text-amber-400"
                                : ""
                            }`}
                          >
                            {dayInfo.date.getDate()}
                          </span>
                          {inCurrentMonth && (dayInfo.isSunday || dayInfo.isMajorFeast) && (
                            <span
                              className={`text-[10px] font-medium truncate max-w-[85%] text-right ${dayInfo.season.textAccentClass}`}
                            >
                              {dayInfo.season.shortName}
                            </span>
                          )}
                        </div>

                        {/* Observance Name for Sundays & Feasts */}
                        {inCurrentMonth && (dayInfo.isSunday || dayInfo.isMajorFeast) && (
                          <div className="text-[11px] font-medium leading-tight text-neutral-800 dark:text-neutral-200 line-clamp-2">
                            {dayInfo.observanceName}
                          </div>
                        )}

                        {/* Linked Sermon Title(s) */}
                        {dayLinks.length > 0 && (
                          <div className="mt-auto pt-1 border-t border-neutral-200/80 dark:border-neutral-800 space-y-0.5 w-full">
                            {dayLinks.slice(0, 2).map((lnk) => {
                              const s = sermonMap.get(lnk.sermonId);
                              return (
                                <div
                                  key={lnk.id}
                                  className="text-[10px] font-semibold text-neutral-900 dark:text-amber-300 truncate"
                                  title={s ? `${s.title} (${s.primaryText})` : "Linked Sermon"}
                                >
                                  {s ? s.title : "Scheduled Sermon"}
                                </div>
                              );
                            })}
                            {dayLinks.length > 2 && (
                              <div className="text-[10px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                                +{dayLinks.length - 2} more
                              </div>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* VIEW 2: UPCOMING SUNDAYS & FEASTS TABLE */}
            {viewTab === "upcoming" && (
              <div className="flex-1 overflow-y-auto">
                {upcomingDates.length === 0 ? (
                  <div className="p-10 text-center text-xs text-neutral-500 dark:text-neutral-400">
                    No upcoming Sundays or major feasts match this season filter in the next 12 months.
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 text-[11px] font-semibold text-neutral-500 dark:text-neutral-400">
                      <tr>
                        <th className="py-2.5 px-4 whitespace-nowrap">Date</th>
                        <th className="py-2.5 px-3">Liturgical Observance</th>
                        <th className="py-2.5 px-3 whitespace-nowrap">Season</th>
                        <th className="py-2.5 px-3">Suggested Primary KJV</th>
                        <th className="py-2.5 px-4">Linked Manuscript</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-xs">
                      {upcomingDates.map((d) => {
                        const isSelected = d.dateIso === selectedDateIso;
                        const links = linksByDate.get(d.dateIso) || [];
                        const firstPassage = d.passages[0];
                        return (
                          <tr
                            key={d.dateIso}
                            onClick={() => handleSelectDate(d.dateIso)}
                            className={`cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-neutral-100 dark:bg-neutral-900"
                                : "hover:bg-neutral-50 dark:hover:bg-neutral-950"
                            }`}
                          >
                            <td className="py-3 px-4 font-mono-tabular whitespace-nowrap text-neutral-700 dark:text-neutral-300">
                              {d.date.toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </td>
                            <td className="py-3 px-3 font-semibold text-neutral-900 dark:text-white">
                              {d.observanceName}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span className={`font-medium ${d.season.textAccentClass}`}>
                                {d.season.shortName}
                              </span>
                              <span className="text-neutral-400 dark:text-neutral-600 mx-1">
                                ·
                              </span>
                              <span className="text-neutral-500 dark:text-neutral-400">
                                {d.colorOverride || d.season.colorName}
                              </span>
                            </td>
                            <td className="py-3 px-3 font-mono-tabular text-neutral-700 dark:text-neutral-300 whitespace-nowrap">
                              {firstPassage ? firstPassage.ref : "—"}
                            </td>
                            <td className="py-3 px-4">
                              {links.length > 0 ? (
                                <div className="font-semibold text-neutral-900 dark:text-amber-300 truncate max-w-[210px]">
                                  {sermonMap.get(links[0].sermonId)?.title || "Linked Sermon"}
                                  {links.length > 1 ? ` (+${links.length - 1})` : ""}
                                </div>
                              ) : (
                                <span className="text-neutral-400 dark:text-neutral-500">
                                  Unassigned
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {/* VIEW 3: FULL CHURCH YEAR OVERVIEW */}
            {viewTab === "year" && (
              <div className="flex-1 overflow-y-auto divide-y divide-neutral-200 dark:divide-neutral-800">
                {yearSpans.map((span, idx) => {
                  const count = seasonScheduledCounts[span.season.id];
                  return (
                    <div
                      key={`${span.season.id}-${idx}`}
                      className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50 dark:hover:bg-neutral-950 transition-colors"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span
                            className="inline-block w-3 h-1 shrink-0"
                            style={{ backgroundColor: span.season.swatchHex }}
                          />
                          <h3 className="text-sm font-bold text-neutral-900 dark:text-white">
                            {span.label}
                          </h3>
                          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono-tabular">
                            {span.startDateIso} to {span.endDateIso}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                          {span.season.summary}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400 pt-0.5">
                          <span>Color: {span.season.colorName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {count} {count === 1 ? "sermon" : "sermons"} scheduled
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            Key Texts:{" "}
                            {span.season.defaultPassages
                              .slice(0, 3)
                              .map((p) => p.ref)
                              .join(", ")}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleSelectDate(span.startDateIso);
                          setViewTab("month");
                        }}
                        className="h-8 px-3 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-black text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        Inspect Season →
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 4 Columns: Selected Date Inspector, Linked Manuscripts & Suggested Seasonal Passages */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col min-h-0 overflow-y-auto bg-neutral-50 dark:bg-neutral-950 divide-y divide-neutral-200 dark:divide-neutral-800">
            {/* Section A: Selected Date & Liturgical Season Context */}
            <div
              className="p-5 bg-white dark:bg-black border-t-2"
              style={{ borderTopColor: activeSwatchHex }}
            >
              <div className="text-xs font-mono-tabular text-neutral-500 dark:text-neutral-400">
                {formattedSelectedFullDate}
              </div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white mt-1 leading-snug">
                {selectedDayInfo.observanceName}
              </h3>
              <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 flex-wrap">
                <span className={`font-semibold ${selectedDayInfo.season.textAccentClass}`}>
                  {selectedDayInfo.season.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>Liturgical Color: {activeColorName}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedDayInfo.lectionaryYear}</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2.5 leading-relaxed">
                {selectedDayInfo.season.summary}
              </p>
            </div>

            {/* Section B: Linked Sermon Manuscripts for Selected Date */}
            <div className="p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                  Linked Sermon Manuscripts
                </h4>
                <span className="text-[11px] font-mono-tabular text-neutral-500 dark:text-neutral-400">
                  {selectedDateLinks.length} linked
                </span>
              </div>

              {selectedDateLinks.length === 0 ? (
                <div className="py-3 text-xs text-neutral-500 dark:text-neutral-400">
                  No sermon manuscript is linked to this date yet. Link an existing
                  manuscript below or draft a new one from the seasonal KJV suggestions.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {selectedDateLinks.map((lnk) => {
                    const linkedSermon = sermonMap.get(lnk.sermonId);
                    if (!linkedSermon) return null;
                    return (
                      <div
                        key={lnk.id}
                        className="p-3 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                              {lnk.serviceLabel} · {linkedSermon.preachingMode}
                            </div>
                            <div className="text-xs font-bold text-neutral-900 dark:text-white truncate mt-0.5">
                              {linkedSermon.title}
                            </div>
                            <div className="text-[11px] font-mono-tabular text-neutral-600 dark:text-amber-400 mt-0.5">
                              {linkedSermon.primaryText}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onUnlinkSchedule(lnk.id)}
                            title="Unlink sermon from this date"
                            className="p-1.5 text-neutral-400 hover:text-rose-600 dark:hover:text-rose-400 rounded shrink-0"
                          >
                            <Unlink className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              onOpenSermonInEditor(linkedSermon.id);
                              onClose();
                            }}
                            className="flex-1 h-8 px-2.5 text-xs font-semibold bg-neutral-900 dark:bg-amber-400 text-white dark:text-black rounded hover:bg-neutral-800 dark:hover:bg-amber-300 transition-colors whitespace-nowrap"
                          >
                            Open Manuscript
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onLaunchSermonInPulpit(linkedSermon.id);
                              onClose();
                            }}
                            className="h-8 px-2.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 rounded hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1 whitespace-nowrap"
                          >
                            <Monitor className="w-3.5 h-3.5" />
                            <span>Pulpit</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Link Existing Manuscript Form */}
              <div className="pt-2 space-y-2.5 border-t border-neutral-200 dark:border-neutral-800">
                <label className="block text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
                  Link Existing Manuscript to This Date
                </label>
                <select
                  value={selectedSermonToLink}
                  onChange={(e) => setSelectedSermonToLink(e.target.value)}
                  className="w-full h-9 px-2.5 text-xs bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 rounded text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-900 dark:focus:border-amber-400"
                >
                  {allSermons.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.primaryText})
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={serviceLabel}
                    onChange={(e) => setServiceLabel(e.target.value)}
                    className="h-8 px-2 text-xs bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 rounded text-neutral-900 dark:text-white focus:outline-none focus:border-neutral-900 dark:focus:border-amber-400"
                  >
                    {SERVICE_LABEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    disabled={isLinking || !selectedSermonToLink}
                    onClick={handleConfirmLink}
                    className="h-8 px-3 text-xs font-semibold bg-neutral-900 dark:bg-amber-400 text-white dark:text-black rounded hover:bg-neutral-800 dark:hover:bg-amber-300 disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Link Manuscript</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Section C: Suggested Seasonal KJV Scripture Passages */}
            <div className="p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-white">
                    Suggested Seasonal Scripture (KJV)
                  </h4>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                    Curated lectionary passages for {selectedDayInfo.observanceName}
                  </p>
                </div>
                <select
                  value={newSermonMode}
                  onChange={(e) => setNewSermonMode(e.target.value as PreachingMode)}
                  title="Preaching style when drafting a new sermon from a suggested passage"
                  className="h-7 px-2 text-[11px] bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 rounded text-neutral-700 dark:text-neutral-300"
                >
                  <option value="Expository">Expository</option>
                  <option value="Textual">Textual</option>
                  <option value="Topical">Topical</option>
                </select>
              </div>

              <div className="space-y-3">
                {selectedDayInfo.passages.map((passage) => (
                  <div
                    key={`${selectedDateIso}-${passage.ref}`}
                    className="p-3 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold font-mono-tabular text-neutral-900 dark:text-amber-300">
                        {passage.ref}
                      </span>
                      <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                        {passage.role}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      {passage.theme}
                    </div>
                    <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {passage.homileticPrompt}
                    </p>

                    <div className="flex items-center gap-1.5 pt-1 flex-wrap">
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToScriptureRef(passage.ref);
                          onClose();
                        }}
                        className="h-7 px-2.5 text-[11px] font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1 whitespace-nowrap"
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>Read in KJV</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleInsertPassage(passage)}
                        className="h-7 px-2.5 text-[11px] font-medium border border-neutral-300 dark:border-neutral-700 rounded bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 flex items-center gap-1 whitespace-nowrap"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Insert Card</span>
                      </button>

                      <button
                        type="button"
                        disabled={isLinking}
                        onClick={() => handleCreateFromPassage(passage)}
                        className="h-7 px-2.5 text-[11px] font-semibold bg-neutral-900 dark:bg-amber-400 text-white dark:text-black rounded hover:bg-neutral-800 dark:hover:bg-amber-300 disabled:opacity-50 flex items-center gap-1 whitespace-nowrap"
                      >
                        <FilePlus2 className="w-3 h-3" />
                        <span>Draft Sermon</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
