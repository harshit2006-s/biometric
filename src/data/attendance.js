const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'Robert', 'Jessica', 'William', 'Ashley', 'James', 'Amanda', 'Richard', 'Melissa', 'Thomas', 'Jennifer', 'Charles', 'Nicole', 'Christopher', 'Stephanie'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

const companies = ['ABC Industries', 'XYZ Technologies', 'Sunrise Pvt Ltd', 'TechNova', 'Global Corp'];
const departments = ['Engineering', 'Human Resources', 'Marketing', 'Sales', 'Finance', 'Operations', 'IT Support', 'Management'];
const devices = ['Main Gate Device', 'Reception Device', 'Factory Device', 'Warehouse Device', 'Floor 2 Device'];
const types = ['IN', 'OUT', 'Break In', 'Break Out'];
const verificationModes = ['Fingerprint', 'Face', 'Card', 'Password'];
const statuses = ['Present', 'Late', 'Absent', 'Half Day', 'Missing Punch'];

export const generateDummyAttendance = (count) => {
  return Array.from({ length: count }).map((_, idx) => {
    const id = idx + 1;
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const company = companies[Math.floor(Math.random() * companies.length)];
    const department = departments[Math.floor(Math.random() * departments.length)];
    const device = devices[Math.floor(Math.random() * devices.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const verificationMode = verificationModes[Math.floor(Math.random() * verificationModes.length)];
    
    // Bias towards Present and Late
    const statusRand = Math.random();
    let status;
    if (statusRand > 0.4) status = 'Present';
    else if (statusRand > 0.2) status = 'Late';
    else status = statuses[Math.floor(Math.random() * statuses.length)];

    const date = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000); // within last 7 days
    
    return {
      id: `ATT-${10000 + id}`,
      employeeId: `EMP-${1000 + Math.floor(Math.random() * 100)}`, // Random existing employee ID pattern
      name: `${firstName} ${lastName}`,
      photo: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`,
      company,
      department,
      device,
      punchDate: date.toLocaleDateString(),
      punchTime: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: date.getTime(), // For sorting/filtering
      type,
      verificationMode,
      status,
      workingHours: status === 'Absent' ? '0h 0m' : `${Math.floor(4 + Math.random() * 5)}h ${Math.floor(Math.random() * 60)}m`,
      remarks: status === 'Late' ? 'Traffic' : status === 'Absent' ? 'Sick Leave' : 'N/A'
    };
  }).sort((a, b) => b.timestamp - a.timestamp); // Sort newest first
};

export const dummyAttendanceLogs = generateDummyAttendance(200);
