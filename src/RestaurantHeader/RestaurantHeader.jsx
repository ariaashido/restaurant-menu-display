import "./RestaurantHeader.css";

const MAX_RATING = 5;

const getStars = (rating) => {
  const fullStars = "★".repeat(rating);
  const emptyStars = "☆".repeat(MAX_RATING - rating);

  return fullStars + emptyStars;
};

function RestaurantHeader({
  restaurantName = "OurRestaurant",
  tagline = "Delicious food for everyone",
  rating = 0,
  cuisine = "International",
}) {
  return (
    <div className="restaurant-header">
      <h1 className="restaurant-name">{restaurantName}</h1>
      <p className="tagline">{tagline}</p>
      <p>{getStars(rating)}</p>
      <p className="cuisine-type">{cuisine}</p>
    </div>
  );
}

export default RestaurantHeader;
