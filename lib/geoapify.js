export const fetchCities = async (text) => {
  const res = await fetch(
    `https://api.geoapify.com/v1/geocode/autocomplete?text=${text}&type=city&apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_KEY}`
  );

  const data = await res.json();
  return data.features;
};