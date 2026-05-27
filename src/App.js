import './CSS/App.css';
import moviesData from './data.js';
import Table from './components/Table.js';

function App() {
    return (
        <div className="App">
            <h1 align="center">Кинематограф 21 века — лучшие фильмы</h1>
            <hr width="100%" size="3" color="gray" />

            <Table data={moviesData} amountRows="10" paginate={true} />

            <hr width="100%" size="3" color="gray" />

            <p align="center">
                Группа: Б9123-09.03.04(3)<br />
                Разработчик: Коряковцев М. В.
            </p>
        </div>
    );
}

export default App;