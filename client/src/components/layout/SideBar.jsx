import { useState } from "react";
import {
  Layout,
  Menu,
  // Breadcrumb,
  Avatar,
  Dropdown,
  theme,
} from "antd";
import {
  UserOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
  DollarOutlined,
  CreditCardOutlined,
  // FileDoneOutlined,
  // ShopOutlined,
  LogoutOutlined,
  CommentOutlined,
  // GiftOutlined,
  // ReconciliationOutlined,
  // AppstoreOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

const { Header, Sider, Content } = Layout;

const getItem = (label, key, icon, children) => ({
  key,
  icon,
  label,
  children,
});

const itemsMenu = [
  getItem("Supplier", "/supplier", <TeamOutlined />),
  getItem("Goat", "/goats", <ShoppingCartOutlined />, [
    getItem("Goat", "/goat"),
    getItem("Prenatal Follow-up", "/prenatal-FollowUp"),
    getItem("Kid", "/kid"),
  ]),
  getItem("Customer", "/customer", <TeamOutlined />),
  getItem("Doctor", "/doctor", <UserOutlined />),
  getItem("Sales", "/sales", <DollarOutlined />, [
      getItem("Cash Sales", "/cash-Sale", <DollarOutlined />),
      getItem("Credit Sales", "/credit-Sale", <DollarOutlined />),
    ]),
  getItem("Vaccine", "/vaccines", <DollarOutlined />, [
    getItem("Vaccination", "/vaccination" ),
    getItem("Vaccination Given", "/vaccination-given" ),
  ]),

  getItem("Deworme", "/deworme", <CreditCardOutlined />, [
    getItem("Deworming", "/deworming"),
    getItem("Deworming Given", "/deworming-given"),
  ]),

  getItem("Disease", "/diseases", <CommentOutlined />, [
    getItem("Disease List", "/disease-list"),
    getItem("Disinfectant", "/disinfectant"),
    getItem("Goat With Disease", "/goat-with-disease"),
    getItem("Emergency", "/emergency"),
    getItem("Death", "/death"),
  ]),

  // getItem("Other", "/other", <ShopOutlined />, [
  //   getItem("Printer List", "/printerList"),
  //   getItem("Customer Printer", "/customerPrinter"),
  //   getItem("License", "/license"),
  //   getItem("Job Order", "/jobOrder"),
  //   getItem("Record", "/record"),
  // ]),

  // getItem("Receipt", "/receipt", <FileDoneOutlined />, [
  //   getItem("Credit Receipt", "/creditReceipt"),
  //   getItem("Cash Receipt", "/cashReceipt"),
  // ]),

  // getItem("Summary", "/summary", <AppstoreOutlined />, [
  //   getItem("Sale Summary", "/saleSummary"),
  //   getItem("Sale Summary By Item", "/summaryByItem"),
  //   getItem("Top Customer", "/topCustomer"),
  //   getItem("Cash Summary", "/cashSummary"),
  //   getItem("Bank Deposit Summary", "/depositSummary"),
  //   getItem("Credit Summary", "/creditSummary"),
  //   getItem("Paid Credit Summary", "/paidCreditSummary"),
  //   getItem("UnPaid Credit", "/unPaidCreditSummary"),
  // ]),

  // getItem("Commission", "/commission", <GiftOutlined />),
  // getItem("Z-Report", "/zreport", <ReconciliationOutlined />),
  getItem("User", "/user", <UserOutlined />),
];

const App = (props) => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedKey, setSelectedKey] = useState(location.pathname);


  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const userMenu = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      // danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Fixed Header */}
      <Header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#001529",
          padding: "0 20px",
        }}
      >
        <h2 style={{ color: "#fff", margin: 0 }}>GOAT FARMING</h2>

        <Dropdown menu={{ items: userMenu }}>
          <Avatar
            icon={<UserOutlined />}
            style={{ cursor: "pointer" }}
            
          />
        </Dropdown>
      </Header>

      <Layout>
        {/* Fixed Sidebar */}
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={220}
          style={{
            position: "fixed",
            top: 64,
            left: 0,
            bottom: 0,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            <Menu
              theme="dark"
              mode="inline"
              items={itemsMenu}
              selectedKeys={[selectedKey]}
              onClick={({ key }) => {
                navigate(key);
                setSelectedKey(key);
              }}
            />
          </div>
        </Sider>

        {/* Main Content */}
        <Layout
          style={{
            marginTop: 64,
            marginLeft: collapsed ? 80 : 220,
            transition: "all .2s",
          }}
        >
          <Content
          style={{
            // height: "100vh",
            overflowY: "auto",
            padding: 0,
            background: colorBgContainer,
          }}
        >
          <div className="w-full">{props.children}</div>
        </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default App;