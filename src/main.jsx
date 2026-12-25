import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider, App as AntApp, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import './styles.css'

dayjs.locale('zh-cn')

// 青松分身品牌色：纯白底 + 青松绿 #2C5A55
const brand = '#2C5A55'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: brand,
          borderRadius: 6,
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif',
        },
        components: {
          Layout: {
            siderBg: '#FFFFFF',
            triggerBg: '#F4F6F7',
            headerBg: '#FFFFFF',
          },
          Menu: {
            itemBg: '#FFFFFF',
            itemSelectedBg: '#EAF0EE',
            itemSelectedColor: brand,
            itemHoverBg: '#F4F7F6',
          },
        },
      }}
    >
      <AntApp>
        <ErrorBoundary>
          <HashRouter>
            <App />
          </HashRouter>
        </ErrorBoundary>
      </AntApp>
    </ConfigProvider>
  </React.StrictMode>
)
