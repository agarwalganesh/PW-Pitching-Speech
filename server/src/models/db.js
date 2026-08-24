const fs = require('fs');
const path = require('path');
const {
  departmentsData,
  verticalsData,
  toppersData,
  counselorsData,
  usersData,
  competitorsData,
  marketAnalysisData,
  leadsData
} = require('./seedData');
const { pwBatchesData, pwScholarshipTestsData } = require('./pwSeedData');

const DB_FILE = path.join(__dirname, '../../data/database.json');

// Memory DB Store
let db = {
  users: [],
  departments: [],
  verticals: [],
  vertical_toppers: [],
  counselors: [],
  counselor_vertical_mapping: [],
  pitches: [],
  leads: [],
  competitors: [],
  market_analysis: [],
  pitch_templates: [],
  follow_ups: [],
  audit_logs: [],
  pw_batches: [],
  pw_batch_subjects: [],
  pw_batch_features: [],
  pw_competitor_mapping: [],
  pw_scholarship_tests: []
};

function saveDb() {
  try {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write database file', err);
  }
}

function seedDatabase() {
  db.departments = [...departmentsData];
  db.verticals = [...verticalsData].map(v => ({ ...v, is_active: 1 }));
  db.vertical_toppers = [...toppersData];
  db.counselors = [...counselorsData];

  // Merge usersData and counselors into users table for seamless login
  const counselorUsers = counselorsData.map(c => ({
    id: `user-${c.id}`,
    name: c.name,
    email: c.email.toLowerCase(),
    role: 'counselor',
    department_id: c.department_id,
    phone: '+91 98123 00000',
    avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`,
    password_hash: '$2a$10$wN3tVq5L6E0F1H2I3J4K5OPQRSTUVWXYZ'
  }));

  db.users = [
    ...usersData.map(u => ({
      ...u,
      email: u.email.toLowerCase(),
      password_hash: '$2a$10$wN3tVq5L6E0F1H2I3J4K5OPQRSTUVWXYZ'
    })),
    ...counselorUsers
  ];

  db.competitors = [...competitorsData];
  db.market_analysis = [...marketAnalysisData];
  db.leads = [...leadsData];
  db.pitches = [];
  db.follow_ups = [];

  // Seed PW Batches & Modules
  db.pw_batches = [...pwBatchesData];
  db.pw_scholarship_tests = [...pwScholarshipTestsData];

  // Generate subjects & competitor mapping
  db.pw_batch_subjects = [];
  db.pw_competitor_mapping = [];

  pwBatchesData.forEach(b => {
    // Subject rows
    const teachers = typeof b.teacher_names === 'string' ? JSON.parse(b.teacher_names) : b.teacher_names;
    ['Core Theory & Problem Solving', 'Advanced Concept Drill', 'Previous Years Question Review'].forEach((subj, idx) => {
      db.pw_batch_subjects.push({
        id: `subj-${b.batch_id}-${idx + 1}`,
        batch_id: b.batch_id,
        subject_name: subj,
        teacher_name: teachers[idx % teachers.length] || 'Senior Faculty',
        total_lectures: 120 + (idx * 20),
        total_hours: 180 + (idx * 30)
      });
    });

    // Mapping rows
    if (b.vertical_id) {
      db.pw_competitor_mapping.push({
        id: `map-${b.batch_id}`,
        vertical_id: b.vertical_id,
        pw_batch_id: b.batch_id,
        comparison_notes: `PW ${b.batch_name} features ₹${b.discounted_fees} pricing with high batch sizes (500-1000). Our institute offers smaller cohorts (30-40) with personalized doubt resolution.`
      });
    }
  });

  saveDb();
  console.log(`✅ Database seeded with ${db.users.length} Users, ${db.verticals.length} Verticals, ${db.pw_batches.length} PW Batches!`);
}

function initDb() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Always seed to ensure PW Batches are fresh
  seedDatabase();
}

// Auto-initialize on require
initDb();

// Database Query Helpers
function getTable(tableName) {
  return db[tableName] || [];
}

function findById(tableName, id) {
  const table = db[tableName] || [];
  return table.find(item => item.id === id || item.batch_id === id) || null;
}

function findOne(tableName, predicate) {
  const table = db[tableName] || [];
  return table.find(predicate) || null;
}

function findMany(tableName, predicate) {
  const table = db[tableName] || [];
  if (!predicate) return table;
  return table.filter(predicate);
}

function insert(tableName, record) {
  if (!db[tableName]) db[tableName] = [];
  db[tableName].push(record);
  saveDb();
  return record;
}

function update(tableName, id, updates) {
  const table = db[tableName] || [];
  const index = table.findIndex(item => item.id === id || item.batch_id === id);
  if (index === -1) return null;
  table[index] = { ...table[index], ...updates };
  saveDb();
  return table[index];
}

function remove(tableName, id) {
  const table = db[tableName] || [];
  const index = table.findIndex(item => item.id === id || item.batch_id === id);
  if (index === -1) return false;
  table.splice(index, 1);
  saveDb();
  return true;
}

module.exports = {
  db,
  initDb,
  saveDb,
  seedDatabase,
  getTable,
  findAll: getTable,
  findById,
  findOne,
  find: findMany,
  findMany,
  insert,
  update,
  remove
};
