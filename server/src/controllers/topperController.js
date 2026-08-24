const db = require('../models/db');

function getAllToppers(req, res) {
  try {
    const { vertical_id, exam_name, year, featured, search } = req.query;
    let toppers = db.getTable('vertical_toppers');

    if (vertical_id && vertical_id !== 'all') {
      toppers = toppers.filter(t => t.vertical_id === vertical_id);
    }

    if (year && year !== 'all') {
      toppers = toppers.filter(t => String(t.year) === String(year));
    }

    if (featured === 'true') {
      toppers = toppers.filter(t => t.is_featured);
    }

    if (search) {
      const q = search.toLowerCase();
      toppers = toppers.filter(t =>
        t.student_name.toLowerCase().includes(q) ||
        t.rank.toLowerCase().includes(q) ||
        t.exam_name.toLowerCase().includes(q) ||
        (t.college_placed && t.college_placed.toLowerCase().includes(q))
      );
    }

    // Attach vertical name
    const enriched = toppers.map(t => {
      const vertical = db.findById('verticals', t.vertical_id);
      return {
        ...t,
        vertical_name: vertical ? vertical.vertical_name : 'General Vertical',
        vertical_code: vertical ? vertical.vertical_code : ''
      };
    });

    // Sort featured first, then year descending
    enriched.sort((a, b) => {
      if (b.is_featured !== a.is_featured) return b.is_featured ? 1 : -1;
      return b.year - a.year;
    });

    res.json({
      total: enriched.length,
      toppers: enriched
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch toppers' });
  }
}

function getTopperById(req, res) {
  try {
    const { id } = req.params;
    const topper = db.findById('vertical_toppers', id);
    if (!topper) return res.status(404).json({ error: 'Topper not found' });
    const vertical = db.findById('verticals', topper.vertical_id);

    res.json({
      ...topper,
      vertical_name: vertical ? vertical.vertical_name : ''
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch topper details' });
  }
}

function addTopper(req, res) {
  try {
    const data = req.body;
    if (!data.student_name || !data.rank || !data.vertical_id) {
      return res.status(400).json({ error: 'Student name, rank, and vertical are required' });
    }

    const created = db.insert('vertical_toppers', {
      id: `top-${Date.now()}`,
      vertical_id: data.vertical_id,
      student_name: data.student_name,
      rank: data.rank,
      exam_name: data.exam_name || 'All India Entrance',
      batch_name: data.batch_name || 'Regular Classroom Batch',
      year: Number(data.year || new Date().getFullYear()),
      photo_url: data.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      video_url: data.video_url || null,
      testimonial: data.testimonial || 'Outstanding faculty support and structured tests helped me secure top rank.',
      college_placed: data.college_placed || 'Premier Institute',
      salary_package: data.salary_package || 'High Honors',
      score_details: data.score_details || 'Top Tier',
      is_featured: data.is_featured ? 1 : 0
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add topper' });
  }
}

function updateTopper(req, res) {
  try {
    const { id } = req.params;
    const updated = db.update('vertical_toppers', id, req.body);
    if (!updated) return res.status(404).json({ error: 'Topper not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update topper' });
  }
}

function deleteTopper(req, res) {
  try {
    const { id } = req.params;
    const deleted = db.delete('vertical_toppers', id);
    if (!deleted) return res.status(404).json({ error: 'Topper not found' });
    res.json({ message: 'Topper deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete topper' });
  }
}

module.exports = {
  getAllToppers,
  getTopperById,
  addTopper,
  updateTopper,
  deleteTopper
};
