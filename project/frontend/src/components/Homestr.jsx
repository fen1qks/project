import { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  Modal,
  Form,
  Input,
  Button,
  FloatButton,
  message,
  Checkbox,
  Segmented,
} from "antd";
import {
  PlusOutlined,
  LogoutOutlined,
  CheckCircleTwoTone,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function HomeStr() {
  const [notes, setNotes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [filter, setFilter] = useState("all");

  const [form] = Form.useForm();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`${API_URL}/note`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNotes(res.data);
    } catch (err) {
      message.error("Failed to load notes");
    }
  };

  useEffect(() => {
    if (token) {
      fetchNotes();
    }
  }, [token]);

  const openCreate = () => {
    setEditingNote(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (note) => {
    setEditingNote(note);
    form.setFieldsValue(note);
    setModalOpen(true);
  };

  const onFinish = async (values) => {
    try {
      if (editingNote) {
        await axios.put(
          `${API_URL}/${editingNote.id}`,
          values,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await axios.post(
          `${API_URL}/note`,
          { ...values, is_done: false },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setModalOpen(false);
      fetchNotes();
    } catch (err) {
      message.error("Save failed");
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNotes((prev) => prev.filter((n) => n.id !== id));
      setModalOpen(false);
    } catch (err) {
      message.error("Delete failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const filteredNotes = notes.filter((note) => {
    if (filter === "done") return note.is_done;
    if (filter === "active") return !note.is_done;
    return true;
  });

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 24px",
        }}
      >
        <Button icon={<LogoutOutlined />} onClick={logout}>
          Logout
        </Button>

        <Segmented
          options={[
            { label: "All", value: "all" },
            { label: "Active", value: "active" },
            { label: "Done", value: "done" },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </div>

      <div
        style={{
          padding: 24,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        {filteredNotes.map((note) => (
          <Card
            key={note.id}
            hoverable
            title={
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{note.title}</span>
                {note.is_done && (
                  <CheckCircleTwoTone twoToneColor="#52c41a" />
                )}
              </div>
            }
            extra={
              <span style={{ fontSize: 12, color: "#888" }}>
                {note.date}
              </span>
            }
            onClick={() => openEdit(note)}
          >
            {note.description}
          </Card>
        ))}
      </div>

      <FloatButton
        icon={<PlusOutlined />}
        type="primary"
        onClick={openCreate}
      />

      <Modal
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        centered
        closeIcon={null}
      >
        <Form form={form} onFinish={onFinish} layout="vertical">
          <Form.Item name="title" rules={[{ required: true }]}>
            <Input placeholder="Title" />
          </Form.Item>

          <Form.Item name="description" rules={[{ required: true }]}>
            <Input.TextArea rows={4} placeholder="Note text" />
          </Form.Item>

          {editingNote && (
            <Form.Item name="is_done" valuePropName="checked">
              <Checkbox>Done</Checkbox>
            </Form.Item>
          )}

          {editingNote && (
            <Button
              danger
              block
              style={{ marginBottom: 8 }}
              onClick={() => deleteNote(editingNote.id)}
            >
              Delete
            </Button>
          )}

          <Button type="primary" htmlType="submit" block>
            {editingNote ? "Save" : "Create"}
          </Button>
        </Form>
      </Modal>
    </>
  );
}

export default HomeStr;
