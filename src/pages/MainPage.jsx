import { Layout, Content } from 'antd'
// import HeaderComponent from ""
import { Outlet } from "react-router";
export default function MainPage() {
  return (
    <div className="App">
      <Layout>
        {/* <HeaderComponent/> */}
        <Content><Outlet /></Content>
        <footer className="">132131231313223</footer>
      </Layout>
    </div>
  )
}
