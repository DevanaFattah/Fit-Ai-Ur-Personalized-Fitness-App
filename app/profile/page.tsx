export default function ProfilePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
      <h1 className="text-3xl font-black uppercase tracking-tighter italic">User Profile</h1>
      <p className="text-zinc-400 mt-4 max-w-sm font-medium">
        Manage your body stats, goals, and AI context here.
      </p>
      <div className="mt-12 h-32 w-32 rounded-full border-4 border-[#A3E635]/20 p-1 relative">
        <div className="h-full w-full rounded-full bg-zinc-800 flex items-center justify-center text-4xl shadow-2xl glass">👤</div>
        <div className="absolute bottom-1 right-1 w-8 h-8 bg-[#A3E635] rounded-full flex items-center justify-center text-black font-bold text-xs border-4 border-[#050505]">✓</div>
      </div>
    </div>
  )
}
