import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom';


function AddProduct() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Adding Product:", data);

    axios
      .post("http://localhost:8181/addProduct", data)
      .then((res) => {
        alert("Product added successfully!");
        navigate("/viewproduct");
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        alert("Failed to add product");
      });
  };

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css";
    link.id = "bootstrap-link";

    document.head.appendChild(link);

    return () => {
      const existingLink = document.getElementById("bootstrap-link");
      if (existingLink) {
        existingLink.remove();
      }
    };
  }, []);

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg border-0 rounded-4">
            
            <div className="card-header bg-primary text-white text-center p-3">
              <h3 className="mb-0">Add New Product</h3>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit(onSubmit)}>
                
                {/* Product Name */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Product Name
                  </label>

                  <input
                    type="text"
                    {...register("pname")}
                    className="form-control"
                    placeholder="Enter product name"
                    required
                  />
                </div>

                {/* Product Price */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Product Price
                  </label>

                  <input
                    type="number"
                    {...register("price")}
                    className="form-control"
                    placeholder="Enter price"
                    required
                  />
                </div>

                {/* Product Color */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Product Color
                  </label>

                  <input
                    type="text"
                    {...register("color")}
                    className="form-control"
                    placeholder="Enter color"
                    required
                  />
                </div>

                {/* Product Brand */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Product Brand
                  </label>

                  <select
                    className="form-select"
                    {...register("brand")}
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select Brand
                    </option>

                    <option value="Sony">Sony</option>
                    <option value="Samsung">Samsung</option>
                    <option value="Apple">Apple</option>
                    <option value="Dell">Dell</option>
                    <option value="HP">HP</option>
                  </select>
                </div>

                {/* Product Category */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Product Category
                  </label>

                  <div className="d-flex flex-wrap gap-3 border p-2 rounded">
                    {[
                      "Electronics",
                      "Laptops",
                      "Home",
                      "Mobiles",
                      "Gadget",
                    ].map((cat) => (
                      <div className="form-check" key={cat}>
                        <input
                          type="checkbox"
                          value={cat}
                          className="form-check-input"
                          {...register("category")}
                        />

                        <label className="form-check-label">
                          {cat}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Seller */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Select Seller
                  </label>

                  <div className="d-flex gap-4 mt-1">
                    <div className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        value="Amazon"
                        id="amazon"
                        {...register("seller")}
                      />

                      <label
                        className="form-check-label"
                        htmlFor="amazon"
                      >
                        Amazon
                      </label>
                    </div>

                    <div className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        value="Flipkart"
                        id="flipkart"
                        {...register("seller")}
                      />

                      <label
                        className="form-check-label"
                        htmlFor="flipkart"
                      >
                        Flipkart
                      </label>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill shadow-sm"
                  >
                    ADD PRODUCT
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;