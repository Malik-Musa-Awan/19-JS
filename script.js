const buttton=document.getElementById("search-button");

const input=document.getElementById("city-input");

const cityName=document.getElementById("city-name");

const cityTemp=document.getElementById("city-temp");

const cityTime=document.getElementById("city-time");

async function getData(cityName){

    const promise=await fetch(
        `http://api.weatherapi.com/v1/current.json?key=d473a5932fac477f972162003261305&q=${cityName}&aqi=yes`
        );
        return await promise.json();
    }

    buttton.addEventListener("click", async()=>{

        const value=input.value;

        const result=await getData(value);

        cityName.innerText=`${result.location.name}, ${result.location.region}-${result.location.country}`;

        cityTemp.innerText=`${result.current.temp_c}°C`;

        cityTime.innerText=`${result.location.localtime}`;

        // console.log(result);

        // alert("Button clicked!");

    });





http://api.weatherapi.com/v1/current.json?key=d473a5932fac477f972162003261305&q=London&aqi=yes