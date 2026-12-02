const { Disease } = require("../models");
const catchAsync = require("../utils/catchAsync");
exports.createDisease = catchAsync(async (req, res) => {
    const disease = await Disease.create(req.body);
    res.status(201).json({
      status: "success",
      data: disease,
    });
  });
  exports.getDiseases = catchAsync(async (req, res) => {
    const { limit, page } = req.query;
    const limit2 = limit || 10;
    const page2 = page ||1
    const offset = (page2 - 1) * limit || 0;
    const diseases = await Disease.findAll({
      order: [["createdAt", "ASC"]],
      limit: limit2,
      offset: offset,
    });
    const count = await Disease.count();
    res.status(200).json({
      status: "success",
      data: diseases,
      length: count,
    });
  });
  exports.getDisease = async (req, res) => {
    const disease = await Disease.findByPk(req.params.id, { });
    res.status(200).json({
      status: "success",
      data: disease,
    });
  };
  exports.updateDisease = catchAsync(async (req, res) => {
    const { id } = req.params;
    const disease = await Disease.findByPk(id);
    await  disease.update(req.body);
    res.status(201).json({
      status: "success",
      data: disease,
    });
  }); 
  exports.deleteDisease= catchAsync(async (req, res) => {
    const id = req.params.id;
    const disease = await Disease.findByPk(id);
    await disease.destroy();
    res.status(200).json({
      status: "seccess",
      data: disease,
    });
  });