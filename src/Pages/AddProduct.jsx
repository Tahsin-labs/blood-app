import axios from "axios";
import { useState } from "react";

const AddProduct = () => {
  const [showHome, setShowHome] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const category = form.category.value;
    const price = form.price.value;
    const quantity = form.quantity.value;
    const payment = form.payment.value;

    // ✅ CORRECT WAY TO GET FILE
    const file = form.image.files[0];

    if (!file) {
      alert("Please select an image");
      return;
    }

    try {
      // ✅ IMGBB UPLOAD USING FORMDATA
      const imageData = new FormData();
      imageData.append("image", file);

      const imgRes = await axios.post(
        "https://api.imgbb.com/1/upload?key=7e9ff21a193451de005b2461c5941b40",
        imageData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const mainPhotoURL = imgRes.data.data.display_url;

      // ✅ PRODUCT DATA (NO FILE HERE)
      const productData = {
        name,
        category,
        price:parseInt(price),
        quantity:parseInt(quantity),
        payment,
        showHome,
        image: mainPhotoURL,
      };

      console.log(productData);

      // ✅ SAVE PRODUCT
      const res = await axios.post(
        "http://localhost:5000/products",
        productData
      );

      alert("Product added successfully!");
      form.reset();
      setShowHome(false);
    } catch (error) {
      console.error(error);
      alert("Failed to add product");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Add Product</legend>

        <label className="label">Product Name</label>
        <input type="text" name="name" className="input" required />

        <label className="label">Product Image</label>
        <input type="file" name="image" className="file-input w-full" required />

        <label className="label">Category</label>
        <select name="category" className="select w-full" required>
          <option value="">Select category</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="grocery">Grocery</option>
        </select>

        <label className="label">Price</label>
        <input type="number" name="price" className="input" required />

        <label className="label">Quantity</label>
        <input type="number" name="quantity" className="input" required />

        <label className="label">Payment Option</label>
        <select name="payment" className="select w-full" required>
          <option value="">Select payment option</option>
          <option value="cod">Cash on Delivery</option>
          <option value="online">Online Payment</option>
          <option value="both">Both</option>
        </select>

        <label className="label cursor-pointer gap-3 mt-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary"
            checked={showHome}
            onChange={(e) => setShowHome(e.target.checked)}
          />
          <span className="label-text">Show on Home Screen</span>
        </label>

        <button className="btn btn-neutral mt-4 w-full">
          Add Product
        </button>
      </fieldset>
    </form>
  );
};

export default AddProduct;
