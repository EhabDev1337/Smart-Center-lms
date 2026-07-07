import ProfileHeader from "@/components/teacher/ProfileHeader";
import StatsSection from "@/components/teacher/StatsSection";
import AboutTeacher from "@/components/teacher/AboutTeacher";
import CoursesSection from "@/components/teacher/CoursesSection";
import ReviewsSection from "@/components/teacher/ReviewsSection";

export default function TeacherProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <ProfileHeader />
      <StatsSection />
      <AboutTeacher />
      <CoursesSection />
      <ReviewsSection />
    </main>
  );
}