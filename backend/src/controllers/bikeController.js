let bikesDB = [
  { id: '1', name: 'E-Bike Mindelo Pro', type: 'Elétrica', price: '1.500 CVE/dia', battery: '100% (60km)', icon: '⚡', desc: 'Perfeita para subir o Monte Verde.' },
  { id: '2', name: 'Mountain Bike Trail', type: 'Montanha', price: '1.200 CVE/dia', battery: 'Manual', icon: '⛰️', desc: 'Ideal para trilhos de terra batida.' }
];

exports.getAllBikes = (req, res) => {
  return res.status(200).json(bikesDB);
};

exports.addBike = (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Apenas Administradores podem registar frota.' });
  }

  const { name, type, price, battery, icon, desc } = req.body;

  if (!name || !price || !desc) {
    return res.status(400).json({ error: 'Faltam campos obrigatórios.' });
  }

  const novaBike = {
    id: `bike-${Date.now()}`,
    name,
    type: type || 'Urbana',
    price: price.includes('CVE') ? price : `${price} CVE/dia`,
    battery: battery || 'Manual',
    icon: icon || '🚲',
    desc
  };

  bikesDB.unshift(novaBike);
  return res.status(201).json({ message: 'Bicicleta adicionada com sucesso!', bike: novaBike });
};