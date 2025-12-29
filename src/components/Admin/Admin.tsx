import { useEffect, useState } from "react";
import { db } from "../../Firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./Admin.css";

const Admin = () => {
  const [page, setPage] = useState("about");
  const [form, setForm] = useState({ title: "", contend: "" });

  useEffect(() => {
    async function load() {
      const snap = await getDoc(doc(db, "pages", page));
      if (snap.exists()) setForm(snap.data() as any);
      else setForm({ title: "", contend: "" });
    }
    load();
  }, [page]);

  async function handleSave() {
    if (!form.title || !form.contend) return alert("Заполните все поля!");
    await setDoc(doc(db, "pages", page), form, { merge: true });
    alert("Сохранено!");
  }

  return (
    <div className="admin-container">
      <div className="admin-form">
        <label>Выберите страницу:</label>
        <select
          value={page}
          onChange={(e) => setPage(e.target.value)}
          className="admin-select"
        >
          <option value="home">Home</option>
          <option value="about">About</option>
          <option value="contacts">Contacts</option>
          <option value="divisions">Divisions</option>
        </select>

        <label>Заголовок:</label>
        <input
          type="text"
          className="admin-input"
          value={form.title}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, title: e.target.value }))
          }
          placeholder="Введите заголовок"
        />

        <label>Содержимое:</label>
        <ReactQuill
          theme="snow"
          value={form.contend}
          onChange={(value) =>
            setForm((prev) => ({ ...prev, contend: value }))
          }
          className="admin-editor"
        />

        <button onClick={handleSave} className="admin-btn">Сохранить</button>
      </div>
    </div>
  );
};

export default Admin;
