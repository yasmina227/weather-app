const request = require("request");
const forcast = (latitude, longitude, callback) => {
  const url =
    "http://api.weatherapi.com/v1/current.json?key=7e7aead28d68492ca82114453260701&q=" +
    latitude +
    "," +
    longitude;
  request({ url, json: true }, (error, response) => {
    if (error) callback("unable to connect weather service", undefined);
    else if (response.body.error)
      callback(response.body.error.message, undefined);
    else {
      callback(undefined, {
        country: response.body.location.name,
        temp: response.body.current.temp_c,
        weather: response.body.current.condition.text,
      });
    }
  });
};
module.exports = forcast;
