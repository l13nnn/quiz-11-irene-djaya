'use client';

import { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, Popconfirm, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [editingStudent, setEditingStudent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const saveToFile = async () => {
  try {
    const res = await fetch('/api/students/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(students),
    });
    if (!res.ok) throw new Error('Failed');
    message.success('Saved to students.json');
  } catch (err) {
    message.error('Failed to save file');
    }
  };

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/students');
      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      setStudents(data);
      setFiltered(data);
      message.success('Students loaded successfully');
    } catch (err) {
      message.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const method = editingStudent ? 'PUT' : 'POST';
      const url = editingStudent
        ? `/api/students/${editingStudent.id}`
        : '/api/students';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error('API failed');
      message.success(editingStudent ? 'Student updated' : 'Student added');
      setModalOpen(false);
      form.resetFields();
      setEditingStudent(null);
      fetchStudents();
    } catch (err) {
      message.error('Failed to save student');
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('API failed');
      message.success('Student deleted');
      fetchStudents();
    } catch (err) {
      message.error('Failed to delete student');
    }
  };

  const handleSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    const filteredList = students.filter((s) =>
      s.name.toLowerCase().includes(keyword)
    );
    setFiltered(filteredList);
  };

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Nis', dataIndex: 'nis', key: 'nis' }, 
    { title: 'Major', dataIndex: 'major', key: 'major' },
    {
      title: 'Actions',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setEditingStudent(record);
              form.setFieldsValue(record);
              setModalOpen(true);
            }}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure want to delete this student?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Search by student name"
          onChange={handleSearch}
          allowClear
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalOpen(true)}
        >
          Add New Student
        </Button>
      </Space>

      <Table
        columns={columns}
        dataSource={filtered}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={editingStudent ? 'Edit Student' : 'Add Student'}
        open={modalOpen}
        onCancel={() => {
          setModalOpen(false);
          setEditingStudent(null);
          form.resetFields();
        }}
        onOk={handleSubmit}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please enter your name' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="nis"
            label="NIS"
            rules={[{ required: true, message: 'Please enter your NIS' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="major"
            label="Major"
            rules={[{ required: true, message: 'Please enter your major' }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default StudentsPage;