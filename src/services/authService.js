//const BASE_URL = "http://127.0.0.1:5000"; 
const BASE_URL = "http://10.0.0.229:5000"; // Use your machine's local IP address for Android emulator


export async function registerUser({ first_name, last_name, username, email, password }) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ first_name, last_name, username, email, password }),
  });
  
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // your Flask error shape: { error: "..." }
    const msg = data?.error || "Registration failed";
    throw new Error(msg);
  }

  return data; // { message: "User registered successfully" }
}

export async function loginUser({ identifier, password }) {
    const res = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
    });
    
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        const msg = data?.error || "Login failed";
        throw new Error(msg);
    }

    return data; // { message: "User logged in successfully", token: "..." }
}