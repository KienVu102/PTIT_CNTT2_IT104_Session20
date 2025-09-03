import React, { useState } from "react";

export default function Ex2() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>Thông tin người dùng</h1>
        <input
          type="name"
          placeholder="Họ và tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <button type="submit">Gửi</button>
      </form>

      {submitted && (
        <div>
          <p>Ten: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
}
