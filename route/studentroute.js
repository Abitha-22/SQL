const express=require('express');
const router=express.Router();
const studentController=require('../controller/student.controller');
const logger =require('../middleware/student.middleware');
router.get("/", logger, studentController.getStudents);
router.post('/add',logger,studentController.addStudent);
router.put("/", logger, studentController.addStudent);
module.exports=router;