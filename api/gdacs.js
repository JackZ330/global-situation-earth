import { proxy } from "./_proxy.js";
export default (req, res) => proxy(res,
  "https://www.gdacs.org/gdacsapi/api/events/geteventlist/SEARCH?eventlist=EQ,TC,FL,VO,DR,WF&alertlevel=orange;red",
  "application/json; charset=utf-8");
