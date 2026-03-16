const getProfile = (req, res) => {
  const profile = {
    name: "Juan Saltiva",
    role: "Full Stack Developer",
    stack: ["React", "Node.js", "PostgreSQL", "Java"],
    description: "Desarrollador con enfoque en arquitectura de sistemas y resolución de problemas técnicos.",
    experience: [
      "Sistema de Gestión de Licencias",
      "Sistema de Ventas Offline"
    ]
  };

  res.status(200).json(profile);
};

module.exports = { getProfile };