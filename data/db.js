const mysql = require('mysql2');
const db = mysql.createConnection({
  host: "database-1.crewsw8yit5w.eu-north-1.rds.amazonaws.com",
  user: "admin",
  password: "Abithaa2212",
  database: "cloud1",
});

db.connect((err)=>{
    if(err){
        console.error('Error connecting to database:',err.message);
        return;
    }else{
        console.log('connected to databse');
    }
});
module.exports=Connection;