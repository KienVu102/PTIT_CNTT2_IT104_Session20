import React, { useState } from "react";

export default function Ex1() {
  const [input, setInput] = useState<string>("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  return (
    <div>
      <label htmlFor="">Kiểm tra độ dài chuỗi nhập vào</label>
      <br />
      <input
        type="text"
        placeholder="Nhập chuỗi"
        style={{ width: "300px" }}
        onChange={handleChange}
      />
      {input.length > 5 && (
        <p style={{ color: "red" }}>Chuoi nhap vao dai hon 5 ki tu</p>
      )}
    </div>
  );
}
