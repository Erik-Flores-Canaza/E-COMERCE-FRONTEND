import React from 'react';
import { Menu, theme } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { UserOutlined } from '@ant-design/icons';

const Sidebar = () => {
  const { token: { colorBgContainer } } = theme.useToken();
  const location = useLocation();

  const items = [
    {
      key: 'sub1',
      icon: <UserOutlined />,
      label: 'Gestionar Usuario',
      children: [
        { key: '/login', label: <Link to="/login">Login</Link> },
        { key: '/gestionarusuario', label: <Link to="/gestionarusuario">usuario</Link> },
      ],
    },
  ];

  return (
    <div style={{ width: 250, background: colorBgContainer }}>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={['sub1']}
        style={{ height: '100%', borderInlineEnd: 0 }}
        items={items}
      />
    </div>
  );
};

export default Sidebar;
