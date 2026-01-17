const request = require('request');
const geocode = (address,callback)=>{
    const geocodeURL = "https://api.mapbox.com/search/geocode/v6/forward?q=" + encodeURIComponent(address) + "&access_token=pk.eyJ1IjoieWFzbWluc2FtYWsiLCJhIjoiY21rNXI3bHBuMDA0MjNmcXd0dXJxMHdxaCJ9.QPFXTolE2b-QH6GQhc5e9A";
    request({url:geocodeURL,json:true},(error,response)=>{
        if(error) callback("unable to connect to geocode service",undefined)
        else if(response.body.message) callback(response.body.message,undefined)
        else if(response.body.features.length == 0) callback("your search is invalid",undefined)
        else{
            callback(undefined,{
                longitude: response.body.features[0].geometry.coordinates[0],
                latitude: response.body.features[0].geometry.coordinates[1]
               
            })
        }    
    })

}
module.exports = geocode;