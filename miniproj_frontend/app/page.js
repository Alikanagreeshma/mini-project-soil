"use client"

import { useState } from "react"
import { supabase } from "../lib/supabaseClient"

export default function Home() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [output, setOutput] = useState("")

  const [form, setForm] = useState({
    n: "", p: "", k: "",
    temp: "", humidity: "", moisture: "", ph: ""
  })

  // LOGIN
  const login = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
    } else {
      alert("Login successful ✅")
    }
  }

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // SUBMIT DATA (FULL FLOW)
  const submitData = async () => {
    const { n, p, k, temp, humidity, moisture, ph } = form

    let rainfall = 50
    if (humidity > 80) rainfall = 200
    else if (humidity > 60) rainfall = 120

    try {
      // 🔥 STEP 1: CALL BACKEND
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nitrogen: Number(n),
          phosphorus: Number(p),
          potassium: Number(k),
          temperature: Number(temp),
          humidity: Number(humidity),
          moisture: Number(moisture),
          ph: Number(ph),
          rainfall: rainfall
        })
      })

      const result = await response.json()

      if (result.error) {
        alert(result.error)
        return
      }

      const crop = result.crop
      const fertilizer = result.fertilizer

      // 🔥 STEP 2: STORE SENSOR DATA
      const { data: sensorData, error: sensorError } = await supabase
        .from("sensor_data")
        .insert([{
          nitrogen: n,
          phosphorus: p,
          potassium: k,
          temperature: temp,
          humidity: humidity,
          moisture: moisture,
          ph: ph,
          rainfall: rainfall
        }])
        .select()

      if (sensorError) {
        alert("Sensor insert failed")
        return
      }

      const sensor_id = sensorData[0].id

      // 🔥 STEP 3: STORE PREDICTION
      const { error: predError } = await supabase
        .from("predictions")
        .insert([{
          sensor_id,
          predicted_crop: crop,
          recommended_fertilizer: fertilizer,
          crop_model: "GaussianNB",
          fertilizer_model: "RandomForest"
        }])

      if (predError) {
        alert("Prediction insert failed")
        return
      }

      // 🔥 STEP 4: OUTPUT
      setOutput(`🌾 Crop: ${crop} | 🌿 Fertilizer: ${fertilizer}`)

    } catch (err) {
      alert("Backend not running or error occurred")
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🌱 Smart Agriculture</h2>

      <h3>Login</h3>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>

      <hr />

      <h3>Sensor Data</h3>

      {["n","p","k","temp","humidity","moisture","ph"].map((field) => (
        <input
          key={field}
          name={field}
          placeholder={field}
          onChange={handleChange}
        />
      ))}

      <button onClick={submitData}>Predict</button>

      <h3>{output}</h3>
    </div>
  )
}