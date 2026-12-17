const courses = [
  {
    "image": "courses/0.webp",
    "date": "September 30, 2026",
    "link": "https://futureskill.co/course/detail/6031",
    "title": "เปลี่ยน AI ให้เป็นพนักงานขาย",
    "description": "เปิดประตู LINE ออกแบบบทสนทนาขายครบ loop เสนอราคา ต่อรองมีเพดาน ปิดการขายและรับนัดหมาย",
    "topic": "AI & automation"
  },
  {
    "image": "courses/1.webp",
    "date": "September 30, 2026",
    "link": "https://futureskill.co/course/detail/6032",
    "title": "ยกระดับ AI สู่ระบบขายอัตโนมัติ",
    "description": "สร้างการ์ดสินค้า ใบเสนอราคา รับชำระเงินผ่าน QR ตั้งระบบรายงานและยามเฝ้าระบบอัตโนมัติ",
    "topic": "AI & automation"
  },
  {
    "image": "courses/2.webp",
    "date": "September 11, 2026",
    "link": "https://futureskill.co/course/detail/6030",
    "title": "สร้าง AI Sales Agent ให้ทำงาน 24/7",
    "description": "เช่า VPS ตั้ง Worker บน Cloud ผูกบูตคลิกร้านและเชื่อม GitHub ให้บอทอัปเดตข้อมูลได้เองตลอดเวลา",
    "topic": "AI & automation"
  },
  {
    "image": "courses/3.webp",
    "date": "August 31, 2026",
    "link": "https://futureskill.co/course/detail/6027",
    "title": "เริ่มต้นสร้าง AI Sales Agent",
    "description": "เข้าใจหลักคิด Builder × Worker ติดตั้งเครื่องมือ สมัคร 4 บริการ และสั่ง AI ส่งข้อความแรกเข้า LINE ด้วยตัวเอง",
    "topic": "AI & automation"
  },
  {
    "image": "courses/4.webp",
    "date": "August 14, 2026",
    "link": "https://futureskill.co/course/detail/5813",
    "title": "ติดตั้ง Claude Code CLI และสร้าง AI Agent ตัวแรกที่ทำงานจบเองได้โดยไม่ต้องเขียนโค้ด",
    "description": "สร้าง Data Agent ตัวแรกที่ค้นข้อมูลและสรุป Insight เองได้ภายใน 90 นาที ด้วย Claude Code CLI ไม่ต้องเขียน Python",
    "topic": "AI & automation"
  },
  {
    "image": "courses/5.webp",
    "date": "August 14, 2026",
    "link": "https://futureskill.co/course/detail/5814",
    "title": "สร้าง Specialist Agents ครบ Pipeline โดยไม่ต้องพึ่ง IT",
    "description": "ขยายเป็นทีม Agent 3 ตัว Cleaner, Researcher, Reporter เชื่อม Slack, Notion, Sheets ผ่าน MCP อย่างปลอดภัย",
    "topic": "AI & automation"
  },
  {
    "image": "courses/6.webp",
    "date": "August 14, 2026",
    "link": "https://futureskill.co/course/detail/5815",
    "title": "สร้างแผนก Data อัตโนมัติที่ทำงานเองได้ 24 ชั่วโมง พร้อม Deploy จริงและโชว์ ROI ต่อผู้บริหาร",
    "description": "วาง Manager Agent คุมทีม Deploy เข้าระบบจริงพร้อม Cron, Monitoring และเทคนิคนำเสนอ ROI ต่อผู้บริหาร",
    "topic": "AI & automation"
  },
  {
    "image": "courses/7.webp",
    "date": "June 30, 2026",
    "link": "https://futureskill.co/course/detail/5614",
    "title": "ยกระดับธุรกิจบริการด้วยการวิเคราะห์ข้อมูลลูกค้า",
    "description": "เรียนรู้ Service-Profit Chain และความเชื่อมโยง CX กับ Revenue ผ่าน D-I-A-R Framework จำแนกประเภทข้อมูลลูกค้า ออกแบบ Customer Journey Map ระบุ Pain Point และวางระบบ Voice of Customer (VoC) พร้อมเทคนิคเลือกเก็บข้อมูลสำคัญเพื่อลด Data Overload",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/8.webp",
    "date": "June 30, 2026",
    "link": "https://futureskill.co/course/detail/5615",
    "title": "วัดผล วิเคราะห์ และค้นหา Root Cause จากข้อมูลจริง",
    "description": "เลือกและออกแบบ Metric NPS/CSAT/CES ให้เหมาะกับ Touchpoint ออกแบบ Survey ลด Bias วิเคราะห์ข้อมูลเชิงพรรณนาดู Trend และ Segment วิเคราะห์ Complaint/Review ด้วย Text Analytics ทำ Driver Analysis และ Root Cause Analysis ด้วย 5 Whys และ Fishbone",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/9.webp",
    "date": "June 30, 2026",
    "link": "https://futureskill.co/course/detail/5616",
    "title": "เปลี่ยน Insight เป็น Action และสร้าง Customer-Centric Organization",
    "description": "ออกแบบ Dashboard เชื่อม CX Metrics กับ KPI ด้วย Data Studio (Looker) ฝึก Data Storytelling สื่อสารผู้บริหาร จัดลำดับความสำคัญด้วย Impact vs Effort ออกแบบ Service Experiment คำนวณ ROI และเขียน Service Improvement Plan ฉบับสมบูรณ์",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/10.webp",
    "date": "April 30, 2026",
    "link": "https://futureskill.co/course/detail/5045",
    "title": "หัวหน้ายุคใหม่ สร้างแอปเองได้ด้วย Claude Code",
    "description": "เรียนรู้การใช้ AI สร้างเว็บแอปจริงโดยไม่ต้องเขียนโค้ด ตั้งแต่ตั้งคำถาม ออกแบบ และ Deploy ระบบ Team Request Hub สำหรับจัดการคำขอทีม พร้อมระบบแจ้งเตือน ลดภาระ IT และแก้ปัญหาที่ทีมเจอได้ทันที",
    "topic": "AI & automation"
  },
  {
    "image": "courses/11.webp",
    "date": "April 30, 2026",
    "link": "https://futureskill.co/course/detail/5046",
    "title": "สร้าง Internal Tools ลดต้นทุนทีมด้วย Claude Code",
    "description": "ออกแบบระบบจาก Pain Point ทีม และสร้าง Task Management พร้อม Dashboard ใช้งานจริง ปรับ Workflow ให้ทรงพลัง และ Deploy ให้ทัน พร้อมแนวทางเลือกใช้/จัดการ Software Subscription ให้เหมาะกับทีมที่กำลังขยายตัว",
    "topic": "AI & automation"
  },
  {
    "image": "courses/12.webp",
    "date": "April 30, 2026",
    "link": "https://futureskill.co/course/detail/5047",
    "title": "เพิ่ม Productivity ระดับองค์กร ใช้ AI เป็นสมองส่วนขยายของผู้นำ",
    "description": "ใช้ AI เป็นสมองส่วนขยายให้ Cowork อ่าน วิเคราะห์ และสรุป Report จากไฟล์จริง สร้าง Insight และวิเคราะห์ผู้มีส่วนได้ส่วนเสีย พร้อมต่อยอดเป็นเครื่องมือ/ปลั๊กอินสำหรับงานองค์กร เพื่อยกระดับการทำงานแบบ AI‑Powered Leader",
    "topic": "AI & automation"
  },
  {
    "image": "courses/13.webp",
    "date": "February 26, 2026",
    "link": "https://futureskill.co/course/detail/4491",
    "title": "เริ่มต้นใช้งาน Cursor IDE และ Claude: เครื่องมือช่วยเขียนโค้ดอัจฉริยะ",
    "description": "เรียนรู้ใช้ AI ช่วยเขียนโค้ดด้วย Cursor IDE และ Claude Code เข้าใจพื้นฐาน LLM และข้อผิดพลาดที่พบบ่อย พร้อม Workshop สร้าง Weather Widget ครบทั้ง Frontend, API และ Error Handling",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/14.webp",
    "date": "February 26, 2026",
    "link": "https://futureskill.co/course/detail/4504",
    "title": "ยกระดับคุณภาพโค้ดด้วยเทคนิค Debug และ Refactor แบบมือโปรด้วย AI",
    "description": "เจาะลึก Debugging ผ่าน 3 bug patterns จากงานจริง พร้อม Workshop สร้าง Product Review System ที่มี Rating, Validation และ Authentication สำหรับ E-commerce",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/15.webp",
    "date": "February 26, 2026",
    "link": "https://futureskill.co/course/detail/4505",
    "title": "AI-First Development: จาก Code ถึง Cloud",
    "description": "สร้าง REST API พร้อม Database, Docker และ Deploy ขึ้น Cloud เชื่อมต่อระบบด้วย MCP พร้อมออกแบบ AI Workflow และ best practices สำหรับทีมในองค์กร",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/16.webp",
    "date": "November 30, 2025",
    "link": "https://futureskill.co/course/detail/4195",
    "title": "สร้างระบบ Login และ Workflow อัตโนมัติ ด้วย Lovable + Supabase",
    "description": "สร้างระบบ Login จัดการสิทธิ์ผู้ใช้ พัฒนา AI Chatbot บน Line และใช้ n8n สร้าง Workflow Automation แบบ Enterprise",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/17.webp",
    "date": "November 30, 2025",
    "link": "https://futureskill.co/course/detail/4194",
    "title": "ยกระดับเว็บแอปด้วย Database และ Real-Time Sync ด้วย Lovable + Supabase",
    "description": "เชื่อมต่อ Database เพื่อ Sync ข้อมูล Real-time สร้างระบบสต็อก QR Scanner และเชื่อม Google Sheets เก็บ Lead อัตโนมัติ",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/18.webp",
    "date": "November 30, 2025",
    "link": "https://futureskill.co/course/detail/4193",
    "title": "AI Web Builder สำหรับมือใหม่: ทำเว็บแอปได้ทันที ไม่ต้องเขียนโค้ดด้วย Lovable AI",
    "description": "สร้าง Landing Page และ Web App ด้วย AI ภายใน 1 ชั่วโมง ไม่ต้องเขียนโค้ด พร้อม Deploy ขึ้นใช้งานจริงและผูก Domain ได้ทันที",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/19.webp",
    "date": "November 28, 2025",
    "link": "https://futureskill.co/course/detail/4189",
    "title": "n8n Affiliate Automation: สร้างระบบขายสินค้า Affiliate อัตโนมัติ",
    "description": "สร้างระบบขาย Affiliate อัตโนมัติด้วย n8n ดึงข้อมูลสินค้า ใช้ AI สร้างคอนเทนต์และโพสต์ลง Social Media พร้อมลิงก์ 24/7",
    "topic": "AI & automation"
  },
  {
    "image": "courses/20.webp",
    "date": "September 30, 2025",
    "link": "https://futureskill.co/course/detail/3866",
    "title": "พื้นฐานการสร้างเกมด้วย AI ฉบับเข้าใจง่าย",
    "description": "สอนการออกแบบเกมตั้งแต่พื้นฐาน Game Design, MDA Framework, Player Types ไปจนถึงการใช้ AI tools (ChatGPT, DALL-E, Scenario) สร้างไอเดีย เนื้อหา และต้นแบบเกมด้วย Roblox Studio โดยไม่ต้องเขียนโค้ด",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/21.webp",
    "date": "August 29, 2025",
    "link": "https://futureskill.co/course/detail/2502",
    "title": "Real-World AI Video: ปฏิบัติการสร้างงานจริง",
    "description": "ฝึกปฏิบัติ 5 โปรเจกต์จริง ได้แก่ วิดีโอโฆษณา, รายการข่าว, คลิปไวรัล, วิดีโอให้ความรู้ และละครสั้น ครอบคลุมทุกขั้นตอนจากคอนเซ็ปต์ถึงการผลิตเสร็จสมบูรณ์",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/22.webp",
    "date": "August 29, 2025",
    "link": "https://futureskill.co/course/detail/2501",
    "title": "สร้างวิดีโอด้วย AI: จากข้อความสู่ผลงานวิดีโอ",
    "description": "ครอบคลุม AI Tools Landscape, Text/Image-to-Video ด้วย VEO3, การสร้างเสียงและดนตรีด้วย ElevenLabs/Suno AI และการตัดต่อขั้นสูงด้วย CapCut/Canva AI",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/23.webp",
    "date": "August 29, 2025",
    "link": "https://futureskill.co/course/detail/2500",
    "title": "Storytelling Master : เทคนิคเล่าเรื่องกับการสร้างวิดีโอด้วย AI",
    "description": "สอนหลัก Storytelling, StoryBrand Framework, การเขียน Prompt สำหรับ AI Video, การวาง Storyboard และการใช้ AI Video Tools (Veo3, Runway, Kling) สร้างวิดีโอ",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/24.webp",
    "date": "August 27, 2025",
    "link": "https://futureskill.co/course/detail/2397",
    "title": "สร้าง Workflow Automation และเชื่อมต่อระบบด้วย n8n",
    "description": "ลงมือสร้าง Workflow จริงบน n8n ตั้งแต่การจัดการข้อมูลขั้นสูง การใช้ Code Node การเชื่อมต่อ API และ Webhook การทำงานกับ Database และ Cloud Storage จนถึงการพัฒนา ETL Pipeline แบบครบวงจร พร้อมเทคนิค Troubleshooting ที่จำเป็น",
    "topic": "AI & automation"
  },
  {
    "image": "courses/25.webp",
    "date": "August 22, 2025",
    "link": "https://futureskill.co/course/detail/2396",
    "title": "พื้นฐานการมองงานแบบ Workflow Thinking",
    "description": "เรียนรู้แนวคิด Workflow Thinking และเหตุผลที่ต้องใช้ Automation ทำความเข้าใจองค์ประกอบ TIPO Framework (Trigger, Input, Process, Output) และรู้จักเครื่องมือ n8n เพื่อเตรียมความพร้อมในการสร้างระบบอัตโนมัติที่ช่วยประหยัดเวลาและเพิ่มประสิทธิภาพการทำงาน",
    "topic": "AI & automation"
  },
  {
    "image": "courses/26.webp",
    "date": "August 10, 2025",
    "link": "https://futureskill.co/course/detail/2354",
    "title": "สร้างกองทัพคอนเทนต์โพสต์ลงโซเชียลด้วย Automation",
    "description": "เรียนรู้การสร้างระบบผลิตคอนเทนต์อัตโนมัติด้วย Make.com แพลตฟอร์ม no-code ที่เชื่อมต่อ AI และ social platforms ได้ ตั้งแต่การสร้าง scenario เชื่อม ChatGPT กับ RenderForm เพื่อสร้างกราฟิก จนถึงการโพสต์ไปยัง Facebook และ Instagram พร้อมกันอัตโนมัติ",
    "topic": "AI & automation"
  },
  {
    "image": "courses/27.webp",
    "date": "August 06, 2025",
    "link": "https://futureskill.co/course/detail/2347",
    "title": "สร้างทีม AI Marketing ของคุณ: จาก 0 สู่ระบบ Multi-Agent Automation",
    "description": "เรียนรู้การสร้างระบบ Marketing Automation ด้วย AI Multi-Agent ผ่าน n8n และ nocodb สร้าง Agent หลายตัวทำงานร่วมกัน ตั้งแต่ Research Agent, Marketing Officer Agent, Creative Agent, Content Writer Agent ไปจนถึง Review Agent เพื่อทำงาน Marketing แบบอัตโนมัติ",
    "topic": "AI & automation"
  },
  {
    "image": "courses/28.webp",
    "date": "August 06, 2025",
    "link": "https://futureskill.co/course/detail/2346",
    "title": "สร้าง Chatbot Auto ตอบลูกค้าใน 1 ชั่วโมง ด้วย n8n",
    "description": "สอนสร้าง Chatbot ตอบลูกค้าอัตโนมัติผ่าน LINE Official Account โดยใช้เครื่องมือฟรี n8n เชื่อมต่อ Webhook ตั้งค่าคำถาม-คำตอบ เก็บข้อมูลใน Google Sheets และใช้ AI ช่วยตอบคำถามซับซ้อน พร้อมระบบแจ้งเตือนทีมงาน",
    "topic": "AI & automation"
  },
  {
    "image": "courses/29.webp",
    "date": "June 30, 2025",
    "link": "https://futureskill.co/course/detail/2159",
    "title": "AI Agent เพื่อธุรกิจ: การพัฒนาระบบ Multi Agent ด้วยเครื่องมือ Low-Code",
    "description": "พัฒนาระบบ Multi-Agent ด้วยเครื่องมือ Low-Code เรียนรู้ Agentic Workflow การทำงานร่วมกันของ Agent หลายตัว แนวโน้มเทคโนโลยีและอาชีพใหม่ Workshop สร้าง Agent จริงด้วย Make.com หรือ n8n",
    "topic": "AI & automation"
  },
  {
    "image": "courses/30.webp",
    "date": "June 30, 2025",
    "link": "https://futureskill.co/course/detail/2157",
    "title": "เริ่มต้นสร้างผู้ช่วยอัจฉริยะ: พัฒนา AI Agent ตั้งแต่พื้นฐานสู่การใช้งานจริง",
    "description": "แนะนำความแตกต่างระหว่าง AI Assistant, Automation และ AI Agent พร้อมกรณีศึกษาธุรกิจ เรียนรู้เครื่องมือสร้าง Agent และหลักการเขียน Prompt Workshop ทดลองสร้าง Agent ผ่าน ChatGPT",
    "topic": "AI & automation"
  },
  {
    "image": "courses/31.webp",
    "date": "June 30, 2025",
    "link": "https://futureskill.co/course/detail/2158",
    "title": "เจาะลึกองค์ประกอบ AI Agent: การออกแบบและการสร้าง AI Agent",
    "description": "เจาะลึกองค์ประกอบภายใน AI Agent ทั้ง Goal Setting, Tool Use, Memory, Planner Workshop สร้าง Custom AI Agent ตามโจทย์เฉพาะด้าน (การตลาด/วิเคราะห์ข้อมูล)",
    "topic": "AI & automation"
  },
  {
    "image": "courses/32.webp",
    "date": "June 30, 2025",
    "link": "https://futureskill.co/course/detail/2165",
    "title": "ก้าวสู่อาชีพ Data Analyst: คู่มือเตรียมพร้อมฉบับสมบูรณ์",
    "description": "สอนทักษะพื้นฐานที่จำเป็น (Hard Skills และ Soft Skills) การสร้าง Resume/Portfolio การหางาน การเตรียมสอบเทคนิค เทคนิคการสัมภาษณ์ การเจรจาเงินเดือน และแผนพัฒนาอาชีพระยะยาว เพื่อเตรียมความพร้อมครบวงจรสู่อาชีพ Data Analyst",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/33.webp",
    "date": "June 30, 2025",
    "link": "https://futureskill.co/course/detail/2166",
    "title": "ก้าวสู่อาชีพ  Data Analyst: บทสัมภาษณ์จริงจากบุคคลที่อยู่ในแวดวง",
    "description": "นำเสนอมุมมองและประสบการณ์จริงจาก 4 ผู้เชี่ยวชาญในสายงาน Data Analyst ครอบคลุมประสบการณ์ในหลากหลายอุตสาหกรรม ความท้าทาย ทักษะที่จำเป็น และแนวโน้มอนาคตของวงการ เพื่อสร้างแรงบันดาลใจและมุมมองที่หลากหลาย",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/34.webp",
    "date": "June 06, 2025",
    "link": "https://futureskill.co/course/detail/1842",
    "title": "ก้าวสู่อาชีพ Project Manager: บทสัมภาษณ์จริงจากบุคคลที่อยู่ในแวดวง",
    "description": "แบ่งปันประสบการณ์จริงจาก 4 Project Manager ในระดับต่างๆ ครอบคลุมการบริหารโครงการที่ซับซ้อน ความแตกต่างระหว่างภาครัฐและเอกชน การนำ Agile มาใช้ ผลกระทบของ AI และความท้าทายของ Junior PM เพื่อให้มุมมองที่หลากหลาย",
    "topic": "Business & projects"
  },
  {
    "image": "courses/35.webp",
    "date": "June 06, 2025",
    "link": "https://futureskill.co/course/detail/1841",
    "title": "ก้าวสู่อาชีพ Project Manager: คู่มือเตรียมพร้อมฉบับสมบูรณ์",
    "description": "อธิบายทักษะและคุณสมบัติที่จำเป็น (การสื่อสาร ภาวะผู้นำ การแก้ปัญหา) ใบรับรองวิชาชีพ (PMP, Agile, Scrum) การสร้างประสบการณ์ เทคนิคการสัมภาษณ์งาน และแผนพัฒนาอาชีพระยะยาว เพื่อเตรียมความพร้อมครบถ้วนสู่ตำแหน่ง Project Manager",
    "topic": "Business & projects"
  },
  {
    "image": "courses/36.webp",
    "date": "May 30, 2025",
    "link": "https://futureskill.co/course/detail/1828",
    "title": "ครบเครื่องเรื่องการวิเคราะห์ข้อมูลด้วย AI: Visualization, Storytelling และ Predictive Models",
    "description": "เรียนรู้ Data Visualization และ Storytelling ที่มีประสิทธิภาพ เจาะลึก Machine Learning เพื่อทำนายข้อมูลด้วย Regression (ทำนายค่าต่อเนื่อง) และ Classification (จำแนกกลุ่ม) พร้อมวิธีวัดประสิทธิภาพโมเดล ปฏิบัติจริงสร้างโมเดลทำนายราคาบ้านและตรวจจับธุรกรรมผิดปกติ",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/37.webp",
    "date": "May 30, 2025",
    "link": "https://futureskill.co/course/detail/1827",
    "title": "เจาะลึกกระบวนการวิเคราะห์ข้อมูลร่วมกับ AI สำหรับการทำงานในยุค AI",
    "description": "เจาะลึก Data Analysis Framework ตั้งแต่การเก็บรวบรวมข้อมูล การเตรียมและทำความสะอาด การวิเคราะห์เชิงสำรวจ (EDA) จนถึงการแสดงผลด้วยภาพ ปฏิบัติจริงสร้างโมเดล RFM เพื่อแบ่งกลุ่มลูกค้าและวางกลยุทธ์การตลาดที่เหมาะสม โดยใช้ Gen AI ช่วยในทุกขั้นตอน",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/38.webp",
    "date": "May 30, 2025",
    "link": "https://futureskill.co/course/detail/1826",
    "title": "ก้าวแรกสู่นักวิเคราะห์ข้อมูลยุค AI: เรียนรู้ฉบับเข้าใจง่าย",
    "description": "เรียนรู้พื้นฐาน Gen AI และการเขียน Prompt สำหรับวิเคราะห์ข้อมูล ทำความเข้าใจประเภทข้อมูล สถิติเบื้องต้น และ Framework การวิเคราะห์ข้อมูลแบบครบวงจร พร้อมปฏิบัติจริงผ่าน Workshop วิเคราะห์ข้อมูลทิปพนักงาน เน้นจริยธรรมและความรับผิดชอบในการใช้ AI",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/39.webp",
    "date": "April 30, 2025",
    "link": "https://futureskill.co/course/detail/1598",
    "title": "Deploy แอปพลิเคชัน และ Database ด้วย Jenkins และ Docker",
    "description": "เรียนรู้การเขียน Jenkins Pipeline ด้วย Groovy Script จัดการ PostgreSQL บน Docker ทำ Backup/Restore ฐานข้อมูล สร้าง Docker Image สำหรับ Web Application Push ไปยัง Docker Hub และ Deploy แบบอัตโนมัติผ่าน CI/CD Pipeline",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/40.webp",
    "date": "April 30, 2025",
    "link": "https://futureskill.co/course/detail/1600",
    "title": "สร้าง CI/CD Pipeline ด้วย Jenkins ในรูปแบบการใช้งานจริง",
    "description": "ปฏิบัติการสร้างระบบ CI/CD แบบครบวงจร ใช้ Jenkins Master-Slave จัดการ Credentials และ Approval Flow ติดตั้ง Plugins ที่จำเป็น สร้าง Automated Pipeline ด้วย Terraform และ Ansible พร้อม Deploy HAProxy, Web App และ Database บน AWS อย่างมืออาชีพ",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/41.webp",
    "date": "April 30, 2025",
    "link": "https://futureskill.co/course/detail/1599",
    "title": "Jenkins กับ AWS, Terraform และ Ansible ในงาน DevOps",
    "description": "ต่อยอด Jenkins ด้วย Infrastructure as Code ใช้ Terraform สร้างโครงสร้างบน AWS จัดการ tfstate ด้วย S3 ใช้ Ansible ทำ Configuration Management และ Deployment สร้าง Pipeline ที่ผสานการทำงานของทั้ง Terraform และ Ansible เข้าด้วยกัน",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/42.webp",
    "date": "April 30, 2025",
    "link": "https://futureskill.co/course/detail/1597",
    "title": "ก้าวแรกสู่การใช้งาน Jenkins อย่างมืออาชีพ",
    "description": "แนะนำ CI/CD และ Jenkins ตั้งแต่การติดตั้งบน AWS ด้วย Docker สร้าง Pipeline แรก เชื่อมต่อกับ Git Repository ใช้ Webhook Trigger และลงมือปฏิบัติผ่าน Mini Workshop เพื่อสร้างพื้นฐาน DevOps ที่แข็งแกร่ง",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/43.webp",
    "date": "April 23, 2025",
    "link": "https://futureskill.co/course/detail/1720",
    "title": "AI MODEL CRAFT: สร้างโมเดลและภาพโฆษณาระดับมืออาชีพด้วย AI",
    "description": "สร้างโมเดลและภาพโฆษณาระดับมืออาชีพด้วย AI โดยไม่ต้องจ้างช่างภาพหรือนางแบบ เรียนรู้การใช้ TensorArt สร้างโมเดลเสมือนจริง เขียน Prompt ด้วย ChatGPT แก้ไขข้อผิดพลาดในภาพ และสร้าง Mockup สินค้าด้วยเทคนิคการวาดภาพร่างเป็นต้นแบบให้ AI",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/44.webp",
    "date": "April 11, 2025",
    "link": "https://futureskill.co/course/detail/1714",
    "title": "สร้างคอนเทนต์ด้วย AI: จากภาพนิ่งสู่วิดีโอเคลื่อนไหว",
    "description": "สอนการใช้ ChatGPT สร้างภาพ Art Toy คาแรคเตอร์ผ่านเทคนิคการเขียน prompt ที่มีประสิทธิภาพ และใช้ Pixverse แปลงภาพนิ่งเป็นวิดีโอเคลื่อนไหว โดยไม่ต้องมีทักษะด้านกราฟิกหรือการตัดต่อ เหมาะสำหรับผู้ต้องการสร้างคอนเทนต์ส่วนตัวหรือการตลาด",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/45.webp",
    "date": "April 05, 2025",
    "link": "https://futureskill.co/course/detail/1625",
    "title": "เพิ่มยอดขายให้ธุรกิจด้วย Line Official Account 2025",
    "description": "เจาะลึกฟีเจอร์ LINE OA ครบถ้วน ตั้งแต่ Broadcast, Rich Menu, Card Message, QR Code Marketing, Step Message สร้าง Customer Journey ทำโฆษณาผ่าน LINE Ads และใช้ My Customer CRM บริหารจัดการลูกค้าเพื่อเพิ่มยอดขายอย่างมีประสิทธิภาพ",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/46.webp",
    "date": "February 28, 2025",
    "link": "https://futureskill.co/course/detail/1577",
    "title": "เจาะลึก Facebook Ads 2025: กลยุทธ์ AI และวิดีโอคอนเทนต์",
    "description": "ครอบคลุมกลยุทธ์ Facebook Ads ปี 2025 ใช้ระบบ Advantage Plus AI สร้างวิดีโอสั้นที่มี Hook ดึงดูด ทำ Custom และ Lookalike Audience ยิง Conversion-Focused Ads และใช้ User Generated Content กับ Influencer Marketing เพื่อเพิ่มประสิทธิภาพโฆษณา",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/47.webp",
    "date": "February 28, 2025",
    "link": "https://futureskill.co/course/detail/1569",
    "title": "แนวคิด Agile ประยุกต์ใช้กับการทำงาน",
    "description": "นำเสนอประสบการณ์จริงผ่านกรณีศึกษา 5 เรื่อง ได้แก่ การทำงานทีมระดับโลก การจัดการหลายโปรเจกต์พร้อมกัน Agile ในโรงงาน การประสานงานหลายทีม และการใช้ AI กับ Agile เพื่อสร้างแรงบันดาลใจในการประยุกต์ใช้",
    "topic": "Business & projects"
  },
  {
    "image": "courses/48.webp",
    "date": "February 28, 2025",
    "link": "https://futureskill.co/course/detail/1568",
    "title": "การจัดการโปรเจกต์แบบ Agile ด้วย Scrum",
    "description": "เจาะลึกการใช้ Scrum Framework ครอบคลุมการวางแผน Sprint, Daily Stand-Up, Sprint Review, การจัดการ Product Backlog, Retrospective, บทบาทในทีม Scrum, Release Planning และการใช้ Kanban Board เสริมการทำงาน",
    "topic": "Business & projects"
  },
  {
    "image": "courses/49.webp",
    "date": "February 28, 2025",
    "link": "https://futureskill.co/course/detail/1567",
    "title": "ปูพื้นฐานการจัดการโปรเจกต์แบบ Agile",
    "description": "แนะนำแนวคิด Agile ตั้งแต่เหตุผลที่ได้รับความนิยม หลักการพื้นฐานจาก Agile Manifesto การประยุกต์ใช้ในบริบทต่างๆ และการเริ่มต้นจัดการโปรเจกต์แบบ Agile เพื่อสร้างความเข้าใจพื้นฐานและแรงบันดาลใจให้ผู้เรียน",
    "topic": "Business & projects"
  },
  {
    "image": "courses/50.webp",
    "date": "January 25, 2025",
    "link": "https://page.futureskill.co/Business-Success-Suitcube",
    "title": "ถอดสูทลับธุรกิจ ปั้นจุดเด่น สร้างจุดต่าง สไตล์ SUITCUBE",
    "description": "เรียนรู้การสร้างธุรกิจแฟชั่น Premium Mass ตั้งแต่การหาแรงบันดาลใจ วางแผนด้วย Business Model Canvas บริหารทุนและตั้งราคา สร้างทีมที่มี Ownership ด้วย PDCA และ SOP ขยายสาขาอย่างชาญฉลาด จนสร้างประสบการณ์ลูกค้าสุดประทับใจที่ทำให้ธุรกิจเติบโตอย่างยั่งยืน",
    "topic": "Business & projects"
  },
  {
    "image": "courses/51.webp",
    "date": "November 29, 2024",
    "link": "https://futureskill.co/course/detail/1389",
    "title": "รู้จักบริการและสถาปัตยกรรมหลัก ของ Microsoft Azure",
    "description": "เจาะลึกสถาปัตยกรรมและบริการหลักของ Azure ทั้ง Regions, Availability Zones, Compute Services (VMs, Containers) และ Networking มี Workshop สร้าง VM และติดตั้ง Nginx",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/52.webp",
    "date": "November 29, 2024",
    "link": "https://futureskill.co/course/detail/1388",
    "title": "ปูพื้นฐาน Microsoft Azure สำหรับผู้เริ่มต้น",
    "description": "แนะนำพื้นฐาน Cloud Computing และ Azure เริ่มจากนิยาม ประโยชน์ รูปแบบบริการ (IaaS, PaaS, SaaS) พร้อมแผนเตรียมสอบ AZ-900 ภายใน 7 วัน มี Workshop ทดลองใช้งาน Azure Portal และ CLI",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/53.webp",
    "date": "November 29, 2024",
    "link": "https://futureskill.co/course/detail/1390",
    "title": "ออกแบบโซลูชันบน Azure Cloud ให้ตอบโจทย์ ด้วย Storage และ Security",
    "description": "ออกแบบโซลูชันด้าน Storage และ Security ครอบคลุม Azure Storage, Blob, Files, Identity Management, RBAC และ Zero Trust พร้อม Workshop สร้าง Storage Blob",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/54.webp",
    "date": "November 29, 2024",
    "link": "https://futureskill.co/course/detail/1391",
    "title": "จัดการต้นทุนและกำกับดูแล Azure",
    "description": "จัดการต้นทุนและกำกับดูแล Azure เรียนรู้ Cost Management, Azure Policy, Resource Locks, Monitoring Tools และเครื่องมือคำนวณค่าใช้จ่าย มี Workshop ใช้ Pricing Calculator",
    "topic": "Software & cloud"
  },
  {
    "image": "courses/55.webp",
    "date": "October 30, 2024",
    "link": "https://futureskill.co/course/detail/1284",
    "title": "ถอดบทเรียนความสำเร็จ SME บน TikTok Ads สู่ธุรกิจคุณ",
    "description": "เรียนรู้การใช้เครื่องมือ Kalodata วิเคราะห์กลยุทธ์การตลาด ศึกษากรณีตัวอย่างธุรกิจ SME ที่ประสบความสำเร็จบน TikTok Ads ทั้งในหมวดอาหารและสกินแคร์ เพื่อนำไปประยุกต์ใช้กับธุรกิจของตนเองได้อย่างเหมาะสม",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/56.webp",
    "date": "October 30, 2024",
    "link": "https://futureskill.co/course/detail/1283",
    "title": "รู้ลึกกฎ TikTok Shop เพิ่มคะแนน x3 ไม่โดนแบน",
    "description": "ทำความเข้าใจกฎระเบียบและข้อห้ามใน TikTok Shop กลไกการให้คะแนนร้านค้า TikTok Shop SEO เพื่อให้ลูกค้าค้นหาสินค้าเจอง่ายขึ้น การปริ้นใบปะหน้าและเงื่อนไขการจัดส่ง เพื่อเพิ่มยอดขายและหลีกเลี่ยงการถูกลงโทษ",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/57.webp",
    "date": "October 30, 2024",
    "link": "https://futureskill.co/course/detail/1282",
    "title": "วัดผล ปรับแต่ง ขยายงบ TikTok Ads สู่ความสำเร็จ",
    "description": "เรียนรู้การวัดผลและวิเคราะห์ข้อมูลจาก Analytics เทคนิคการขยายงบและปรับปรุงแคมเปญ การทำ Retargeting และ Remarketing การตั้งค่า Automated Rules และ Bid Management เพื่อควบคุมงบประมาณ พร้อมเข้าใจกฎโฆษณาและนโยบาย TikTok อย่างถูกต้อง",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/58.webp",
    "date": "October 30, 2024",
    "link": "https://futureskill.co/course/detail/1281",
    "title": "สร้างคอนเทนต์ปัง ยอดขายพุ่ง เพิ่มฐานแฟนคลับ TikTok",
    "description": "เจาะลึกการสร้างคอนเทนต์ที่ดึงดูดและสร้างยอดขาย เทคนิคการทำคลิปวิดีโอให้ปัง กลยุทธ์การเพิ่มผู้ติดตาม การสร้าง Sales Page ที่มีประสิทธิภาพ และการติดตั้ง TikTok Pixel เพื่อเก็บข้อมูลและติดตามพฤติกรรมลูกค้าอย่างแม่นยำ",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/59.webp",
    "date": "October 30, 2024",
    "link": "https://futureskill.co/course/detail/1280",
    "title": "เปิดโลก TikTok Ads สู่ความสำเร็จ SME แบบครบวงจร",
    "description": "เรียนรู้พื้นฐาน TikTok Ads ตั้งแต่ความสำคัญในการทำการตลาด การสมัครและตั้งค่าบัญชี การเปลี่ยน Personal เป็น Pro Account การสร้างแคมเปญโฆษณา และกลยุทธ์การวาง Ad Group กับ Ad Details เพื่อเริ่มต้นยิงโฆษณาได้อย่างมีประสิทธิภาพ",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/60.webp",
    "date": "August 29, 2024",
    "link": "https://futureskill.co/course/detail/1187",
    "title": "กรณีศึกษาจริงกับการวิเคราะห์ทางสถิติเพื่อหาสาเหตุและช่วยตัดสินใจทางธุรกิจ",
    "description": "ใช้สถิติขั้นสูงเพื่อแก้ปัญหาธุรกิจจริง ด้วย Hypothesis Testing, ANOVA, Regression, QC Tools, Association Rule, Naive Bayes และ Optimization เพื่อหาสาเหตุของปัญหา วิเคราะห์ปัจจัยสำคัญ และตัดสินใจเชิงกลยุทธ์ได้แม่นยำยิ่งขึ้น",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/61.webp",
    "date": "August 29, 2024",
    "link": "https://futureskill.co/course/detail/1186",
    "title": "กรณีศึกษาจริงกับการนำสถิติมาวิเคราะห์หา Insight ของธุรกิจ",
    "description": "ปฏิบัติจริงผ่าน Data Analytics Framework ตั้งแต่การเก็บข้อมูล Cleansing การเลือกโมเดล ไปจนถึงการสรุปผล ด้วยเครื่องมืออย่าง ABC Analysis, RFM, K-means Clustering, Histogram และ Time Series เพื่อหา Insight และเพิ่มยอดขายให้ธุรกิจ",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/62.webp",
    "date": "August 29, 2024",
    "link": "https://futureskill.co/course/detail/1185",
    "title": "พื้นฐานการคิดเชิงสถิตินำไปสู่การตัดสินใจทางธุรกิจ",
    "description": "เรียนรู้พื้นฐานสถิติที่สำคัญ ตั้งแต่การเลือก Sample จาก Population การแจกแจงข้อมูล การแสดงผลด้วยกราฟ และการสร้างโมเดลพยากรณ์แบบ Regression และ Time Series เพื่อใช้วิเคราะห์ข้อมูลและตัดสินใจทางธุรกิจได้อย่างมีประสิทธิภาพ",
    "topic": "Data & analytics"
  },
  {
    "image": "courses/63.webp",
    "date": "July 15, 2024",
    "link": "https://futureskill.co/course/detail/1106",
    "title": "เพิ่มพลัง Data-Driven Marketing ให้การขายก้าวกระโดดด้วย Generative AI",
    "description": "ประยุกต์ใช้ขั้นสูง ครอบคลุม Data-Driven Content, Hyper-Personalization, Predictive Analysis, การตัดสินใจเชิงกลยุทธ์, การทดสอบ Conversion และการบูรณาการข้อมูลด้วย AI",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/64.webp",
    "date": "July 15, 2024",
    "link": "https://futureskill.co/course/detail/1105",
    "title": "ตีโจทย์การตลาดเพื่อเสริมจุดแข็ง เพิ่มยอดขายอย่างตรงเป้าด้วย Generative AI",
    "description": "เจาะลึกการใช้ Generative AI วิเคราะห์ Target Audience, สร้างแคมเปญ, Market Research, สร้างคอนเทนต์ และวัดผลปรับปรุงแคมเปญด้วย ChatGPT Plus, Perplexity และ Claude",
    "topic": "Marketing & media"
  },
  {
    "image": "courses/65.webp",
    "date": "July 15, 2024",
    "link": "https://futureskill.co/course/detail/1104",
    "title": "วิเคราะห์ข้อมูลแม่นยำ จับได้ทุกจุดการขายด้วยพื้นฐาน AI Prompt Engineering",
    "description": "สอนพื้นฐานการใช้ AI วิเคราะห์ข้อมูลการตลาด ครอบคลุมการสร้าง Prompt, การเตรียมข้อมูล, การวิเคราะห์, การสร้าง flow และรายงานด้วย ChatGPT พร้อมข้อควรระวังในการใช้งาน",
    "topic": "Marketing & media"
  }
];
