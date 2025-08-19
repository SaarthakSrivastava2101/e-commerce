const router = require('express').Router();
const Model = require('../models/Product');

router.get('/', async (req,res)=>{
  res.json(await Model.find());
});

router.post('/', async (req,res)=>{
  const obj = new Model(req.body);
  await obj.save();
  res.status(201).json(obj);
});

router.get('/:id', async (req,res)=>{
  const obj = await Model.findById(req.params.id);
  obj ? res.json(obj) : res.status(404).json({message:'Not found'});
});

router.put('/:id', async (req,res)=>{
  const obj = await Model.findByIdAndUpdate(req.params.id, req.body, {new:true});
  obj ? res.json(obj) : res.status(404).json({message:'Not found'});
});

router.delete('/:id', async (req,res)=>{
  const ok = await Model.findByIdAndDelete(req.params.id);
  ok ? res.json({message:'Deleted'}) : res.status(404).json({message:'Not found'});
});

module.exports = router;
