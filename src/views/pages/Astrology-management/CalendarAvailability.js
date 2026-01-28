// CalendarAvailability.jsx
import React, { useState } from "react";
import { Row, Col, Select, TimePicker, Button, Tag } from "antd";
import dayjs from "dayjs";

export default function CalendarAvailability({ value = {}, onChange }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const [fromTime, setFromTime] = useState(null);
  const [toTime, setToTime] = useState(null);
  const [error, setError] = useState("");

  const daysOfWeek = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  const handleAddTimeSlot = () => {
    if (!selectedDay || !fromTime || !toTime) return;

    const newSlot = `${fromTime}-${toTime}`;
    const existingSlots = value?.[selectedDay] || [];

    if (existingSlots.includes(newSlot)) {
      setError(`Slot ${newSlot} already exists for ${selectedDay}`);
      return;
    }

    const updated = {
      ...value,
      [selectedDay]: [...existingSlots, newSlot],
    };

    onChange(updated);
    setFromTime(null);
    setToTime(null);
    setError("");
  };

  const handleRemoveTimeSlot = (day, index) => {
    const updatedSlots = [...(value?.[day] || [])];
    updatedSlots.splice(index, 1);

    const updated = {
      ...value,
      [day]: updatedSlots,
    };

    onChange(updated);
  };

  return (
    <div>
      <Row gutter={8} align="middle" style={{ marginBottom: 12 }}>
        <Col span={5}>
          <Select
            placeholder="Day"
            value={selectedDay}
            onChange={setSelectedDay}
            style={{ width: '100%' }}
          >
            {daysOfWeek.map((day) => (
              <Select.Option key={day} value={day}>
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </Select.Option>
            ))}
          </Select>
        </Col>
        <Col span={5}>
          <TimePicker
            value={fromTime ? dayjs(fromTime, "HH:mm") : null}
            onChange={(time) => setFromTime(time ? time.format("HH:mm") : null)}
            format="HH:mm"
            placeholder="From"
            style={{ width: '100%' }}
            minuteStep={15}
          />
        </Col>
        <Col span={5}>
          <TimePicker
            value={toTime ? dayjs(toTime, "HH:mm") : null}
            onChange={(time) => setToTime(time ? time.format("HH:mm") : null)}
            format="HH:mm"
            placeholder="To"
            style={{ width: '100%' }}
            minuteStep={15}
          />
        </Col>
        <Col>
          <Button
            type="primary"
            onClick={handleAddTimeSlot}
            disabled={!selectedDay || !fromTime || !toTime}
          >
            Add
          </Button>
        </Col>
      </Row>

      {error && (
        <div style={{ color: "red", marginBottom: 8 }}>{error}</div>
      )}

      <div>
        {Object.entries(value)?.map(([day, slots]) => (
          <div key={day} style={{ marginBottom: "8px" }}>
            <strong>{day.charAt(0).toUpperCase() + day.slice(1)}:</strong>{" "}
            {slots?.map((slot, idx) => (
              <Tag
                key={slot}
                closable
                onClose={() => handleRemoveTimeSlot(day, idx)}
              >
                {slot}
              </Tag>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
