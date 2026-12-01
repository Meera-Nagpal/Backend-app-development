//require('dotenv').config

import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});

console.log("MongoDB URL loaded:", !!process.env.MONGODB_URL);

connectDB()

.then(()=>{
  app.listen(process.env.PORT || 8000,()=>{
    console.log(`Server is running at port : ${process.env.PORT}`);
    
  })
})
.catch((error)=>{
  console.log("MONGO db connection failed");
  
})



// const connectDB=async()=>{
//     try{
// await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
// console.log('\nMongoDB connected !! DB HOST: ${connectionInstance.connection.host}');

//     }
//     catch(error){
//         console.log("MONGODB connection error",error);
//         process.exit(1);
        

//     }
// }

// export default connectDB














// const app=express()
// (assync() => {
//     try {
//       await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//       app.on("error",()=>{
//         console.log("Error: ",error);
//         throw error
//       })
//       app.listen(process.env.PORT,()=>{
//         console.log(`App is listening on port ${process.env.PORT}`);
        
//       })
//     }
//     catch(error){
//  console.error("ERROR: ",error)
//  throw error
//     }

// })()