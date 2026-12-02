const express = require("express");
const {
 createDisease,deleteDisease,getDisease,getDiseases,updateDisease
} = require("../controller/DiseaseControllers");

const router = express.Router();


router.route("/").get(getDiseases).post(createDisease);
router
  .route("/:id")
  .get(getDisease)
  .patch( updateDisease)
  .delete( deleteDisease);

module.exports = router;
