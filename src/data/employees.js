const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'Robert', 'Jessica', 'William', 'Ashley', 'James', 'Amanda', 'Richard', 'Melissa', 'Thomas', 'Jennifer', 'Charles', 'Nicole', 'Christopher', 'Stephanie'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

const companies = ['ABC Industries', 'XYZ Technologies', 'Sunrise Pvt Ltd', 'TechNova', 'Global Corp'];
const departments = ['Engineering', 'Human Resources', 'Marketing', 'Sales', 'Finance', 'Operations', 'IT Support', 'Management'];
const designations = ['Software Engineer', 'HR Manager', 'Marketing Specialist', 'Sales Executive', 'Financial Analyst', 'Operations Manager', 'IT Technician', 'Director'];
const devices = ['Main Gate Device', 'Reception Device', 'Factory Device', 'Warehouse Device', 'Floor 2 Device'];
const statuses = ['Active', 'Inactive', 'Suspended'];

export const generateDummyEmployees = (count) => {
  return Array.from({ length: count }).map((_, idx) => {
    const id = idx + 1;
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const company = companies[Math.floor(Math.random() * companies.length)];
    const department = departments[Math.floor(Math.random() * departments.length)];
    const designation = designations[Math.floor(Math.random() * designations.length)];
    const device = devices[Math.floor(Math.random() * devices.length)];
    
    // Bias towards Active
    const statusRand = Math.random();
    const status = statusRand > 0.15 ? 'Active' : statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      id: id.toString(),
      employeeId: `EMP-${1000 + id}`,
      name: `${firstName} ${lastName}`,
      photo: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`,
      company,
      department,
      designation,
      device,
      cardNumber: `CARD-${100000 + id * 17}`,
      mobile: `+1 (555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      address: `${Math.floor(100 + Math.random() * 900)} Dummy Street, Mock City, CA 90210`,
      status,
      lastAttendance: status === 'Active' ? new Date(Date.now() - Math.random() * 86400000).toLocaleString() : 'N/A',
      fingerprintCount: Math.floor(Math.random() * 4),
      faceRegistered: Math.random() > 0.5,
      joiningDate: new Date(Date.now() - Math.random() * 100000000000).toLocaleDateString(),
    };
  });
};

export const dummyEmployees = generateDummyEmployees(60);
