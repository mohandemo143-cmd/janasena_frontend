import Header from "../components/layout/Header"

export default function ProtectedLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      
      {/* Mobile App Container */}
      <div className="w-full max-w-[430px] min-h-screen bg-white flex flex-col">
        
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 px-3 pt-3 pb-4">
          {children}
        </main>

      </div>

    </div>
  )
}
