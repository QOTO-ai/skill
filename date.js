const { format } = require("date-fns");

function currentDateTime() {
  const now = new Date();
  return {
    date: format(now, "yyyy-mm-dd"),
    time: format(now, "hh:mm:ss"),
  };
}
module.exports = { currentDateTime };
