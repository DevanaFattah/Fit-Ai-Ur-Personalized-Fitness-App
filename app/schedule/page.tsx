// app/schedule/page.tsx atau halaman lain
import { WorkoutCalendar } from '@/components/workout-calendar';

export default function SchedulePage() {
  // Dalam aplikasi nyata, dapatkan userId ini dari session/auth Firebase Anda.
  const currentUserId = "contoh-user-id-123";

  return (
    <main className="min-h-screen bg-050505 py-12">
      <WorkoutCalendar userId={currentUserId} />
    </main>
  );
}
