const express = require('express');
const router = express.Router();
const Controller = require('../controllers/controllers');
const multer = require('multer');
const path = require('path');

router.get('/', Controller.getAll);
router.get('/add', Controller.getAddBrainrot);
router.post('/add', Controller.postAdd); 

router.get('/edit/:id', Controller.getEditForm);
router.post('/edit/:id', Controller.postEdit);
router.get('/delete/:id', Controller.getDeleteConfirm); 
router.post('/delete/:id', Controller.postDelete); 

module.exports = router;