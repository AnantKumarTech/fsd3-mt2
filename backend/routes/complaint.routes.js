const router = require("express").Router();
const controller = require("../controllers/complaint.controller");
router.post("/", controller.createComplaint);
router.get("/", controller.getComplaints);
router.get("/:id", controller.getComplaintById);
router.put("/:id", controller.updateComplaint);
router.delete("/:id", controller.deleteComplaint);
module.exports = router;
