const fs = require('fs');
const path = require('path');

const firstNamesMale = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Rayaan', 'Krishna', 'Ishaan', 'Shaurya', 'Ananya', 'Rohan', 'Rahul', 'Karan', 'Vikram', 'Raj', 'Siddharth', 'Nikhil', 'Dev', 'Manish'];
const firstNamesFemale = ['Diya', 'Ananya', 'Aadhya', 'Kiara', 'Priya', 'Neha', 'Riya', 'Kavya', 'Sanya', 'Tara', 'Maya', 'Nisha', 'Aarti', 'Pooja', 'Shruti', 'Anjali', 'Simran', 'Sneha', 'Meera', 'Ritu'];
const lastNames = ['Sharma', 'Verma', 'Patel', 'Singh', 'Kumar', 'Das', 'Bose', 'Gupta', 'Mehta', 'Trivedi', 'Iyer', 'Reddy', 'Gowda', 'Nair', 'Joshi', 'Chauhan', 'Thakur', 'Kapoor', 'Malhotra', 'Bhatia'];

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur'];
const degrees = ['B.Tech', 'B.Sc', 'B.Com', 'B.A.', 'BBA', 'BCA', 'MBBS', 'B.Arch'];
const colleges = ['IIT Bombay', 'IIT Delhi', 'NIT Trichy', 'BITS Pilani', 'Delhi University', 'Mumbai University', 'Anna University', 'VIT Vellore', 'Manipal University', 'Christ University'];
const companies = ['TCS', 'Infosys', 'Wipro', 'HCL', 'Google', 'Microsoft', 'Amazon', 'Flipkart', 'Reliance', 'Tata Motors'];
const designations = ['Software Engineer', 'Product Manager', 'Data Scientist', 'Business Analyst', 'Marketing Executive', 'Financial Analyst', 'HR Manager', 'Consultant'];
const languages = ['English, Hindi', 'English, Marathi', 'English, Tamil', 'English, Telugu', 'English, Kannada', 'English, Bengali', 'English, Gujarati'];
const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist'];
const castes = ['Brahmin', 'Rajput', 'Baniya', 'Kayastha', 'Maratha', 'Reddy', 'Lingayat', 'Nair', 'Ezhava', 'No Bar'];
const maritalStatuses = ['Never Married', 'Divorced', 'Widowed'];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateProfile(id, gender) {
  const firstName = gender === 'Male' ? getRandomItem(firstNamesMale) : getRandomItem(firstNamesFemale);
  const lastName = getRandomItem(lastNames);
  
  // Date of Birth: 1985 to 2000
  const year = getRandomNumber(1985, 2000);
  const month = getRandomNumber(1, 12).toString().padStart(2, '0');
  const day = getRandomNumber(1, 28).toString().padStart(2, '0');
  
  // Height: Male (165-190cm), Female (150-175cm)
  const height = gender === 'Male' ? getRandomNumber(165, 190) : getRandomNumber(150, 175);
  
  // Income: INR in Lakhs
  const incomeLakhs = getRandomNumber(5, 50);
  
  return {
    id: id.toString(),
    firstName,
    lastName,
    gender,
    dateOfBirth: `${year}-${month}-${day}`,
    country: 'India',
    city: getRandomItem(cities),
    height: height,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${year}@example.com`,
    phoneNumber: `+91 98${getRandomNumber(10000000, 99999999)}`,
    undergraduateCollege: getRandomItem(colleges),
    degree: getRandomItem(degrees),
    income: `${incomeLakhs} LPA`,
    incomeValue: incomeLakhs * 100000,
    currentCompany: getRandomItem(companies),
    designation: getRandomItem(designations),
    maritalStatus: getRandomItem(maritalStatuses),
    languagesKnown: getRandomItem(languages),
    siblings: getRandomNumber(0, 3).toString(),
    religion: getRandomItem(religions),
    caste: getRandomItem(castes),
    wantKids: getRandomItem(['Yes', 'No', 'Maybe']),
    openToRelocate: getRandomItem(['Yes', 'No', 'Maybe']),
    openToPets: getRandomItem(['Yes', 'No', 'Maybe']),
    diet: getRandomItem(['Veg', 'Non-Veg', 'Jain']),
    smoking: getRandomItem(['No', 'Occasionally', 'Yes']),
    drinking: getRandomItem(['No', 'Occasionally', 'Yes']),
    familyType: getRandomItem(['Nuclear', 'Joint'])
  };
}

const profiles = [];

for (let i = 1; i <= 50; i++) {
  profiles.push(generateProfile(i, 'Male'));
}

for (let i = 51; i <= 100; i++) {
  profiles.push(generateProfile(i, 'Female'));
}

const dirPath = path.join(__dirname, '../src/data');
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath, { recursive: true });
}

fs.writeFileSync(path.join(dirPath, 'profiles.json'), JSON.stringify(profiles, null, 2));

console.log('100 dummy profiles generated successfully!');
