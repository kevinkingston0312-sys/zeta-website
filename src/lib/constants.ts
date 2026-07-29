export const COMPANY = {
  name: 'Zeta Industrial Solutions',
  tagline: 'Engineering Tomorrow\u2019s Automation, Today',
  address: 'Trichy, Tamil Nadu, India',
  phone: '9597047737',
  phoneDisplay: '+91 95970 47737',
  mdName: 'Kevin Kingston',
  mdPhone: '9443989613',
  mdPhoneDisplay: '+91 94439 89613',
  email: 'sales@zetais.in',
  founded: '2014',
};

export type PageId = 'home' | 'services' | 'contact' | 'query';

export const SERVICES = [
  {
    id: 'plc',
    title: 'PLC & SCADA Automation',
    short: 'Programmable logic control and supervisory systems',
    description:
      'Custom PLC programming and SCADA dashboards that give you real-time visibility and control over every line, machine, and process on your floor.',
    features: [
      'Allen-Bradley, Siemens & Mitsubishi PLC programming',
      'SCADA HMI development with real-time dashboards',
      'Legacy system migration and modernization',
      'Remote monitoring and alarm management',
    ],
    icon: 'Cpu',
  },
  {
    id: 'panel',
    title: 'Control Panel Manufacturing',
    short: 'LT & HT panels built to spec',
    description:
      'Design, fabrication, and testing of low-tension and high-tension control panels built to your exact specifications and Indian standards.',
    features: [
      'LT & HT distribution panels',
      'Motor control centers (MCC)',
      'Power control centers (PCC)',
      'Auto power factor correction panels',
    ],
    icon: 'PanelTop',
  },
  {
    id: 'drives',
    title: 'Drives & Motion Control',
    short: 'VFD, servo and motion systems',
    description:
      'Variable frequency drives and servo systems that optimize motor performance, cut energy use, and extend equipment life.',
    features: [
      'VFD selection, supply and commissioning',
      'Servo drive and stepper motor integration',
      'Energy optimization tuning',
      'Predictive maintenance diagnostics',
    ],
    icon: 'Gauge',
  },
  {
    id: 'iot',
    title: 'Industrial IoT & Industry 4.0',
    short: 'Connected sensors and data analytics',
    description:
      'Turn your plant into a smart factory with connected sensors, edge gateways, and cloud analytics that surface insights before problems happen.',
    features: [
      'Wireless sensor networks and edge gateways',
      'OEE and downtime analytics dashboards',
      'Predictive maintenance models',
      'ERP and MES system integration',
    ],
    icon: 'Network',
  },
  {
    id: 'robotics',
    title: 'Robotics & Material Handling',
    short: 'Pick-and-place, palletizing, AGVs',
    description:
      'Robotic cells and automated material handling systems that increase throughput while keeping your workforce safe.',
    features: [
      'Pick-and-place robotic cells',
      'Palletizing and packaging automation',
      'Automated guided vehicles (AGV)',
      'Vision-guided inspection systems',
    ],
    icon: 'Bot',
  },
  {
    id: 'energy',
    title: 'Energy & Process Optimization',
    short: 'Energy audits and efficiency upgrades',
    description:
      'Plant-wide energy audits and process optimization that lower your operating costs and shrink your carbon footprint.',
    features: [
      'Electrical and thermal energy audits',
      'Power quality analysis and correction',
      'Process cycle-time optimization',
      'ISO 50001 energy management support',
    ],
    icon: 'Zap',
  },
] as const;
