// const Product = require("../models/product.model");
const productModel = require("../models/product.model");


//API Logic Funcitons

// method: POST
// Process: create a new Product
// route : public
const createProduct = async (req, res) =>{
    try{
      
        const newProduct = await productModel.create(req.body);

        res.status(201).json({message: "Product Created"});

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

// method: GET
// Process: getting all Products
// route : public
const getallProduct = async (req, res) =>{
    try{
        const products = await productModel.find();

        res.status(200).json(products);

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

// method: PUT
// Process: update the existing product details
// route : public
const updateProduct = async (req, res) =>{
    try{
        const updatedProduct = await productModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        if(!updatedProduct){
            return res.status(404).json({success: false, message: " Product Not Found"})
        }

        res.status(200).json({success: true, message: "Product Updated"})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}


// method: DELETE
// Process: Delete the respective product
// route : public
const deleteProduct = async (req, res) =>{
    try{
        const deletedProduct = await productModel.findByIdAndDelete(req.params.id);
        
        if(!deletedProduct){
            return res.status(404).json({success: false, message: " Product Not Deleted"})
        }
       
        res.status(200).json({success: true, message: "Product Deleted"})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

// method: GET
// Process: search the product based on the user requirement
// route : public
const getProductById = async (req, res) => {
    try
    {
    const product = await productModel.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({message: "Product not found"});
    }

    res.json(product);
    } 
    catch (err) 
    {
        res.status(500).json({
        message: err.message
    });
    }
};

// method: GET
// Process: search the product based on the user requirement
// route : public
const searchProducts = async (req, res) => {
    let result = await productModel.find();

    // Filter by category
    if (req.query.category) {
        result = result.filter(
            item =>
                item.category.toLowerCase() ===
                req.query.category.toLowerCase()
        );
    }


    // Search by item name
    if (req.query.title) {
        result = result.filter(item =>
            item.title
                .toLowerCase()
                .includes(req.query.title.toLowerCase())
        );
    }

    // Sort
    if (req.query.sort) {
        switch (req.query.sort) {
            case "title":
                result.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            case "price":
                result.sort((a, b) =>
                    a.price - b.price
                );
                break;

            case "stock":
                result.sort((a, b) =>
                    a.stock - b.stock
                );
                break;
        }
    }

    res.status(200).json({
        message: "Items fetched successfully",
        data: result
    });
};


module.exports = {createProduct, getallProduct, updateProduct, deleteProduct, getProductById, searchProducts };