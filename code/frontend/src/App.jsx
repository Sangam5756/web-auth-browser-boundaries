function App() {
  const login = async () => {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      credentials: "include", // cookie stored
    });

    const data = await res.json();
    alert(data.message)
    console.log(data);
  };

  const changeEmail = async () => {
    const res = await fetch("http://localhost:3000/change-email", {
      method: "POST",
      credentials: "include", // cookie auto-sent
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Stateful Auth Demo</h2>

      <button onClick={login}>Login</button>
      <br /><br />

      <button onClick={changeEmail}>Change Email</button>
    </div>
  );
}

export default App;
