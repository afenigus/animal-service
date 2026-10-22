import React from 'react'
import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import {
  DownOutlined,
  EditOutlined,
  // PrinterOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
// import ItemEdit from './ItemEdit';
import api from "../../utils/api";
import Doctor from "./Doctor";
import DoctorEdit from "./DoctorEdit";
// import DoctorTemplates from "../../components/doctemplates/excel/DoctorTemplate";
const items = [
  {
    key: "edit",
    label: "Edit",
    icon: <EditOutlined className="text-blue-500" />,
  },
  // {
  //   key: "print",
  //   label: "Print",
  //   icon: <PrinterOutlined />,
  // },
  {
    key: "delete",
    label: "Delete",
    icon: <DeleteOutlined className="text-red-400" />,
  },
];
const DoctorList = () => {
  const [doctorAddView, setDoctorAddView] = useState(false);
  const [doctorEditView, setDoctorEditView] = useState(false);
  const [doctorDeleteView, setDoctorDeleteView] = useState(false);
  const [doctorID, setDoctorID] = useState();
  const [doctorDeleteID, setDoctorDeleteID] = useState();
  const [storeDoctor, setStoreDoctor] = useState([]);
  const searchData = () => {
    api.get("doctor").then((response) => {
      // console.log(response.data.data)
      setStoreDoctor(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);

  const onClick = ({ key }, record) => {
    if (key == "edit") {
      // console.log(key);
      setDoctorID(record.id);
      // console.log(record.id);
      setDoctorEditView(true);
    } else if (key === "delete") {
      // console.log(key);

      // console.log("inside delete key");
      setDoctorDeleteView(true);
      setDoctorDeleteID(record.id);
    }
  };
  const columns = [
    {
      title: "#",
      dataIndex: "#",
      key: "#",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Doctor Name",
      dataIndex: "firstName",
      key: "doctor_name",
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      key: "last_name",
    },
    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      key: "phone_no",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      render: (_, record) => (
        <Dropdown
          menu={{
            items,
            onClick: (value) => onClick(value, record),
          }}>
          <button className="bg-[#f0f0f0] py-2 px-4 flex items-center justify-center border border-gray-200 rounded ">
            Action <DownOutlined width={10} className="ml-1 text-[0.65rem]" />
          </button>
        </Dropdown>
      ),
    },
  ];
  const handleDelete = async (id) => {
    try {
      console.log(id, "delete record id");
      api
        .delete(`doctor/${id}`)
        .then(() => {
          setDoctorDeleteView(false);
          const newDoctor = storeDoctor
            .filter((doctor) => doctor.id !== id)
            .map((doctor) => doctor);
          setStoreDoctor(newDoctor);
          message.success("Doctor deleted successfully");
          searchData();
        })
        .catch((err) => {
          message.error("You can't delete this Item!");
          setItemDeleteView(false);
        });
    } catch (err) {
      // console.log(err);
    }
  };
  const handleExport = (data) => {
    message.success("Data exported successfully");
    // console.log(data, "print data");
    // DoctorTemplates(data);
  };
  return (
    <div className=" ">
      <h1 className="text-sm sm:text-base md:text-lg lg:text-xl text-center whitespace-nowrap">This is doctor table list </h1>
      <Divider className="p-1 m-1"/>
      {doctorAddView && (
        <Modal
          title="Add Doctor"
          footer={null}
          open={doctorAddView}
          onCancel={() => setDoctorAddView(false)}>
          <Doctor
            storeDoctor={storeDoctor}
            setStoreDoctor={setStoreDoctor}
            setDoctorAddView={setDoctorAddView}
            // searchData={searchData}
          />
        </Modal>
      )}

      {doctorEditView && (
        <Modal
          title="Edit Doctor"
          footer={null}
          open={doctorEditView}
          onCancel={() => setDoctorEditView(false)}>
          <DoctorEdit
            storeDoctor={storeDoctor}
            setStoreDoctor={setStoreDoctor}
            doctorID={doctorID}
            setDoctorEditView={setDoctorEditView}
          />
        </Modal>
      )}
      {doctorDeleteView && (
        <Modal
          open={doctorDeleteView}
          title="Delete doctor"
          onCancel={() => {
            setDoctorDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this doctor?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] 
            text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(doctorDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setDoctorDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setDoctorAddView(true)} className="mb-4">
        Add Doctor
      </Button>
      <Button
        // classNames=""
        onClick={() => handleExport(storeDoctor)}
        className="mb-4 ml-5">
        Export To Excel
      </Button>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeDoctor}
        pagination={false}
      />
    </div>
  );
};

export default DoctorList