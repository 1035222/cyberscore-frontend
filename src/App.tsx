import { AppRouter } from "./app/router/AppRouter";
import { ServicesProvider } from "./app/providers/ServicesProvider";
import { AuthProvider } from "./app/providers/AuthProvider";

function App() {
  return (
    <ServicesProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ServicesProvider>
  );
}

export default App;