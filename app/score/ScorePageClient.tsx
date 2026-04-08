'use client';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/lib/store';
import { incrementA, decrementA, resetA, incrementB, decrementB, resetB, resetAll } from '@/lib/store/scoreSlice';
import { Card, Button, Typography, Row, Col } from 'antd';

const { Title, Text } = Typography;

export default function ScorePageClient() {
  const score = useSelector((state: RootState) => state.score);
  const dispatch = useDispatch();
  console.log("Score: ", score);

  return (
    <div style={{ padding: "24px" }}>
      <Title
        level={2}
        style={{
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        Quản lý Tỷ số
      </Title>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card
            title={
              <Title level={3} style={{ margin: 0, textAlign: "center" }}>
                Đội A
              </Title>
            }
            variant='borderless'
          >
            <div style={{ textAlign: "center", margin: "24px 0" }}>
              <Text style={{ fontSize: "72px", fontWeight: "bold" }}>
                {score.teamA}
              </Text>
            </div>
            <div
              style={{ display: "flex", justifyContent: "center", gap: "12px" }}
            >
              <Button
                type="primary"
                size="large"
                onClick={() => dispatch(incrementA())}
              >
                +1
              </Button>
              <Button
                danger
                size="large"
                onClick={() => dispatch(decrementA())}
              >
                -1
              </Button>
              <Button size="large" onClick={() => dispatch(resetA())}>
                Reset
              </Button>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card
            title={
              <Title level={3} style={{ margin: 0, textAlign: "center" }}>
                Đội B
              </Title>
            }
            variant='borderless'
          >
            <div style={{ textAlign: "center", margin: "24px 0" }}>
              <Text style={{ fontSize: "72px", fontWeight: "bold" }}>
                {score.teamB}
              </Text>
            </div>
            <div
              style={{ display: "flex", justifyContent: "center", gap: "12px" }}
            >
              <Button
                type="primary"
                size="large"
                onClick={() => dispatch(incrementB())}
              >
                +1
              </Button>
              <Button
                danger
                size="large"
                onClick={() => dispatch(decrementB())}
              >
                -1
              </Button>
              <Button size="large" onClick={() => dispatch(resetB())}>
                Reset
              </Button>
            </div>
          </Card>
        </Col>
      </Row>

      <div style={{ textAlign: "center", marginTop: "32px" }}>
        <Button
          danger
          type="primary"
          size="large"
          onClick={() => dispatch(resetAll())}
        >
          Reset toàn bộ kết quả
        </Button>
      </div>
    </div>
  );
}
