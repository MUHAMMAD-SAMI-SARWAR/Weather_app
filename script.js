let searchInput=document.querySelector('#search-section input')

let searchBtn=document.querySelector('#search-section button')

let unitToggle=document.querySelector('#search-section button:last-child')

let apiKeyBtn=document.querySelector('#apiKeyBtn')

let weatherDisplay=document.querySelector('#weatherDisplay')

let currentCity=''

let isCelsius= true

unitToggle.addEventListener("click",()=>{
    console.log(unitToggle);
    
    if(isCelsius === true){
        isCelsius=false
        unitToggle.innerHTML="°F"
    }else{
        isCelsius=true
        unitToggle.innerHTML="°C"
    }

    if (currentCity !== '') {
        fetchWeather(currentCity)
    }   
})

function convertTemp(celsius){
    if(isCelsius===false){
        return Math.round((celsius*9)/5+32)
    }else{
        return Math.round(celsius)
    }
}

function getTempUnit(){
    if(isCelsius===true){
        return "°C"
    }else{
        return "°F"
    }
}



function setApikey(key){
    if(!key){
        localStorage.removeItem('weather_api_key')
        return
    }
    localStorage.setItem('weather_api_key',key)
}

function getApiKey(){
    let currentApi=localStorage.getItem('weather_api_key') || [];

    return currentApi
}


setApikey("e631c23404f66885976797772db77a1f")

console.log(getApiKey());


async function fetchWeather(city){
    currentCity=city

    if (city === "") {
        alert("Please enter a city name")
        return
    }
    let result=getApiKey()   
    if(result.length===0){
        alert("It is empty no api key is present")
        return
    }
    try{
        let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${result}&units=metric`;
        console.log(url);

        let response= await fetch(url)
        console.log(response);
        
        let data=await response.json()
        console.log(data);
        console.log("City :",data.name);
        console.log("Country :",data.sys.country);
        console.log("Temperature :",data.main.temp);
        console.log("Feels-like :",data.main.feels_like);
        console.log("Minimum-Temperature :",data.main.temp_min);
        console.log("Maximum-Temperature :",data.main.temp_max);
        console.log("Weather-Description :",data.weather[0].description);
        console.log("Weather-Icon-Code :",data.weather[0].icon);
        console.log("Humidity :",data.main.humidity);
        console.log("Wind-Speed :",data.wind.speed);
        console.log("Pressure :",data.main.pressure);
        console.log("Visibility :",data.visibility);

        weatherDisplay.innerHTML=`
            <div class="flex justify-center items-center flex-col">
                <h2 class="font-bold md:text-3xl text-2xl text-white">${data.name},${data.sys.country}</h2>
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
                alt="${data.weather[0].description}"
                class="w-20 h-20 drop-shadow-lg">
                <p class="font-medium md:text-6xl text-5xl text-white my-4">${convertTemp(data.main.temp)}${getTempUnit()}</span></p>
                <p class="font-medium md:text-xl text-lg text-white capitalize">${data.weather[0].description}</p>
                <div class="grid grid-cols-2 gap-3 mt-4 w-full max-w-md">
                    
                <!--Humidity Card-->

                <div class="bg-white/20 rounded-xl p-4 text-center">
                    <p class="text-white font-bold text-lg">${data.main.humidity}</p>
                    <p class="text-white/70 text-xs">Humidity</p>
                </div>

                <!--Wind Speed Card-->
                <div class="bg-white/20 rounded-xl p-4 text-center">
                    <p class="text-white font-bold text-lg">${data.wind.speed}</p>
                    <p class="text-white/70 text-xs">Wind</p>
                </div>

                <!--Pressure Card-->
                <div class="bg-white/20 rounded-xl p-4 text-center">
                    <p class="text-white font-bold text-lg">${data.main.pressure}</p>
                    <p class="text-white/70 text-xs">Pressure</p>
                </div>

                <!--Feels like card-->
                <div class="bg-white/20 rounded-xl p-4 text-center">
                    <p class="text-white font-bold text-lg">${convertTemp(data.main.feels_like)}${getTempUnit()}</p>
                    <p class="text-white/70 text-xs">Feels Like</p>
                </div>
            </div>`
        
    } catch(error){
        console.log("Error :",error);
        weatherDisplay.innerHTML=`
        <div class="flex flex-col justify-center items-center text-white">
            <h2 class="font-bold md:text-2xl text-[19px]">❌ City Not Found</h2>
            <p class="font-medium md:text-[18px] text-[15px]">Please Check the spelling</p>
        </div>
        `
    }
}

// fetchWeather()

searchBtn.addEventListener("click",(input)=>{
    if(searchInput.value!=""){
        let city=searchInput.value.trim()
        console.log(city);
        fetchWeather(city)
        searchInput.value=""
    }
})

searchInput.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        console.log(searchInput.value);
        fetchWeather(searchInput.value)
        searchInput.value=""
    }
})



