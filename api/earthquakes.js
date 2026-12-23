import { proxy } from "./_proxy.js";
export default (req, res) => proxy(res,
  "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson",
  "application/json; charset=utf-8");
