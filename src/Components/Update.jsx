import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom';

function Update() {

  let{register,handleSubmit,setValue} =  useForm();
  let {id} =  useParams();
  let navigate = useNavigate();

  function getProductById(){
  //  axios.get("http://localhost:3000/product/"+id)
    axios.get("http://localhost:8181/getProductById/"+id)
    .then((res)=>{
       for(let props in res.data ){
        setValue(props,res.data[props])
       }
    })
  }

   function onUpdate(data){
    alert("Product updated");
    //axios.put("http://localhost:3000/product/"+data.id, data)
    axios.put("http://localhost:8181/updateProductById/"+data.pid,data)
    .catch((errors)=>console.log(errors)
    )
    navigate("/viewproduct");
   }
    useEffect(()=>{
      getProductById();
    },[]);
  
  return (
    <div>
        <h2>Update Product</h2>
      <form onSubmit={handleSubmit(onUpdate)}>
     Product Name:<input type="text" {...register("pname")}/> <br/>
     Product Price:<input type="text" {...register("price")}/> <br/>
     Product Color:<input type="text" {...register("color")}/> <br/>
     Product Brand:<input type="text" {...register("brand")}/> <br/> <br/>

     <button>UPDATE PRODUCT</button>
      </form>
    </div>
  )
}

export default Update
