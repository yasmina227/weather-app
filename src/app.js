//npm init -y
//npm i express
//npm i request
//npm i hbs
const express = require('express');  //استدعاء المكتبة وتشغيلها
const app = express();
const port = process.env.PORT || 3000;  //تحديد منفذ السيرفر (Port)
const path = require("path");  //التعامل مع مسارات الملفات
const publicDirectory =  path.join(__dirname , '../public');
app.use (express.static (publicDirectory)); //جعل الملفات متاحة للجميع (Static Files)
app.set('view engine', 'hbs'); //بدلاً من إرسال ملفات HTML ثابتة، الـ hbs يسمح لنا بإرسال صفحات HTML "ديناميكية" يمكننا تغيير البيانات داخلها (مثل عرض اسم المستخدم المسجل حالياً داخل صفحة الـ HTML).

const geocode=require("./tools/geocode");
const forcast=require("./tools/forcast");
//====================================================================
app.get('/', (req, res) => {
    res.render('index'); 
});


app.get('/weather',(req,res)=>{
    if(!req.query.address){
        return res.send({
            error:"you must provide address"
        })
    }
    geocode(req.query.address,(error,data)=>{
        if(error){
            return res.send({error});
        }
        forcast(data.latitude,data.longitude,(error,forcastData)=>{
            if(error){
                return res.send({error});
            }
            res.send({
               country: forcastData.country,
               temp: forcastData.temp,
               weather:forcastData.weather,
               latitude: data.latitude,
               longitude: data.longitude
            })
        })
    })
    
})
//====================================================================
 app.use( (req , res)=> {
     res.status(404).send('404 Page Not Founded')
  })
//====================================================================  
app.listen(port,()=>{
    console.log(`app listening on port ${port}`);
});

