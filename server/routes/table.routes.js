const express = require('express');
const router = express.Router();
const Table = require('../models/table.model');
const Order = require('../models/order.model');

// MERR të gjitha tavolinat
router.get('/', async (req, res) => {
  try {
    const tables = await Table.find().populate('currentOrderId');
    res.json(tables);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// KRIJO një tavolinë të re
router.post('/', async (req, res) => {
  const table = new Table({
    name: req.body.name,
  });

  try {
    const newTable = await table.save();
    res.status(201).json(newTable);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// TRANSFERO porosinë nga një tavolinë në tjetrën
router.post('/transfer', async (req, res) => {
  const { fromTableId, toTableId } = req.body;

  try {
    const fromTable = await Table.findById(fromTableId);
    const toTable = await Table.findById(toTableId);

    if (!fromTable || !toTable) {
      return res.status(404).json({ message: 'Njëra ose të dyja tavolinat nuk u gjetën.' });
    }

    if (!fromTable.currentOrderId) {
      return res.status(400).json({ message: 'Tavolina burim nuk ka porosi aktive për të transferuar.' });
    }

    if (toTable.status === 'e zënë') {
      return res.status(400).json({ message: 'Tavolina destinacion është tashmë e zënë.' });
    }

    const orderId = fromTable.currentOrderId;
    
    // 1. Përditëso porosinë me ID-në e tavolinës së re
    await Order.findByIdAndUpdate(orderId, { table: toTableId });

    // 2. Liro tavolinën e vjetër
    fromTable.status = 'e lirë';
    fromTable.currentOrderId = null;
    await fromTable.save();

    // 3. Zë tavolinën e re
    toTable.status = 'e zënë';
    toTable.currentOrderId = orderId;
    await toTable.save();

    res.json({ message: 'Porosia u transferua me sukses.' });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;