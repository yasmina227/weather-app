let form =document.getElementById('taskForm');
const errorF=document.querySelector('.error');
const country=document.querySelector('.country');

const longitude=document.querySelector('.longitude');
const latitude=document.querySelector('.latitude');

const temperature=document.querySelector('.temperature');
const weather=document.querySelector('.weather'); 

const input_button=document.querySelector('.input-btn');
const container=document.querySelector('.container');
 //============================================================

const showLoading=()=>{
    input_button.innerHTML=`<i class="fas fa-spinner fa-spin"></i>`;
    input_button.disabled=true;
};

const hideLoading=()=>{
    input_button.innerHTML=`<i class="fas fa-search"></i>`;
    input_button.disabled=false;
}
//============================================================
const setWeatherBackground =(weatherText)=>{
    if(!weatherText)return;
    container.classList.remove('clear','cloudy','partly-cloudy','rain');
    const condition=weatherText.toLowerCase();
    if(condition.includes('clear') || condition.includes('sunny')){
        container.classList.add('clear');
    }else if(condition.includes('partly')){
        container.classList.add('partly-cloudy');
    }else if(condition.includes('cloud')){
        container.classList.add('cloudy');
    }else if(condition.includes('rain')){
        container.classList.add('rain');
    }
}
//============================================================
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    weatherFun()
    form.reset();
})


let weatherFun = async()=>{
     const address =document.getElementById('address').value;
     showLoading();
    try{
       
        const res =await fetch('/weather?address='+address);
        const data =await res.json();
        
        if(data.error){
            errorF.innerHTML =`<i class="fas fa-exclamation-triangle" style="color: #FFD43B;"></i> ${ data.error}`;
            country.innerHTML='';
            longitude.innerHTML='';
            latitude.innerHTML='';
            temperature.innerHTML='';
            weather.innerHTML='';
        }
        else{
             
            errorF.innerHTML = '';
            country.innerHTML=`<p class="output"><i class="fas fa-map-marker-alt"style="color: #fd7575;"></i>   country : ${address}<p/>`;
            longitude.innerHTML=`<p class="output"><i class="fas fa-globe" style="color: #44d7ff;"></i>  longitude : ${data.longitude}<p/>`;
            latitude.innerHTML=`<p class="output"><i class="fas fa-globe" style="color: #44d7ff;"></i>  latitude : ${data.latitude}<p/>`;
            temperature.innerHTML=`<p class="output"><i class="fas fa-temperature-low" ></i>  temperatur : ${data.temp}`;
            weather.innerHTML=`<p class="output"> <i class="fas fa-cloud-sun " style="color: #D0E7DF;" > </i> status : ${data.weather}<p/>`;
            setWeatherBackground(data.weather);
        }   
    }catch(e){
        console.log(e);
    }finally{
        hideLoading();
    }
}

