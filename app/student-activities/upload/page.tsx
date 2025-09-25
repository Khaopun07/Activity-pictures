import prisma from "@/lib/prisma";
import Link from "next/link";
import UploadForm from "./upload-form";

export default async function UploadActivityPage() {
  const students = await prisma.student.findMany();
  const activities = await prisma.studentActivity.findMany({
    orderBy: {
      date: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link 
              href="/" 
              className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-all duration-200 group"
            >
              <svg 
                className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              กลับไปหน้าหลัก
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
            อัปโหลดรูปกิจกรรม
          </h1>
          <p className="text-gray-600 mt-2">เพิ่มภาพกิจกรรมของนักเรียนเพื่อเก็บเป็นข้อมูล</p>
        </div>

        {/* Upload Form Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-orange-500 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              เพิ่มกิจกรรมใหม่
            </h2>
          </div>
          <div className="p-6">
            <UploadForm students={students} activities={activities} />
          </div>
        </div>

        {/* Recent Activities */}
        {activities.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-blue-500 px-6 py-4">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                กิจกรรมล่าสุด
              </h2>
            </div>
            <div className="p-6">
              <div className="grid gap-4">
                {activities.slice(0, 5).map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-orange-50 rounded-lg border border-gray-100 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className={`w-3 h-3 rounded-full mr-4 ${
                      index === 0 ? 'bg-gradient-to-r from-blue-500 to-orange-500' : 
                      index === 1 ? 'bg-blue-400' : 
                      index === 2 ? 'bg-orange-400' : 'bg-gray-300'
                    }`}></div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.title || 'กิจกรรม'}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(activity.date).toLocaleDateString('th-TH', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}