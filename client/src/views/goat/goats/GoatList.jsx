import { useEffect, useState } from "react";
import { Button, Divider, Dropdown, Form, Modal, Result, Table, message } from "antd";
import { DownOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import api from "../../../utils/api"; // Adjust path as needed
import Goat from "./Goat"; // Component for adding
import GoatEdit from "./GoatEdit"; // Component for editing
// import GoatTemplate from "../../../components/doctemplates/excel/GoatTemplete"; // Excel export template
import { useForm } from "antd/es/form/Form";
import numeral from "numeral";

const items = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];

const GoatList = () => {
  const [goatAddView, setGoatAddView] = useState(false);
  const [goatEditView, setGoatEditView] = useState(false);
  const [goatDeleteView, setGoatDeleteView] = useState(false);
  const [goatID, setGoatID] = useState();
  const [goatDeleteID, setGoatDeleteID] = useState();
  const [storeGoat, setStoreGoat] = useState([]);

  const role = localStorage.getItem("role");
  const [form] = useForm();

  const fetchData = () => {
    api.get("goat").then((res) => {
      const list = res.data.data.map((item) => ({
        id: item.id,
        date: item.date,
        receivingNumber: item.receivingNumber,
        receivedFrom: item.receivedFrom,
        bankAccount: item.bankAccount,
        amount: item.amount,
        referenceNumber: item.referenceNumber,
        fsNumber: item.fsNumber,
        reason: item.reason,
      }));
      setStoreGoat(list);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onClick = ({ key }, record) => {
    if (key === "edit") {
      setGoatID(record.id);
      setGoatEditView(true);
    } else if (key === "delete") {
      setGoatDeleteID(record.id);
      setGoatDeleteView(true);
    }
  };

  const handleDelete = (id) => {
    api.delete(`goat/${id}`).then(() => {
      setGoatDeleteView(false);
      message.success("Goat record deleted.");
      fetchData();
    }).catch(() => {
      setGoatDeleteView(false);
      message.error("Failed to delete.");
    });
  };

  const columns = [
    {
      title: "#",
      render: (_, __, index) => index + 1,
    },
    {
      title: "Date",
      dataIndex: "date",
      render: (date) => date?.slice(0, 10).split("-").reverse().join("/"),
    },
    {
      title: "Receiving Number",
      dataIndex: "receivingNumber",
    },
    {
      title: "Received From",
      dataIndex: "receivedFrom",
    },
    {
      title: "Bank Account",
      dataIndex: "bankAccount",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      render: (_, record) => (<p>{numeral(Number(record.amount)).format('0,0.00')}</p>)
    },
    {
      title: "Reference Number",
      dataIndex: "referenceNumber",
    },
    {
      title: "F.S. Number",
      dataIndex: "fsNumber",
    },
    {
      title: "Reason",
      dataIndex: "reason",
    },
    {
      render: (_, record) =>
        role === "admin" && (
          <Dropdown
            menu={{
              items,
              onClick: (value) => onClick(value, record),
            }}
          >
            <Button>
              Action <DownOutlined />
            </Button>
          </Dropdown>
        ),
    },
  ];
  const handleExport = () => {
    message.success("Data exported successfully");
    // console.log(data, "print data");
    // GoatTemplate(data);
  };
  return (
    <div>
      <h1 className="text-[1.3rem] flex justify-center">Goat Transactions</h1>
      <Divider />
      <Form
        name="goat-form"
        labelCol={{ span: 24 }}
        wrapperCol={{ span: 24 }}
        onFinish={fetchData}
        form={form}>
        <div className="flex justify- items-end ">
          <div>
            <Form.Item>
              <Button onClick={() => setGoatAddView(true)}>
                Add Goat
              </Button>
            </Form.Item>
          </div>
          <div>
            <Form.Item>
              {role === "admin" && (
                <Button onClick={() => handleExport(storeGoat)}>
                  Export To Excel
                </Button>
              )}
            </Form.Item>
          </div>
        </div>
      </Form>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeGoat}
        pagination={false}
      />

      {/* Add Modal */}
      {goatAddView && (
        <Modal
          title="Add Goat"
          footer={null}
          open={goatAddView}
          onCancel={() => setGoatAddView(false)}
        >
          <Goat
            setGoatAddView={setGoatAddView}
            fetchData={fetchData}
          />
        </Modal>
      )}

      {/* Edit Modal */}
      {goatEditView && (
        <Modal
          title="Edit Goat"
          footer={null}
          open={goatEditView}
          onCancel={() => setGoatEditView(false)}
        >
          <GoatEdit
            goatID={goatID}
            setGoatEditView={setGoatEditView}
            fetchData={fetchData}
          />
        </Modal>
      )}

      {/* Delete Modal */}
      {goatDeleteView && (
        <Modal
          title="Delete Goat"
          footer={null}
          open={goatDeleteView}
          onCancel={() => setGoatDeleteView(false)}
        >
          <Result
            status="warning"
            title="Are you sure you want to delete this Goat record?"
            extra={
              <div className="w-full">
                <Button
                  danger
                  className="mr-4"
                  onClick={() => handleDelete(goatDeleteID)}
                >
                  Delete
                </Button>
                <Button onClick={() => setGoatDeleteView(false)}>Cancel</Button>
              </div>
            }
          />
        </Modal>
      )}
    </div>
  );
};

export default GoatList