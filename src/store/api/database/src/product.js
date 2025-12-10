const express = require('express');
const { Product } = require('../database/models');
const router = express.Router();

router.get('/all', async (req, res) => {
    const products = await Product.findAll();
    res.json(products);
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    
    if (isNaN(id)) {
        return res.status(400).json({ message: 'Неверный ID' });
    }
    
    const product = await Product.findByPk(+id);
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    res.json(product);
});

router.get('/category/:id', async (req, res) => {
    const { id } = req.params;
    
    if (isNaN(id)) {
        return res.status(400).json({ message: 'Неверный ID' });
    }
    
    const products = await Product.findAll({ where: { categoryId: +id } });
    res.json(products);
});

module.exports = router;