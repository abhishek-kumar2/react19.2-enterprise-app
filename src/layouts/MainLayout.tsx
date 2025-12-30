import { Layout } from "antd";
import { Outlet } from "react-router-dom";

const { Header, Sider, Content } = Layout;

export default function MainLayout() {
    return (
        <Layout style={{ minHeight: '100vh'}}>
            <Sider width={240}>Sidebar</Sider>

            <Layout>
                <Header>Header</Header>
                <Content style={{ padding: 24 }}>
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    )
}