import RestaurantCard from "./RestaurantCard";
import resList from "../utility/constants";
import { useState } from "react";
const Body = () => {
 const [searchText,setSearchText] = useState()
  const [ListOfRestaurant, setListOfRestaurants] = useState(resList);
  return (
    <div className="container">
       <div className="search-container">
         <form action=" " onSubmit={(e)=>{return e.preventDefault()}}>
            <input
             type="text"
             className="search-input"
             placeholder="search"
             onChange={(e)=>setSearchText(e.target.value)}
             value={searchText}
            >
            </input>
            <button onClick={()=>{
                const filteredRestaurant = ListOfRestaurant.filter((res)=>{
                    return res.info.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase())
                })
                setListOfRestaurants(filteredRestaurant)
            }}>
                search
            </button>
        </form>
       </div>
      <div className="search">
        <button
          className="search-btn"
         onClick={()=>{
            const filteredList = ListOfRestaurant .filter((res)=>res.info.avgRating>4)
            setListOfRestaurants(filteredList)
         }}
        >
          Top Rated Restaurant
        </button>
      </div>
      <div className="restaurant-list">
        {ListOfRestaurant.map((restaurant) => {
          return (
            <RestaurantCard
              key={restaurant.info.id}
              resData={restaurant}
            ></RestaurantCard>
          );
        })}
      </div>
    </div>
  );
};
export default Body;
