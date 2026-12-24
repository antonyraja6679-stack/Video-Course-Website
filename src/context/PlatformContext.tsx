"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Course, VideoLesson, StudentInterview, InterviewStatus, InterviewVerdict } from "@/types";
import { INITIAL_COURSES, INITIAL_VIDEOS, INITIAL_INTERVIEWS } from "@/data/seed";

interface PlatformContextValue {
  courses: Course[];
  videos: VideoLesson[];
  interviews: StudentInterview[];
  cartCourseIds: string[];
  enrolledCourseIds: string[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (courseId: string) => void;
  removeFromCart: (courseId: string) => void;
  checkoutCart: () => void;
  enrollDirectly: (courseId: string) => void;
  addCourse: (course: Omit<Course, "id" | "slug" | "score" | "enrolledCount" | "updatedAt">) => Course;
  deleteCourse: (courseId: string) => void;
  addVideo: (video: Omit<VideoLesson, "id" | "uploadedAt">) => VideoLesson;
  deleteVideo: (videoId: string) => void;
  addInterview: (interview: Omit<StudentInterview, "id" | "status" | "verdict" | "scores">) => StudentInterview;
  updateInterviewEvaluation: (
    interviewId: string,
    updates: {
      status?: InterviewStatus;
      verdict?: InterviewVerdict;
      scores?: StudentInterview["scores"];
      notes?: string;
      questionsAsked?: string[];
    }
  ) => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

const STORAGE_KEY = "arkasemi_platform_state_v1";

interface PersistedState {
  courses: Course[];
  videos: VideoLesson[];
  interviews: StudentInterview[];
  cartCourseIds: string[];
  enrolledCourseIds: string[];
}

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [videos, setVideos] = useState<VideoLesson[]>(INITIAL_VIDEOS);
  const [interviews, setInterviews] = useState<StudentInterview[]>(INITIAL_INTERVIEWS);
  const [cartCourseIds, setCartCourseIds] = useState<string[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(["crs-rtl-01"]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed.courses?.length) setCourses(parsed.courses);
        if (parsed.videos?.length) setVideos(parsed.videos);
        if (parsed.interviews?.length) setInterviews(parsed.interviews);
        if (parsed.cartCourseIds) setCartCourseIds(parsed.cartCourseIds);
        if (parsed.enrolledCourseIds) setEnrolledCourseIds(parsed.enrolledCourseIds);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        courses,
        videos: videos.map((v) => ({
          ...v,
          // Don't persist ephemeral blob: URLs across full browser reloads
          videoUrl: v.videoUrl?.startsWith("blob:") ? undefined : v.videoUrl,
        })),
        interviews,
        cartCourseIds,
        enrolledCourseIds,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [courses, videos, interviews, cartCourseIds, enrolledCourseIds, hydrated]);

  const addToCart = useCallback(
    (courseId: string) => {
      if (enrolledCourseIds.includes(courseId)) return;
      setCartCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
      setCartOpen(true);
    },
    [enrolledCourseIds]
  );

  const removeFromCart = useCallback((courseId: string) => {
    setCartCourseIds((prev) => prev.filter((id) => id !== courseId));
  }, []);

  const checkoutCart = useCallback(() => {
    setEnrolledCourseIds((prev) => Array.from(new Set([...prev, ...cartCourseIds])));
    setCourses((prev) =>
      prev.map((c) =>
        cartCourseIds.includes(c.id) ? { ...c, enrolledCount: c.enrolledCount + 1 } : c
      )
    );
    setCartCourseIds([]);
  }, [cartCourseIds]);

  const enrollDirectly = useCallback((courseId: string) => {
    setEnrolledCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
    setCartCourseIds((prev) => prev.filter((id) => id !== courseId));
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, enrolledCount: c.enrolledCount + 1 } : c))
    );
  }, []);

  const addCourse = useCallback(
    (input: Omit<Course, "id" | "slug" | "score" | "enrolledCount" | "updatedAt">) => {
      const id = `crs-${Date.now().toString(36)}`;
      const slug = input.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const newCourse: Course = {
        ...input,
        id,
        slug: slug || id,
        score: 4.9,
        enrolledCount: 1,
        updatedAt: "Dec 2026",
      };
      setCourses((prev) => [newCourse, ...prev]);
      return newCourse;
    },
    []
  );

  const deleteCourse = useCallback((courseId: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    setVideos((prev) => prev.filter((v) => v.courseId !== courseId));
  }, []);

  const addVideo = useCallback((input: Omit<VideoLesson, "id" | "uploadedAt">) => {
    const newVideo: VideoLesson = {
      ...input,
      id: `vid-${Date.now().toString(36)}`,
      uploadedAt: new Date().toISOString().slice(0, 10),
    };
    setVideos((prev) => [newVideo, ...prev]);
    return newVideo;
  }, []);

  const deleteVideo = useCallback((videoId: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== videoId));
  }, []);

  const addInterview = useCallback(
    (input: Omit<StudentInterview, "id" | "status" | "verdict" | "scores">) => {
      const code = Math.floor(410 + Math.random() * 500);
      const newInterview: StudentInterview = {
        ...input,
        id: `INT-2026-${code}`,
        status: "Scheduled",
        verdict: "Pending",
        scores: {
          technicalDepth: 0,
          rtlAndCircuitClarity: 0,
          problemSolving: 0,
          communication: 0,
        },
      };
      setInterviews((prev) => [newInterview, ...prev]);
      return newInterview;
    },
    []
  );

  const updateInterviewEvaluation = useCallback(
    (
      interviewId: string,
      updates: {
        status?: InterviewStatus;
        verdict?: InterviewVerdict;
        scores?: StudentInterview["scores"];
        notes?: string;
        questionsAsked?: string[];
      }
    ) => {
      setInterviews((prev) =>
        prev.map((item) =>
          item.id === interviewId
            ? {
                ...item,
                ...updates,
                scores: updates.scores ? { ...item.scores, ...updates.scores } : item.scores,
              }
            : item
        )
      );
    },
    []
  );

  return (
    <PlatformContext.Provider
      value={{
        courses,
        videos,
        interviews,
        cartCourseIds,
        enrolledCourseIds,
        isCartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        checkoutCart,
        enrollDirectly,
        addCourse,
        deleteCourse,
        addVideo,
        deleteVideo,
        addInterview,
        updateInterviewEvaluation,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error("usePlatform must be used within PlatformProvider");
  return ctx;
}
