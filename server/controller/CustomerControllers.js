const { Sequelize } = require("sequelize");
const { Customer, Item } = require("../models");
const catchAsync = require("../utils/catchAsync");
exports.createCustomer = catchAsync(async (req, res) => {
  const customer = await Customer.create(req.body);
  res.status(201).json({
    status: "success",
    data: customer,
  });
});
exports.getCustomers = catchAsync(async (req, res) => {
  const { limit, page, searchText ,tinNumber} = req.query;
  const limit2 = limit || 10;
  const page2 = page || 1;
  const offset = (page2 - 1) * limit || 0;
  let count;
  let whereCondition = {};
  if (tinNumber && tinNumber !== "undefined") {
    whereCondition.tinNumber = tinNumber;
  }
  const customers = await Customer.findAll({
    order: [["firstName", "ASC"]],
    where: whereCondition,
  });
  res.status(200).json({
    status: "success",
    data: customers,
    length: count,
  });
});
exports.getCustomer = async (req, res) => {
  const customer = await Customer.findByPk(req.params.id, {});
  res.status(200).json({
    status: "success",
    data: customer,
  });
};
exports.updateCustomer = catchAsync(async (req, res) => {
  const { id } = req.params;
  const customer = await Customer.findByPk(id);
  await customer.update(req.body);

  res.status(201).json({
    status: "success",
    data: customer,
  });
});
exports.deleteCustomer = catchAsync(async (req, res, next) => {
  const id = req.params.id;
  const customer = await Customer.findByPk(id);
  await customer.destroy();
  res.status(200).json({
    status: "seccess",
    data: customer,
  });
});
