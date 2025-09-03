import React, { useState } from "react";

export default function Ex8() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <div
      style={{
        fontFamily: "sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          alignItems: "center",
          width: "500px",
          justifyContent: "center",
          padding: "10px",
          boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
          borderRadius: "10px",
        }}
      >
        <h1>User Information Form</h1>
        <div style={{ display: "flex", gap: "10px", flexDirection: "column" }}>
          <label htmlFor="">Tên: </label>
          <input
            type="name"
            placeholder="Họ và tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              borderRadius: "3px",
              width: "200px",
              border: "1px solid gray",
              height: "25px",
            }}
          />
          <label htmlFor="">Email:</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              borderRadius: "3px",
              width: "200px",
              border: "1px solid gray",
              height: "25px",
            }}
          />
        </div>

        <div
          style={{
            backgroundColor: "#f8f9fa",
            borderRadius: "10px",
            padding: "10px",
            borderLeft: "5px solid #3498db",
          }}
        >
          <h3>Thông tin người dùng</h3>
          <p style={{ display: "flex", gap: "10px" }}>
            <div style={{ color: "#3898d4" }}>Ten:</div> {name || "Chưa nhập"}
          </p>
          <p style={{ display: "flex", gap: "10px" }}>
            <div style={{ color: "#3898d4" }}>Email:</div>
            {email || "Chưa nhập"}
          </p>
        </div>
      </form>
    </div>
  );
}
