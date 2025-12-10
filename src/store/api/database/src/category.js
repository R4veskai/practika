const express = require('express');
const { Category, Product } = require('../database/models');
const router = express.Router();

router.get('/all', async (req, res) => {
    const categories = await Category.findAll();
    res.json(categories);
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    
    if (isNaN(id)) {
        return res.status(400).json({ message: 'Неверный ID' });
    }
    
    const category = await Category.findByPk(+id);
    if (!category) {
        return res.status(404).json({ message: 'Категория не найдена' });
    }
    
    const products = await Product.findAll({ where: { categoryId: +id } });
    
    res.json({
        category,
        products
    });
});

module.exports = router;