const db = require('../models/db');

function getAllCounselors(req, res) {
  try {
    const { department_id } = req.query;
    let counselors = db.getTable('counselors');

    if (department_id) {
      counselors = counselors.filter(c => c.department_id === department_id);
    }

    const enriched = counselors.map(c => {
      const user = db.findById('users', c.user_id);
      const dept = db.findById('departments', c.department_id);
      const assignedIds = typeof c.assigned_verticals === 'string' ? JSON.parse(c.assigned_verticals || '[]') : c.assigned_verticals;
      const verticals = assignedIds.map(vId => db.findById('verticals', vId)).filter(Boolean);

      return {
        ...c,
        name: user ? user.name : 'Counselor',
        email: user ? user.email : '',
        phone: user ? user.phone : '',
        avatar_url: user ? user.avatar_url : '',
        department_name: dept ? dept.name : '',
        assigned_verticals_list: verticals.map(v => ({
          id: v.id,
          vertical_name: v.vertical_name,
          category_type: v.category_type
        }))
      };
    });

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch counselors' });
  }
}

function getCounselorById(req, res) {
  try {
    const { id } = req.params;
    const counselor = db.findOne('counselors', c => c.id === id || c.user_id === id);
    if (!counselor) return res.status(404).json({ error: 'Counselor not found' });

    const user = db.findById('users', counselor.user_id);
    const dept = db.findById('departments', counselor.department_id);
    const assignedIds = typeof counselor.assigned_verticals === 'string' ? JSON.parse(counselor.assigned_verticals || '[]') : counselor.assigned_verticals;
    const verticals = assignedIds.map(vId => db.findById('verticals', vId)).filter(Boolean);
    const pitches = db.find('pitches', p => p.counselor_id === counselor.id);
    const leads = db.find('leads', l => l.assigned_counselor_id === counselor.id);

    res.json({
      ...counselor,
      name: user ? user.name : 'Counselor',
      email: user ? user.email : '',
      phone: user ? user.phone : '',
      avatar_url: user ? user.avatar_url : '',
      department_name: dept ? dept.name : '',
      verticals,
      pitches_count: pitches.length,
      leads_count: leads.length,
      recent_pitches: pitches.slice(-5)
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch counselor details' });
  }
}

function assignVerticals(req, res) {
  try {
    const { id } = req.params;
    const { vertical_ids } = req.body; // Array of vertical IDs

    const counselor = db.findById('counselors', id);
    if (!counselor) return res.status(404).json({ error: 'Counselor not found' });

    const updated = db.update('counselors', id, {
      assigned_verticals: JSON.stringify(vertical_ids || [])
    });

    // Update mapping table
    // Remove old mappings
    db.tables.counselor_vertical_mapping = db.tables.counselor_vertical_mapping.filter(m => m.counselor_id !== id);
    // Add new mappings
    (vertical_ids || []).forEach(vId => {
      db.insert('counselor_vertical_mapping', {
        id: `map-${id}-${vId}`,
        counselor_id: id,
        vertical_id: vId,
        expertise_level: 'Assigned Specialist'
      });
    });

    res.json({ message: 'Verticals assigned successfully', counselor: updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to assign verticals' });
  }
}

module.exports = {
  getAllCounselors,
  getCounselorById,
  assignVerticals
};
