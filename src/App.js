import './App.css';
import Card from './component/Card';
import Counter from './component/Counter';
import Form from './component/Form';
import List from './component/List';

function App() {
  return (
    <>
      <Card name="PJ" description="This is me" />
      <Card name="Christian" description="This is me again" />

      <Counter />
      <Form />
      <List />
    </>
  );
}

export default App;