import { BrowserRouter, Routes, Route } from "react-router"
import Dashboard from "./pages/Dashboard"
import Home from "./pages/Home"
import Questions from "./pages/Questions"
import Header from "./myComponents/Header"
import CreateStory from "./pages/stories/CreateStory"
import ProtectedRoute from "./myComponents/ProtectedRoute"
import { AuthProvider } from "./context/AuthContext"
import {
    QueryClient,
    QueryClientProvider
} from "@tanstack/react-query"

const queryClient = new QueryClient()

function App() {
    return (
        <BrowserRouter>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <Header />
                    <Routes>
                        <Route index element={<Home />} />

                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/questions" element={
                            <Questions />
                        } />
                        <Route path="/stories">
                            <Route path="new" element={
                                <CreateStory title="My Story Title" description="A brief description of my story." />
                            } />
                        </Route>

                        <Route path="*" element={<div>Not found</div>} />
                    </Routes>
                </AuthProvider>
            </QueryClientProvider>
        </BrowserRouter>
    )
}

export default App
