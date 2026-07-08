const companies = ['ABC Industries', 'XYZ Technologies', 'Sunrise Pvt Ltd', 'TechNova', 'Global Corp'];
const models = ['ZKTeco K40', 'ZKTeco MB20', 'eSSL X990', 'Realtime T52', 'Morx Pro'];
const locations = ['Main Gate', 'Reception', 'Factory', 'Warehouse', 'Floor 2'];
const statuses = ['Online', 'Offline', 'Maintenance', 'Error'];

export const generateDummyDevices = (count) => {
  return Array.from({ length: count }).map((_, idx) => {
    const id = idx + 1;
    const company = companies[Math.floor(Math.random() * companies.length)];
    const model = models[Math.floor(Math.random() * models.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    // Bias towards Online
    const statusRand = Math.random();
    const status = statusRand > 0.3 ? 'Online' : statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      id: id.toString(),
      deviceName: `${location} Device ${id}`,
      company,
      model,
      ipAddress: `192.168.1.${100 + id}`,
      port: 4370,
      serialNumber: `SN-${10000 + id * 7}`,
      location,
      status,
      lastSync: new Date(Date.now() - Math.random() * 86400000).toLocaleString(),
      description: 'Standard biometric device for attendance tracking.',
      firmwareVersion: 'v1.0.4',
      platform: 'ZMM220',
      createdDate: new Date(Date.now() - Math.random() * 31536000000).toLocaleDateString(),
    };
  });
};

export const dummyDevices = generateDummyDevices(25);
