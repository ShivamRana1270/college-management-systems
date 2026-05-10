
import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import Department from "../models/Department.js";
import Fee from "../models/Fee.js";

export const getDashboardStats=async (req, res)=>{
    try{
        const totalStudents=await Student.countDocuments();
        const totalTeachers=await Teacher.countDocuments();
        const totalDepartments=await Department.countDocuments();
         
       const totalFeesResult = await Fee.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);
        const totalFees = totalFeesResult.length > 0 ? totalFeesResult[0].total : 0;

        res.json({
            totalStudents,
            totalTeachers,
            totalDepartments,
            fees:totalFees
            
        });
    } catch(error){

    
    res.status(500).json({error:error.message});
    }
}