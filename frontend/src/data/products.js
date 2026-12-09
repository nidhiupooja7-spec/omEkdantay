import controlPanelImg from '../assets/images/control-panel.jpg'
import feederPillarImg from '../assets/images/feeder-pillar.jpeg'
import panelsImg from '../assets/images/hero-panels.jpg'
import highMastImg from '../assets/images/high-mast.jpg'
import stadiumImg from '../assets/images/stadium-lights.jpg'
import streetLightImg from '../assets/images/street-light-pole.jpg'
import substationImg from '../assets/images/transformer.jpg'

export const PRODUCT_CATEGORIES = ['All', 'Control Panels', 'Distribution', 'Lighting', 'Substations']

export const PRODUCTS = [
  {
    title: 'Synchronizing Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'Synchronizes two or more DG sets so they behave as a single power source. Load can be transferred between units for service without interrupting critical supply.',
    features: ['Manual or automatic operation', 'Load sharing between DG sets', 'Service without production loss'],
  },
  {
    title: 'LT Control / MCC Panel',
    category: 'Control Panels',
    image: panelsImg,
    description:
      'LT panels receive power from a generator or transformer and distribute it to devices and distribution boards. MCC panels protect motors and submersible pumps from overloads and short circuits.',
    features: ['Rugged industrial construction', 'Low power consumption', 'Low maintenance'],
  },
  {
    title: 'HT Control / PCC Panel',
    category: 'Control Panels',
    image: substationImg,
    description:
      'Power control centres with feeder breakers, supply breakers, monitoring and control devices. They control power supply to various units as per their load requirement.',
    features: ['Main switchboard application', 'Feeder and supply breakers', 'Monitoring and control devices'],
  },
  {
    title: 'Control Desk Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'Fully compartmentalized or non-compartmentalized control desks with indicators and meters for industrial machinery, test kits and boiler control applications.',
    features: ['Indicators and meters', 'Compartmentalized design', 'Custom shapes on request'],
  },
  {
    title: 'Distribution Panel',
    category: 'Distribution',
    image: feederPillarImg,
    description:
      'Distribution panels with or without door interlocks, built with modern fabrication technology and enough space for clean cable termination.',
    features: ['Door interlock options', 'Cable termination space', 'Indoor and outdoor use'],
  },
  {
    title: 'APFC Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'Automatic Power Factor Control panels switch capacitors in and out as the load varies. They help reduce electricity bills and protect equipment from voltage fluctuations.',
    features: ['Automatic capacitor switching', 'Suitable for variable loads', 'Reduces power cost'],
  },
  {
    title: 'VFD Control Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'Variable Frequency Drive panels control the speed of electric motors and feed pumps. Widely used in drilling, pumping, tube mills, paper mills, extruders and rolling mills.',
    features: ['Variable speed control', 'Motor and pump applications', 'Tested on speed parameters'],
  },
  {
    title: 'Lighting Control Panel',
    category: 'Distribution',
    image: feederPillarImg,
    description:
      'Distribution and lighting control panels for plants, designed around the specific lighting requirements of the client and site.',
    features: ['Plant lighting distribution', 'Custom circuit layout', 'Reliable switching'],
  },
  {
    title: 'Feeder Pillar Panel',
    category: 'Distribution',
    image: feederPillarImg,
    description:
      'Weather-proof feeder pillars used to terminate and distribute control circuits in industries, townships and housing societies.',
    features: ['Weather-proof enclosure', 'Outdoor installation', 'Multiple cut-out options'],
  },
  {
    title: 'Boiler Feeder Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'Boiler control panels built with quality-approved raw materials and components, tested on performance parameters before dispatch.',
    features: ['Quality-approved components', 'Factory tested', 'Boiler control applications'],
  },
  {
    title: 'AMF & DG Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'AMF, DG changeover and auto load switching panels for reliable backup power. Options include DG manual changeover, dual MSEB AMF and battery charger sets.',
    features: ['Auto mains failure', 'DG changeover', 'Battery charger options'],
  },
  {
    title: 'Street Light Pole',
    category: 'Lighting',
    image: streetLightImg,
    description:
      'Octagonal, tubular and decorative street light poles supplied and assembled for roads, townships and industrial campuses.',
    features: ['Octagonal and tubular designs', 'Decorative options', 'Supply and assembly'],
  },
  {
    title: 'High Mast Pole',
    category: 'Lighting',
    image: highMastImg,
    description:
      'Octagonal high mast poles for large open areas, highways, toll plazas and stadium lighting, with installation and commissioning support.',
    features: ['Octagonal high masts', 'Highway and toll plaza use', 'Installation support'],
  },
  {
    title: 'LED & Stadium Lighting',
    category: 'Lighting',
    image: stadiumImg,
    description:
      'Energy efficient LED street lights and stadium flood lighting for roads, sports grounds and public spaces.',
    features: ['Energy efficient LED', 'Stadium flood lights', 'Solar lighting options'],
  },
  {
    title: 'Unitised Substation & Transformer',
    category: 'Substations',
    image: substationImg,
    description:
      'Unitised and compact substations, OLTC transformers, RMUs and HT metering kiosks for reliable power distribution.',
    features: ['Unitised and compact designs', 'OLTC transformers', 'HT metering kiosks'],
  },
]

export const PRODUCT_STRENGTH = [
  'AMF Panel',
  'Auto Load Switching Panel',
  'Battery Charger Set',
  'Conveyor Automation Panel',
  'DG Manual Change Over Panel',
  'DG Panel',
  'Training Panel',
  'L.T. Switch Board',
  'Metering Panel',
  'Power Control Center',
  'Power Distribution Panel',
  'Power Station DB',
  'Switching Station Test Rig',
  'Control Station',
  'Capacitor Panel',
  'Feeder Pillar',
]
