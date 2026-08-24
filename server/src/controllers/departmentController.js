const db = require('../models/db');

function getAllDepartments(req, res) {
  try {
    const departments = db.getTable('departments') || [];
    const enriched = departments.map(d => {
      const counselors = db.findMany('counselors', c => c.department_id === d.id) || [];
      const headUser = db.findById('users', d.head_user_id);
      const mappedVerticals = db.findMany('verticals', v => {
        const deptIds = typeof v.department_ids === 'string' ? JSON.parse(v.department_ids || '[]') : (v.department_ids || []);
        return deptIds.includes(d.id);
      }) || [];

      return {
        ...d,
        head_user: headUser ? { id: headUser.id, name: headUser.name, email: headUser.email } : null,
        counselor_count: counselors.length,
        vertical_count: mappedVerticals.length,
        verticals: mappedVerticals.map(v => ({
          id: v.id,
          vertical_name: v.vertical_name,
          category_type: v.category_type,
          success_rate_percentage: v.success_rate_percentage
        }))
      };
    });

    res.json(enriched);
  } catch (err) {
    console.error('Failed to fetch departments:', err);
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
}

function getDepartmentById(req, res) {
  try {
    const { id } = req.params;
    const dept = db.findById('departments', id);
    if (!dept) return res.status(404).json({ error: 'Department not found' });

    const counselors = (db.findMany('counselors', c => c.department_id === dept.id) || []).map(c => {
      const user = db.findById('users', c.user_id);
      return {
        ...c,
        name: user ? user.name : c.name || 'Counselor',
        email: user ? user.email : c.email || '',
        phone: user ? user.phone : c.phone || ''
      };
    });

    const mappedVerticals = db.findMany('verticals', v => {
      const deptIds = typeof v.department_ids === 'string' ? JSON.parse(v.department_ids || '[]') : (v.department_ids || []);
      return deptIds.includes(dept.id);
    }) || [];

    res.json({
      ...dept,
      counselors,
      verticals: mappedVerticals
    });
  } catch (err) {
    console.error('Failed to fetch department detail:', err);
    res.status(500).json({ error: 'Failed to fetch department' });
  }
}

module.exports = {
  getAllDepartments,
  getDepartmentById
};
