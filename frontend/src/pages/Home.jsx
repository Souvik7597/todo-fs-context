
import { useTodo } from "../components/context/TodoContext"
import Footer from "../components/Footer"
import Header from "../components/Header"
import MainSection from "../components/MainSection"


const Home = () => {
    const { text, handleTodo, setText, todo } = useTodo()

    return (
        <div className="text-center pt-20">
            <Header />
            <div>
                <input onChange={(e) => setText(e.target.value)} value={text} type="text" placeholder="add todo" />
                <button onClick={() => handleTodo(text)}>Add</button>
            </div>
            <MainSection todo={todo} />
            <Footer />


        </div>
    )
}

export default Home