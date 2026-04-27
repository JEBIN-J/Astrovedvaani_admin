import {
  List,
  Card,
  Avatar,
  Tag,
  Typography,
  Spin,
  message,
  Button,
  Row,
  Col,
} from "antd";
import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import servicesSession from "../../../services/session"; // adjust path
import util from "../../../utils/util";

const { Text, Paragraph } = Typography;

function SessionChatHistory({ sessionId }) {
  const [loading, setLoading] = useState(false);
  const [chats, setChats] = useState([]);
  const [UserConstants, setUserConstants] = useState({
      role: util.constants()?.USER?.ROLE || {},
    });
  const [qData, setQData] = useState({
    page: 1,
    limit: 20,
  });

  const isFirstCall = useRef(false);

  useEffect(() => {
    if (!sessionId) return;

    if (isFirstCall.current) {
      fetchChats();
    } else {
      isFirstCall.current = true;
    }
  }, [qData.page, sessionId]);

  function fetchChats() {
    setLoading(true);

    servicesSession
      .chatHistory({
        session_id: sessionId,
        page: qData?.page,
        limit: qData?.limit,
      })
      .then((res) => {
        const newChats = res?.data || [];

        setChats((prev) =>
          [...prev, ...newChats]
        );

        setQData((prev) => ({
          ...prev,
          page: res?.pagination?.currentPage || prev?.page,
          limit: res?.pagination?.pageSize || prev?.limit,
          total: res?.pagination?.totalItems || prev?.total,
        }));
      })
      .catch((error) => {
        message.error(error.message || "Failed to fetch chat history");
      })
      .finally(() => setLoading(false));
  }

  const loadMore =
    chats?.length < qData?.total ? (
      <div style={{ textAlign: "center", marginTop: 16 }}>
        <Button
          onClick={() => {
            setQData((prev) => ({
              ...prev,
              page: prev.page + 1,
            }));
            // fetchChats();
          }}
          loading={loading}
          type="primary"
        >
          Load More
        </Button>
      </div>
    ) : null;

  return (
    <Card
      bordered={false}
      title="Chat History"
      bodyStyle={{ padding: 0 }}
    >
      <Spin spinning={loading}>
        <div
          style={{
            height: 500,
            overflowY: "auto",
            padding: 16,
            background: "#f5f7fb",
          }}
        >
          <List
            dataSource={chats}
            locale={{ emptyText: "No chat history available" }}
            renderItem={(item) => {
              const isAstrologer =
                item?.sender_id?.role === UserConstants?.role?.ASTROLOGER||"";

              return (
                <List.Item
                  style={{
                    border: "none",
                    padding: "8px 0",
                    display: "flex",
                    justifyContent: isAstrologer
                      ? "flex-end"
                      : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "75%",
                      background: isAstrologer
                        ? "linear-gradient(135deg,#722ed1,#9254de)"
                        : "#ffffff",
                      color: isAstrologer ? "#fff" : "#000",
                      padding: "12px 16px",
                      borderRadius: isAstrologer
                        ? "16px 16px 0 16px"
                        : "16px 16px 16px 0",
                      boxShadow:
                        "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                  >
                    {/* Header */}
                    <Row
                      align="middle"
                      justify="space-between"
                      style={{ marginBottom: 6 }}
                    >
                      <Col>
                        <Avatar
                          size="small"
                          style={{
                            backgroundColor: isAstrologer
                              ? "#fff"
                              : "#722ed1",
                            color: isAstrologer
                              ? "#722ed1"
                              : "#fff",
                            marginRight: 8,
                          }}
                        >
                          {item?.sender_id?.name?.charAt(0)}
                        </Avatar>

                        <Text
                          strong
                          style={{
                            color: isAstrologer
                              ? "#fff"
                              : "#000",
                          }}
                        >
                          {item?.sender_id?.name}
                        </Text>

                        <Tag
                          color={
                            isAstrologer ? "purple" : "green"
                          }
                          style={{ marginLeft: 8 }}
                        >
                          {isAstrologer
                            ? "Astrologer"
                            : "User"}
                        </Tag>
                      </Col>

                      {/* {item?.is_read && (
                        <Col>
                          <Tag color="success">Read</Tag>
                        </Col>
                      )} */}
                    </Row>

                    {/* Message */}
                    <Paragraph
                      style={{
                        marginBottom: 6,
                        whiteSpace: "pre-line",
                        color: isAstrologer
                          ? "#fff"
                          : "#000",
                      }}
                    >
                      {item?.content}
                    </Paragraph>

                    {/* Time */}
                    <Text
                      type="secondary"
                      style={{
                        fontSize: 11,
                        color: isAstrologer
                          ? "rgba(255,255,255,0.75)"
                          : "#888",
                      }}
                    >
                      {dayjs(item?.createdAt).format(
                        "DD MMM YYYY, hh:mm A"
                      )}
                    </Text>
                  </div>
                </List.Item>
              );
            }}
          />
          {loadMore}
        </div>
      </Spin>
    </Card>
  );
}

export default SessionChatHistory;
