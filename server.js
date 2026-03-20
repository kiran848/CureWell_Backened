const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const colors = require('colors');

dotenv.config({ path: './src/config/config.env' });
connectDB();

const app = express();



app.use(cors());
app.use(express.json());

const doctorroutes = require('./src/api/routes/DoctorRoute');
const specializationroutes=require('./src/api/routes/SpecializationRoute');
const surgeryroutes=require('./src/api/routes/SurgeryRoute');
const doctorspecializationroutes=require('./src/api/routes/DoctorSpecializationRoute');

app.use('/api/doctors', doctorroutes);
app.use('/api/specializations',specializationroutes);
app.use('/api/surgeries',surgeryroutes);
app.use('/api/doctor-specializations',doctorspecializationroutes);


app.get("/", (req, res) => {
  res.send("Hospital API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});