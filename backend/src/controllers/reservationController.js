let reservationsDB = [];

exports.createReservation = (req, res) => {
  const { bike_id, date, bike_name, icon, price } = req.body;
  const user_id = req.userId;

  if (!bike_id || !date) {
    return res.status(400).json({ error: 'Identificador do veículo ou data em falta.' });
  }

  const conflito = reservationsDB.find(r => 
    r.bike_id === bike_id && 
    r.date === date && 
    (r.status === 'pendente' || r.status === 'aprovado' || r.status === 'ativa')
  );

  if (conflito) {
    return res.status(409).json({ error: 'Esta bicicleta já se encontra reservada para este dia.' });
  }

  const novaReserva = {
    id: `res-${Date.now()}`,
    user_id,
    bike_id,
    name: bike_name,
    icon: icon || '🚲',
    price,
    date,
    status: 'pendente'
  };

  reservationsDB.unshift(novaReserva);
  return res.status(201).json({ message: 'Reserva solicitada!', reservation: novaReserva });
};

exports.getUserReservations = (req, res) => {
  const user_id = req.userId;
  const filtradas = reservationsDB.filter(r => r.user_id === user_id);
  return res.status(200).json(filtradas);
};

exports.getAllReservationsForAdmin = (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Acesso restrito ao Painel Admin.' });
  }
  return res.status(200).json(reservationsDB);
};

exports.cancelReservation = (req, res) => {
  const { id } = req.params;
  const user_id = req.userId;

  const reserva = reservationsDB.find(r => r.id === id);
  if (!reserva) return res.status(404).json({ error: 'Reserva não encontrada.' });

  if (reserva.user_id !== user_id && req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Não tens permissão para cancelar.' });
  }

  reserva.status = 'cancelado';
  return res.status(200).json({ message: 'Reserva cancelada com sucesso.', reservation: reserva });
};

exports.updateStatusByAdmin = (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Operação exclusiva da administração.' });
  }

  const { id } = req.params;
  const { status } = req.body;

  const reserva = reservationsDB.find(r => r.id === id);
  if (!reserva) return res.status(404).json({ error: 'Reserva não encontrada.' });

  reserva.status = status.toLowerCase();
  return res.status(200).json({ message: `Estado alterado para ${status}.`, reservation: reserva });
};