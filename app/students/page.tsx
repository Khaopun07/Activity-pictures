import prisma from "@/lib/prisma";
import { Student, StudentActivity } from "@prisma/client";
import Link from "next/link";

type StudentWithActivities = Student & {
  activities: StudentActivity[];
};

export default async function StudentsPage() {
  const students: StudentWithActivities[] = await prisma.student.findMany({
    include: { activities: true },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-orange-50 to-blue-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse"></div>
      </div>

      <div className="relative z-10 p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Link 
              href="/"
              className="inline-flex items-center px-4 py-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              กลับหน้าหลัก
            </Link>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-orange-100">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-orange-500 to-blue-700 bg-clip-text text-transparent mb-2">
              รายชื่อนิสิต
            </h1>
            <p className="text-gray-600">จำนวนนิสิตทั้งหมด {students.length} คน</p>
          </div>
        </div>

        {/* Students List */}
        <div className="max-w-4xl mx-auto">
          {students.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center shadow-xl border border-orange-100">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">ยังไม่มีข้อมูลนิสิต</h3>
              <p className="text-gray-500">เพิ่มข้อมูลนิสิตเพื่อเริ่มต้นการใช้งาน</p>
            </div>
          ) : (
            <div className="space-y-4">
              {students.map((student, index) => (
                <div key={student.id} className="group">
                  <Link href={`/students/${student.id}/activities`}>
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl border border-orange-100 hover:border-orange-200 transition-all duration-300 transform hover:scale-[1.02]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          {/* Student Avatar */}
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                            index % 2 === 0 
                              ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                              : 'bg-gradient-to-r from-orange-500 to-orange-600'
                          }`}>
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                          
                          {/* Student Info */}
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                              {student.name}
                            </h3>
                            <p className="text-gray-500 text-sm">รหัสนิสิต: {student.id}</p>
                          </div>
                        </div>
                        
                        {/* Activity Count & Arrow */}
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                              student.activities.length > 0
                                ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-800'
                                : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-600'
                            }`}>
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              {student.activities.length} กิจกรรม
                            </div>
                          </div>
                          
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-100 to-orange-100 flex items-center justify-center group-hover:from-blue-200 group-hover:to-orange-200 transition-all">
                            <svg className="w-5 h-5 text-gray-600 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Student Button */}
        <div className="fixed bottom-8 right-8">
          <button className="w-14 h-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group">
            <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}