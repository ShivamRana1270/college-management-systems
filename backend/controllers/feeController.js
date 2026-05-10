import Fee from "../models/Fee.js";

// Add Fee
export const addFee = async (req, res) => {
  try {
   console.log("FEE BODY RECIEVED:",req.body);

    const fee = await Fee.create(req.body);

    res.status(201).json(fee)
  } catch (error) {
    console.error("FEE SAVE BACKEND ERROR:",error.message);
    res.status(500).json({ error: error.message });
  }
};

// // Get All Fees
export const getFees = async (req, res) => {
  try {
    const fees = await Fee.find();
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// Delete Fee
export const deleteFee = async (req, res) => {
  try {
    await Fee.findByIdAndDelete(req.params.id);
    res.json({ message: "Fee Record Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
