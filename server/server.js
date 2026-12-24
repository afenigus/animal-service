const { Item } = require("./models");
const AppErorr = require("./utils/appError");
const { errHandling } = require("./utils/errorController");

const express = require("express");
const { Sequelize } = require("sequelize");
// const itemRouter = require("./router/ItemRouter");
const userRouter = require("./router/LoginRouter");

// const purchaseRouter = require("./router/purchaseRouter");
const supplierRouter = require("./router/SupplierRouter");
const customerRouter = require("./router/CustomerRouter");
const vaccineRouter = require("./router/VaccineRouter");
// const creditRouter = require("./router/CreditRouter");
// const paymentRouter = require("./router/PaymentRouter");
// const paymentAdvancedRouter = require("./router/PaymentAdvancedRouter");
// const dipositRouter = require("./router/DipositRouter");
// const listOfPrintRouter = require("./router/ListOfPrintRouter");
// const printerOfCustomerRouter = require("./router/PrinterOfCustomerRouter");
// const licenseRouter = require("./router/LicenseRouter");
// const orderRouter = require("./router/OrderRouter");
// const recordRouter = require("./router/RecordRouter");
const diseaseRouter = require("./router/DiseaseRouter");
// const creditedRouter = require("./router/CreditedRouter");
const loginRouter = require("./router/LoginRouter");
const cors = require("cors");
const sequelize = new Sequelize("goat", "postgres", "aastu@11", {
  host: "localhost",
  dialect: "postgres",
  // port: 5433,
});

const app = express();
app.use(cors());
app.use(express.json());

sequelize.authenticate().then(() => {
  console.log("Connection has been established successfully.");
});

//
app.use("/users", userRouter);

// app.use("/items", itemRouter);
app.use("/supplier", supplierRouter);
// app.use("/purchase", purchaseRouter);
app.use("/customer", customerRouter);
app.use("/vaccination", vaccineRouter);
// app.use("/credit", creditRouter);
// app.use("/payment", paymentRouter);
// app.use("/paymentAdvanced", paymentAdvancedRouter);
// app.use("/diposit", dipositRouter);
// app.use("/listOfPrinter", listOfPrintRouter);
// app.use("/printerOfCustomer", printerOfCustomerRouter);
// app.use("/license", licenseRouter);
// app.use("/order", orderRouter);
// app.use("/record", recordRouter );
app.use("/disease", diseaseRouter );
// app.use("/credited", creditedRouter );
app.use("/login", loginRouter);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Backend is working",
  });
});
app.use( (req, res, next) => {
  return next(new AppErorr("Page is not found", 404));
});
app.use(errHandling);
app.listen(8000, () => {
  console.log("server is running on port 8000");
});
