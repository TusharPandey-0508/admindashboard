import { User,Product } from "./models";
import { connectToDB } from "./utils";

export const fetchUsers = async (q, page) => {
  const regex = new RegExp(q, "i");
  const ITEM_PER_PAGE = 2;

  try {
    // Await the database connection
    await connectToDB();

    // Await the document count
    const count = await User.countDocuments({ username: { $regex: regex } });
    console.log("Count of users:", count);

    // Fetch users with pagination
    const users = await User.find({ username: { $regex: regex } })
      .limit(ITEM_PER_PAGE)
      .skip(ITEM_PER_PAGE * (page - 1));

    console.log("Fetched users:", users);
    return { count, users };

  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error(`Failed to Fetch user! Details: ${error.message}`);
  }
};



//To fetch the single User
export const fetchUser = async (id) => {
  

  try {
    // Await the database connection
    await connectToDB();

    

    // Fetch users with pagination
    const user = await User.findById(id);
    return user;

  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error(`Failed to Fetch user! Details: ${error.message}`);
  }
};



export const fetchProducts = async (q, page) => {
  const regex = new RegExp(q, "i");
  const ITEM_PER_PAGE = 2;

  try {
    // Await the database connection
    await connectToDB();

    // Await the document count
    const count = await Product.countDocuments({ title: { $regex: regex } });
    console.log("Count of users:", count);

    // Fetch users with pagination
    const products = await Product.find({ title: { $regex: regex } })
      .limit(ITEM_PER_PAGE)
      .skip(ITEM_PER_PAGE * (page - 1));

   
    return { count, products };

  } catch (error) {
    console.error('Error fetching users:', error);
    // throw new Error(`Failed to Fetch user! Details: ${error.message}`);
  }
};


//Fetching the single Product

export const fetchProduct = async (id) => {
  

  try {
    // Await the database connection
    await connectToDB();

    

    // Fetch users with pagination
    const product = await Product.findById(id);
    return product;

  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error(`Failed to Fetch product! Details: ${error.message}`);
  }
};