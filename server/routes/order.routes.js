const express = require('express');
const router = express.Router();
const Order = require('../models/order.model');
const Table = require('../models/table.model');
const Product = require('../models/product.model');

// KRIJO një porosi të re
router.post('/', async (req, res) => {
  const { tableId, items } = req.body;

  try {
    const table = await Table.findById(tableId);
    if (!table) {
      return res.status(404).json({ message: 'Tavolina nuk u gjet' });
    }
    if (table.status === 'e zënë') {
      return res.status(400).json({ message: 'Kjo tavolinë tashmë ka një porosi aktive' });
    }

    let totalAmount = 0;
    const processedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Produkti me ID ${item.productId} nuk u gjet` });
      }
      processedItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        notes: item.notes
      });
      totalAmount += product.price * item.quantity;
    }

    const newOrder = new Order({
      table: tableId,
      items: processedItems,
      totalAmount: totalAmount
    });
    
    const savedOrder = await newOrder.save();

    table.status = 'e zënë';
    table.currentOrderId = savedOrder._id;
    await table.save();
    
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// MERR një porosi specifike (p.sh. porosinë aktive të një tavoline)
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product').populate('table');
    if (!order) {
      return res.status(404).json({ message: 'Porosia nuk u gjet' });
    }
    res.json(order);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
});

// SHTO produkte të reja në një porosi ekzistuese
router.put('/:id/add-items', async (req, res) => {
  const { items } = req.body;

  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Porosia nuk u gjet' });
    }
    if (order.status !== 'e hapur') {
      return res.status(400).json({ message: 'Nuk mund të shtohen produkte në një porosi të mbyllur ose të anuluar' });
    }

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Produkti me ID ${item.productId} nuk u gjet` });
      }

      const existingItem = order.items.find(i => i.product.toString() === item.productId);

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        order.items.push({
          product: product._id,
          quantity: item.quantity,
          price: product.price,
          notes: item.notes
        });
      }
    }
    
    // Rillogarit totalin
    order.totalAmount = order.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// MBYLL një porosi (Paguaj faturën)
router.put('/:id/close', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Porosia nuk u gjet' });
        }
        if (order.status !== 'e hapur') {
            return res.status(400).json({ message: 'Kjo porosi tashmë është mbyllur ose anuluar' });
        }

        order.status = 'e mbyllur';
        const closedOrder = await order.save();

        // Liro tavolinën
        await Table.findByIdAndUpdate(order.table, {
            status: 'e lirë',
            currentOrderId: null
        });

        res.json({ message: 'Porosia u mbyll me sukses', order: closedOrder });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;