import { useState } from "react"

function App(){
  const [city,setCity]=useState("")
  const [searchcity,setSearchcity]=useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,setError]= useState("")
  
  async function getweather() {
    if (!city) return;
    setLoading(true)
    setError("")
    try{ 
    const apiKey = "Enter openweather Api key"
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const data = await res.json();
    if (data.cod !== 200) {
      setError("City not found ❌")
      setWeather(null)
    }else{
      setWeather(data)
    }
  } catch(err) {
    setError("Something went wrong ⚠️")
  }
    setLoading(false)
  }
  const condition = weather?.weather[0].main;

  let bgColor = "white";
  if (condition === "Clouds") bgColor = "lightgray";
  if (condition === "Rain") bgColor = "lightblue";
  if (condition === "Clear") bgColor = "orange";
  return(
    <div style={{ backgroundColor: bgColor,
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column" }}>
    <h1>Weather App</h1>
    <input type="text" placeholder="Enter City Name" value={city} onChange={(e)=>setCity(e.target.value)} />
    <button onClick={getweather}>Search</button>
      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

    {weather && !loading && (
      <>
      <h2>{weather.name}</h2>
       <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="icon"
          />
      <h3>{weather.main.temp}°C</h3>
      <p>{weather.weather[0].description}</p>
      </>
    )}
    </div>
   
  );
}
export default App;