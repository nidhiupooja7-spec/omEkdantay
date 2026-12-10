const galleryModules = import.meta.glob('../assets/gallery/*', {
  eager: true,
  import: 'default',
})

const GALLERY_IMAGES = Object.fromEntries(
  Object.entries(galleryModules).map(([filePath, url]) => [filePath.split('/').pop(), url]),
)

const RAW_GALLERY_ITEMS = [
  // Panels — AMF, ATS & Synchronizing Panels
  { file: 'sync-panel-1.jpeg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'Multi-DG Synchronization' },
  { file: 'amf-1.jpg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'Automatic Mains Failure Panel' },
  { file: 'amf-2.jpeg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'Auto Transfer Switch Panel' },
  { file: 'ats-1.jpeg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'Automatic Transfer Switch' },
  { file: 'ats-2.jpg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'ATS Main Panel' },
  { file: 'changeover-1.jpg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'DG Manual Change Over' },
  { file: 'changeover-2.jpeg', category: 'Panels', tag: 'AMF, ATS & Synchronizing Panels', title: 'Industrial Change Over' },

  // Panels — MCC, PCC & Distribution Panels
  { file: 'mcc-1.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Motor Control Centre' },
  { file: 'mcc-2.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Industrial MCC Panel' },
  { file: 'control-panel-shivram.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Control Panel at Shivram' },
  { file: 'pcc-1.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Power Control Center' },
  { file: 'pcc-2.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Centralized Power Control' },
  { file: 'dist-1.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Power Distribution Panel' },
  { file: 'dist-2.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Distribution Board Panel' },
  { file: 'dist-3.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Distribution Box Panel' },
  { file: 'metering-1.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Electric Meter Panel Board' },
  { file: 'lt-1.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'LT Switch Board' },
  { file: 'lt-2.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Main LT Panel' },
  { file: 'apfc-1.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Automatic Power Factor Control' },
  { file: 'apfc-2.jpg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Industrial APFC Panel' },
  { file: 'apfc-3.jpeg', category: 'Panels', tag: 'MCC, PCC & Distribution Panels', title: 'Compact APFC Unit' },

  // DG Sets
  { file: 'dg-1.jpg', category: 'DG Sets', tag: 'DG Set Installations', title: 'DG with AMF Panel' },
  { file: 'dg-2.jpg', category: 'DG Sets', tag: 'DG Set Installations', title: 'DG Control Panel' },
  { file: 'dg-set-commissioning.jpg', category: 'DG Sets', tag: 'DG Set Installations', title: 'DG Set Commissioning' },
  { file: 'greaves-d4-1.jpg', category: 'DG Sets', tag: 'DG Set Installations', title: 'Greaves D4 Series' },
  { file: 'greaves-d2-1.jpg', category: 'DG Sets', tag: 'DG Set Installations', title: 'Greaves D2 Series' },

  // Street Lighting
  { file: 'street-pole-1.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: '4-6 Meter Street Light Pole' },
  { file: 'street-pole-2.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'MS Street Light Pole' },
  { file: 'street-pole-3.jpeg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Tubular Street Light' },
  { file: 'deco-pole-1.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Decorative Street Light Pole' },
  { file: 'deco-pole-2.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Garden Pole Light' },
  { file: 'deco-pole-3.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Casting Decorative Poles' },
  { file: 'solar-1.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Solar LED Street Light' },
  { file: 'solar-2.jpeg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Solar Light Unit' },
  { file: 'solar-3.jpeg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Solar Street Light Pole' },
  { file: 'khamgaon-nhai-road-street-light.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Khamgaon NHAI Road Street Light' },
  { file: 'street-light-pole.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Street Light Pole Installation' },
  { file: 'dangling-bridge.jpeg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Dangling Bridge, Chinchwad Gaon' },
  { file: 'facade-1.jpeg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Architectural Facade Lighting' },
  { file: 'facade-2.jpeg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'Building Facade Illumination' },
  { file: 'facade-3.jpg', category: 'Street Lighting', tag: 'Street & Solar Lighting', title: 'RGB Facade Lighting' },

  // High Mast
  { file: 'hm-1.jpg', category: 'High Mast', tag: 'High Mast Installations', title: '25 MTR High Mast' },
  { file: 'hm-2.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'Highway High Mast' },
  { file: 'hm-3.jpg', category: 'High Mast', tag: 'High Mast Installations', title: '30 MTR High Mast' },
  { file: 'hm-4.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'Industrial High Mast' },
  { file: 'mini-hm-1.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'PCMC Mini High Mast' },
  { file: 'mini-hm-2.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'LED Mini High Mast' },
  { file: 'stadium-1.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'Stadium Lighting' },
  { file: 'stadium-2.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'Stadium Mast Pole' },
  { file: 'stadium-3.jpeg', category: 'High Mast', tag: 'High Mast Installations', title: 'Stadium Mast Installation' },
  { file: 'nh-khamgaon-high-mast.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'NH Khamgaon High Mast' },
  { file: 'pcmc-mini-high-mast.jpg', category: 'High Mast', tag: 'High Mast Installations', title: 'PCMC Mini High Mast Installation' },

  // HT / LT Work
  { file: 'ht-1.jpeg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'HT Overhead Structure' },
  { file: 'ht-2.jpeg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'HT Line Work' },
  { file: 'ht-3.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'HT Structure Installation' },
  { file: 'substation-1.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: '33kV Substation' },
  { file: 'substation-2.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'Sub Station Infrastructure' },
  { file: 'transformer-1.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'Distribution Transformer' },
  { file: 'transformer-2.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'Power Transformer' },
  { file: 'transformer-3.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'Industrial Transformer' },
  { file: 'toll-1.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'Toll Plaza Electrification' },
  { file: 'toll-2.jpeg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'High Mast at Toll Plaza' },
  { file: 'turnkey-ht-lt.jpg', category: 'HT / LT Work', tag: 'HT/LT Substation & Toll Plaza Work', title: 'Turnkey HT / LT Project' },
]

export const GALLERY_CATEGORIES = [
  'All',
  'Panels',
  'DG Sets',
  'Street Lighting',
  'High Mast',
  'HT / LT Work',
]

export const GALLERY_ITEMS = RAW_GALLERY_ITEMS.map((item) => ({
  ...item,
  image: GALLERY_IMAGES[item.file] || '',
})).filter((item) => Boolean(item.image))
