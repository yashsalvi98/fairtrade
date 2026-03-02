// Mock data for hackathon prototype

export const productCategories = [
  {
    id: 'vegetables',
    name: 'Vegetables',
    products: ['Tomato', 'Onion', 'Potato', 'Cabbage', 'Cauliflower', 'Brinjal']
  },
  {
    id: 'fruits',
    name: 'Fruits',
    products: ['Mango', 'Banana', 'Apple', 'Orange', 'Grapes', 'Pomegranate']
  },
  {
    id: 'grains',
    name: 'Grains & Cereals',
    products: ['Wheat', 'Rice', 'Maize', 'Bajra', 'Jowar']
  },
  {
    id: 'pulses',
    name: 'Pulses',
    products: ['Tur Dal', 'Moong Dal', 'Urad Dal', 'Chana', 'Masoor']
  },
  {
    id: 'spices',
    name: 'Spices',
    products: ['Turmeric', 'Chilli', 'Coriander', 'Cumin', 'Cardamom']
  },
  {
    id: 'handicrafts',
    name: 'Handicrafts',
    products: ['Pottery', 'Textiles', 'Woodwork', 'Metalcraft', 'Jewelry']
  }
];

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export const districtsByState = {
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Tirupati'],
  'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang', 'Ziro'],
  'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Tezpur'],
  'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga'],
  'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg'],
  'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal'],
  'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Kullu'],
  'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
  'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum'],
  'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
  'Manipur': ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur', 'Ukhrul'],
  'Meghalaya': ['Shillong', 'Tura', 'Jowai', 'Nongstoin', 'Baghmara'],
  'Mizoram': ['Aizawl', 'Lunglei', 'Champhai', 'Serchhip', 'Kolasib'],
  'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha'],
  'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
  'Sikkim': ['Gangtok', 'Namchi', 'Gyalshing', 'Mangan', 'Rangpo'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'],
  'Tripura': ['Agartala', 'Udaipur', 'Dharmanagar', 'Kailashahar', 'Belonia'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut'],
  'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Siliguri', 'Asansol']
};

export const mockOpportunities = [
  {
    id: 1,
    type: 'nearby',
    title: 'Weekly Vegetable Market',
    location: 'Within 15 km',
    description: 'Large weekly market with high demand for fresh vegetables',
    demand: 'High',
    distance: '12 km'
  },
  {
    id: 2,
    type: 'interstate',
    title: 'Delhi Wholesale Market',
    location: 'Delhi',
    description: 'Major wholesale market for agricultural products',
    demand: 'Very High',
    distance: '450 km'
  },
  {
    id: 3,
    type: 'export',
    title: 'Export to Middle East',
    location: 'International',
    description: 'Growing demand for Indian spices and handicrafts',
    demand: 'Medium',
    requirements: 'Quality certification, export license'
  }
];

export const mockSchemes = [
  {
    id: 1,
    name: 'PM-KISAN',
    category: 'Financial Support',
    description: 'Direct income support of ₹6000 per year to farmer families',
    eligibility: 'All landholding farmers',
    applicationProcess: 'Online through PM-KISAN portal or CSC centers',
    officialLink: 'https://pmkisan.gov.in'
  },
  {
    id: 2,
    name: 'PMFME Scheme',
    category: 'MSME Support',
    description: 'Support for formalization of micro food enterprises',
    eligibility: 'Individual entrepreneurs, FPOs, cooperatives',
    applicationProcess: 'Through district industries centers',
    officialLink: 'https://mofpi.nic.in'
  },
  {
    id: 3,
    name: 'Market Infrastructure Scheme',
    category: 'Infrastructure',
    description: 'Financial assistance for creating market infrastructure',
    eligibility: 'Farmer groups, cooperatives, private entities',
    applicationProcess: 'State agriculture departments',
    officialLink: 'https://agricoop.nic.in'
  }
];

export const mockListings = [
  {
    id: 1,
    productName: 'Fresh Tomatoes',
    category: 'Vegetables',
    description: 'Grade A tomatoes, freshly harvested',
    quantity: 500,
    unit: 'kg',
    location: { state: 'Maharashtra', district: 'Pune' },
    contactInfo: { name: 'Ramesh Kumar', phone: '+91-9876543210' },
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    productName: 'Organic Turmeric',
    category: 'Spices',
    description: 'Certified organic turmeric powder',
    quantity: 100,
    unit: 'kg',
    location: { state: 'Karnataka', district: 'Mysore' },
    contactInfo: { name: 'Lakshmi Devi', phone: '+91-9876543211' },
    createdAt: new Date().toISOString()
  }
];
