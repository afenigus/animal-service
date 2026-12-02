const { Vaccine } = require("../models");
const catchAsync = require("../utils/catchAsync");
exports.createVaccine = catchAsync(async (req, res) => {
    const vaccine = await Vaccine.create(req.body);
    res.status(201).json({
      status: "success",
      data: vaccine,
    });
  });
  exports.getVaccines = catchAsync(async (req, res) => {
    const { limit, page } = req.query;
    const limit2 = limit || 10;
    const page2 = page ||1
    const offset = (page2 - 1) * limit || 0;
    const vaccines = await Vaccine.findAll({
      order: [["createdAt", "ASC"]],
      limit: limit2,
      offset: offset,
    });
    const count = await Vaccine.count();
    res.status(200).json({
      status: "success",
      data: vaccines,
      length: count,
    });
  });
  exports.getVaccine = async (req, res) => {
    const vaccine = await Vaccine.findByPk(req.params.id, { });
    res.status(200).json({
      status: "success",
      data: vaccine,
    });
  };
  exports.updateVaccine = catchAsync(async (req, res) => {
    const { id } = req.params;
    const vaccine = await Vaccine.findByPk(id);
    await  vaccine.update(req.body);
    res.status(201).json({
      status: "success",
      data: vaccine,
    });
  });
  exports.deleteVaccine= catchAsync(async (req, res) => {
    const id = req.params.id;
    const vaccine = await Vaccine.findByPk(id);
    await vaccine.destroy();
    res.status(200).json({
      status: "seccess",
      data: vaccine,
    });
  });