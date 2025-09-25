import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ล้างข้อมูลเก่า (ถ้าต้องการ)
  await prisma.studentActivityPhoto.deleteMany({});
  await prisma.studentActivity.deleteMany({});
  await prisma.student.deleteMany({});

  // สร้างนักเรียนตัวอย่าง
  const student1 = await prisma.student.create({
    data: {
      id: "S001",
      name: "Natthawut Woonkhong",
      activities: {
        create: [
          {
            title: "กิจกรรมแนะแนว",
            detail: "เข้าร่วมกิจกรรมแนะแนวโรงเรียน",
            date: new Date("2025-09-25T10:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo1.jpg", url: "https://example.com/photo1.jpg" },
                { filename: "photo2.jpg", url: "https://example.com/photo2.jpg" },
              ],
            },
          },
          {
            title: "กิจกรรมค่ายภาษา",
            detail: "ค่ายภาษาอังกฤษสำหรับนักเรียน",
            date: new Date("2025-09-20T09:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo3.jpg", url: "https://example.com/photo3.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  // สามารถสร้าง student คนอื่นเพิ่มได้เช่นเดียวกัน
  const student2 = await prisma.student.create({
    data: {
      id: "S002",
      name: "Somchai Chaiyaporn",
      activities: {
        create: [
          {
            title: "กิจกรรมกีฬา",
            detail: "แข่งขันฟุตบอลภายในโรงเรียน",
            date: new Date("2025-09-15T14:00:00.000Z"),
            photos: {
              create: [
                { filename: "photo4.jpg", url: "https://example.com/photo4.jpg" },
              ],
            },
          },
        ],
      },
    },
  });

  console.log("✅ Seed finished!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
