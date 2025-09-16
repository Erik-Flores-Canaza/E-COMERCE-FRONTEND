import React, { useState } from 'react';
import { Form, Input, Popconfirm, Table, Typography, Button, Space } from 'antd';

// Datos iniciales
const originData = Array.from({ length: 10 }).map((_, i) => ({
  key: i.toString(),
  id: i + 1,
  nombre: `Nombre ${i}`,
  apellido: `Apellido ${i}`,
  correo: `usuario${i}@correo.com`,
  telefono: `777-000-${i.toString().padStart(4, '0')}`,
  rol: 'Usuario',
}));

// Componente de celda editable
const EditableCell = ({
  editing,
  dataIndex,
  title,
  record,
  children,
  ...restProps
}) => {
  const inputNode = <Input />;
  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[
            {
              required: true,
              message: `Por favor ingresa ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      ) : (
        children
      )}
    </td>
  );
};

const GestionarUsuario = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState(originData);
  const [editingKey, setEditingKey] = useState('');
  const [counter, setCounter] = useState(originData.length + 1); // Para nuevos IDs

  const isEditing = (record) => record.key === editingKey;

  // Editar usuario
  const edit = (record) => {
    form.setFieldsValue({ ...record });
    setEditingKey(record.key);
  };

  // Cancelar edición
  const cancel = () => {
    setEditingKey('');
  };

  // Guardar usuario editado
  const save = async (key) => {
    try {
      const row = await form.validateFields();
      const newData = [...data];
      const index = newData.findIndex((item) => key === item.key);
      if (index > -1) {
        newData.splice(index, 1, { ...newData[index], ...row });
        setData(newData);
        setEditingKey('');
      }
    } catch (err) {
      console.log('Error:', err);
    }
  };

  // Eliminar usuario
  const handleDelete = (key) => {
    const newData = data.filter((item) => item.key !== key);
    setData(newData);
  };

  // Insertar usuario
  const handleAdd = () => {
    const newUser = {
      key: counter.toString(),
      id: counter,
      nombre: '',
      apellido: '',
      correo: '',
      telefono: '',
      rol: 'Usuario',
    };
    setData([newUser, ...data]);
    setCounter(counter + 1);
    edit(newUser);
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', width: '5%' },
    { title: 'Nombre', dataIndex: 'nombre', width: '15%', editable: true },
    { title: 'Apellido', dataIndex: 'apellido', width: '15%', editable: true },
    { title: 'Correo', dataIndex: 'correo', width: '20%', editable: true },
    { title: 'Teléfono', dataIndex: 'telefono', width: '15%', editable: true },
    { title: 'Rol', dataIndex: 'rol', width: '15%', editable: true },
    {
      title: 'Acción',
      dataIndex: 'accion',
      width: '15%',
      render: (_, record) => {
        const editable = isEditing(record);
        return editable ? (
          <Space>
            <Typography.Link onClick={() => save(record.key)}>Guardar</Typography.Link>
            <Popconfirm title="Cancelar cambios?" onConfirm={cancel}>
              <a>Cancelar</a>
            </Popconfirm>
          </Space>
        ) : (
          <Space>
            <Typography.Link disabled={editingKey !== ''} onClick={() => edit(record)}>
              Editar
            </Typography.Link>
            <Popconfirm title="¿Seguro que deseas eliminar?" onConfirm={() => handleDelete(record.key)}>
              <a>Eliminar</a>
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  const mergedColumns = columns.map((col) => {
    if (!col.editable) return col;
    return {
      ...col,
      onCell: (record) => ({
        record,
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    };
  });

  return (
    <Form form={form} component={false}>
      <Button
        onClick={handleAdd}
        type="primary"
        style={{ marginBottom: 16 }}
        disabled={editingKey !== ''}
      >
        Nuevo Usuario
      </Button>
      <Table
        components={{ body: { cell: EditableCell } }}
        bordered
        dataSource={data}
        columns={mergedColumns}
        rowClassName="editable-row"
        pagination={{ pageSize: 5, onChange: cancel }}
      />
    </Form>
  );
};

export default GestionarUsuario;
