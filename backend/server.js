console.log("Server Starting...");

const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");

const app=express();


/* --------------------
MIDDLEWARE
-------------------- */

app.use(cors());

app.use(express.json());


/* --------------------
MONGODB CONNECTION
-------------------- */

mongoose
.connect(
"mongodb://127.0.0.1:27017/placementDB"
)

.then(()=>{

console.log(
"✅ MongoDB Connected"
);

})

.catch((err)=>{

console.log(
"Mongo Error:",
err
);

});


/* --------------------
SCHEMA
-------------------- */

const studentSchema=
new mongoose.Schema({

name:{
type:String,
required:true
},

email:{
type:String,
required:true
},

phone:{
type:String,
required:true
},

skills:{
type:String,
required:true
},

dept:{
type:String,
required:true
}

});


const Student=
mongoose.model(
"Student",
studentSchema
);



/* --------------------
HOME
-------------------- */

app.get(
"/",

(req,res)=>{

res.json({

message:
"Backend Working 🚀"

});

}
);



/* --------------------
PING
-------------------- */

app.get(
"/ping",

(req,res)=>{

res.json({

status:
"OK"

});

}
);



/* --------------------
REGISTER
-------------------- */

app.post(
"/register",

async(
req,
res
)=>{

try{

const student=
new Student(
req.body
);

await student.save();

res.json({

message:
"Student Registered Successfully"

});

}

catch(err){

res.status(500).json({

error:
err.message

});

}

}
);



/* --------------------
GET STUDENTS
-------------------- */

app.get(
"/students",

async(
req,
res
)=>{

try{

const students=
await Student.find();

res.json(
students
);

}

catch(err){

res.status(500).json({

error:
err.message

});

}

}
);



/* --------------------
DELETE
-------------------- */

app.delete(
"/students/:id",

async(
req,
res
)=>{

try{

await Student.findByIdAndDelete(
req.params.id
);

res.json({

message:
"Deleted"

});

}

catch(err){

res.status(500).json({

error:
err.message

});

}

}
);



/* --------------------
START SERVER
-------------------- */

app.listen(
3000,

()=>{

console.log(
"🔥 Server Started"
);

console.log(
"http://localhost:3000"
);

}
);