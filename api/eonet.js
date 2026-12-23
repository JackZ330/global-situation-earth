import { proxy } from "./_proxy.js";
export default (req, res) => proxy(res,
  "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=200",
  "application/json; charset=utf-8");
