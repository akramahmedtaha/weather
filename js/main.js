async function search(a) {
    let respons = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${a}&days=3`);
    if (respons.status = 200) {
        let data = await respons.json();
        displayCurrent(data.location, data.current),
        displayForcast(data.forecast.forecastday)
    }
}

document.getElementById("search").addEventListener("keyup", data => { search(data.target.value) });

let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
    "November", "December"];

function displayCurrent(current, forcast) {
    if (  forcast != null) {
        let day = new Date(forcast.last_updated.replace( ));
        let currentDay=''
        currentDay +=
            `<div class="today forecast">
            <div class="forecast-header" id="today">
                <div class="day">${days[day.getDay()]}</div>
                <div class=" date">${day.getDate() + monthNames[day.getMonth()]}</div>
            </div>
            
            <div class="forecast-content" id="current">
                <div class="location">${current.name}</div>
                <div class="degree">
                    <div class="num">${forcast.temp_c}<sup>o</sup>C</div>
                    <div class="forecast-icon">
                        <img src="https:${forcast.condition.icon}" alt="" width=100 align='center'>
                    </div>
                </div>
                <div class="custom w-75">${forcast.condition.text}</div>
                <span><img src="./images/icon-umberella@2x.png" alt="" width=15>20%</span>
                <span><img src="./images/icon-wind@2x.png" alt="" width=15>18km/h</span>
                <span><img src="./images/icon-compass@2x.png" alt="" width=15>East</span>
            </div>
        </div>`;
        document.getElementById("forecast").innerHTML= currentDay
    }
}


function displayForcast(any) {
    let forcastDays = "";
    for (let i = 1; i < any.length; i++)
        {forcastDays +=
        `<div class="forecast">
            <div class="forecast-header">
                <div class="day">${days[new Date(any[i].date.replace(" ", "T")).getDay()]}</div>
            </div>
            <div class="forecast-content">
                <div class="forecast-icon">
                    <img src="https:${any[i].day.condition.icon}" alt="" width=48>
                </div>
                <div class="degree">${any[i].day.maxtemp_c}<sup>o</sup>C</div>
                <span>${any[i].day.mintemp_c}<sup>o</sup>C</span>
                <div class="custom">${any[i].day.condition.text}</div>
            </div>
        </div>`;
        }
    document.getElementById("forecast").innerHTML += forcastDays
} 
search("Cairo");
