import { useEffect, useRef, useState } from "react";
export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);
  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>Ứng dụng React với Modal và Focus Input</h1>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          marginTop: "10px",
          backgroundColor: "#4caf50",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Mở Modal
      </button>
      {isOpen && (
        <>
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
            onClick={() => setIsOpen(false)}
          />
          <div
            style={{
              position: "fixed",
              top: "30%",
              left: "50%",
              transform: "translate(-50%, -30%)",
              backgroundColor: "white",
              padding: "20px",
              border: "1px solid #ccc",
              boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            }}
          >
            <h2>Đăng nhập</h2>
            <input
              type="text"
              placeholder="Nhập tên đăng nhập"
              ref={inputRef}
              style={{ width: "200px", border: "none", height: "30px" }}
            />
            <br />
            <button
              onClick={() => setIsOpen(false)}
              style={{
                marginTop: "10px",
                backgroundColor: "#f44336",
                color: "white",
                padding: "10px 20px",
                border: "none",
                borderRadius: "4px",
              }}
            >
              Đóng Modal
            </button>
          </div>
        </>
      )}
    </div>
  );
}
