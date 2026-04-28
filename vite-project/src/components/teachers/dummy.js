const employees = [
  {
    name: "Alice Thompson",
    gender: "Female",
    salary: 85000,
    designation: "Senior Software Engineer",
    department: "Engineering",
    joining_date: "2021-03-15",
    email: "alice.t@company.com",
    address: "123 Maple St, Seattle, WA",
    contact: 1216546546,
    experience: 6,
    qualification: "B.S. in Computer Science",
    school:2
  },
  {
    name: "Marcus Chen",
    gender: "Male",
    salary: 62000,
    designation: "UX Designer",
    department: "Product",
    joining_date: "2022-07-01",
    email: "m.chen@company.com",
    address: "456 Oak Ave, Austin, TX",
    contact: 1216546546,
    experience: 3,
    qualification: "B.A. in Graphic Design",
    school:2
  },
  {
    name: "Sarah Jenkins",
    gender: "Female",
    salary: 95000,
    designation: "Data Scientist",
    department: "Analytics",
    joining_date: "2020-11-20",
    email: "s.jenkins@company.com",
    address: "789 Pine Rd, Chicago, IL",
    contact: 1216546546,
    experience: 5,
    qualification: "M.S. in Statistics",
    school:2
  },
  {
    name: "David Miller",
    gender: "Male",
    salary: 55000,
    designation: "HR Coordinator",
    department: "Human Resources",
    joining_date: "2023-01-10",
    email: "d.miller@company.com",
    address: "101 Cedar Ln, Denver, CO",
    contact: 1216546546,
    experience: 2,
    qualification: "B.S. in Human Resources",
    school:2
  },
  {
    name: "Elena Rodriguez",
    gender: "Female",
    salary: 110000,
    designation: "Project Manager",
    department: "Operations",
    joining_date: "2018-05-12",
    email: "e.rodriguez@company.com",
    address: "202 Birch Dr, Miami, FL",
    contact: 1216546546,
    experience: 10,
    qualification: "MBA",
    school:2
  },
  {
    name: "Samir Gupta",
    gender: "Male",
    salary: 125000,
    designation: "Principal Architect",
    department: "Engineering",
    joining_date: "2015-02-14",
    email: "s.gupta@company.com",
    address: "888 Skyline Blvd, San Francisco, CA",
    contact: 1216546546,
    experience: 15,
    qualification: "M.S. in Computer Engineering",
    school:2
  },
  {
    name: "Chloe Dubois",
    gender: "Female",
    salary: 72000,
    designation: "Marketing Specialist",
    department: "Marketing",
    joining_date: "2021-09-30",
    email: "c.dubois@company.com",
    address: "54 Rue de Rivoli, Paris, FR",
    contact: 1216546546,
    experience: 4,
    qualification: "B.A. in Digital Marketing",
    school:2
  },
  {
    name: "James Wilson",
    gender: "Male",
    salary: 48000,
    designation: "Customer Support Lead",
    department: "Support",
    joining_date: "2023-05-22",
    email: "j.wilson@company.com",
    address: "321 Low St, London, UK",
    contact: 1216546546,
    experience: 7,
    qualification: "High School Diploma",
    school:2
  },
  {
    name: "Aisha Khan",
    gender: "Female",
    salary: 89000,
    designation: "Financial Analyst",
    department: "Finance",
    joining_date: "2019-12-05",
    email: "a.khan@company.com",
    address: "15 Business Bay, Dubai, UAE",
    contact: 97145550188,
    experience: 6,
    qualification: "Chartered Accountant (CA)",
    school:2
  },
  {
    name: "Leo Tanaka",
    gender: "Non-binary",
    salary: 68000,
    designation: "Quality Assurance Engineer",
    department: "Engineering",
    joining_date: "2022-03-11",
    email: "l.tanaka@company.com",
    address: "9-1 Nihonbashi, Tokyo, JP",
    contact: 81355550192,
    experience: 3,
    qualification: "B.S. in Information Systems",
    school:2
  },
];

export async function loadDummyData(supabase){
    const {error} = await supabase.from('employee').insert(employees);
    if(error){
        console.error("error in loading dummy data",error);
        return;
    }else{
        console.log("dummy data loaded successfully");
    }
  }