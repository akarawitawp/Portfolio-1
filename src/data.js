// ===== แก้ข้อมูลเว็บได้ที่ไฟล์นี้ไฟล์เดียว =====
// เพิ่มโปรเจกต์ใหม่: ใส่รูปไว้ใน public/img/ แล้วเพิ่มบรรทัดใน projects

export const profile = {
  name: 'Akarawit Prungkiat',
  short: 'Akarawit P.',
  role: 'Mechanical Design Engineer',
  intro:
    'I design factory machines from concept to shop drawing: conveyors and lifters for material handling, automation stations for PCB and electronics assembly, jigs and test fixtures, plus plant layouts for warehouses and boiler piping.',
  tools: ['SolidWorks', 'AutoCAD 2D / 3D', 'ZW3D', 'Animation'],
  heroImage: 'p08_0',
  heroCaption: 'Integrated pallet handling system · SolidWorks',
}

export const contact = {
  email: 'kooglell7410@gmail.com',
  line: 'Akarawitaw',
  phone: '083-454-2925',
  phoneIntl: '+66834542925',
  blurb: 'Open to mechanical design and process engineering roles. Reach me by any channel below.',
}

export const categories = {
  all: 'All',
  handling: 'Conveyors & handling',
  auto: 'Automation machines',
  jig: 'Jigs & test fixtures',
  product: 'Product design',
  layout: 'Plant layout',
}

// { title, tool, cat, images: [ชื่อไฟล์ใน public/img ไม่ต้องใส่ .webp], note? }
export const projects = [
  { title: 'Chain conveyor for pallet transfer', tool: 'SolidWorks', cat: 'handling', images: ['p02_0', 'p02_1'] },
  { title: 'X-lift and cam lifter', tool: 'SolidWorks', cat: 'handling', images: ['p03_0', 'p03_1', 'p03_2'], note: 'Power screw and cam mechanisms' },
  { title: 'RTV for pallet transfer', tool: 'SolidWorks', cat: 'handling', images: ['p04_0', 'p04_1'], note: 'Roller drive and chain drive pallet' },
  { title: 'Belt conveyor for miniload', tool: 'SolidWorks', cat: 'handling', images: ['p05_0', 'p05_1'] },
  { title: 'Roller conveyor', tool: 'SolidWorks', cat: 'handling', images: ['p06_0', 'p06_1'] },
  { title: 'Automatic warehouse layout', tool: 'AutoCAD 2D', cat: 'layout', images: ['p07_0', 'p07_1'] },
  { title: 'Integrated pallet handling system', tool: 'SolidWorks', cat: 'handling', images: ['p08_0'], note: 'All machines combined' },
  { title: 'Free roller conveyor for gauge check', tool: 'SolidWorks', cat: 'handling', images: ['p09_0'] },
  { title: 'Pipeline layout for boiler installation', tool: 'AutoCAD 3D / 2D', cat: 'layout', images: ['p10_0', 'p10_1', 'p10_2'] },
  { title: 'Foldable bed for home health care', tool: 'ZW3D', cat: 'product', images: ['p11_0', 'p11_1'] },
  { title: 'Bus seat design concept', tool: 'ZW3D', cat: 'product', images: ['p12_4', 'p12_0', 'p12_1', 'p12_2', 'p12_3'] },
  { title: 'Rack for carrying parts', tool: 'ZW3D', cat: 'handling', images: ['p13_0'] },
  { title: 'Emergency stretcher concept', tool: 'SolidWorks', cat: 'product', images: ['p14_0', 'p14_1', 'p14_2', 'p14_3'] },
  { title: 'Pointer press needle machine', tool: 'SolidWorks', cat: 'auto', images: ['p15_0', 'p15_1', 'p15_2'] },
  { title: 'Motor insertion for speedometer PCB', tool: 'SolidWorks', cat: 'auto', images: ['p16_0', 'p16_1', 'p16_2'] },
  { title: 'Turntable and conveyor lifter', tool: 'SolidWorks', cat: 'auto', images: ['p17_1', 'p17_0', 'p17_2', 'p17_3'] },
  { title: 'ICT testing board', tool: 'SolidWorks', cat: 'jig', images: ['p18_0', 'p18_1'] },
  { title: 'Tooling part', tool: 'SolidWorks', cat: 'jig', images: ['p19_0', 'p19_1'] },
  { title: 'PCB jig pallet for manual soldering', tool: 'SolidWorks', cat: 'jig', images: ['p20_0', 'p20_1', 'p20_2', 'p20_3'] },
  { title: 'FCT test box: reverse engineering and R&D', tool: 'SolidWorks', cat: 'jig', images: ['p21_0', 'p21_1'] },
  { title: 'Cutting machine', tool: 'SolidWorks', cat: 'auto', images: ['p22_0', 'p22_1', 'p22_2', 'p22_3'] },
  { title: 'Robot base', tool: 'SolidWorks', cat: 'auto', images: ['p23_0'] },
]

export const videos = [
  { title: 'Gantry and roll storage', image: 'p24_0', url: 'https://drive.google.com/file/d/1w9cHwXvxi3hJC66ajVok_E7Gn1__ANUW/view?usp=sharing' },
  { title: 'Transfer between buildings', image: 'p24_1', url: 'https://drive.google.com/file/d/1VpowbbxdvgbrT_kr1myj3Az21ENqZNWv/view?usp=sharing' },
  { title: 'Electric bed assembly instruction', image: 'p24_2', url: 'https://drive.google.com/file/d/1h26LNbJMetHINt2IGsX_Qg2w0ilMa219/view?usp=drive_link' },
]

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}.webp`
