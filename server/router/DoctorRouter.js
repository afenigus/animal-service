const express = require("express");
const {
 createDoctor,deleteDoctor,getDoctor,getDoctors,updateDoctor
} = require("../controller/DoctorControllers");

const router = express.Router();


router.route("/").get(getDoctors).post(createDoctor);
router
  .route("/:id")
  .get(getDoctor)
  .patch( updateDoctor)
  .delete( deleteDoctor);

module.exports = router;
