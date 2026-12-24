const express = require("express");
const {
 createVaccine,deleteVaccine,getVaccine,getVaccines,updateVaccine
} = require("../controller/VaccineControllers");

const router = express.Router();


router.route("/").get(getVaccines).post(createVaccine);
router
  .route("/:id")
  .get(getVaccine)
  .patch( updateVaccine)
  .delete( deleteVaccine);

module.exports = router;
