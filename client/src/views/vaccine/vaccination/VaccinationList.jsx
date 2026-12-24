import { Button, Divider, Dropdown, Modal, Result, Table, message } from "antd";
import { useEffect, useState } from "react";
import { DownOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import api from "../../../utils/api";
import Vaccination from "./Vaccination";
import VaccinationEdit from "./VaccinationEdit";
// import VaccinationTemplates from "../../components/doctemplates/excel/VaccinationTemplate";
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
const VaccinationList = () => {
  const [vaccinationAddView, setVaccinationAddView] = useState(false);
  const [vaccinationEditView, setVaccinationEditView] = useState(false);
  const [vaccinationDeleteView, setVaccinationDeleteView] = useState(false);
  const [vaccinationID, setVaccinationID] = useState();
  const [vaccinationDeleteID, setVaccinationDeleteID] = useState();
  const [storeVaccination, setStoreVaccination] = useState([]);
  const searchData = () => {
    api.get("vaccination").then((response) => {
      // console.log(response.data.data)
      setStoreVaccination(response.data.data);
    });
  };
  useEffect(() => {
    searchData();
  }, []);

  const onClick = ({ key }, record) => {
    if (key == "edit") {
      setVaccinationID(record.id);
      setVaccinationEditView(true);
    } else if (key === "delete") {
      setVaccinationDeleteView(true);
      setVaccinationDeleteID(record.id);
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
      title: "Vaccination Name",
      dataIndex: "name",
      key: "vaccination_name",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "qty",
    },
    {
      title: "Exp.Date",
      dataIndex: "date",
      key: "vaccinationDate",
      render: (_, record) =>
        record.date.slice(0, 10).split("-").reverse().join("/"),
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
        .delete(`vaccination/${id}`)
        .then(() => {
          setVaccinationDeleteView(false);
          const newVaccination = storeVaccination
            .filter((vaccination) => vaccination.id !== id)
            .map((vaccination) => vaccination);
          setStoreVaccination(newVaccination);
          message.success("Vaccination deleted successfully");
          searchData();
        })
        .catch((err) => {
          message.error("You can't delete this Item!");
          setVaccinationDeleteView(false);
        });
    } catch (err) {
      // console.log(err);
    }
  };
  const handleExport = (data) => {
    message.success("Data exported successfully");
    // console.log(data, "print data");
    // VaccinationTemplates(data);
  };
  return (
    <div className=" ">
      <h1 className="text-sm sm:text-base md:text-lg lg:text-xl text-center whitespace-nowrap">This is vaccination table list </h1>
      <Divider className="p-1 m-1"/>
      {vaccinationAddView && (
        <Modal
          title="Add Vaccination"
          footer={null}
          open={vaccinationAddView}
          onCancel={() => setVaccinationAddView(false)}>
          <Vaccination
            storeVaccination={storeVaccination}
            setStoreVaccination={setStoreVaccination}
            setVaccinationAddView={setVaccinationAddView}
            // searchData={searchData}
          />
        </Modal>
      )}

      {vaccinationEditView && (
        <Modal
          title="Edit Vaccination"
          footer={null}
          open={vaccinationEditView}
          onCancel={() => setVaccinationEditView(false)}>
          <VaccinationEdit
            storeVaccination={storeVaccination}
            setStoreVaccination={setStoreVaccination}
            vaccinationID={vaccinationID}
            setVaccinationEditView={setVaccinationEditView}
          />
        </Modal>
      )}
      {vaccinationDeleteView && (
        <Modal
          open={vaccinationDeleteView}
          title="Delete vaccination"
          onCancel={() => {
            setVaccinationDeleteView(false);
          }}
          footer={null}>
          <Result
            status="warning"
            title="Are you sure you want to delete this vaccination?"
            extra={
              <div className="w-full  bordr bordr-red-900">
                <button
                  className="px-4 mr-8  py-2 border border-[#DC3545] text-white bg-[#DC3545] rounded"
                  onClick={() => handleDelete(vaccinationDeleteID)}
                  type="primary">
                  Delete
                </button>
                <button
                  className="border px-4  py-2 rounded border-[#1D9BF0] bg-white text-[#1D9BF0]"
                  onClick={() => {
                    setVaccinationDeleteView(false);
                  }}
                  type="primary">
                  Close
                </button>
              </div>
            }
          />
        </Modal>
      )}
      <Button onClick={() => setVaccinationAddView(true)} className="mb-4">
        Add Vaccination
      </Button>
      <Button
        // classNames=""
        onClick={() => handleExport(storeVaccination)}
        className="mb-4 ml-5">
        Export To Excel
      </Button>
      <Table
        rowKey={(record) => record.id}
        columns={columns}
        dataSource={storeVaccination}
        pagination={false}
      />
    </div>
  );
};

export default VaccinationList