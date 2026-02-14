import { Card, Col, Row, Tooltip, Divider } from "antd";
import {
  InfoCircleOutlined,
} from "@ant-design/icons";


function PriceBreakDown({ record, paymentConstants }) {
  return (
    <>
      <Card
        title="Payment Summary"
        bordered={false}
        style={{ marginTop: 1 }}
      >
        <Row>
          <Col span={12}>
            <p>Product Base Price</p>
          </Col>
          <Col span={12} style={{ textAlign: "right" }}>
            ₹{record?.price_snapshot?.base_price || 0}
          </Col>

          <Col span={12}>
            <p>Discount</p>
          </Col>
          <Col
            span={12}
            style={{ textAlign: "right", color: "green" }}
          >
            -{record?.price_snapshot?.discount || 0}%
          </Col>

          <Col span={12}>
            <p>Product Selling Total</p>
          </Col>
          <Col span={12} style={{ textAlign: "right" }}>
            ₹{record?.price_snapshot?.selling_price || 0}
          </Col>

          <Col span={12}>
            <p>Gst ({record?.price_snapshot?.gst_percent || 0}%)</p>
          </Col>
          <Col span={12} style={{ textAlign: "right" }}>
            + ₹{record?.admin_price_helper?.product_gst_amount || 0}
          </Col>

          <Col span={12}>
            <p>Sub Total</p>
          </Col>
          <Col span={12} style={{ textAlign: "right" }}>
            ₹{record?.admin_price_helper?.gross_product_amount || 0}
          </Col>



          <Col span={12}>
            <p>
              GST {record?.admin_price_helper?.wallet_gst_percent}% Portion Already in Wallet{" "}
              <Tooltip
                title={
                  <>
                    <div>
                      {record?.admin_price_helper?.explanation}
                    </div>
                  </>
                }
              >
                <InfoCircleOutlined style={{ marginLeft: 6, color: "#999" }} />
              </Tooltip>
            </p>
          </Col>

          <Col span={12} style={{ textAlign: "right", color: "orange" }}>
            - ₹{record?.admin_price_helper?.wallet_gst_adjustment || 0}
          </Col>

          <Col span={12}>
            <p>Wallet Debit Amount</p>
          </Col>

          <Col span={12} style={{ textAlign: "right" }}>
            ₹{record?.admin_price_helper?.wallet_debit_amount || 0}
          </Col>

          <Col span={12}>
            <p>Payment Method</p>
          </Col>
          <Col
            span={12}
            style={{ textAlign: "right", color: "#4a3aff" }}
          >
            {Object.entries(paymentConstants?.METHOD || {}).find(
              ([key, val]) => val === record?.payment_method
            )?.[0] || "-"}
          </Col>

          <Col span={12}>
            <p>Payment Status</p>
          </Col>
          <Col span={12} style={{ textAlign: "right" }}>
            {Object.entries(paymentConstants?.STATUS || {}).find(
              ([key, val]) => val === record?.payment_status
            )?.[0] || "-"}
          </Col>
        </Row>

        <Divider />

        <Row>
          <Col span={12}>
            <h3>Total Payable</h3>
          </Col>
          <Col span={12} style={{ textAlign: "right" }}>
            <h3>
              ₹{(record?.total_payable || 0).toLocaleString("en-IN")}
            </h3>
          </Col>
        </Row>

      </Card>
    </>
  );
}

export default PriceBreakDown;