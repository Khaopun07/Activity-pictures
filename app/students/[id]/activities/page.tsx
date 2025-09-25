import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudentActivity, StudentActivityPhoto } from "@prisma/client";

type ActivityWithPhotos = StudentActivity & {
  photos: StudentActivityPhoto[];
};

export default async function StudentActivitiesListPage({
  params,
}: {
  params: { id: string };
}) {
  const activities: ActivityWithPhotos[] = await prisma.studentActivity.findMany(
    {
      where: { studentId: params.id },
      include: { photos: true },
      orderBy: { date: "desc" },
    }
  );

  const student = await prisma.student.findUnique({ where: { id: params.id } });

  if (!student) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-orange-50 to-blue-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-32 left-20 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
        <div className="absolute top-20 left-1/2 w-60 h-60 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
      </div>

      <div className="relative z-10 p-8 max-w-5xl mx-auto">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            href="/students"
            className="inline-flex items-center px-4 py-2 text-blue-600 hover:text-blue-800 font-medium transition-colors hover:bg-white/50 rounded-lg"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            กลับไปหน้ารายชื่อนิสิต
          </Link>
        </div>

        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-100 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-orange-500 to-blue-700 bg-clip-text text-transparent">
                กิจกรรมของ {student.name}
              </h1>
              <p className="text-gray-600 text-lg">รหัสนิสิต: {params.id}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex space-x-4">
              <div className="bg-gradient-to-r from-blue-100 to-blue-200 px-4 py-2 rounded-full">
                <span className="text-blue-800 font-semibold">กิจกรรมทั้งหมด: {activities.length}</span>
              </div>
              <div className="bg-gradient-to-r from-orange-100 to-orange-200 px-4 py-2 rounded-full">
                <span className="text-orange-800 font-semibold">รูปภาพ: {activities.reduce((sum, act) => sum + act.photos.length, 0)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Activities List */}
        {activities.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center shadow-xl border border-orange-100">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">ยังไม่มีกิจกรรม</h3>
            <p className="text-gray-500 mb-6">เริ่มต้นการบันทึกกิจกรรมของนิสิตคนนี้</p>
            <Link 
              href={`/students/${params.id}/activities/upload`}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              เพิ่มกิจกรรมแรก
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {activities.map((activity, index) => (
              <div key={activity.id} className="group">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl border border-orange-100 hover:border-orange-200 transition-all duration-300">
                  {/* Activity Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`w-3 h-3 rounded-full ${
                          index % 3 === 0 ? 'bg-blue-500' : 
                          index % 3 === 1 ? 'bg-orange-500' : 'bg-green-500'
                        }`}></div>
                        <h2 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                          {activity.title}
                        </h2>
                      </div>
                      
                      <p className="text-gray-600 text-lg mb-3 leading-relaxed">
                        {activity.detail || "ไม่มีรายละเอียด"}
                      </p>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-gray-500">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {activity.date.toLocaleDateString("th-TH", {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                        
                        <div className="flex items-center text-gray-500">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {activity.photos.length} รูปภาพ
                        </div>
                      </div>
                    </div>
                    
                    <Link 
                      href={`/students/${params.id}/activities/${activity.id}`} 
                      className="ml-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg whitespace-nowrap"
                    >
                      ดูรายละเอียด
                    </Link>
                  </div>

                  {/* Photo Gallery */}
                  {activity.photos.length > 0 && (
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4">รูปภาพกิจกรรม</h3>
                      <div className="flex flex-wrap gap-3">
                        {activity.photos.slice(0, 6).map((photo, photoIndex) => (
                          <div key={photo.id} className="group/photo">
                            <div className="relative w-24 h-24 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110">
                              <Image
                                src={photo.url}
                                alt={photo.filename}
                                fill
                                className="object-cover group-hover/photo:scale-110 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/20 transition-colors duration-300"></div>
                            </div>
                          </div>
                        ))}
                        {activity.photos.length > 6 && (
                          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-600 shadow-md hover:shadow-lg transition-all duration-300 hover:from-blue-50 hover:to-orange-50 cursor-pointer">
                            <span className="text-lg font-bold">+{activity.photos.length - 6}</span>
                            <span className="text-xs">ภาพเพิ่มเติม</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}