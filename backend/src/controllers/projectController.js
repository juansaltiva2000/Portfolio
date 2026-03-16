const getProjects = (req, res) => {
  const projects = [
    { id: 1, name: "Sistema de Gestión de Licencias" },
    { id: 2, name: "Sistema de Ventas Offline" }
  ];

  res.status(200).json(projects);
};

const createProject = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "El nombre es obligatorio" });
  }

  res.status(201).json({
    message: "Proyecto creado correctamente",
    project: { id: 3, name }
  });
};

const getProjectById = (req, res) => {
  const { id } = req.params;

  const projects = [
    { id: 1, name: "Sistema de Gestión de Licencias" },
    { id: 2, name: "Sistema de Ventas Offline" }
  ];

  const project = projects.find(p => p.id === parseInt(id));

  if (!project) {
    return res.status(404).json({ error: "Proyecto no encontrado" });
  }

  res.status(200).json(project);
};

module.exports = { getProjects, createProject, getProjectById };