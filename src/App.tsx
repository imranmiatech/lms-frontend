import Layout from "./Layout/Layout";
import { SocketProvider } from "./context/SocketContext";

function App() {
  return (
    <SocketProvider>
      <Layout></Layout>
    </SocketProvider>
  );
}

export default App;
