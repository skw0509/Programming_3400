import TodoItemEmpty from './TodoItemEmpty.jsx';
import TodoItem from './TodoItem.jsx';
import { useEffect } from "react"

const audio = new Audio('/bgm1.mp3');
audio.loop = true;
audio.volume = 0.05;

export default function TodoList({ todos, ...rest }) {

    useEffect(() => {
        const playOnFirstClick = () => {
            audio.play();
            window.removeEventListener('click', playOnFirstClick);
        };

        audio.play().catch(() => {
            window.addEventListener('click', playOnFirstClick);
        });

        return () => {
            audio.pause();
            audio.currentTime = 0;
            window.removeEventListener('click', playOnFirstClick);
        };
    }, []);

    return (
        <ul className="todo__list">
            {/* 아무것도 없을 때, */}
            {todos.length === 0 && <TodoItemEmpty />}
            {/* 아무것도 없지 않을 때 */}
            {todos.length > 0 && todos.map((todo) =>
                <TodoItem key={todo.id} todo={todo} {...rest} />
            )}
        </ul>
    )
}