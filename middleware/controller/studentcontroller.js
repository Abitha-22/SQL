const db=require('../data/db');
exports.getStudents=(req,res)=>{
    db.querry('SELECT * FROM cloud1',(err,results)=>{
        if(err){
            console.error('Error fetching students:',err.message);
            return res.status(500).json({error:'Internal server Error'});
        }
        res.json(results);
    });
};

 
exports.addStudent=(req,res)=>{
    const{id,name,depart}=req.body;
    const query='INSERT INTO cloud1(id,name,depart)VALUES(?,?,?)';
    db.query(query,[id,name,depart],(err,results)=>{
        if(err){
            console.error('Error adding student:',err.message);
            return res.status(500).json({error: 'Internal Server Error'});
        }
        res.status(201).json({
            message:"student data is added",
            id:results.insertId
        });
    });
};

exports.updateStudent=(req,res)=>{
    const {id}=req.params;
    const {name,depart}=req.body;
    const query='UPDATE cloud1 name=?,depart=? WHERE id=?';
    db.query(query,[name,depart,id],(err,results)=>{
        if(err){
            console.error("error updating student:", err.message);
            return res.status(500).json({error: "Internal server error" });
        };
        if(results.affectRows===0){
            return res.status(404).json({message: "student not found" });
        }
        res.json({
            message:'student data is updated'
        });
})
}

exports.deleteStudent=(req,res)=>{
    const {id}=req.params;
    const query='DELETE FROM cloud1 WHERE id=?';
    db.query(query,[id],(err,results)=>{
        if(err){
            console.error("error deleting student:", err.message);
            return res.status(500).json({error: "Internal server error" });
        };
        if(results.affectRows===0){
            return res.status(404).json({message: "student not found" });
        }
        res.json({
            message:'student data is deleted'
        });
});
}