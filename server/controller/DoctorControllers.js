const { Doctor } = require("../models");
const catchAsync = require("../utils/catchAsync");
exports.createDoctor = catchAsync(async (req, res) => {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({
      status: "success",
      data: doctor,
    });
  });
  exports.getDoctors = catchAsync(async (req, res) => {
    const { limit, page } = req.query;
    const limit2 = limit || 10;
    const page2 = page ||1
    const offset = (page2 - 1) * limit || 0;
    const doctors = await Doctor.findAll({
      order: [["createdAt", "ASC"]],
      limit: limit2,
      offset: offset,
    });
    const count = await Doctor.count();
    res.status(200).json({
      status: "success",
      data: doctors,
      length: count,
    });
  });
  exports.getDoctor = async (req, res) => {
    const doctor = await Doctor.findByPk(req.params.id, { });
    res.status(200).json({
      status: "success",
      data: doctor,
    });
  };
  exports.updateDoctor = catchAsync(async (req, res) => {
    const { id } = req.params;
    const doctor = await Doctor.findByPk(id);
    await  doctor.update(req.body);
    res.status(201).json({
      status: "success",
      data: doctor,
    });
  }); 
  exports.deleteDoctor= catchAsync(async (req, res) => {
    const id = req.params.id;
    const doctor = await Doctor.findByPk(id);
    await doctor.destroy();
    res.status(200).json({
      status: "seccess",
      data: doctor,
    });
  });