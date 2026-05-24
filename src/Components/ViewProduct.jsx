import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function ViewProduct() {
   let[products,setProduct] =useState([]);
   
   let navigate = useNavigate();

    function getAllProduct(){
       // axios.get("http://localhost:3000/product")
       axios.get("http://localhost:8181/getAllProducts")
        .then((res) => setProduct(res.data))
        .catch((errors)=> console.log(errors))
    }

      useEffect(()=>{
         getAllProduct()
      },[]);

      function onDelete(pid){
         if(confirm("Do you want delete record?"+pid)){
        //  axios.delete("http://localhost:9090/products/"+id)
        axios.delete("http://localhost:8181/deleteById/"+id)
       .catch((errors)=>console.log(errors));
          getAllProduct();
       }
      }
       function onEdit(id){
        if(confirm("Do you want to update record? :"+id)){
          navigate('/update/'+id);
        }
       }
         
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';
    link.id = 'bootstrap-link';
    document.head.appendChild(link);

    return () => {
      const existingLink = document.getElementById('bootstrap-link');
      if (existingLink) existingLink.remove();
    };
  }, []);

  
return (
    <div className="container my-5">
      <div className="card shadow border-0 rounded-4 overflow-hidden">
        <div className="card-header bg-dark text-white p-3 text-center">
          <h3 className="mb-0">Product Inventory</h3>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle text-center">
              <thead className="table-light text-uppercase">
                <tr>
                  <th className="py-3">PNAME</th>
                  <th className="py-3">PRICE</th>
                  <th className="py-3">COLOR</th>
                  <th className="py-3">BRAND</th>
                  <th className="py-3">CATEGORY</th>
                  <th className="py-3">SELLER</th>
                
                  <th colSpan="2" className="py-3">ACTION</th>
                  
                </tr>
              </thead>
             <tbody>
  {products.map((pr) => (
    <tr key={pr.pid}>
    
      <td className="fw-bold">{pr.ProductName || pr.pname || pr.name}</td>
      <td>₹{pr.ProductPrice || pr.price}</td>
      <td>{pr.ProductColor || pr.color}</td>
      <td>{pr.ProductBrand || pr.brand}</td>
      <td>{pr.ProductCategory||pr.category}</td>
      <td>{pr.seller||pr.seller}</td>

      <td><button onClick={() => onDelete(pr.pid)} className="btn btn-danger btn-sm px-3 rounded-pill shadow-sm">
           DELETE</button>
      </td>
      <td><button onClick={() => onEdit(pr.pid)}className="btn btn-info btn-sm px-3 rounded-pill shadow-sm" >UPDATE</button></td>
    </tr>
  ))}
</tbody>
             
            </table>
          </div> 
        </div>
      </div>
    </div>
  );
}


  


export default ViewProduct