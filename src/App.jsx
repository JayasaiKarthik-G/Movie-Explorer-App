import AppRoutes from "./routes/AppRoutes";
import GlobalSnackbar from "./components/common/GlobalSnackbar";

function App() {
  return (
    <>
      <AppRoutes />
      <GlobalSnackbar />
    </>
  );
}

export default App;