import {CDN_URL} from "../utility/mockData";

const RestaurantCard = (props) => {
  const { resData } = props;
  //console.log(resData);
  const { cloudinaryImageId, name, cuisines, avgRating, costForTwo } =
    resData.info;
  return (
    <div className="card">
      <img
        alt="res-logo"
        className="res-logo-image"
        src={CDN_URL + cloudinaryImageId}
      ></img>

      <div className="res-rating">
        <h4>{name}</h4>
      </div>
      <p>{cuisines.join(",")}</p>
      <h4 className="ratings">{avgRating}</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};

export default RestaurantCard;
