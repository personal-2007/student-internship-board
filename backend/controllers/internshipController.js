import Internship from "../models/Internship.js";

export function detailContent(internship) {
  const descriptions = {
    "INT-101": ["Build and improve responsive user interfaces.", ["Develop reusable components", "Test layouts across devices", "Collaborate with designers and developers"], "Applications are reviewed on a rolling basis."],
    "INT-102": ["Build APIs and reliable integration services.", ["Design REST endpoints", "Write automated tests", "Document API behaviour"], "No prior professional experience is required."],
    "INT-103": ["Create inclusive, user-focused digital experiences.", ["Conduct user research", "Build interface prototypes", "Review accessibility"], "Bring examples or a portfolio link if available."],
    "INT-104": ["Turn business data into clear, useful insights.", ["Clean and analyse datasets", "Create reports and visualisations", "Present findings"], "Applications should demonstrate curiosity and clear communication."],
    "INT-105": ["Support security operations and incident monitoring.", ["Review logs and alerts", "Assist with basic investigations", "Document security findings"], "A learner mindset and responsible approach are essential."]
  };
  const [description, responsibilities, applicationInfo] = descriptions[internship.id] || [
    `Join the ${internship.title} team and gain practical experience.`,
    ["Learn through assigned project work", "Collaborate with mentors", "Share progress and outcomes"],
    "Applications are reviewed on a rolling basis."
  ];
  return { description, responsibilities, applicationInfo };
}

export async function listInternships(req, res, next) {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
    const filter = {};
    if (req.query.search) {
      const search = String(req.query.search).trim();
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { domain: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { skills: { $elemMatch: { $regex: search, $options: "i" } } }
      ];
    }
    if (req.query.domain) filter.domain = req.query.domain;
    if (req.query.mode) filter.mode = req.query.mode;
    if (req.query.location) filter.location = req.query.location;

    const total = await Internship.countDocuments(filter);
    const internships = await Internship.find(filter)
      .sort({ id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      status: "success",
      data: internships,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    next(error);
  }
}

export async function getInternship(req, res, next) {
  try {
    const internship = await Internship.findOne({ id: req.params.id }).lean();
    if (!internship) {
      return res.status(404).json({ status: "error", message: "Internship not found", data: [] });
    }
    res.json({
      status: "success",
      data: [{ ...internship, ...detailContent(internship) }],
      pagination: null
    });
  } catch (error) {
    next(error);
  }
}
