
import { Student, ScheduleItem, WeekDay, AttendanceRecord } from '../types';
import { generateId } from '../utils';

const STORAGE_KEYS = {
  STUDENTS: 'r3_students',
  SCHEDULE: 'r3_schedule',
  ATTENDANCE: 'r3_attendance',
};

// Data provided by the user, mapped to the Student interface
const SAMPLE_STUDENTS: Student[] = [
  { id: 'S01', fullName: 'Yuvathee', dob: '2019-01-31', fatherName: 'Dhaneshkumar', motherName: 'Vinotha', phone: '9655634554', altPhone: '', address: '5,Aranmanipudur 1st street tirupur', college: 'FNIS Grade 2', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S02', fullName: 'Aarurran (Aruthan)', dob: '2019-09-16', fatherName: 'Ashwin', motherName: 'Nivedhaa', phone: '9787001443', altPhone: '', address: 'Amarjothi As nagar Kangeyam road Tirupur', college: 'Ashwin Nachiyar Padasala Grade-1', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.THURSDAY, WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S03', fullName: 'S.Mithran', dob: '2018-11-02', fatherName: 'P.Sivakumar', motherName: 'S.Aruna', phone: '9443478756', altPhone: '', address: '3A/40 RVE Nagar South, Rakkiyapalayam Cross, Kangayam Road ,Tirupur-641 604', college: 'The Home School Grade 2', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.FRIDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S04', fullName: 'Prithikaa R (Preethika)', dob: '2018-09-16', fatherName: 'Rajaram S', motherName: 'Hema R', phone: '9884891876', altPhone: '', address: '41/121, Amarjothi AS Nagar, Kangeyam Road, Tiruppur - 641604', college: 'Ananta Veda International School Grade 2', status: 'Active', assignedDays: [WeekDay.WEDNESDAY, WeekDay.SATURDAY, WeekDay.MONDAY], createdAt: new Date().toISOString() },
  { id: 'S05', fullName: 'SANURAM K', dob: '2012-10-02', fatherName: 'KULOTHUNGAN R', motherName: 'SARANYA A T', phone: '9786369968', altPhone: '', address: '5 KURUNJI NAGARVEXT, SHERIFF COLONY, TIRUPUR 641604', college: 'FNIS NEWGEN SCHOOL Std VIII', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.TUESDAY], createdAt: new Date().toISOString() },
  { id: 'S06', fullName: 'Sanjheev.K', dob: '2018-08-12', fatherName: 'S. kumaresan', motherName: 'V. Saranya', phone: '9789235164', altPhone: '', address: '165,LBP colony,PWD campus, near trends, Tiruppur road, kangeyam', college: 'Euro kids & Republic Central school 2nd grade', status: 'Active', assignedDays: [WeekDay.THURSDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S07', fullName: 'B. Megnaa', dob: '2019-05-13', fatherName: 'R.Boobesh', motherName: 'J.V.Bhuvaneswari', phone: '9629333750', altPhone: '', address: 'Flat 203, block 6, KRC dakshin chitra apartment, gandhi nagar, tirupur 641603', college: 'Cotton valley school 1st std', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S08', fullName: 'Aadyamadan', dob: '2019-06-02', fatherName: 'B.madhan', motherName: 'M.santhiya', phone: '9597427275', altPhone: '', address: '8/369,gandhinagar tirupur', college: 'Indian public school Grade 1', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S09', fullName: 'K R Krithikk vel', dob: '2010-11-23', fatherName: 'S Rangasamy', motherName: 'R Priya', phone: '9443042025', altPhone: '', address: '6, km nagar main road velliangadu Tirupur 641604', college: 'Nachiyar padasala international school 10', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S10', fullName: 'Janarthana.R.D', dob: '2016-06-23', fatherName: 'Ramesh.C', motherName: 'Devi Priya.K', phone: '9842580815', altPhone: '9942580815', address: '102-84 kuppagoundanvalasu, Aalambadi (post), Chennimalai Road, Aalambadi, Kangeyam, Tiruppur (dt),638701.', college: 'Agastya Academy 4th std', status: 'Active', assignedDays: [WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S11', fullName: 'B.V.DHANU MITRAN', dob: '2017-06-17', fatherName: 'P.BHUVANESHWARAN', motherName: 'S.VIDHYA', phone: '7598005888', altPhone: '', address: 'R.K.AVENUE, T.S.K.MARAGATHAMAL LAYOUT,VELIYANKADU, TIRUPUR-641608', college: 'FRONTLINE NEWGEN INTERNATIONAL SCHOOL 3-B', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.TUESDAY], createdAt: new Date().toISOString() },
  { id: 'S12', fullName: 'K S MAGHIZHAN', dob: '2020-12-03', fatherName: 'S SABARISHWARAN', motherName: 'BL REKHA', phone: '8973173584', altPhone: '', address: '221, Tiruppur Road, Kangayam', college: 'Nachiyar padasala LKG', status: 'Active', assignedDays: [WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S13', fullName: 'L Saisaran', dob: '2012-06-20', fatherName: 'S Vignesh', motherName: 'T Lavanya', phone: '8754011432', altPhone: '', address: 'Flat 1G, Red Rose apartment, Uthukuli Road, Tirupur - 641601', college: 'PEM SCHOOL VIII', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S14', fullName: 'H.S.Mrithvik', dob: '2019-03-19', fatherName: 'Hariharasudhan', motherName: 'Srividhya', phone: '7708189999', altPhone: '', address: '7,Vega duplex 2nd floor K.N.S garden kangeyam road Tirupur.', college: 'Advaita international school Grade 1', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S15', fullName: 'A.Tamil Iniyan', dob: '2014-12-27', fatherName: 'S.Angusamy', motherName: 'S.Sindhu', phone: '9943256302', altPhone: '', address: '333B, Aruljothi nagar, Kallangadu, Tirupur -4', college: 'Frontline Newgen International School 6', status: 'Active', assignedDays: [WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S16', fullName: 'Venba Ashwin', dob: '2019-09-14', fatherName: 'A R Ashwin', motherName: 'A Priyadarshini', phone: '9444113034', altPhone: '', address: 'No.209, Tirupur Road, Kangayam-638701', college: 'Agastya Academy, Arachalur Grade 1', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.TUESDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S17', fullName: 'Vihaan Vigneshvar (Vihan)', dob: '2019-10-16', fatherName: 'Vigneshvar', motherName: 'Mirudhulaa', phone: '9942177020', altPhone: '', address: 'PS Avenue, Aishwarya gardens, Sathyamoorthy nagar road, Kangeyam road, Tirupur 641604', college: 'Cotton Valley school Grade 1', status: 'Active', assignedDays: [WeekDay.WEDNESDAY, WeekDay.SATURDAY, WeekDay.MONDAY], createdAt: new Date().toISOString() },
  { id: 'S18', fullName: 'Siddarth S', dob: '2013-10-25', fatherName: 'Sathya Prabhu', motherName: 'S Karpaga Gowthami', phone: '9994462434', altPhone: '8754600000', address: 'No.6 bharathiyar nagar 2nd street Velliangadu Tirupur 641 604', college: 'Frontline Millennium Shool(FMS) 6A', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S19', fullName: 'L visruthaa', dob: '2020-10-07', fatherName: 'P Leelakrishnan', motherName: 'L Subanandhini', phone: '9043608795', altPhone: '', address: '1/100 Arasan thottam Nocchipalayam veerapandi po Tirupur', college: 'Sri Chaitanya techno school UKG', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S20', fullName: 'G.R.Mirthuni', dob: '2018-11-29', fatherName: 'S.Raghuraman', motherName: 'J.Gayathri', phone: '9600645268', altPhone: '', address: '17/1, sathyamoorthy nagar 2nd Street kangeyam road', college: 'Ananta veda international school Grade 2', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S21', fullName: 'Aradhana', dob: '2015-04-24', fatherName: 'Kuppuraj', motherName: 'Gowthami', phone: '7339271429', altPhone: '', address: '152,7th Street,ctc colony, dharapuram road trippur 641606', college: 'Avis school 4th', status: 'Active', assignedDays: [WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S22', fullName: 'Sunmahilan K', dob: '2019-09-15', fatherName: 'Kanagaraj R', motherName: 'Kalaivani S', phone: '8525000887', altPhone: '', address: '4/404, T.Andipalayam , Thonghutipalayam, Tirupur', college: 'Frontline Millennium School 1', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S23', fullName: 'Aadvik.D', dob: '2015-12-23', fatherName: 'Dharwish', motherName: 'Aruthra A', phone: '9047590003', altPhone: '', address: '7/2,sheriff colony kurinji nagar extension,Tirupur-641604', college: 'Lokhaa Grade-4', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S24', fullName: 'D.aathirra', dob: '2014-01-03', fatherName: 'Nsn.dhanapal', motherName: 'D.vindhya vasini', phone: '9942711111', altPhone: '', address: 'Nsn oil mill, 4/114 neikkaranpalayam, alambadi post, kangayam -638701, tirupur', college: 'Cs academy 6', status: 'Active', assignedDays: [WeekDay.THURSDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S25', fullName: 'D.atith', dob: '2018-07-02', fatherName: 'Nsn dhanapal', motherName: 'D.vindhya vasini', phone: '9942711111', altPhone: '', address: 'Nsn oil mill, 4/114 neikkaranpalayam, alambadi post, kangayam -638701, tirupur', college: 'Cs academy 2', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S26', fullName: 'S.K.Atharva', dob: '2014-05-25', fatherName: 'Karthikeyan', motherName: 'Sangeetha', phone: '9789774944', altPhone: '', address: '19B Block Jawahar Nagar Sundamedu Murugampalayam Tirupur', college: 'Front line international school VII', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S27', fullName: 'R.THAMIZH INIYAN', dob: '2019-03-23', fatherName: 'P. Ramesh Kumar', motherName: 'M. Yoga Shalini', phone: '9894544888', altPhone: '', address: '3/205(2) selvapuram malayampalayam, Ganapathy Palayam post Tiruppur 641605', college: 'Nachiyar padasala international Grade 1', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S28', fullName: 'R.B.Darshan', dob: '2014-07-02', fatherName: 'A.Ramesh', motherName: 'R.Bharathi', phone: '9940305231', altPhone: '9790588922', address: '4/8-1, kurunji nagar EXTN, 2nd st, Avinashiappa. Layout , Tirupur - 641604', college: 'Frontline international new gen school 6', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S29', fullName: 'V.Krishiv Nilan', dob: '2021-07-10', fatherName: 'Vigneshkumar', motherName: 'Rithanya', phone: '8870005512', altPhone: '', address: '46, Kpn colony, Tirupur-641601', college: 'Cotten valley LKG', status: 'Active', assignedDays: [WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S30', fullName: 'Dhassarath T', dob: '2015-12-08', fatherName: 'Thirumurthy G', motherName: 'Malathi T', phone: '9965979833', altPhone: '', address: '32c,5th street, Ayyasamy colony, Kangayam, Tiruppur district 638701.', college: 'RVB, Nattarpalayam,Kangayam 5', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S31', fullName: 'D. Dhyan Maadhav (Diyan)', dob: '2020-10-29', fatherName: 'Dinesh Kumar', motherName: 'Gowthami', phone: '9843416431', altPhone: '', address: '46, KPN Colony, 3rd Street, Tirupur- 641601', college: 'Frontline New Gen International School Jr KG', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.SATURDAY, WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S32', fullName: 'Harishva', dob: '2015-09-09', fatherName: 'Prakash', motherName: 'Kiruthika', phone: '9788010101', altPhone: '', address: '157,kinathan thottam,dheeran nagar,palayakottai road, kangayam', college: 'Agastiya academy 5', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S33', fullName: 'Dhruventhan (Dhuru)', dob: '2021-02-08', fatherName: 'Vignesh', motherName: 'Anu', phone: '9442242292', altPhone: '', address: '133 Dharapuram Road Tirupur', college: 'Little Mahilam Junior Kg', status: 'Active', assignedDays: [WeekDay.THURSDAY, WeekDay.SATURDAY, WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S34', fullName: 'J.N.Viyash', dob: '2014-10-26', fatherName: 'S.Nallasivam', motherName: 'V.Jamuna', phone: '9942555527', altPhone: '', address: '11/15 V.O.C nagar 3rd street ,Kongu main road,ranganathapuram,Tiruppur', college: 'Frontline NewGen International School Grade6', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S35', fullName: 'SASHVINTH SHRI Y V', dob: '2011-07-28', fatherName: 'Yuvaraj E', motherName: 'Sathiya Y', phone: '9791360899', altPhone: '', address: '2/487 sri sowdeswari nagar veerapandi po tirupur', college: 'Front line cbse school 9', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S36', fullName: 'Mukhilesh', dob: '2018-03-28', fatherName: 'Murali', motherName: 'Gomathi', phone: '7604951005', altPhone: '', address: '1/373(1) Kallangadu 1st Street, Tiruppur - 5', college: 'Sri Chaitanya Techno School 3', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S37', fullName: 'Sakunthan K S', dob: '2014-08-13', fatherName: 'Kathirvel P', motherName: 'Suganya L', phone: '6374780746', altPhone: '', address: '4,puraiyagoundenvalasu, Parenjervali post, Kangayam 638701', college: 'Vivekanandha Academy Senior Secondary School VI', status: 'Active', assignedDays: [WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S38', fullName: 'A.S Asmitha', dob: '2018-05-28', fatherName: 'M. Anand', motherName: 'A. Annusuya', phone: '9894809137', altPhone: '', address: '114 B Kovai road Kangayem 638701', college: 'Vivekanandha Academy Grade 2', status: 'Active', assignedDays: [WeekDay.TUESDAY, WeekDay.THURSDAY], createdAt: new Date().toISOString() },
  { id: 'S39', fullName: 'Thulirmathi.V', dob: '2013-03-07', fatherName: 'P.Vadivel', motherName: 'K.Jayabharathi', phone: '9487519868', altPhone: '', address: '9G,sowdambigai nagar,vaikalmedu,tirupur road, kangayam', college: 'RVB Rashtriya vidhya bhavan kangayam 7 standard', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY, WeekDay.FRIDAY], createdAt: new Date().toISOString() },
  { id: 'S40', fullName: 'G S Mithiran', dob: '2016-04-09', fatherName: 'Sathish Kumar p', motherName: 'Gowthami s', phone: '9585762477', altPhone: '', address: '333 main road kangayam', college: 'Vevekandha senior secondary school 4', status: 'Active', assignedDays: [WeekDay.SATURDAY], createdAt: new Date().toISOString() },
  { id: 'S41', fullName: 'Athithi', dob: '2020-01-01', fatherName: '', motherName: '', phone: '', altPhone: '', address: '', college: 'R3 Academy', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() },
  { id: 'S42', fullName: 'Ayan', dob: '2020-01-01', fatherName: '', motherName: '', phone: '', altPhone: '', address: '', college: 'R3 Academy', status: 'Active', assignedDays: [WeekDay.MONDAY, WeekDay.WEDNESDAY], createdAt: new Date().toISOString() }
];

const SAMPLE_SCHEDULE: ScheduleItem[] = [
  {
    id: 'Sch1',
    day: WeekDay.MONDAY,
    batchName: 'Primary Morning',
    timeSlot: '09:00 AM - 11:00 AM',
    studentIds: ['S01', 'S03', 'S05', 'S07', 'S09', 'S11'],
    notes: 'Introductory concepts',
  },
  {
    id: 'Sch2',
    day: WeekDay.MONDAY,
    batchName: 'Secondary Evening',
    timeSlot: '04:00 PM - 06:00 PM',
    studentIds: ['S13', 'S16', 'S18', 'S20', 'S23', 'S26', 'S28', 'S30'],
    notes: 'Advanced calculations',
  },
  {
    id: 'Sch3',
    day: WeekDay.TUESDAY,
    batchName: 'Intermediate Batch',
    timeSlot: '10:00 AM - 12:00 PM',
    studentIds: ['S02', 'S08', 'S11', 'S14', 'S16', 'S19', 'S22', 'S25', 'S27', 'S31', 'S35', 'S38'],
    notes: 'Grammar and logic',
  },
  {
    id: 'Sch4',
    day: WeekDay.MONDAY,
    batchName: 'Evening Special Batch',
    timeSlot: '05:00 PM - 06:20 PM',
    studentIds: ['S41', 'S42', 'S03', 'S02', 'S04', 'S33', 'S31', 'S17'],
    notes: 'Requested Evening Session',
  },
  {
    id: 'Sch5',
    day: WeekDay.WEDNESDAY,
    batchName: 'Evening Special Batch',
    timeSlot: '05:00 PM - 06:20 PM',
    studentIds: ['S41', 'S42', 'S03', 'S02', 'S04', 'S33', 'S31', 'S17'],
    notes: 'Requested Evening Session',
  }
];

export const getStudents = (): Student[] => {
  const data = localStorage.getItem(STORAGE_KEYS.STUDENTS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(SAMPLE_STUDENTS));
    return SAMPLE_STUDENTS;
  }
  return JSON.parse(data);
};

export const saveStudent = (student: Student) => {
  const students = getStudents();
  const index = students.findIndex(s => s.id === student.id);
  if (index >= 0) {
    students[index] = student;
  } else {
    students.push({ ...student, id: student.id || generateId(), createdAt: new Date().toISOString() });
  }
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
};

export const deleteStudent = (id: string) => {
  const students = getStudents().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
};

export const getSchedule = (): ScheduleItem[] => {
  const data = localStorage.getItem(STORAGE_KEYS.SCHEDULE);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(SAMPLE_SCHEDULE));
    return SAMPLE_SCHEDULE;
  }
  return JSON.parse(data);
};

export const saveScheduleItem = (item: ScheduleItem) => {
  const schedule = getSchedule();
  const index = schedule.findIndex(s => s.id === item.id);
  if (index >= 0) {
    schedule[index] = item;
  } else {
    schedule.push({ ...item, id: generateId() });
  }
  localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(schedule));
};

export const deleteScheduleItem = (id: string) => {
  const schedule = getSchedule().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.SCHEDULE, JSON.stringify(schedule));
};

export const getAttendance = (): AttendanceRecord[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
  return data ? JSON.parse(data) : [];
};

export const saveAttendance = (record: AttendanceRecord) => {
  const attendance = getAttendance();
  const index = attendance.findIndex(a => a.scheduleId === record.scheduleId && a.date === record.date);
  if (index >= 0) {
    attendance[index] = record;
  } else {
    attendance.push({ ...record, id: generateId() });
  }
  localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
};
