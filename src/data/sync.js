const devices = ['Main Gate Device', 'Reception Device', 'Factory Device', 'Warehouse Device', 'Floor 2 Device'];
const companies = ['ABC Industries', 'XYZ Technologies', 'Sunrise Pvt Ltd', 'TechNova', 'Global Corp'];
const statuses = ['Success', 'Failed', 'Timeout', 'Offline', 'Not Compatible'];

const errors = [
  'Connection Timeout',
  'Connection Refused',
  'Authentication Failed',
  'Device Offline',
  'Socket Closed',
  'Not ZK Protocol Compatible',
  'Invalid Response Payload'
];

export const generateDummySyncs = (count) => {
  return Array.from({ length: count }).map((_, idx) => {
    const id = idx + 1;
    const deviceName = devices[Math.floor(Math.random() * devices.length)];
    const company = companies[Math.floor(Math.random() * companies.length)];
    
    // Bias heavily towards Success
    const statusRand = Math.random();
    let status;
    if (statusRand > 0.3) status = 'Success';
    else status = statuses[Math.floor(Math.random() * statuses.length)];

    const hasError = status !== 'Success';
    const errorMessage = hasError ? errors[Math.floor(Math.random() * errors.length)] : null;
    
    // Spread dates over the last 14 days
    const timestamp = Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000;
    const durationMs = Math.floor(200 + Math.random() * 4800); // 200ms to 5000ms
    
    return {
      id: `SYNC-${10000 + id}`,
      deviceName,
      company,
      ipAddress: `192.168.1.${Math.floor(10 + Math.random() * 240)}`,
      port: 4370,
      model: 'ZKTeco K40',
      firmware: 'Ver 6.60 Jul 14 2017',
      platform: 'ZMM210_TFT',
      startedAt: new Date(timestamp).toLocaleString(),
      finishedAt: new Date(timestamp + durationMs).toLocaleString(),
      timestamp,
      duration: `${(durationMs / 1000).toFixed(1)}s`,
      recordsPulled: status === 'Success' ? Math.floor(Math.random() * 50) : 0,
      recordsInserted: status === 'Success' ? Math.floor(Math.random() * 50) : 0,
      status,
      errorMessage,
      lastSuccessfulSync: new Date(timestamp - Math.random() * 86400000).toLocaleString()
    };
  }).sort((a, b) => b.timestamp - a.timestamp); // Sort newest first
};

export const dummySyncLogs = generateDummySyncs(250);
