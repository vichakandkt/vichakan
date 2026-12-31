/*
 * ===== ไฟล์ตั้งค่าเว็บไซต์ กลุ่มบริหารวิชาการ โรงเรียนดอกคำใต้วิทยาคม =====
 * SHEET_ID : รหัส Google Sheets ที่ใช้เก็บข่าว เอกสาร บุคลากร ปฏิทิน ลิงก์ด่วน และการตั้งค่า
 *            (คัดลอกจาก URL: https://docs.google.com/spreadsheets/d/<<SHEET_ID>>/edit)
 *            หากเว้นว่าง เว็บจะแสดงข้อมูลจากไฟล์ sample-data.js
 */
window.SITE_CONFIG = {
  SHEET_ID: "1kt4DfxfcF7CQ5OzzO8SVF8QMj7WOp8_i",
  SHOW_DEMO_BANNER: false,

  // ชื่อแผ่นงาน (แท็บ) ใน Google Sheets
  SHEETS: {
    news: "ข่าว",
    documents: "เอกสาร",
    staff: "บุคลากร",
    calendar: "ปฏิทิน",
    links: "ลิงก์ด่วน",
    settings: "ตั้งค่า"
  },

  // ลิงก์รูปบุคลากรจาก Google Photos -> ไฟล์รูปในเว็บ (ช่วยให้แสดงผลได้แม้กรอกลิงก์ Google Photos ในชีต)
  PHOTO_MAP: {
    "https://photos.app.goo.gl/tRU1nBhdg2LNyYPA7": "assets/staff/director.jpg",
    "https://photos.app.goo.gl/FiwhQDDM5hmy7qST7": "assets/staff/deputy.jpg",
    "https://photos.app.goo.gl/7fpbEkPmwQ5Ebamy9": "assets/staff/head.jpg",
    "https://photos.app.goo.gl/SNUMLspS7JzH3rNq5": "assets/staff/measurement.jpg",
    "https://photos.app.goo.gl/5zwfRWjHFP8PFbH3A": "assets/staff/registration.jpg",
    "https://photos.app.goo.gl/3H3g8WQ3gGAUS4C28": "assets/staff/supervision.jpg",
    "https://photos.app.goo.gl/JdDpXpMGJn7HsiBc6": "assets/staff/admission.jpg"
  },

  // งานในกลุ่มบริหารวิชาการ (slug ใช้ใน URL, name ต้องตรงกับคอลัมน์ "งาน" ใน Google Sheets)
  WORKS: [
    {
      slug: "curriculum",
      name: "งานหลักสูตร",
      icon: "book",
      color: "#6b21a8",
      summary: "พัฒนาและบริหารหลักสูตรสถานศึกษา จัดตารางเรียน ตารางสอน และส่งเสริมการจัดการเรียนรู้",
      duties: [
        "จัดทำและพัฒนาหลักสูตรสถานศึกษา",
        "จัดตารางเรียน ตารางสอน และครูผู้สอน",
        "กำกับการจัดทำแผนการจัดการเรียนรู้",
        "ส่งเสริมการวิจัยในชั้นเรียนและนวัตกรรมการสอน"
      ]
    },
    {
      slug: "measurement",
      name: "งานวัดผลประเมินผล",
      icon: "chart",
      color: "#c2410c",
      summary: "ดำเนินการวัดและประเมินผลการเรียนรู้ จัดสอบกลางภาค ปลายภาค และการสอบระดับชาติ",
      duties: [
        "จัดทำระเบียบการวัดและประเมินผลของสถานศึกษา",
        "จัดสอบกลางภาค ปลายภาค และสอบแก้ตัว (ร, มส, 0)",
        "ประสานการทดสอบระดับชาติ O-NET",
        "รายงานผลสัมฤทธิ์ทางการเรียน"
      ]
    },
    {
      slug: "registration",
      name: "งานทะเบียน",
      icon: "id",
      color: "#0f766e",
      summary: "จัดทำและเก็บรักษาเอกสารหลักฐานการศึกษา ออกใบ ปพ. และให้บริการคำร้องต่าง ๆ",
      duties: [
        "จัดทำและเก็บรักษาทะเบียนนักเรียน",
        "ออกเอกสาร ปพ.1 ปพ.2 ปพ.3 ปพ.7",
        "รับคำร้องย้ายเข้า-ย้ายออก ลาออก",
        "จัดทำสถิติข้อมูลนักเรียน"
      ]
    },
    {
      slug: "supervision",
      name: "งานนิเทศการศึกษา",
      icon: "eye",
      color: "#1d4ed8",
      summary: "นิเทศ กำกับ ติดตาม และส่งเสริมการจัดการเรียนการสอนให้มีคุณภาพ",
      duties: [
        "วางแผนและดำเนินการนิเทศภายใน",
        "สังเกตการสอนและสะท้อนผล (PLC)",
        "ส่งเสริมการพัฒนาครูและบุคลากร",
        "สรุปและรายงานผลการนิเทศ"
      ]
    },
    {
      slug: "admission",
      name: "งานรับนักเรียน",
      icon: "user-plus",
      color: "#be185d",
      summary: "ประชาสัมพันธ์และดำเนินการรับสมัครนักเรียน ม.1 และ ม.4 ตามนโยบายของ สพฐ.",
      duties: [
        "วางแผนและประชาสัมพันธ์การรับนักเรียน",
        "รับสมัคร สอบคัดเลือก และประกาศผล",
        "รายงานตัวและมอบตัวนักเรียน",
        "สรุปผลการรับนักเรียนประจำปี"
      ]
    }
  ]
};
