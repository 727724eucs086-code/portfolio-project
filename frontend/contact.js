document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("message").value
  };

  try {
    const res = await fetch("http://127.0.0.1:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    console.log("STATUS:", res.status);
    console.log("RESULT:", result);

    if (res.ok) {
      alert(result.message);
      document.getElementById("contactForm").reset();
    } else {
      alert(result.message || "Server error ❌");
    }

  } catch (err) {
    console.log("FETCH ERROR:", err);
    alert("Backend not reachable ❌");
  }
});