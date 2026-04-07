'use client';

import React from 'react';
import { Tag } from 'antd';

interface GpaTagProps {
  gpa: number;
}

export default function GpaTag({ gpa }: GpaTagProps) {
  let color = 'default';
  let label = 'Trung bình';

  if (gpa >= 3.6) {
    color = 'success';
    label = 'Xuất sắc';
  } else if (gpa >= 3.2) {
    color = 'blue';
    label = 'Giỏi';
  } else if (gpa >= 2.5) {
    color = 'gold';
    label = 'Khá';
  } else {
    color = 'default';
    label = 'Trung bình';
  }

  return (
    <Tag color={color} style={{ fontWeight: 600, fontSize: 12 }}>
      {gpa.toFixed(2)} — {label}
    </Tag>
  );
}
