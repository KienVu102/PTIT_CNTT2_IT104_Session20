import { useState, useEffect } from "react";

export default function Ex4() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (title) {
      document.title = title;
    } else {
      document.title = "Chào mừng bạn đến với trang của tôi !";
    }
  }, [title]);

  return (
    <div>
      <form>
        <h1>Chào mừng bạn đến với trang của tôi !</h1>
        <input
          type="text"
          placeholder="Nhập tên của bạn"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên</p>
      </form>
    </div>
  );
}
