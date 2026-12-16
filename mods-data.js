/* =========================================================
   คลังข้อมูลม็อดของ GOLFNVKHRAP
   วิธีเพิ่มม็อดใหม่: คัดลอกบล็อก { ... }, ไปวางต่อท้ายในรายการด้านล่าง
   ========================================================= */
const MODS_DATA = [
  {
    id: "sdv-thai-pack",
    title: "Stardew Valley Thai Translation Pack (1.6+)",
    category: "thai-pack",
    categoryLabel: "แพ็กแปลภาษาไทย",
    badgeText: "THAI PACK",
    badgeColor: "blue",
    version: "v1.6.15",
    updatedAt: "15 ธ.ค. 2026",
    fileSize: "4.2 MB",
    featured: true, // true = แสดงเป็นตัวอย่างม็อดในหน้าหลักด้วย
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
    shortDesc: "แพ็กแปลภาษาไทยสำหรับเกม Stardew Valley เวอร์ชัน 1.6+ ปรับสำนวนให้อ่านง่าย เป็นธรรมชาติ และรองรับฟอนต์ภาษาไทยคมชัด",
    fullDesc: "แพ็กแปลภาษาไทยฉบับปรับปรุงใหม่ รองรับเนื้อหาทั้งหมดของ Stardew Valley 1.6+ รวมถึงบทสนทนาตัวละคร จดหมาย เควสต์ และคำอธิบายไอเทมต่างๆ ออกแบบมาให้ใช้ร่วมกับ SMAPI และ Content Patcher ได้อย่างเสถียร",
    requirements: "SMAPI 4.0.0 ขึ้นไป, Content Patcher",
    downloadUrl: "https://github.com/golfnvkhrap" // ใส่ลิงก์ดาวน์โหลดจริงของคุณ
  },
  {
    id: "chat-console-mod",
    title: "ChatConsole — พิมพ์คำสั่งในช่องแชทเกม",
    category: "custom-mod",
    categoryLabel: "ม็อดพัฒนาเอง (C#)",
    badgeText: "SMAPI MOD",
    badgeColor: "purple",
    version: "v1.2.0",
    updatedAt: "12 ธ.ค. 2026",
    fileSize: "185 KB",
    featured: true,
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    shortDesc: "รันคำสั่ง SMAPI Console ผ่านกล่องแชทในเกมได้โดยตรงด้วยคำนำหน้า ! หรือ / พร้อมระบบแจ้งเตือนสถานะในแชท",
    fullDesc: "ม็อดเสริมสำหรับผู้เล่นและนักพัฒนาม็อด ช่วยให้คุณพิมพ์คำสั่งจัดการเกมผ่านช่องแชทในเกมได้ทันทีโดยไม่ต้องสลับหน้าต่างไปพิมพ์ในหน้าต่างสีดำของ SMAPI รองรับการตั้งค่าผ่าน Generic Mod Config Menu (GMCM)",
    requirements: "SMAPI 4.4.0 ขึ้นไป (Stardew Valley 1.6+)",
    downloadUrl: "https://github.com/golfnvkhrap"
  },
  {
    id: "expansion-thai-bundle",
    title: "รวมไฟล์แปลไทยม็อดเสริมยอดนิยม (Content Packs)",
    category: "thai-pack",
    categoryLabel: "แพ็กแปลภาษาไทย",
    badgeText: "EXPANSION",
    badgeColor: "red",
    version: "v2.1.0",
    updatedAt: "08 ธ.ค. 2026",
    fileSize: "12.8 MB",
    featured: true,
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    shortDesc: "ชุดแปลภาษาไทยสำหรับม็อดขยายเนื้อเรื่อง NPC และระบบแต่งบ้านยอดนิยม พร้อมตัวติดตั้งแยกหมวดหมู่ชัดเจน",
    fullDesc: "รวบรวมไฟล์แปลไทยสำหรับม็อดเสริมชื่อดัง เช่น ระบบแต่งบ้าน Happy Home Designer และม็อดเพิ่มบทสนทนาตัวละคร สามารถเลือกเปิด-ปิดการแปลเฉพาะม็อดที่คุณติดตั้งไว้ได้",
    requirements: "SMAPI 4.0.0+, Content Patcher",
    downloadUrl: "https://github.com/golfnvkhrap"
  }
];