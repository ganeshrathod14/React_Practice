
// // // // import React, { useState } from "react";
// // // // import { foods } from "../foods.js";

// // // // const DisplayWithMap = () => {

// // // //   const [selectedState, setSelectedState] = useState("all");

  
// // // //   const uniqueStates = Array.from(new Set(foods.map((f) => f.state))).filter(Boolean);

  
// // // //   const capitalize = (s) => {
// // // //     if (!s) return "";
// // // //     return s.charAt(0).toUpperCase() + s.slice(1);
// // // //   };

  
// // // //   const filteredFoods =
// // // //     selectedState === "all"
// // // //       ? foods
// // // //       : foods.filter((f) => (f.state || "").toLowerCase() === selectedState.toLowerCase());

// // // //   return (
// // // //     <div>
// // // //       <h2 id="heading" className="text-white text-center">
// // // //         Quality Bar and Restaurant
// // // //       </h2>

      
// // // //       <div className="button-group" style={{ marginBottom: 16 }}>
// // // //         <button
// // // //           type="button"
// // // //           className={`btn btn-outline-dark ${selectedState === "all" ? "active" : ""}`}
// // // //           onClick={() => setSelectedState("all")}
// // // //         >
// // // //           All
// // // //         </button>

       
// // // //         <button type="button" className="btn btn-outline-primary" onClick={() => setSelectedState("maharashtra")}>Maharastra</button>
// // // //         <button type="button" className="btn btn-outline-secondary" onClick={() => setSelectedState("telangana")}>Telangana</button>
// // // //         <button type="button" className="btn btn-outline-success" onClick={() => setSelectedState("odisa")}>Odisa</button>
// // // //         <button type="button" className="btn btn-outline-danger" onClick={() => setSelectedState("panjab")}>Panjab</button>
// // // //         <button type="button" className="btn btn-outline-warning" onClick={() => setSelectedState("dilhi")}>Dilhi</button>
// // // //         <button type="button" className="btn btn-outline-info" onClick={() => setSelectedState("gujrat")}>Gujrat</button>

       
// // // //       </div>

     
// // // //       <div style={{ display: "flex", flexWrap: "wrap", margin: "10px" }}>
// // // //         {filteredFoods.map((food, idx) => (
// // // //           <div key={idx} className="card" style={{ width: "18rem", height: "18rem", margin: "10px" }}>
// // // //             <img
// // // //               id="images"
// // // //               src={food.image}
// // // //               alt={food.Name}

// // // //             />

// // // //             <div className="card-body">
// // // //               <h5 className="card-text">{food.Name}</h5>
// // // //               <p className="card-text">Price : ₹ {food.Price}</p>
// // // //               <p className="card-text">State : {food.state}</p>
// // // //               <a href="#" className="btn btn-primary">
// // // //                 Buy Now
// // // //               </a>
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default DisplayWithMap;









// import React from "react";
// import { foods } from "../foods.js";
// import { useState } from "react";

// const DisplayWithMap = () => {

//   let[ allfoods , setAllFoods ] = useState (foods);

//   let filterData = (state) => {
//     console.log('filter function');

//     let data = foods.filter((data) => {
//       return data.state == state ;
//     });
//     setAllFoods(data);
//   }
  
//   return (
//     <div>
//       <h2 id="heading" className='text-white text-center'>Quality Bar and Restaurant</h2>
//       <div className='button-group' >
//         <button type="button" class="btn btn-outline-primary" >All</button>
//         <button type="button" class="btn btn-outline-primary" >maharstra</button>
//         <button type="button" class="btn btn-outline-secondary"onClick={()=> filterData('Telangana')}>telangana</button>
//         <button type="button" class="btn btn-outline-success" onClick={()=> filterData('Odisa')}>Odisa</button>
//         <button type="button" class="btn btn-outline-danger" onClick={()=> filterData('Odisa')}>Panjab</button>
//         <button type="button" class="btn btn-outline-warning">Dilhi</button>
//         <button type="button" class="btn btn-outline-info">Gujrat</button>
        
//         <div style={{display:'flex', flexWrap : 'wrap', margin:'10px'}}>
//             {allfoods.map((food) => 
//             <div className='card' style={{width:'18rem', height : '18rem' ,margin:'10px'}}>
//             <img id="images"
//             src={food.image} 
//             alt={food.Name}
//             />
//                 <div className='card-body'>
//                     <h5 className='card-text'>{food.Name}</h5>
//                     <p className="card-text">price : ₹ {food.Price}</p>
//                     <p className="card-text">price : ₹ {food.state}</p>
//                     <a href="#" class="btn btn-primary"> Buy Now</a>
                    
//                 </div>

//             </div> )}
//         </div>
//       </div>
//     </div>
//   );
  
// };

// export default DisplayWithMap;
