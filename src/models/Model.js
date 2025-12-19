const { ObjectId } = require('mongodb');
const { getDB } = require('../data/connection');

async function getAllBrainrots(search = '', sort = 'newest') {
    const db = getDB();
    const query = search ? { title: new RegExp(search, 'i') } : {};
    const sortOrder = sort === 'oldest' ? 1 : -1;

    return await db.collection('brainrots')
        .find(query)
        .sort({ createdAt: sortOrder })
        .toArray();
}

async function getBrainrotById(id) {
    const db = getDB();
    return await db.collection('brainrots').findOne({ _id: new ObjectId(id) });
}

async function addBrainrot(title, content) { 
    const db = getDB();
    await db.collection('brainrots').insertOne({ 
        title, 
        content, 
        createdAt: new Date() 
    });
}

async function updateBrainrot(id, title, content) {
    const db = getDB();
    await db.collection('brainrots').updateOne(
        { _id: new ObjectId(id) },
        { $set: { title, content } }
    );
}

async function deleteBrainrot(id) {
    const db = getDB();
    await db.collection('brainrots').deleteOne({ _id: new ObjectId(id) });
}

module.exports = { getAllBrainrots, getBrainrotById, addBrainrot, updateBrainrot, deleteBrainrot };