# Akarawit Prungkiat · Mechanical Design Portfolio

เว็บ Portfolio สร้างด้วย React + Vite และ deploy ขึ้น **GitHub Pages** อัตโนมัติทุกครั้งที่ push

## โครงสร้างไฟล์

```
├── public/img/            รูปงานทั้งหมด (.webp)
├── src/
│   ├── data.js            ข้อมูลทั้งเว็บ: ชื่อ, โปรเจกต์, วิดีโอ, ช่องทางติดต่อ  ← แก้ที่นี่
│   ├── styles.css         สีและหน้าตา (สีส้มหลักอยู่ที่ --or)
│   ├── App.jsx
│   └── components/        Nav, Hero, Work, Gallery, Animation, Contact
├── .github/workflows/deploy.yml   ตั้งค่า deploy อัตโนมัติ
└── index.html
```

## รันในเครื่อง

ต้องมี [Node.js](https://nodejs.org) เวอร์ชัน 18 ขึ้นไป

```bash
npm install
npm run dev
```

แล้วเปิด http://localhost:5173

## เอาขึ้น GitHub Pages

1. สร้าง repository ใหม่บน GitHub เช่น `portfolio` (ตั้งเป็น Public)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น branch `main`
   ```bash
   git init
   git add .
   git commit -m "First commit"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```
   หรือลากไฟล์ขึ้นผ่านหน้าเว็บ GitHub (Add file → Upload files) ก็ได้
   (ต้องมีโฟลเดอร์ `.github` ไปด้วย ซึ่งเป็นโฟลเดอร์ซ่อน ถ้าใช้หน้าเว็บให้เปิด "แสดงไฟล์ซ่อน" ก่อนลาก)
3. ไปที่ **Settings → Pages → Build and deployment → Source** เลือก **GitHub Actions**
4. รอ 1–2 นาที ดูสถานะได้ที่แท็บ **Actions**
5. เว็บจะอยู่ที่ `https://<username>.github.io/portfolio/`

> อยากได้ลิงก์สั้นเป็น `https://<username>.github.io` ให้ตั้งชื่อ repository เป็น `<username>.github.io`

## เพิ่มโปรเจกต์ใหม่

1. ใส่รูปใน `public/img/` เช่น `new_machine.webp` (หรือ .png/.jpg ก็ได้ แต่ต้องแก้ฟังก์ชัน `img` ใน `data.js`)
2. เพิ่มบรรทัดใน `projects` ของ `src/data.js`
   ```js
   { title: 'New machine', tool: 'SolidWorks', cat: 'auto', images: ['new_machine'] },
   ```
   `cat` ใช้ได้: `handling`, `auto`, `jig`, `product`, `layout`
3. commit แล้ว push เว็บจะอัปเดตเอง
