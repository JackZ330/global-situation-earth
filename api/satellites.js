import { proxy } from "./_proxy.js";
const GROUPS = new Set(["stations", "visual"]);
export default (req, res) => {
  const group = GROUPS.has(req.query.group) ? req.query.group : "stations";
  return proxy(res,
    `https://celestrak.org/NORAD/elements/gp.php?GROUP=${group}&FORMAT=tle`,
    "text/plain; charset=utf-8");
};
