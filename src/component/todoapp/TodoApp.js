import React, { Component } from "react";
import "./TodoApp.css";

export default class TodoApp extends Component {
  state = {
    input: "",
    items: JSON.parse(localStorage.getItem("todos")) || [],
  };

  handleChange = (event) => {
    this.setState({
      input: event.target.value,
    });
  };

  storeItems = (event) => {
    event.preventDefault();
    const { input } = this.state;
    // const allItems = this.state.items;
    const updatedItems = [...this.state.items, input]; //advanced method, it is done by coping items array

    // allItems.push(input);

    this.setState({
      // items: allItems,
      items: updatedItems,
      input: "",
    });
    localStorage.setItem("todos", JSON.stringify(updatedItems));
  };

  deleteItem = (key) => {
    // const allItems = this.state.items;
    const updatedItems = this.state.items.filter(
      (data, index) => index !== key,
    );
    // allItems.splice(key, 1);
    // console.log(key);

    this.setState({
      // items: allItems,
      items: updatedItems,
    });
    localStorage.setItem("todos", JSON.stringify(updatedItems));
  };

  editItem = (index) => {
    const updatedItems = [...this.state.items];
    const updatedText = prompt("Edit Item", updatedItems[index]);

    if (updatedText !== null && updatedText.trim() !== "") {
      updatedItems[index] = updatedText;

      this.setState({
        items: updatedItems,
      });
      localStorage.setItem("todos", JSON.stringify(updatedItems));
    }
  };

  render() {
    const { input, items } = this.state;
    console.log(items);
    return (
      <div className="todo-container">
        <form className="input-section" onSubmit={this.storeItems}>
          <h1>Todo App</h1>
          <input
            type="text"
            value={input}
            onChange={this.handleChange}
            placeholder="Enter Items..."
          ></input>
        </form>
        <ul>
          {items.map((data, index) => (
            <li key={index}>
              {data}
              <div className="icons">
                <i
                  className="fa-solid fa-pen-to-square"
                  onClick={() => this.editItem(index)}
                ></i>
                <i
                  className="fa-solid fa-trash-can"
                  onClick={() => this.deleteItem(index)}
                ></i>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
