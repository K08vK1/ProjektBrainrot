const Model = require('../models/Model');

async function getAll(req, res) {
    const search = req.query.search || '';
    const sort = req.query.sort || 'newest';
    
    const brainrots = await Model.getAllBrainrots(search, sort);
    
    res.render('pages/index', { brainrots, search, sort });
}

function getAddBrainrot(req, res) {
    res.render('pages/add');
}

async function postAdd(req, res) {
    const { title, content } = req.body;
    
    await Model.addBrainrot(title, content); 
    res.redirect('/');
}

async function getEditForm(req, res) {
    const brainrot = await Model.getBrainrotById(req.params.id);
    res.render('pages/edit', { brainrot });
}

async function postEdit(req, res) {
    const { title, content } = req.body;
    await Model.updateBrainrot(req.params.id, title, content);
    res.redirect('/');
}

async function getDeleteConfirm(req, res) {
    const brainrot = await Model.getBrainrotById(req.params.id);
    res.render('pages/delete', { brainrot });
}

async function postDelete(req, res) {
    await Model.deleteBrainrot(req.params.id);
    res.redirect('/');
}

module.exports = { getAll, getAddBrainrot, postAdd, getEditForm, postEdit, getDeleteConfirm, postDelete };