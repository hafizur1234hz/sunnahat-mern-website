// add a product to a localStorage

export const addFavoriteToLocalStorage = (product) => {
  const favorites = getFavoritesFromLocalStarage();
  if (!favorites.some((p) => p._id === product._id)) {
    favorites.push(product);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }
};

//remove product from a localStorage
export const removeFavoriteFromLocalStorage = (productId) => {
  const favorites = getFavoritesFromLocalStarage();
  const updateFavorites = favorites.filter(
    (product) => product._id !== productId
  );

  localStorage.setItem("favorites", JSON.stringify(updateFavorites));
};

//retrive favorites from a localstorage

export const getFavoritesFromLocalStarage = () => {
  const favoritesJSON = localStorage.getItem("favorites");
  return favoritesJSON ? JSON.parse(favoritesJSON) : [];
};
