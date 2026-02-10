import express from "express";
import multer from "multer";
import Product from "../models/Product.js";

const router=express.Router();
const storage =multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)

});
const upload = multer({ storage });
// CREATE
router.post("/", upload.single("image"), async (req, res) => {
  const { name, price, description } = req.body;
  const image = req.file?.filename || "";
  const newProduct = new Product({ name, price, description, image });
  await newProduct.save();
    console.log({ name, price, description, image });

  res.json(newProduct);
});



router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});



router.get("/:id",async(req,res)=>{
const products= await  Product.findById(req.params.id);
res.json(products);
});

router.put("/:id",upload.single("image"),async(req,res)=>{
   const { name, price,description} = req.body;
    const image = req.file?.filename;
  const updateData = {
    name,
    price,
    description,
  };

 if (image) {
    updateData.image = image; // only update if new image was uploaded
  }



  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Update failed' });
  } 

});

router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});
export default router;
