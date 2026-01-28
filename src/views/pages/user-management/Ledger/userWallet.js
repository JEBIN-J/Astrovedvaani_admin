import {
    Button,
    Form,
    Row,
    Col,
    Spin,
    Input,
    Modal,
    Select,
} from "antd";
import {
    useState,
    forwardRef,
    useImperativeHandle,
} from "react";
import util from "../../../../utils/util";
import servicesLedger from "../../../../services/ledger";
import { AntdMsg } from "../../../../utils/Antd";


const UserWallet = forwardRef(({ list, constants, userId }, ref) => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({});
    const [ajxRequesting, setAjxRequesting] = useState(false);

    useImperativeHandle(ref, () => ({
        openForm(dt) {
            setOpen(true);
            setData(dt ? { ...dt } : {});
        },
    }));

    const handleChange = (value) => setData((prev) => ({ ...prev, ...value }));

    const saveAdd = () => {
        setAjxRequesting(true);
        servicesLedger
            .userWallet(
                {
                    userId: userId,
                    amount: data.amount,
                    direction: data.direction,
                    remarks: " Manual adjustment",
                }
            )
            .then((res) => {
                AntdMsg(res.message);
                list();
                setOpen(false);
            })
            .catch((err) => {
                AntdMsg(err.message, "error");
            })
            .finally(() => setAjxRequesting(false));
    };



    const save = () => {
        saveAdd();
    };

    return (
        <Modal
            title={"Manual Wallet Adjustment"}
            style={{ top: 20 }}
            open={open}
            onOk={save}
            okButtonProps={{ disabled: ajxRequesting }}
            onCancel={() => setOpen(false)}
            destroyOnClose
            maskClosable={false}
            width={500}
        // footer={[
        //     <Button key="cancel" onClick={() => setOpen(false)}>
        //         Cancel
        //     </Button>,
        //     <Button key="save" type="primary" onClick={save}>
        //         Save
        //     </Button>,
        // ]}

        >
            <Spin spinning={ajxRequesting}>
                <Form layout="vertical">
                    <Row gutter={20} style={{ marginTop: 20 }}>

                        {/* Transaction Type */}
                        <Col span={12}>
                            <Form.Item label="Transaction Type" required>
                                <Select
                                    placeholder="Select transaction type"
                                    value={data?.direction}
                                    onChange={(value) =>
                                        handleChange({ direction: value })
                                    }
                                    options={[
                                        { label: "Credit", value: constants?.direction?.CREDIT },
                                        { label: "Debit", value: constants?.direction?.DEBIT },
                                    ]}
                                />
                            </Form.Item>
                        </Col>

                        {/* Amount */}
                        <Col span={12}>
                            <Form.Item label="Amount" required>
                                <Input
                                    type="number"
                                    min={1}
                                    prefix="₹"
                                    placeholder="Enter amount"
                                    value={data?.amount ?? 0}
                                    onChange={(e) =>
                                        handleChange({
                                            amount: Number(
                                                util.handleInteger(e.target.value)
                                            ),
                                        })
                                    }
                                />
                            </Form.Item>
                        </Col>

                        {/* Remarks */}
                        {/* <Col span={24}>
                            <Form.Item
                                label="Remarks"
                                required
                                extra={
                                    <span style={{ fontSize: "12px", color: "#888" }}>
                                        Reason for manual adjustment (mandatory)
                                    </span>
                                }
                            >
                                <Input.TextArea
                                    rows={3}
                                    placeholder="Admin manual credit for goodwill"
                                    value={data?.remarks}
                                    onChange={(e) =>
                                        handleChange({ remarks: e.target.value })
                                    }
                                />
                            </Form.Item>
                        </Col> */}

                    </Row>
                </Form>
            </Spin>
        </Modal>
    );
});

export default UserWallet;
