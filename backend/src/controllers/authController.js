const jwt = require('jsonwebtoken');

// Base de dados fixa na memória para testes suaves
let usuariosDB = [
  {
    id: "user-admin",
    nome: "Administrador",
    apelido: "RentABike",
    email: "admin@gmail.com",
    password: "123",
    role: "admin"
  },
  {
    id: "user-cliente",
    nome: "Juary",
    apelido: "Lima",
    email: "juary@gmail.com",
    password: "123",
    role: "client"
  }
];

exports.register = async (req, res) => {
  try {
    const { nome, apelido, email, password } = req.body;

    if (!nome || !email || !password) {
      return res.status(400).json({ error: 'Preencha os campos obrigatórios.' });
    }

    // Definir uma string segura fora do objeto para não quebrar a sintaxe
    const apelidoDefinido = apelido ? apelido : '';

    const novoUsuario = {
      id: "user-" + Date.now(),
      nome: nome,
      apelido: apelidoDefinido,
      email: email,
      password: password, 
      role: 'client' 
    };

    usuariosDB.push(novoUsuario);
    const token = jwt.sign({ id: novoUsuario.id, role: novoUsuario.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({ message: 'Conta criada!', token, role: novoUsuario.role });
  } catch (error) {
    return res.status(500).json({ error: 'Erro no registo.' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = usuariosDB.find(u => u.email === email);
    if (!usuario) {
      return res.status(400).json({ error: 'Utilizador não encontrado.' });
    }

    if (usuario.password !== password) {
      return res.status(400).json({ error: 'Palavra-passe incorreta.' });
    }

    const token = jwt.sign({ id: usuario.id, role: usuario.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    return res.status(200).json({ token, role: usuario.role, nome: usuario.nome });
  } catch (error) {
    return res.status(500).json({ error: 'Erro no login.' });
  }
};