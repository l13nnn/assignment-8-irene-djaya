"use client";

import React from 'react';
import { Typography, Button, Divider, Space } from 'antd';

const { Title, Paragraph, Text } = Typography;

function Profile() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '2rem' }}>
      <Typography>
        <Title level={2}>Irene Djaya</Title>
        <Paragraph>
          Saya adalah seorang anak SMK yang berumur 15 tahun dan ingin menjadi seorang penulis. Saya memulai dengan membaca novel dan menulis novel. Genre novel yang paling saya suka adalah romance.
        </Paragraph>
        <Text type="secondary">Irene Djaya - Jakarta Barat 2025</Text>
      </Typography>
      <Divider style={{ borderTop: '2px solid #e3e3e3ff'}}/>
      <Space>
        <Button type="primary">Edit</Button>
        <Button danger>Delete</Button>
        <Button ghost>Cancel</Button>
        <Button disabled>Disabled</Button>
      </Space>
      <Divider style={{ borderTop: '2px solid #e3e3e3ff'}}/>
      <Typography>
        <Title level={4}>About Me</Title>
        <Paragraph>
          Seperti yang saya sebutkan di perkenalan, hobi saya adalah membaca novel dan juga menulis novel. Selain itu, saya juga suka menonton film. Genre yang saya suka adalah romance dan cartoon.
        </Paragraph>
        <Paragraph>
          Selain itu, saya juga tertarik untuk menjadi baker. Karena saya suka dengan makanan manis, jadi saya tertarik untuk menjadi baker. Menjadi florist juga menjadi salah satu ketertarikan saya, saya juga sangat menyukai bunga.
        </Paragraph>
        <Paragraph>
          Tujuan saya adalah untuk menjadi orang yang sukses.
        </Paragraph>
      </Typography>
      <Divider style={{ borderTop: '2px solid #e3e3e3ff'}}/>
      <Space direction="vertical">
        <Text copyable>irenedjaya288@gmail.com</Text>
        <Text editable>"...tapi manusia bisa berubah."</Text>
      </Space>
    </div>
  );
};

export default Profile;