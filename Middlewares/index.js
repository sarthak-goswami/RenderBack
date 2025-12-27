const fs = require('fs');

function logReqRes(FileName) {
  return (req, res, next) => {
    fs.appendFile(
      FileName,
      `${Date.now()}: ${req.ip} : ${req.method} : ${req.path} \n`,
      (err, data) => {
        next();
      }
    );
  };
}

module.exports = {logReqRes};
