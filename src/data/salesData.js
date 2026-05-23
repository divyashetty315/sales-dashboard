export const periodData = {
  daily: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    revenue: [42000, 55000, 48000, 61000, 73000, 88000, 65000],
    target:  [50000, 50000, 55000, 55000, 65000, 75000, 70000],
    orders: 1240,
    conv: 3.8,
    delta: { rev: 12, ord: 8, aov: 4, conv: -0.5 }
  },
  weekly: {
    labels: ['W1','W2','W3','W4','W5','W6','W7','W8'],
    revenue: [210000,245000,198000,310000,275000,330000,295000,360000],
    target:  [220000,240000,220000,280000,270000,300000,300000,340000],
    orders: 5840,
    conv: 4.1,
    delta: { rev: 18, ord: 14, aov: 3, conv: 0.6 }
  },
  monthly: {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    revenue: [820000,760000,910000,980000,1050000,1130000,1090000,1200000,1150000,1280000,1420000,1560000],
    target:  [850000,800000,900000,950000,1000000,1100000,1100000,1150000,1200000,1250000,1400000,1500000],
    orders: 28400,
    conv: 4.5,
    delta: { rev: 24, ord: 19, aov: 5, conv: 1.2 }
  }
};

export const regionData = {
  all: {
    north: [65,72,58,80,91,75,85,95,88,102,118,130],
    south: [48,55,62,70,78,85,79,88,82,92,105,115],
    east:  [35,42,38,50,55,62,58,68,65,72,85,95],
    west:  [28,35,32,44,48,55,50,60,57,64,78,88]
  },
  north: {
    north: [65,72,58,80,91,75,85,95,88,102,118,130],
    south: Array(12).fill(0), east: Array(12).fill(0), west: Array(12).fill(0)
  },
  south: {
    north: Array(12).fill(0),
    south: [48,55,62,70,78,85,79,88,82,92,105,115],
    east: Array(12).fill(0), west: Array(12).fill(0)
  },
  east: {
    north: Array(12).fill(0), south: Array(12).fill(0),
    east: [35,42,38,50,55,62,58,68,65,72,85,95],
    west: Array(12).fill(0)
  },
  west: {
    north: Array(12).fill(0), south: Array(12).fill(0), east: Array(12).fill(0),
    west: [28,35,32,44,48,55,50,60,57,64,78,88]
  }
};

export const products = [
  { name: 'Wireless Earbuds',     revenue: 182000 },
  { name: 'Smart Watch',          revenue: 156000 },
  { name: 'Laptop Stand',         revenue: 134000 },
  { name: 'Mechanical Keyboard',  revenue: 118000 },
  { name: 'USB-C Hub',            revenue: 97000  },
  { name: 'LED Desk Lamp',        revenue: 84000  },
  { name: 'Webcam HD',            revenue: 71000  },
];

export const categories = {
  labels: ['Electronics', 'Accessories', 'Peripherals', 'Lighting'],
  data:   [38, 27, 22, 13],
  colors: ['#378ADD', '#1D9E75', '#EF9F27', '#D85A30']
};
