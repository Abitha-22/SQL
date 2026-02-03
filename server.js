const express=require('express');
const app=express();
app.use(express.json);
const studentRoutes=require('./route/student.route');
app.use('/student',studentRoutes);

app.listen(5000,()=>{
    console.log('server is running on the port http"//locahost:5000');
})