import React from "react";
import { beers } from "../beers.js";
import { useState } from "react";

const BeerBrands = () => {

  let[ allbeers , setAllbeers ] = useState (beers);

  let filterData = (Brand) => {
    console.log('filter function');

    let data = beers.filter((data) => {
      return data.Brand == Brand ;
    });
    setAllbeers(data);
  }
  
  return (
    <div>
      <h2 id="heading" className='text-Black text-center'>Vishal Bar and Restaurant</h2>
      <div className='button-group' >
        <button type="button" className="btn btn-outline-primary" >All</button>
        <button type="button" className="btn btn-outline-primary" onClick={()=> filterData('budweiser')} >budweiser</button>
        <button type="button" className="btn btn-outline-secondary"onClick={()=> filterData('Carlsberg (Denmark)')}>Carlsberg Denmark</button>
        <button type="button" className="btn btn-outline-success" onClick={()=> filterData('Corona (Mexico)')}>Corona Mexico</button>
        <button type="button" className="btn btn-outline-danger" onClick={()=> filterData('Heineken (Netherlands)')}>Heineken Netherlands</button>
        <button type="button" className="btn btn-outline-warning" onClick={()=> filterData('indian brands')} >indian brands</button>
        <button type="button" className="btn btn-outline-info" onClick={()=> filterData('indian brands')}>Gujrat</button>
        
        <div style={{display:'flex', flexWrap : 'wrap', margin:'10px'}}>
            {allbeers.map((beers , index) => 
            <div key={beers.id || index} className='card'>
            <img id="images"
            src={beers.image} 
            alt={beers.name}
            />
                <div className='card-body'>
                    <h5 className='card-text'>{beers.name}</h5>
                    <p className="card-text">price : ₹ {beers.price}</p>
                    <p className="card-text">Brand :  {beers.Brand}</p>
                    <a href="#" className="btn btn-primary"> Buy Now</a>
                    
                </div>
            </div> )}
        </div>
      </div>
    </div>
  );
  
};

export default BeerBrands;