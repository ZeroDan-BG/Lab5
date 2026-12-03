const express = require('express');
const router = express.Router();
const db = require('../config/db'); //pool import

//1 get all products
router.get('/getProducts', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM produit');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur lors de la récupération des produits', details: err.message });
    }
});

//2 get single product by id
router.get('/getProduct/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const [rows] = await db.query('SELECT * FROM produit WHERE id = ?', [id]);
        if (rows.length > 0) {
            res.status(200).json({ message: 'Produit trouvé', product: rows[0] });
        } else {
            res.status(200).json({ message: 'Aucun produit trouvé' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur lors de la récupération du produit', details: err.message });
    }
});

//3 create new product
router.post('/createProduct', async (req, res) => {
    const { description, image, prix, details } = req.body;
    try {
        const querySql = 'INSERT INTO produit (description, image, prix, details) VALUES (?, ?, ?, ?)';
        await db.query(querySql, [description, image, prix, details]);
        res.status(201).json({ message: 'Produit créé avec succès' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur lors de la création du produit', details: err.message });
    }
});

//4 update product by id
router.put('/updateProduct/:id', async (req, res) => {
    const id = req.params.id;
    const { description, image, prix, details } = req.body;
    try {
        const querySql = 'UPDATE produit SET description = ?, image = ?, prix = ?, details = ? WHERE id = ?';
        const [result] = await db.query(querySql, [description, image, prix, details, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Aucun produit trouvé avec cet identifiant' });
        }
        res.status(200).json({ message: 'Produit mis à jour avec succès' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur lors de la mise à jour du produit', details: err.message });
    }
});

//5 delete product by id
router.delete('/deleteProduct/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM produit WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Aucun produit trouvé avec cet identifiant' });
        }
        res.status(200).json({ message: 'Produit supprimé avec succès' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erreur lors de la suppression du produit', details: err.message });
    }
});

module.exports = router;