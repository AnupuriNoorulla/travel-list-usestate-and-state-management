import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackedList from "./PackedList";
import Stats from "./Stats";


// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
//   { id: 3, description: "charger", quantity: 1, packed: true },
// ];
export default function App() {
  const [items, setitems] = useState([]);

  function handleOnAdd(item) {
    setitems((items) => [...items, item]);
  }

  function handleDeleteItem(Id) {
    setitems((items) => items.filter((item) => item.id !== Id));
  }

  function handleToggleItem(Id) {
    setitems((items) =>
      items.map((item) =>
        item.id === Id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleClearList() {
    const confirmed = window.confirm("Are you sure you want to delete all items?")
    if(confirmed) setitems([])
    
  }
  return (
    <div className="app">
      <Logo />
      <Form handleAdd={handleOnAdd} />
      <PackedList
        items={items}
        handleOnDelete={handleDeleteItem}
        onToggleItem={handleToggleItem}
        onClearList={handleClearList}
      />
      <Stats items={items} />
    </div>
  );
}






