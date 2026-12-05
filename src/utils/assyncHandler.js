const assyncHandler=(requestHandler)=>{
    (req,res,next)=>{
        Promise.resolve(requestHandler).catch((err)=>next(err)).
        catch((err)=>next(err))
    }

}
export {assyncHandler}

// const assyncHandler=(fn)=>assync(req,res,next) => {
//     try{

//     }catch(error){
//         res.status(err,code|| 500).json({
//             success:false,
//             message:err.message 
//         })
//     }

// } 