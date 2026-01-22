import { TodoProvider } from "./components/context/TodoContext"
import UpdateModal from "./components/UpdateModal"
import Home from "./pages/Home"
import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {

  return (
    <>
      <TodoProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/update/:id" element={<UpdateModal />} />
          </Routes>
        </BrowserRouter>
      </TodoProvider>

    </>
  )
}

export default App
